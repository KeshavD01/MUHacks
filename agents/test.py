# test_fixed_models.py
from bias_analyzer_priyank.config import CONSOLE, GEMINI_API_KEY, LLM_FAST_MODEL, LLM_SMART_MODEL
import google.generativeai as genai

def test_models():
    genai.configure(api_key=GEMINI_API_KEY)
    
    # Test the exact models we'll use
    models_to_test = [
        LLM_FAST_MODEL,
        LLM_SMART_MODEL
    ]
    
    for model_name in models_to_test:
        try:
            CONSOLE.print(f"\n[blue]Testing {model_name}...[/blue]")
            model = genai.GenerativeModel(model_name)
            response = model.generate_content("What is 2+2? Answer in one word.")
            CONSOLE.print(f"[green]✅ {model_name} is working![/green]")
            CONSOLE.print(f"Response: {response.text}")
        except Exception as e:
            CONSOLE.print(f"[red]❌ {model_name} failed: {e}[/red]")

if __name__ == "__main__":
    test_models()