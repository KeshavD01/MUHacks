# agents/fact_judge_jury.py

import json
import google.generativeai as genai
from typing import List, Dict, Any
from datetime import datetime
import requests
from bs4 import BeautifulSoup
import re
from datetime import datetime

import time
from urllib.parse import quote

# Reuse your existing modules
from bias_analyzer_priyank.news_fetcher import get_urls_from_google_search, get_urls_from_gnews
from bias_analyzer_priyank.knowledge_base import KnowledgeBase
from bias_analyzer_priyank.config import CONSOLE, GEMINI_API_KEY, LLM_FAST_MODEL, LLM_SMART_MODEL
from bias_analyzer_priyank.news_fetcher import enhanced_web_search

# ============================
# INIT GEMINI API
# ============================
genai.configure(api_key=GEMINI_API_KEY)


# ============================
# Enhanced Web Search Utilities
# ============================
def search_web_fallback(query: str, num_results: int = 5) -> List[str]:
    """
    Fallback web search using multiple strategies when primary APIs fail.
    """
    urls = []
    
    # Strategy 1: Try existing Google search function
    try:
        google_urls = get_urls_from_google_search(query, num_results)
        urls.extend(google_urls)
    except Exception as e:
        CONSOLE.print(f"[yellow]Google search failed: {e}[/yellow]")
    
    # Strategy 2: Try GNews with error handling
    try:
        gnews_urls = get_urls_from_gnews(query, max_results=num_results)
        urls.extend(gnews_urls)
    except Exception as e:
        CONSOLE.print(f"[yellow]GNews search failed: {e}[/yellow]")
    
    # Strategy 3: Direct DuckDuckGo fallback (via HTML)
    if len(urls) < 3:
        try:
            ddg_urls = search_duckduckgo(query, num_results)
            urls.extend(ddg_urls)
        except Exception as e:
            CONSOLE.print(f"[yellow]DuckDuckGo fallback failed: {e}[/yellow]")
    
    # Remove duplicates and limit
    seen = set()
    unique_urls = []
    for url in urls:
        if url and url not in seen:
            seen.add(url)
            unique_urls.append(url)
    
    return unique_urls[:num_results]

def search_duckduckgo(query: str, num_results: int = 5) -> List[str]:
    """
    Fallback search using DuckDuckGo HTML results.
    """
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        url = f"https://html.duckduckgo.com/html/?q={quote(query)}"
        response = requests.get(url, headers=headers, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        urls = []
        for link in soup.find_all('a', class_='result__url', href=True):
            href = link['href']
            if href.startswith('https://') or href.startswith('http://'):
                urls.append(href)
            if len(urls) >= num_results:
                break
                
        return urls
    except Exception as e:
        CONSOLE.print(f"[red]DuckDuckGo search error: {e}[/red]")
        return []
    
# ===========================
# Extract text from json
# ===========================
def extract_json_from_text(text: str) -> Dict:
    """
    Extract JSON from LLM response, handling malformed responses.
    """
    try:
        # First try direct JSON parsing
        return json.loads(text)
    except json.JSONDecodeError:
        # Try to extract JSON from text
        json_match = re.search(r'\{.*\}', text, re.DOTALL)
        if json_match:
            try:
                return json.loads(json_match.group())
            except json.JSONDecodeError:
                pass
        
        # If still failing, return a default error structure
        return {"error": "Failed to parse JSON response"}


# ============================
# Enhanced Content Extraction
# ============================
def fetch_article_text(url: str) -> str:
    """Robust content extraction for news sites."""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.5',
            'Accept-Encoding': 'gzip, deflate',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
        }
        
        # Skip social media
        if any(domain in url for domain in ['facebook.com', 'instagram.com', 'x.com', 'twitter.com', 'tiktok.com']):
            return "Social media content - cannot extract"
            
        response = requests.get(url, timeout=10, headers=headers)
        soup = BeautifulSoup(response.text, "html.parser")
        
        # Remove unwanted elements
        for tag in ['script', 'style', 'nav', 'header', 'footer', 'aside']:
            for element in soup.find_all(tag):
                element.decompose()
        
        # Try content selectors
        content_selectors = [
            "article",
            ".article-content",
            ".post-content", 
            ".story-content",
            ".entry-content",
            "main",
            "[role='main']",
            ".content",
            ".story__content",
            ".article-body",
            ".post-body",
            "#content",
            ".main-content",
            ".news-content",
            ".text-content"
        ]
        
        content = None
        for selector in content_selectors:
            content = soup.select_one(selector)
            if content:
                break
                
        if not content:
            content = soup.find('body') or soup
            
        # Extract text from paragraphs and divs
        text_elements = content.find_all(["p", "div", "section", "article"])
        text_parts = []
        
        for element in text_elements:
            text = element.get_text().strip()
            # Filter out short, non-content text
            if len(text) > 50 and not any(bad in text.lower() for bad in ['cookie', 'privacy', 'terms', 'login', 'sign up']):
                text_parts.append(text)
        
        full_text = "\n".join(text_parts)
        
        # Clean up
        full_text = re.sub(r'\n+', '\n', full_text)
        full_text = re.sub(r'\s+', ' ', full_text)
        full_text = full_text.strip()
        
        if len(full_text) < 100:
            return "Insufficient content extracted"
        return text[:6000] if text else "No content extracted"
        
    except Exception as e:
        return f"Error: {str(e)}"

# ============================
# 1. SMART CLAIM ANALYSIS (LLM)
# ============================
def analyze_claim_structure(input_text: str) -> Dict:
    """
    Deep analysis of the message structure and claims.
    Similar to the detailed breakdown I provided.
    """
    model = genai.GenerativeModel(LLM_SMART_MODEL)
    current_date = datetime.now()

    prompt = f"""
    Analyze this WhatsApp message comprehensively and identify ALL factual claims that can be verified.CURRENT DATE IS {current_date}
    

    Rules:
    - Ignore opinions, questions, and future predictions (anything after current date)
    - Focus on concrete, verifiable facts
    - If it's about future events, rephrase to check if similar things exist now
    - Remove rhetorical language and emotional content
    
    MESSAGE:
    {input_text}

    

    Output ONLY JSON in this exact format:
    {{
        "primary_claim": "The main factual assertion being made",
        "all_claims": [
            {{
                "claim": "specific claim text",
                "type": "factual/fictional/political/opinion",
                "verifiable": true/false,
                "timeframe": "past/current/future",
                "confidence": "high/medium/low"
            }}
        ],
        "narrative_elements": [
            "list of political, emotional, or rhetorical elements"
        ],
        "search_queries": [
            "list of optimal search queries to verify these claims"
        ],
        "analysis_summary": "Brief overview of what kind of message this is"
    }}
    """

    try:
        response = model.generate_content(prompt)
        return extract_json_from_text(response.text)
    except Exception as e:
        CONSOLE.print(f"[red]Claim analysis failed: {e}[/red]")
        return {
            "primary_claim": input_text[:200],
            "all_claims": [{"claim": input_text, "type": "unknown", "verifiable": True, "timeframe": "current", "confidence": "low"}],
            "search_queries": [input_text],
            "analysis_summary": "Analysis failed - using fallback"
        }

# ============================
# 2. AGENT A — Contextual Researcher
# ============================
def agent_contextual_researcher(claim_analysis: Dict) -> List[Dict[str, Any]]:
    """
    Smart researcher that understands the context and searches accordingly.
    """
    model = genai.GenerativeModel(LLM_FAST_MODEL)
    
    # Get smart search queries from the analysis
    search_queries = claim_analysis.get("search_queries", [])
    all_claims = claim_analysis.get("all_claims", [])
    
    # Focus on verifiable claims
    verifiable_claims = [c for c in all_claims if c.get("verifiable") and c.get("timeframe") in ["past", "current"]]
    
    if not search_queries and verifiable_claims:
        search_queries = [claim["claim"] for claim in verifiable_claims[:3]]
    
    if not search_queries:
        search_queries = [claim_analysis.get("primary_claim", "India immigration laws")]
    
    CONSOLE.print(f"[blue]Researcher using queries: {search_queries}[/blue]")
    
    # Collect URLs
    all_urls = []
    for query in search_queries:
        urls = get_urls_from_google_search(query, num_results=4)
        all_urls.extend(urls)
        time.sleep(0.5)
    verification_results = []

    # Remove duplicates and social media
    unique_urls = []
    for url in list(set(all_urls)):
        if not any(domain in url for domain in ['facebook.com', 'instagram.com', 'x.com', 'twitter.com']):
            unique_urls.append(url)
    
    unique_urls = unique_urls[:15]
    CONSOLE.print(f"[blue]Researcher found {len(unique_urls)} URLs[/blue]")

    evidence_items = []

    for url in unique_urls:
        CONSOLE.print(f"[cyan]Analyzing: {url[:80]}...[/cyan]")
        text = fetch_article_text(url)
        
        if len(text.strip()) < 200 or "Error" in text or "insufficient" in text.lower():
            continue

        prompt = f"""
        CLAIM ANALYSIS CONTEXT:
        Primary Claim: {claim_analysis.get('primary_claim')}
        Claim Type: {claim_analysis.get('analysis_summary', 'General claim')}
        
        ARTICLE CONTENT:
        {text[:4000]}
        
        TASK: Analyze this article in the context of the claims above.
        - Does it provide information that supports, refutes, or contextualizes these claims?
        - Look for information about real laws, policies, or events that are related
        - Note if the article confirms or denies the existence of specific claims
        
        Respond with ONLY valid JSON:
        {{
            "relevance": "high/medium/low",
            "relationship": "supports/refutes/contextualizes/unrelated",
            "summary": "2-3 line summary of how this relates to the claims",
            "key_findings": ["list", "of", "specific", "findings"],
            "quote": "most relevant direct quote",
            "url": "{url}",
            "source_quality": "high/medium/low"
        }}
        """

        try:
            response = model.generate_content(prompt)
            data = extract_json_from_text(response.text)
            
            if data.get("relevance") in ["high", "medium"] and data.get("relationship") != "unrelated":
                evidence_items.append(data)
                CONSOLE.print(f"[green]✓ Relevant evidence found ({data.get('relationship')})[/green]")
            else:
                CONSOLE.print(f"[yellow]✗ Not relevant enough[/yellow]")
                
        except Exception as e:
            CONSOLE.print(f"[red]Analysis error: {str(e)[:80]}[/red]")
            continue

    return evidence_items

# ============================
# 3. AGENT B — Fact-Check Skeptic
# ============================
def agent_factcheck_skeptic(claim_analysis: Dict) -> List[Dict[str, Any]]:
    """
    Skeptic focused on fact-checking specific claims.
    """
    model = genai.GenerativeModel(LLM_FAST_MODEL)
    
    primary_claim = claim_analysis.get("primary_claim", "")
    all_claims = claim_analysis.get("all_claims", [])
    
    # Create fact-check specific queries
    factcheck_queries = []
    for claim in all_claims:
        claim_text = claim.get("claim", "")
        if claim.get("type") == "fictional" or claim.get("timeframe") == "future":
            factcheck_queries.extend([
                f'"{claim_text}" fact check',
                f'"{claim_text}" false',
                f'"{claim_text}" debunked',
                f'"{claim_text}" Snopes',
                f'"{claim_text}" Politifact'
            ])
        elif claim.get("verifiable"):
            factcheck_queries.extend([
                f'"{claim_text}" verified',
                f'"{claim_text}" Reuters fact check',
                f'"{claim_text}" AP news'
            ])
    
    # Remove duplicates and limit
    factcheck_queries = list(set(factcheck_queries))[:8]
    
    if not factcheck_queries:
        factcheck_queries = [f'"{primary_claim}" fact check', f'"{primary_claim}" false']
    
    CONSOLE.print(f"[blue]Skeptic using queries: {factcheck_queries[:3]}...[/blue]")
    
    # Collect URLs
    all_urls = []
    for query in factcheck_queries:
        urls = get_urls_from_google_search(query, num_results=3)
        all_urls.extend(urls)
        time.sleep(0.5)
    
    unique_urls = list(set(all_urls))[:12]
    CONSOLE.print(f"[blue]Skeptic found {len(unique_urls)} URLs[/blue]")

    evidence_items = []

    for url in unique_urls:
        CONSOLE.print(f"[cyan]Fact-checking: {url[:70]}...[/cyan]")
        text = fetch_article_text(url)
        
        if len(text.strip()) < 200 or "Error" in text:
            continue

        prompt = f"""
        CLAIMS TO FACT-CHECK:
        {json.dumps(all_claims, indent=2)}
        
        FACT-CHECK ARTICLE:
        {text[:4000]}
        
        TASK: Analyze this as a fact-checking source.
        - Does it specifically address any of these claims?
        - What is its verdict on the claims (true/false/misleading)?
        - What evidence does it provide?

        Look for:
        - Direct refutation
        - Contradictory evidence
        - Fact-check ratings (false, misleading)
        - Expert statements challenging claim
        - Evidence of misinformation

        Be liberal in considering refutation.

        Respond with ONLY valid JSON:
        {{
            "claims_addressed": ["list", "of", "claims", "this", "article", "addresses"],
            "verdicts": {{
                "claim1": "true/false/misleading/unverified",
                "claim2": "true/false/misleading/unverified"
            }},
            "evidence_summary": "2-3 line summary of the fact-check findings",
            "key_evidence": ["list", "of", "key", "evidence", "points"],
            "quote": "most relevant fact-check quote",
            "url": "{url}",
            "factcheck_quality": "high/medium/low"
        }}
        """

        try:
            response = model.generate_content(prompt)
            data = extract_json_from_text(response.text)
            
            if data.get("claims_addressed"):
                evidence_items.append(data)
                CONSOLE.print(f"[green]✓ Fact-check found for {len(data['claims_addressed'])} claims[/green]")
            else:
                CONSOLE.print(f"[yellow]✗ No specific fact-check found[/yellow]")
                
        except Exception as e:
            CONSOLE.print(f"[red]Fact-check analysis error: {str(e)[:80]}[/red]")
            continue

    return evidence_items

# ============================
# 4. AGENT C — SMART JUDGE (Detailed Analysis)
# ============================
def agent_smart_judge(claim_analysis: Dict, research: List[Dict], factchecks: List[Dict]) -> Dict:
    """
    Comprehensive judge that provides detailed analysis like my example.
    """
    model = genai.GenerativeModel(LLM_SMART_MODEL)

    prompt = f"""
You are a professional fact-checker. Base your analysis SOLELY on the evidence found.

CURRENT YEAR: {datetime.now().year}

ORIGINAL CLAIMS:
{json.dumps(claim_analysis, indent=2)}

RESEARCH EVIDENCE FOUND ({len(research)} items):
{json.dumps(research, indent=2)}

FACT-CHECK EVIDENCE FOUND ({len(factchecks)} items):
{json.dumps(factchecks, indent=2)}

**CRITICAL INSTRUCTION:**
- Your verdict MUST be based on the ACTUAL EVIDENCE above
- If research found confirming evidence, the claim might be TRUE
- If research found refuting evidence, the claim might be FALSE  
- If no evidence found, verdict should be UNVERIFIABLE
- DO NOT default to "fictional" without evidence

EVALUATION CRITERIA:
    1. Quality and reliability of sources
    2. Quantity of supporting vs refuting evidence  
    3. Strength of evidence (direct quotes, data, expert opinions)
    4. Consensus among reliable sources
    
Provide REAL evidence-based analysis:
{{
    "overall_verdict": "TRUE/FALSE/MISLEADING/UNVERIFIABLE",
    "confidence_score": 0.0 to 1.0,
    "executive_summary": "Summary based SOLELY on evidence found",
    
    "evidence_breakdown": [
        "What the research evidence actually showed",
        "What the fact-check evidence actually showed"  
    ],
    
    "claim_verdicts": [
        {{
            "claim": "specific claim",
            "evidence_based_verdict": "confirmed/refuted/unverified",
            "supporting_evidence": ["urls that support this"],
            "contradicting_evidence": ["urls that refute this"]
        }}
    ],
    
    "conclusion": "Honest conclusion based ONLY on available evidence"
}}
"""

    try:
        response = model.generate_content(prompt)
        return extract_json_from_text(response.text)
    except Exception as e:
        CONSOLE.print(f"[red]Smart judge failed: {e}[/red]")
        return {
            "overall_verdict": "ANALYSIS_FAILED",
            "confidence_score": 0.0,
            "executive_summary": "Analysis system error",
            "detailed_analysis": {"message_nature": "Unknown", "primary_findings": "Analysis failed"},
            "claim_by_claim_breakdown": [],
            "key_findings": ["System error during analysis"],
            "conclusion": "Unable to complete analysis",
            "recommendation": "Try again or check system"
        }

# ============================
# 5. ENHANCED ORCHESTRATOR
# ============================
def smart_fact_check_pipeline(raw_text: str) -> Dict:
    """
    Enhanced pipeline with deep analysis like professional fact-checking.
    """
    CONSOLE.print("\n[cyan]🚀 Starting SMART Fact Verification Pipeline...[/cyan]\n")
    CONSOLE.print(f"[yellow]Original Message:[/yellow] {raw_text[:200]}...\n")

    # Step 1 — Deep claim analysis
    CONSOLE.print("[blue]🔍 Step 1: Analyzing claim structure and context...[/blue]")
    claim_analysis = analyze_claim_structure(raw_text)
    CONSOLE.print(f"[green]Identified {len(claim_analysis.get('all_claims', []))} claims[/green]")
    CONSOLE.print(f"[green]Message type: {claim_analysis.get('analysis_summary', 'Unknown')}[/green]\n")

    # Step 2 — Contextual Researcher
    CONSOLE.print("[blue]🔍 Step 2: Contextual researcher finding evidence...[/blue]")
    research = agent_contextual_researcher(claim_analysis)
    CONSOLE.print(f"[green]Found {len(research)} relevant evidence items[/green]\n")

    # Step 3 — Fact-Check Skeptic
    CONSOLE.print("[blue]🔍 Step 3: Fact-check skeptic verifying claims...[/blue]")
    factchecks = agent_factcheck_skeptic(claim_analysis)
    CONSOLE.print(f"[green]Found {len(factchecks)} fact-check items[/green]\n")

    # Step 4 — Smart Judge
    CONSOLE.print("[blue]⚖️ Step 4: Smart judge providing detailed analysis...[/blue]")
    judge_result = agent_smart_judge(claim_analysis, research, factchecks)

    # Final output
    result = {
        "input_message": raw_text,
        "claim_analysis": claim_analysis,
        "research_evidence": research,
        "factcheck_evidence": factchecks,
        "verdict": judge_result,
        "timestamp": datetime.utcnow().isoformat(),
        "pipeline_version": "3.0-smart"
    }

    # Display results
    CONSOLE.print(f"\n[bold green]🎯 FINAL VERDICT: {judge_result['overall_verdict']}[/bold green]")
    CONSOLE.print(f"[bold green]📊 CONFIDENCE: {judge_result['confidence_score']:.2f}[/bold green]")
    CONSOLE.print(f"\n[bold]📝 EXECUTIVE SUMMARY:[/bold] {judge_result['executive_summary']}")
    
    CONSOLE.print(f"\n[bold]🔍 KEY FINDINGS:[/bold]")
    for finding in judge_result.get('key_findings', []):
        CONSOLE.print(f"   • {finding}")
    
    CONSOLE.print(f"\n[bold]💡 CONCLUSION:[/bold] {judge_result['conclusion']}")

    return result

# ============================
# Test with your message
# ============================
if __name__ == "__main__":
    # Your specific test case
    test_message = """📰 Today’s Top Headlines – 27 Nov 2025

• International Monetary Fund (IMF) says India’s economy is projected to grow by 6.6% in 2025–26.  ￼
• A massive fire in a high-rise housing complex in Hong Kong’s Tai Po district has killed 55 people, with over 270 still missing.  ￼
• A 6.6 magnitude earthquake struck off the west coast of Sumatra Island, Indonesia — rescue efforts are underway amid concerns of aftershocks.  ￼

Stay safe & please share with friends/family 🙏"""

    print("🤖 SMART Fact-Checking System")
    print("=" * 70)
    
    result = smart_fact_check_pipeline(test_message)
    
    # Save detailed result
    with open("detailed_factcheck_result.json", "w") as f:
        json.dump(result, f, indent=2)
    
    print(f"\n[green]✅ Detailed results saved to detailed_factcheck_result.json[/green]")