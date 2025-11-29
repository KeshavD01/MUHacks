// // //frontend/src/pages/AskAI.tsx
// // import { useState, useRef, useEffect } from 'react';
// // import { PageLayout } from '@/components/layout/PageLayout';
// // import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// // import { Button } from '@/components/ui/button';
// // import { Textarea } from '@/components/ui/textarea';
// // import { Badge } from '@/components/ui/badge';
// // import { Progress } from '@/components/ui/progress';
// // import { 
// //   MessageSquare, 
// //   Send, 
// //   Bot, 
// //   User, 
// //   Loader2, 
// //   ExternalLink, 
// //   Brain, 
// //   Sparkles, 
// //   Search, 
// //   BookOpen, 
// //   Shield,
// //   Zap,
// //   Star,
// //   Globe,
// //   Database,
// //   CheckCircle,
// //   Clock,
// //   TrendingUp,
// //   Award,
// //   Lightbulb,
// //   Target,
// //   Filter, FileText, History
// // } from 'lucide-react';
// // import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
// // import { useInView } from 'react-intersection-observer';
// // import ReactMarkdown from 'react-markdown'; // <-- ADD
// // import remarkGfm from 'remark-gfm'; // <-- ADD
// // import { DetailedAnalysis } from '@/components/chat/DetailedAnalysis'; // <-- ADD

// // // ... keep existing code (interfaces and components like TypingEffect, FloatingCard, StatCard)
// // const API_BASE_URL = 'http://localhost:8000';
// // interface ApiAnalysisResult {
// //   source_url: string;
// //   final_score: number;
// //   judgment: string;
// //   detailed_analysis: any[]; // You can define this further if needed
// // }

// // interface ApiFactCheckResult {
// //   correction: string;
// //   confidence_score: string;
// //   balanced_summary: string;
// //   misconception: string;
// //   biased_source: string;
// // }

// // // interface ApiResponseData {
// // //   status: 'running' | 'complete' | 'failed';
// // //   topic: string;
// // //   engine: string;
// // //   progress?: string;
// // //   results?: {
// // //     summary: {
// // //       total_articles_analyzed: number;
// // //       neutral_articles_found: number;
// // //       biased_articles_found: number;
// // //       fact_checks_generated: number;
// // //     };
// // //     analyses: ApiAnalysisResult[];
// // //     fact_checks: ApiFactCheckResult[];
// // //   };
// // //   error?: string;
// // // }
// // interface ApiBiasJobData {
// //   status: 'running' | 'complete' | 'failed';
// //   topic: string;
// //   progress?: string;
// //   results?: {
// //     summary: {
// //       total_articles_analyzed: number;
// //       neutral_articles_found: number;
// //       biased_articles_found: number;
// //       fact_checks_generated: number;
// //     };
// //     analyses: ApiAnalysisResult[];
// //     fact_checks: any[];
// //   };
// //   error?: string;
// // }
// // interface ApiTimelineEvent {
// //     date: string;
// //     event: string;
// //     details: string;
// // }

// // interface ApiTimelineJobData {
// //     status: 'running' | 'complete' | 'failed';
// //     topic: string;
// //     progress?: string;
// //     results?: {
// //         background: string;
// //         timeline: ApiTimelineEvent[];
// //         conclusion: string;
// //     };
// //     error?: string;
// // }

// // // Generic type for the polling response
// // type JobData = ApiBiasJobData | ApiTimelineJobData;

// // interface Message {
// //   id: string;
// //   type: 'user' | 'bot';
// //   content: string;
// //   timestamp: Date;
// //   sources?: Array<{
// //     title: string;
// //     url: string;
// //     snippet: string;
// //     credibility: number;
// //     domain: string;
// //     publishDate: string;
// //   }>;
// //   confidence?: number;
// //   processingTime?: number;
// //   analyses?: ApiAnalysisResult[];
// //   title?: string; 
// //   icon?: React.ElementType;
// // }

// // const TypingEffect = ({ text, speed = 30 }: { text: string; speed?: number }) => {
// //   const [displayText, setDisplayText] = useState('');
// //   const [currentIndex, setCurrentIndex] = useState(0);

// //   useEffect(() => {
// //     if (currentIndex < text.length) {
// //       const timeout = setTimeout(() => {
// //         setDisplayText(prev => prev + text[currentIndex]);
// //         setCurrentIndex(prev => prev + 1);
// //       }, speed);
// //       return () => clearTimeout(timeout);
// //     }
// //   }, [currentIndex, text, speed]);

// //   return <span>{displayText}</span>;
// // };

// // const FloatingCard = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
// //   <motion.div
// //     initial={{ opacity: 0, y: 20 }}
// //     animate={{ opacity: 1, y: 0 }}
// //     transition={{ delay, duration: 0.6, type: "spring", stiffness: 100 }}
// //     whileHover={{ y: -5, scale: 1.02 }}
// //     className="glass-card p-4 sm:p-6 floating-animation"
// //   >
// //     {children}
// //   </motion.div>
// // );

// // const StatCard = ({ icon: Icon, value, label, gradient }: { 
// //   icon: any; 
// //   value: string; 
// //   label: string; 
// //   gradient: string;
// // }) => (
// //   <motion.div
// //     whileHover={{ scale: 1.05 }}
// //     className="relative overflow-hidden rounded-lg p-3 sm:p-4 bg-gradient-to-br from-background/50 to-muted/20 border border-border/50"
// //   >
// //     <div className={`absolute inset-0 ${gradient} opacity-5`} />
// //     <div className="relative flex items-center gap-2 sm:gap-3">
// //       <div className={`p-1.5 sm:p-2 rounded-lg ${gradient} bg-opacity-10`}>
// //         <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
// //       </div>
// //       <div>
// //         <div className="text-lg sm:text-2xl font-bold text-foreground">{value}</div>
// //         <div className="text-xs sm:text-sm text-muted-foreground">{label}</div>
// //       </div>
// //     </div>
// //   </motion.div>
// // );

// // export default function AskAI() {
// //   const [messages, setMessages] = useState<Message[]>([]);
// //   const [inputValue, setInputValue] = useState('');
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [showWelcome, setShowWelcome] = useState(true);
// //   const [loadingStatus, setLoadingStatus] = useState('AI is researching your question...');
// //   const messagesEndRef = useRef<HTMLDivElement>(null);
// //   const pollingIntervalRef = useRef<number | null>(null);
// //   const { scrollY } = useScroll();
// //   const y1 = useTransform(scrollY, [0, 300], [0, -50]);
// //   const y2 = useTransform(scrollY, [0, 300], [0, -25]);
  
// //   const [ref, inView] = useInView({
// //     triggerOnce: true,
// //     threshold: 0.1,
// //   });

// //   const scrollToBottom = () => {
// //     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
// //   };

// //   useEffect(() => {
// //     if (messages.length > 0 && !showWelcome) {
// //       scrollToBottom();
// //     }
// //   }, [messages, showWelcome]);
// // useEffect(() => {
// //     return () => {
// //       if (pollingIntervalRef.current) {
// //         clearInterval(pollingIntervalRef.current);
// //       }
// //     };
// //   }, []);

// //   const formatTimelineResponse = (data: ApiTimelineJobData): Omit<Message, 'id' | 'type' | 'timestamp'> => {
// //     if (!data.results) {
// //         return { content: "I'm sorry, but I couldn't generate a timeline for that topic." };
// //     }
// //     const { background, timeline, conclusion } = data.results;

// //     let content = `### Background\n${background}\n\n`;
// //     content += `---\n\n### Timeline of Events\n\n`;
// //     timeline.forEach(item => {
// //         content += `- **${item.date}:** ${item.event}\n`;
// //     });
// //     content += `\n---\n\n### Conclusion\n${conclusion}`;

// //     return {
// //         title: "Historical Timeline",
// //         icon: History,
// //         content,
// //     };
// //   };

// //   // const formatApiResponse = (data: ApiResponseData): Omit<Message, 'id' | 'type' | 'timestamp'> => {
// //   //   if (!data.results) {
// //   //     return { content: "I'm sorry, but I couldn't retrieve any results for that topic." };
// //   //   }

// //   //   const { summary, analyses, fact_checks } = data.results;

// //   //   let content = `I've completed my analysis on **"${data.topic}"**. Here's a summary:\n\n`;
// //   //   content += `- **Articles Analyzed:** ${summary.total_articles_analyzed}\n`;
// //   //   content += `- **Neutral Sources Found:** ${summary.neutral_articles_found} (used for fact-checking)\n`;
// //   //   content += `- **Biased Sources Found:** ${summary.biased_articles_found}\n\n`;
    
// //   //   if (fact_checks.length > 0) {
// //   //     content += `---\n\n### Fact-Checks & Corrections\n\n`;
// //   //     fact_checks.forEach((fc, index) => {
// //   //       content += `**${index + 1}. Correction for a common misconception:** *"${fc.misconception}"*\n\n`;
// //   //       content += `**Correction:** ${fc.correction}\n\n`;
// //   //     });
// //   //   } else if (summary.biased_articles_found === 0) {
// //   //     content += "I found no significantly biased articles, which is a good sign of balanced reporting on this topic.\n";
// //   //   }

// //   //   const sources = analyses.map(analysis => {
// //   //     const url = new URL(analysis.source_url);
// //   //     return {
// //   //       title: url.hostname.replace('www.', ''),
// //   //       url: analysis.source_url,
// //   //       snippet: `Bias Assessment: ${analysis.judgment}. This article was included in the overall topic analysis.`,
// //   //       credibility: Math.round((1 - Math.abs(analysis.final_score)) * 100),
// //   //       domain: url.hostname,
// //   //       publishDate: 'N/A',
// //   //     };
// //   //   });

// //   //   const averageCredibility = sources.reduce((acc, src) => acc + src.credibility, 0) / (sources.length || 1);

// //   //   return {
// //   //     content,
// //   //     sources,
// //   //     analyses, 
// //   //     confidence: Math.round(averageCredibility),
// //   //   };
// //   // };

// //  const formatBiasResponse = (data: ApiBiasJobData): Omit<Message, 'id' | 'type' | 'timestamp'> => {
// //     if (!data.results) {
// //       return { content: "I'm sorry, but I couldn't retrieve any bias analysis results." };
// //     }
// //     const { summary, analyses, fact_checks } = data.results;

// //     let content = `### Summary\nI analyzed **${summary.total_articles_analyzed}** articles on this topic. Of those, **${summary.neutral_articles_found}** were neutral and **${summary.biased_articles_found}** showed significant bias.\n\n`;
    
// //     if (fact_checks.length > 0) {
// //       content += `---\n\n### Fact-Checks & Corrections\n\n`;
// //       fact_checks.forEach((fc, index) => {
// //         content += `**${index + 1}. Correction for a common misconception:** *"${fc.misconception}"*\n\n`;
// //         content += `**Correction:** ${fc.correction}\n\n`;
// //       });
// //     }

// //     const sources = analyses.map(analysis => ({
// //       title: new URL(analysis.source_url).hostname.replace('www.', ''),
// //       url: analysis.source_url,
// //       snippet: `Bias Assessment: ${analysis.judgment}`,
// //       credibility: Math.round((1 - Math.abs(analysis.final_score)) * 100),
// //       domain: new URL(analysis.source_url).hostname,
// //       publishDate: 'N/A',
// //     }));

// //     const averageCredibility = sources.reduce((acc, src) => acc + src.credibility, 0) / (sources.length || 1);

// //     return {
// //       title: "Bias & Fact-Check Report",
// //       icon: FileText,
// //       content,
// //       sources,
// //       analyses, 
// //       confidence: Math.round(averageCredibility),
// //     };
// //   };
// // const pollForJobCompletion = async (startUrl: string, resultsUrlBase: string, topic: string, onProgress: (status: string) => void): Promise<JobData> => {
// //     const startResponse = await fetch(`${API_BASE_URL}${startUrl}`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify({ topic }),
// //     });
// //     if (!startResponse.ok) throw new Error(`Failed to start job at ${startUrl}`);
    
// //     const { job_id } = await startResponse.json();

// //     return new Promise((resolve, reject) => {
// //         pollingIntervalRef.current = window.setInterval(async () => {
// //             try {
// //                 const resultsResponse = await fetch(`${API_BASE_URL}${resultsUrlBase}/${job_id}`);
// //                 if (!resultsResponse.ok) throw new Error(`Failed to fetch results for job ${job_id}`);
                
// //                 const responseJson = await resultsResponse.json();
// //                 const data = responseJson.data;

// //                 if (data.status === 'running') {
// //                     onProgress(data.progress || 'Processing...');
// //                 } else if (data.status === 'complete') {
// //                     clearInterval(pollingIntervalRef.current!);
// //                     pollingIntervalRef.current = null;
// //                     resolve(data);
// //                 } else if (data.status === 'failed') {
// //                     clearInterval(pollingIntervalRef.current!);
// //                     pollingIntervalRef.current = null;
// //                     reject(new Error(data.error || 'The analysis job failed.'));
// //                 }
// //             } catch (pollError) {
// //                 clearInterval(pollingIntervalRef.current!);
// //                 pollingIntervalRef.current = null;
// //                 reject(pollError);
// //             }
// //         }, 3000);
// //     });
// //   };
// //     const handleSendMessage = async () => {
// //     if (!inputValue.trim() || isLoading) return;

// //     if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);

// //     const userMessage: Message = {
// //       id: Date.now().toString(),
// //       type: 'user',
// //       content: inputValue,
// //       timestamp: new Date(),
// //     };

// //     setMessages(prev => [...prev, userMessage]);
// //     const topic = inputValue; 
// //     setInputValue('');
// //     setIsLoading(true);
// //     setShowWelcome(false);
// //     setLoadingStatus('Initializing AI analysis engine...');
// //     const startTime = Date.now();
  
// //   try {
// //       // --- PHASE 1: TIMELINE GENERATION ---
// //       setLoadingStatus("Phase 1/2: Generating historical timeline...");
// //       const timelineData = await pollForJobCompletion(
// //           "/api/timeline/generate", 
// //           "/api/timeline/results", 
// //           topic, 
// //           (progress) => setLoadingStatus(`Phase 1/2: ${progress}`)
// //       ) as ApiTimelineJobData;
      
// //       const formattedTimeline = formatTimelineResponse(timelineData);
// //       const timelineBotMessage: Message = {
// //         id: `bot-timeline-${Date.now()}`,
// //         type: 'bot',
// //         timestamp: new Date(),
// //         ...formattedTimeline
// //       };
// //       setMessages(prev => [...prev, timelineBotMessage]);

// //       // --- PHASE 2: BIAS ANALYSIS ---
// //       setLoadingStatus("Phase 2/2: Analyzing articles for bias...");
// //       const biasData = await pollForJobCompletion(
// //           "/api/bias/analyze-topic", 
// //           "/api/bias/results", 
// //           topic, 
// //           (progress) => setLoadingStatus(`Phase 2/2: ${progress}`)
// //       ) as ApiBiasJobData;

// //       const formattedBias = formatBiasResponse(biasData);
// //       const endTime = Date.now();
// //       const biasBotMessage: Message = {
// //         id: `bot-bias-${Date.now()}`,
// //         type: 'bot',
// //         timestamp: new Date(),
// //         processingTime: (endTime - startTime) / 1000,
// //         ...formattedBias
// //       };
// //       setMessages(prev => [...prev, biasBotMessage]);

// //     } catch (error) {
// //       console.error('An error occurred during the analysis pipeline:', error);
// //       const errorMessage: Message = {
// //         id: (Date.now() + 1).toString(),
// //         type: 'bot',
// //         content: `I'm sorry, an error occurred while trying to process your request. Please try again later. \n\n**Details:** ${error instanceof Error ? error.message : 'Unknown error'}`,
// //         timestamp: new Date(),
// //       };
// //       setMessages(prev => [...prev, errorMessage]);
// //     } finally {
// //       setIsLoading(false);
// //       setLoadingStatus('AI is researching your question...');
// //     }
// //   };

// //   const handleKeyPress = (e: React.KeyboardEvent) => {
// //     if (e.key === 'Enter' && !e.shiftKey) {
// //       e.preventDefault();
// //       handleSendMessage();
// //     }
// //   };

// //   const suggestedQuestions = [
// //     "What are the latest developments in renewable energy technology?",
// //     "How does artificial intelligence impact modern healthcare?",
// //     "What are the economic implications of climate change?",
// //     "Explain quantum computing and its potential applications",
// //     "What are the current trends in sustainable agriculture?"
// //   ];

// //   return (
// //     <PageLayout className="py-4 sm:py-8">
// //       <motion.div
// //         ref={ref}
// //         initial={{ opacity: 0, y: 50 }}
// //         animate={inView ? { opacity: 1, y: 0 } : {}}
// //         transition={{ duration: 0.8 }}
// //         className="space-y-8 sm:space-y-12"
// //       >
// //         {/* Enhanced Hero Section */}
// //         <div className="text-center space-y-6 sm:space-y-8 relative">
// //           <motion.div
// //             style={{ y: y1 }}
// //             className="absolute -top-10 sm:-top-20 left-1/2 transform -translate-x-1/2 opacity-10"
// //           >
// //             {/* <Brain className="h-16 w-16 sm:h-32 sm:w-32 text-primary" /> */}
// //           </motion.div>
          
// //           <motion.div
// //             initial={{ scale: 0, rotate: -180 }}
// //             animate={{ scale: 1, rotate: 0 }}
// //             transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
// //             className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full border border-primary/20"
// //           >
// //             <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-primary animate-pulse" />
// //             <span className="text-primary font-semibold text-sm sm:text-lg">AI-Powered Knowledge Engine</span>
// //             <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-secondary animate-pulse" />
// //           </motion.div>
          
// //           <motion.h1 
// //             className="text-4xl sm:text-5xl md:text-7xl font-bold text-gradient-colorful leading-tight"
// //             initial={{ opacity: 0, scale: 0.5 }}
// //             animate={{ opacity: 1, scale: 1 }}
// //             transition={{ delay: 0.3, duration: 0.8 }}
// //           >
// //             <TypingEffect text="Ask AI" speed={100} />
// //           </motion.h1>
          
// //           <motion.p 
// //             className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4"
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.5, duration: 0.6 }}
// //           >
// //             Unlock comprehensive, fact-checked insights on any topic with our advanced AI research assistant. 
// //             Get verified information with credible sources, real-time analysis, and expert-level understanding.
// //           </motion.p>

// //           {/* Feature Stats */}
// //           <motion.div
// //             initial={{ opacity: 0, y: 30 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.7 }}
// //             className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mt-8 sm:mt-12 px-4"
// //           >
// //             <StatCard 
// //               icon={Database} 
// //               value="50M+" 
// //               label="Sources Indexed" 
// //               gradient="gradient-primary"
// //             />
// //             <StatCard 
// //               icon={Shield} 
// //               value="99.2%" 
// //               label="Accuracy Rate" 
// //               gradient="gradient-primary"
// //             />
// //             <StatCard 
// //               icon={Zap} 
// //               value="< 3s" 
// //               label="Response Time" 
// //               gradient="gradient-primary"
// //             />
// //             <StatCard 
// //               icon={Globe} 
// //               value="190+" 
// //               label="Languages" 
// //               gradient="gradient-primary"
// //             />
// //           </motion.div>
// //         </div>

// //         {/* Enhanced Features Section */}
// //         <motion.div
// //           style={{ y: y2 }}
// //           initial={{ opacity: 0 }}
// //           animate={{ opacity: 1 }}
// //           transition={{ delay: 0.8 }}
// //           className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto px-4"
// //         >
// //           <FloatingCard delay={0.9}>
// //             <div className="text-center space-y-4">
// //               <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
// //                 <Search className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
// //               </div>
// //               <h3 className="text-lg sm:text-xl font-bold">Deep Research</h3>
// //               <p className="text-sm sm:text-base text-muted-foreground">Advanced algorithms search through millions of verified sources to provide comprehensive answers</p>
// //             </div>
// //           </FloatingCard>

// //           <FloatingCard delay={1.0}>
// //             <div className="text-center space-y-4">
// //               <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-secondary to-warning rounded-full flex items-center justify-center">
// //                 <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
// //               </div>
// //               <h3 className="text-lg sm:text-xl font-bold">Fact Verification</h3>
// //               <p className="text-sm sm:text-base text-muted-foreground">Every piece of information is cross-referenced and verified against authoritative sources</p>
// //             </div>
// //           </FloatingCard>

// //           <FloatingCard delay={1.1}>
// //             <div className="text-center space-y-4">
// //               <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-warning to-danger rounded-full flex items-center justify-center">
// //                 <Lightbulb className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
// //               </div>
// //               <h3 className="text-lg sm:text-xl font-bold">Smart Insights</h3>
// //               <p className="text-sm sm:text-base text-muted-foreground">AI-powered analysis provides context, implications, and connections you might have missed</p>
// //             </div>
// //           </FloatingCard>
// //         </motion.div>

// //         {/* Enhanced Chat Interface */}
// //         <motion.div
// //           initial={{ opacity: 0, y: 30 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ delay: 1.2 }}
// //           className="max-w-6xl mx-auto px-4"
// //         >
// //           <Card className="glass-card flex flex-col overflow-hidden border-2 border-primary/20 h-[80vh] sm:h-[700px]">
// //             <CardHeader className="border-b border-border/50 bg-gradient-to-r from-primary/5 to-secondary/5 p-4 sm:p-6">
// //               <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
// //                 <div className="flex items-center gap-3">
// //                   <div className="relative">
// //                     <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
// //                     <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" />
// //                   </div>
// //                   <span className="text-lg sm:text-xl">AI Research Assistant</span>
// //                   <Badge variant="outline" className="text-green-600 border-green-600">
// //                     <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
// //                     Online
// //                   </Badge>
// //                 </div>
// //                 <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
// //                   <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
// //                   Real-time Analysis
// //                 </div>
// //               </CardTitle>
// //             </CardHeader>
            
// //             <CardContent className="flex-1 flex flex-col p-0 min-h-0">
// //               {/* Messages Area */}
// //               <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
// //                 {/* Welcome Message */}
// //                 <AnimatePresence>
// //                   {showWelcome && messages.length === 0 && (
// //                     <motion.div
// //                       initial={{ opacity: 0, scale: 0.9 }}
// //                       animate={{ opacity: 1, scale: 1 }}
// //                       exit={{ opacity: 0, scale: 0.9 }}
// //                       className="text-center space-y-6 sm:space-y-8 py-8 sm:py-12"
// //                     >
// //                       <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
// //                         <Bot className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
// //                       </div>
// //                       <div className="space-y-4">
// //                         <h3 className="text-xl sm:text-2xl font-bold text-gradient">
// //                           Welcome to Advanced AI Research
// //                         </h3>
// //                         <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
// //                           Ask me anything and I'll provide comprehensive, fact-checked information with credible sources. 
// //                           From current events to complex topics, I'm here to help you understand the world better.
// //                         </p>
// //                       </div>

// //                       {/* Suggested Questions */}
// //                       <div className="space-y-4">
// //                         <h4 className="text-base sm:text-lg font-semibold flex items-center justify-center gap-2">
// //                           <Target className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
// //                           Popular Questions
// //                         </h4>
// //                         <div className="grid grid-cols-1 gap-3 max-w-4xl mx-auto">
// //                           {suggestedQuestions.map((question, index) => (
// //                             <motion.button
// //                               key={index}
// //                               initial={{ opacity: 0, y: 10 }}
// //                               animate={{ opacity: 1, y: 0 }}
// //                               transition={{ delay: 0.1 * index }}
// //                               whileHover={{ scale: 1.02 }}
// //                               whileTap={{ scale: 0.98 }}
// //                               onClick={() => setInputValue(question)}
// //                               className="p-3 text-left bg-muted/50 hover:bg-muted rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-200"
// //                             >
// //                               <p className="text-xs sm:text-sm font-medium">{question}</p>
// //                             </motion.button>
// //                           ))}
// //                         </div>
// //                       </div>
// //                     </motion.div>
// //                   )}
// //                 </AnimatePresence>

// //                 {/* Messages */}
// //                 <AnimatePresence>
// //                   {messages.map((message) => (
// //                     <motion.div
// //                       key={message.id}
// //                       initial={{ opacity: 0, y: 20 }}
// //                       animate={{ opacity: 1, y: 0 }}
// //                       exit={{ opacity: 0, y: -20 }}
// //                       className={`flex gap-3 sm:gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
// //                     >
// //                       {message.type === 'bot' && (
// //                         <div className="flex-shrink-0">
// //                           <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
// //                             <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
// //                           </div>
// //                         </div>
// //                       )}
                      
// //                       <div className={`max-w-[90%] sm:max-w-[85%] ${message.type === 'user' ? 'order-2' : ''}`}>
// //                         <div className={`p-3 sm:p-4 rounded-2xl ${
// //                           message.type === 'user' 
// //                             ? 'bg-gradient-to-r from-primary to-secondary text-white ml-auto' 
// //                             : 'bg-muted/70 border border-border/50'
// //                         }`}>
// //                           {/* NEW: Render title and icon for bot messages */}
// //                         {message.type === 'bot' && message.title && (
// //                             <div className="flex items-center gap-2 mb-3 border-b border-border/50 pb-2">
// //                                 {message.icon && <message.icon className="h-4 w-4 text-primary" />}
// //                                 <h3 className="font-semibold text-sm">{message.title}</h3>
// //                             </div>
// //                         )}
// //                           {/* <div className="whitespace-pre-wrap text-sm sm:text-base">{message.content}</div> */}
// //                           {/* MODIFIED: Use ReactMarkdown to render content */}
// //               <div className="prose prose-sm sm:prose-base dark:prose-invert prose-p:my-2 prose-headings:my-3 max-w-none">
// //   <ReactMarkdown remarkPlugins={[remarkGfm]}>
// //     {message.content}
// //   </ReactMarkdown>
// // </div>
                          
// //                           {/* Confidence and Processing Time */}
// //                           {message.type === 'bot' && message.confidence && (
// //                             <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
// //                               <div className="flex items-center gap-2">
// //                                 <Award className="h-3 w-3 sm:h-4 sm:w-4" />
// //                                 <span>Confidence: {message.confidence}%</span>
// //                                 <Progress value={message.confidence} className="w-12 sm:w-16 h-2" />
// //                               </div>
// //                               {message.processingTime && (
// //                                 <div className="flex items-center gap-1">
// //                                   <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
// //                                   <span>{message.processingTime.toFixed(1)}s</span>
// //                                 </div>
// //                               )}
// //                             </div>
// //                           )}
                          
// //                           {/* Enhanced Sources */}
// //                           {message.sources && (
// //                             <div className="mt-4 sm:mt-6 space-y-4">
// //                               <div className="flex items-center gap-2">
// //                                 <BookOpen className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
// //                                 <h4 className="text-xs sm:text-sm font-semibold">Verified Sources</h4>
// //                                 <Badge variant="outline" className="text-xs">
// //                                   {message.sources.length} sources
// //                                 </Badge>
// //                               </div>
// //                               <div className="grid gap-3">
// //                                 {message.sources.map((source, index) => (
// //                                   <motion.div
// //                                     key={index}
// //                                     initial={{ opacity: 0, x: -20 }}
// //                                     animate={{ opacity: 1, x: 0 }}
// //                                     transition={{ delay: index * 0.1 }}
// //                                     className="group p-3 sm:p-4 bg-background/80 border border-border/50 rounded-xl hover:border-primary/50 transition-all duration-200"
// //                                   >
// //                                     <div className="flex items-start justify-between gap-3">
// //                                       <div className="flex-1 space-y-2">
// //                                         <div className="flex items-center gap-2">
// //                                           <h5 className="text-xs sm:text-sm font-semibold group-hover:text-primary transition-colors">
// //                                             {source.title}
// //                                           </h5>
// //                                           <ExternalLink className="h-2 w-2 sm:h-3 sm:w-3 opacity-50 group-hover:opacity-100" />
// //                                         </div>
// //                                         <p className="text-xs text-muted-foreground leading-relaxed">
// //                                           {source.snippet}
// //                                         </p>
// //                                         <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3 text-xs text-muted-foreground">
// //                                           <span className="flex items-center gap-1">
// //                                             <Globe className="h-2 w-2 sm:h-3 sm:w-3" />
// //                                             {source.domain}
// //                                           </span>
// //                                           <span className="flex items-center gap-1">
// //                                             <Clock className="h-2 w-2 sm:h-3 sm:w-3" />
// //                                             {source.publishDate}
// //                                           </span>
// //                                         </div>
// //                                       </div>
// //                                       <div className="flex flex-col items-end gap-2">
// //                                         <Badge 
// //                                           variant={source.credibility >= 95 ? "default" : source.credibility >= 90 ? "secondary" : "outline"}
// //                                           className="text-xs whitespace-nowrap"
// //                                         >
// //                                           <Star className="h-2 w-2 sm:h-3 sm:w-3 mr-1" />
// //                                           {source.credibility}% credible
// //                                         </Badge>
// //                                         {source.credibility >= 95 && (
// //                                           <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-500" />
// //                                         )}
// //                                       </div>
// //                                     </div>
// //                                   </motion.div>
// //                                 ))}
// //                               </div>
// //                             </div>
// //                           )}
// //                         </div>
// //                          {/* NEW: Render the DetailedAnalysis component */}
// //               {message.type === 'bot' && message.analyses && message.analyses.length > 0 && (
// //                 <DetailedAnalysis analyses={message.analyses} />
// //               )}
// //                         <div className="flex items-center gap-2 mt-2 px-2 text-xs text-muted-foreground">
// //                           <span>{message.timestamp.toLocaleTimeString()}</span>
// //                           {message.type === 'bot' && (
// //                             <>
// //                               <span>•</span>
// //                               <TrendingUp className="h-2 w-2 sm:h-3 sm:w-3" />
// //                               <span>Verified</span>
// //                             </>
// //                           )}
// //                         </div>
// //                       </div>

// //                       {message.type === 'user' && (
// //                         <div className="flex-shrink-0 order-1">
// //                           <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-secondary to-warning flex items-center justify-center">
// //                             <User className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
// //                           </div>
// //                         </div>
// //                       )}
// //                     </motion.div>
// //                   ))}
// //                 </AnimatePresence>

// //                 {/* Enhanced Loading State */}
// //                 {isLoading && (
// //                   <motion.div
// //                     initial={{ opacity: 0, y: 20 }}
// //                     animate={{ opacity: 1, y: 0 }}
// //                     className="flex gap-3 sm:gap-4"
// //                   >
// //                     <div className="flex-shrink-0">
// //                       <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
// //                         <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
// //                       </div>
// //                     </div>
// //                     <div className="bg-muted/70 border border-border/50 p-3 sm:p-4 rounded-2xl">
// //                       <div className="flex items-center gap-3 text-muted-foreground">
// //                         <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
// //                         <div className="space-y-1">
// //                           <div className="text-xs sm:text-sm font-medium">{loadingStatus}</div>
// //                           <div className="text-xs flex items-center gap-2">
// //                             <Filter className="h-2 w-2 sm:h-3 sm:w-3" />
// //                             Analyzing sources • Cross-referencing facts • Verifying data
// //                           </div>
// //                         </div>
// //                       </div>
// //                     </div>
// //                   </motion.div>
// //                 )}
                
// //                 <div ref={messagesEndRef} />
// //               </div>

// //               {/* Enhanced Input Area */}
// //               <div className="border-t border-border/50 p-4 sm:p-6 bg-gradient-to-r from-muted/20 to-background/50">
// //                 <div className="flex flex-col sm:flex-row gap-3">
// //                   <Textarea
// //                     value={inputValue}
// //                     onChange={(e) => setInputValue(e.target.value)}
// //                     onKeyDown={handleKeyPress}
// //                     placeholder="Ask me anything... I'll provide comprehensive, fact-checked information with sources"
// //                     className="resize-none min-h-[60px] sm:min-h-[80px] max-h-32 sm:max-h-40 border-2 border-border/50 focus:border-primary/50 bg-background/80 text-sm sm:text-base"
// //                     disabled={isLoading}
// //                   />
// //                   <Button
// //                     onClick={handleSendMessage}
// //                     disabled={!inputValue.trim() || isLoading}
// //                     className="gradient-primary shrink-0 h-[60px] sm:h-[80px] px-4 sm:px-6 w-full sm:w-auto"
// //                     size="icon"
// //                   >
// //                     {isLoading ? (
// //                       <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" />
// //                     ) : (
// //                       <Send className="h-5 w-5 sm:h-6 sm:w-6" />
// //                     )}
// //                   </Button>
// //                 </div>
                
// //                 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 gap-2 text-xs text-muted-foreground">
// //                   <p>Press Enter to send, Shift+Enter for new line</p>
// //                   <div className="flex items-center gap-3 sm:gap-4">
// //                     <span className="flex items-center gap-1">
// //                       <Shield className="h-2 w-2 sm:h-3 sm:w-3" />
// //                       Fact-checked responses
// //                     </span>
// //                     <span className="flex items-center gap-1">
// //                       <Zap className="h-2 w-2 sm:h-3 sm:w-3" />
// //                       Real-time research
// //                     </span>
// //                   </div>
// //                 </div>
// //               </div>
// //             </CardContent>
// //           </Card>
// //         </motion.div>
// //       </motion.div>
// //     </PageLayout>
// //   );
// // }
// // frontend/src/pages/AskAI.tsx

// import { useState, useRef, useEffect } from 'react';
// import { PageLayout } from '@/components/layout/PageLayout';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Textarea } from '@/components/ui/textarea';
// import { Badge } from '@/components/ui/badge';
// import { Progress } from '@/components/ui/progress';
// import { 
//   MessageSquare, 
//   Send, 
//   Bot, 
//   User, 
//   Loader2, 
//   ExternalLink, 
//   Brain, 
//   Sparkles, 
//   Search, 
//   BookOpen, 
//   Shield,
//   Zap,
//   Star,
//   Globe,
//   Database,
//   CheckCircle,
//   Clock,
//   TrendingUp,
//   Award,
//   Lightbulb,
//   Target,
//   Filter, FileText, History,
//   CheckCheck,
//   Info
// } from 'lucide-react';
// import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import ReactMarkdown from 'react-markdown';
// import remarkGfm from 'remark-gfm';
// import { DetailedAnalysis } from '@/components/chat/DetailedAnalysis';

// const API_BASE_URL = 'http://localhost:8000';

// // ... keep all your existing interfaces (ApiAnalysisResult, ApiFactCheckResult, ApiBiasJobData, ApiTimelineEvent, ApiTimelineJobData, JobData, Message)

// // ADD NEW INTERFACE FOR FACT-CHECK RESPONSE
// interface FactCheckResponse {
//   success: boolean;
//   run_id: string;
//   result: {
//     input_message: string;
//     all_claims: any;
//     research_evidence: any[];
//     factcheck_evidence: any[];
//     comprehensive_verdict: {
//       overall_verdict: string;
//       confidence_score: number;
//       executive_summary: string;
//       claim_by_claim_analysis: Array<{
//         claim: string;
//         verdict: string;
//         confidence: string;
//         detailed_explanation: string;
//       }>;
//       key_insights: Array<{
//         insight: string;
//         evidence: string[];
//       }>;
//     };
//     timestamp: string;
//   };
// }

// // ... keep all your existing components (TypingEffect, FloatingCard, StatCard)

// export default function AskAI() {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [inputValue, setInputValue] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [showWelcome, setShowWelcome] = useState(true);
//   const [loadingStatus, setLoadingStatus] = useState('AI is researching your question...');
//   const [mode, setMode] = useState<'get-info' | 'verify-info'>('get-info'); // ADD MODE STATE
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const pollingIntervalRef = useRef<number | null>(null);
//   const { scrollY } = useScroll();
//   const y1 = useTransform(scrollY, [0, 300], [0, -50]);
//   const y2 = useTransform(scrollY, [0, 300], [0, -25]);
  
//   const [ref, inView] = useInView({
//     triggerOnce: true,
//     threshold: 0.1,
//   });

//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   };

//   useEffect(() => {
//     if (messages.length > 0 && !showWelcome) {
//       scrollToBottom();
//     }
//   }, [messages, showWelcome]);

//   useEffect(() => {
//     return () => {
//       if (pollingIntervalRef.current) {
//         clearInterval(pollingIntervalRef.current);
//       }
//     };
//   }, []);

//   // ... keep your existing formatTimelineResponse and formatBiasResponse functions

//   // ADD NEW FUNCTION FOR FACT-CHECK RESPONSE FORMATTING
//   const formatFactCheckResponse = (data: FactCheckResponse): Omit<Message, 'id' | 'type' | 'timestamp'> => {
//     if (!data.success || !data.result) {
//       return { content: "I'm sorry, but I couldn't verify this information. Please try again." };
//     }

//     const { comprehensive_verdict, all_claims } = data.result;
    
//     let content = `### Fact-Check Verdict: **${comprehensive_verdict.overall_verdict}**\n\n`;
//     content += `**Confidence:** ${(comprehensive_verdict.confidence_score * 100).toFixed(0)}%\n\n`;
//     content += `### Executive Summary\n${comprehensive_verdict.executive_summary}\n\n`;
    
//     if (comprehensive_verdict.claim_by_claim_analysis && comprehensive_verdict.claim_by_claim_analysis.length > 0) {
//       content += `### Claim-by-Claim Analysis\n\n`;
//       comprehensive_verdict.claim_by_claim_analysis.forEach((analysis, index) => {
//         content += `**${index + 1}. Claim:** "${analysis.claim}"\n`;
//         content += `**Verdict:** ${analysis.verdict} (${analysis.confidence} confidence)\n`;
//         content += `**Explanation:** ${analysis.detailed_explanation}\n\n`;
//       });
//     }

//     if (comprehensive_verdict.key_insights && comprehensive_verdict.key_insights.length > 0) {
//       content += `### Key Insights\n\n`;
//       comprehensive_verdict.key_insights.forEach((insight, index) => {
//         content += `• ${insight.insight}\n`;
//       });
//     }

//     return {
//       title: "Fact-Check Report",
//       icon: CheckCheck,
//       content,
//       confidence: Math.round(comprehensive_verdict.confidence_score * 100),
//     };
//   };

//   // ... keep your existing pollForJobCompletion function

//   // ADD NEW FUNCTION FOR FACT-CHECKING
//   const handleFactCheck = async (message: string): Promise<FactCheckResponse> => {
//     const response = await fetch(`${API_BASE_URL}/api/factcheck`, {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         message: message,
//         run_id: `factcheck-${Date.now()}`
//       }),
//     });

//     if (!response.ok) {
//       throw new Error(`Fact-check API error: ${response.statusText}`);
//     }

//     return response.json();
//   };

//   const handleSendMessage = async () => {
//     if (!inputValue.trim() || isLoading) return;

//     if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);

//     const userMessage: Message = {
//       id: Date.now().toString(),
//       type: 'user',
//       content: inputValue,
//       timestamp: new Date(),
//     };

//     setMessages(prev => [...prev, userMessage]);
//     const topic = inputValue;
//     setInputValue('');
//     setIsLoading(true);
//     setShowWelcome(false);
//     const startTime = Date.now();

//     try {
//       if (mode === 'get-info') {
//         // EXISTING TIMELINE + BIAS ANALYSIS CODE
//         setLoadingStatus("Phase 1/2: Generating historical timeline...");
//         const timelineData = await pollForJobCompletion(
//           "/api/timeline/generate", 
//           "/api/timeline/results", 
//           topic, 
//           (progress) => setLoadingStatus(`Phase 1/2: ${progress}`)
//         ) as ApiTimelineJobData;
        
//         const formattedTimeline = formatTimelineResponse(timelineData);
//         const timelineBotMessage: Message = {
//           id: `bot-timeline-${Date.now()}`,
//           type: 'bot',
//           timestamp: new Date(),
//           ...formattedTimeline
//         };
//         setMessages(prev => [...prev, timelineBotMessage]);

//         setLoadingStatus("Phase 2/2: Analyzing articles for bias...");
//         const biasData = await pollForJobCompletion(
//           "/api/bias/analyze-topic", 
//           "/api/bias/results", 
//           topic, 
//           (progress) => setLoadingStatus(`Phase 2/2: ${progress}`)
//         ) as ApiBiasJobData;

//         const formattedBias = formatBiasResponse(biasData);
//         const endTime = Date.now();
//         const biasBotMessage: Message = {
//           id: `bot-bias-${Date.now()}`,
//           type: 'bot',
//           timestamp: new Date(),
//           processingTime: (endTime - startTime) / 1000,
//           ...formattedBias
//         };
//         setMessages(prev => [...prev, biasBotMessage]);

//       } else {
//         // NEW FACT-CHECKING MODE
//         setLoadingStatus("Verifying information and checking facts...");
//         const factCheckData = await handleFactCheck(topic);
        
//         const formattedFactCheck = formatFactCheckResponse(factCheckData);
//         const endTime = Date.now();
//         const factCheckBotMessage: Message = {
//           id: `bot-factcheck-${Date.now()}`,
//           type: 'bot',
//           timestamp: new Date(),
//           processingTime: (endTime - startTime) / 1000,
//           ...formattedFactCheck
//         };
//         setMessages(prev => [...prev, factCheckBotMessage]);
//       }

//     } catch (error) {
//       console.error('An error occurred during processing:', error);
//       const errorMessage: Message = {
//         id: (Date.now() + 1).toString(),
//         type: 'bot',
//         content: `I'm sorry, an error occurred while trying to process your request. Please try again later. \n\n**Details:** ${error instanceof Error ? error.message : 'Unknown error'}`,
//         timestamp: new Date(),
//       };
//       setMessages(prev => [...prev, errorMessage]);
//     } finally {
//       setIsLoading(false);
//       setLoadingStatus('AI is researching your question...');
//     }
//   };

//   // ... keep your existing handleKeyPress function

//   // UPDATE suggestedQuestions to include fact-checking examples
//   const suggestedQuestions = [
//     "What are the latest developments in renewable energy technology?",
//     "How does artificial intelligence impact modern healthcare?",
//     "What are the economic implications of climate change?",
//     "Explain quantum computing and its potential applications",
//     "What are the current trends in sustainable agriculture?"
//   ];

//   const factCheckQuestions = [ // ADD FACT-CHECK SPECIFIC QUESTIONS
//     "A new virus called XJ-21 has been detected in Mumbai spreading via cash",
//     "WHO issued a global alert about currency handling for 30 days",
//     "IMF says India's economy will grow by 15% next year",
//     "Massive earthquake predicted to hit California next week",
//     "New study proves vaccines cause autism in children"
//   ];

//   return (
//     <PageLayout className="py-4 sm:py-8">
//       <motion.div
//         ref={ref}
//         initial={{ opacity: 0, y: 50 }}
//         animate={inView ? { opacity: 1, y: 0 } : {}}
//         transition={{ duration: 0.8 }}
//         className="space-y-8 sm:space-y-12"
//       >
//         {/* Enhanced Hero Section */}
//         <div className="text-center space-y-6 sm:space-y-8 relative">
//           {/* ADD MODE TOGGLE BUTTONS */}
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4 }}
//             className="flex justify-center mb-6"
//           >
//             <div className="bg-muted/50 rounded-full p-1 border border-border/50">
//               <div className="flex gap-1">
//                 <Button
//                   variant={mode === 'get-info' ? 'default' : 'ghost'}
//                   size="sm"
//                   onClick={() => setMode('get-info')}
//                   className={`rounded-full px-4 py-2 text-xs sm:text-sm transition-all ${
//                     mode === 'get-info' 
//                       ? 'gradient-primary text-white shadow-lg' 
//                       : 'text-muted-foreground hover:text-foreground'
//                   }`}
//                 >
//                   <Info className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
//                   Get Info
//                 </Button>
//                 <Button
//                   variant={mode === 'verify-info' ? 'default' : 'ghost'}
//                   size="sm"
//                   onClick={() => setMode('verify-info')}
//                   className={`rounded-full px-4 py-2 text-xs sm:text-sm transition-all ${
//                     mode === 'verify-info' 
//                       ? 'gradient-primary text-white shadow-lg' 
//                       : 'text-muted-foreground hover:text-foreground'
//                   }`}
//                 >
//                   <CheckCheck className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
//                   Verify Info
//                 </Button>
//               </div>
//             </div>
//           </motion.div>

//           <motion.div
//             style={{ y: y1 }}
//             className="absolute -top-10 sm:-top-20 left-1/2 transform -translate-x-1/2 opacity-10"
//           >
//             {/* <Brain className="h-16 w-16 sm:h-32 sm:w-32 text-primary" /> */}
//           </motion.div>
          
//           <motion.div
//             initial={{ scale: 0, rotate: -180 }}
//             animate={{ scale: 1, rotate: 0 }}
//             transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
//             className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full border border-primary/20"
//           >
//             <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-primary animate-pulse" />
//             <span className="text-primary font-semibold text-sm sm:text-lg">
//               {mode === 'get-info' ? 'AI-Powered Knowledge Engine' : 'Advanced Fact-Checking System'}
//             </span>
//             <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-secondary animate-pulse" />
//           </motion.div>
          
//           <motion.h1 
//             className="text-4xl sm:text-5xl md:text-7xl font-bold text-gradient-colorful leading-tight"
//             initial={{ opacity: 0, scale: 0.5 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.3, duration: 0.8 }}
//           >
//             <TypingEffect text={mode === 'get-info' ? "Ask AI" : "Verify Info"} speed={100} />
//           </motion.h1>
          
//           <motion.p 
//             className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.5, duration: 0.6 }}
//           >
//             {mode === 'get-info' 
//               ? "Unlock comprehensive, fact-checked insights on any topic with our advanced AI research assistant. Get verified information with credible sources, real-time analysis, and expert-level understanding."
//               : "Verify claims, debunk misinformation, and get evidence-based fact-checking. Our AI analyzes statements against trusted sources to provide accurate verification with confidence scores."
//             }
//           </motion.p>

//           {/* Feature Stats - UPDATE BASED ON MODE */}
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.7 }}
//             className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mt-8 sm:mt-12 px-4"
//           >
//             {mode === 'get-info' ? (
//               <>
//                 <StatCard 
//                   icon={Database} 
//                   value="50M+" 
//                   label="Sources Indexed" 
//                   gradient="gradient-primary"
//                 />
//                 <StatCard 
//                   icon={Shield} 
//                   value="99.2%" 
//                   label="Accuracy Rate" 
//                   gradient="gradient-primary"
//                 />
//                 <StatCard 
//                   icon={Zap} 
//                   value="< 3s" 
//                   label="Response Time" 
//                   gradient="gradient-primary"
//                 />
//                 <StatCard 
//                   icon={Globe} 
//                   value="190+" 
//                   label="Languages" 
//                   gradient="gradient-primary"
//                 />
//               </>
//             ) : (
//               <>
//                 <StatCard 
//                   icon={CheckCheck} 
//                   value="100K+" 
//                   label="Claims Verified" 
//                   gradient="gradient-primary"
//                 />
//                 <StatCard 
//                   icon={Shield} 
//                   value="98.7%" 
//                   label="Accuracy Rate" 
//                   gradient="gradient-primary"
//                 />
//                 <StatCard 
//                   icon={Zap} 
//                   value="< 5s" 
//                   label="Verification Time" 
//                   gradient="gradient-primary"
//                 />
//                 <StatCard 
//                   icon={Database} 
//                   value="25+" 
//                   label="Trusted Sources" 
//                   gradient="gradient-primary"
//                 />
//               </>
//             )}
//           </motion.div>
//         </div>

//         {/* Enhanced Features Section - UPDATE BASED ON MODE */}
//         <motion.div
//           style={{ y: y2 }}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.8 }}
//           className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto px-4"
//         >
//           {mode === 'get-info' ? (
//             <>
//               <FloatingCard delay={0.9}>
//                 <div className="text-center space-y-4">
//                   <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
//                     <Search className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
//                   </div>
//                   <h3 className="text-lg sm:text-xl font-bold">Deep Research</h3>
//                   <p className="text-sm sm:text-base text-muted-foreground">Advanced algorithms search through millions of verified sources to provide comprehensive answers</p>
//                 </div>
//               </FloatingCard>

//               <FloatingCard delay={1.0}>
//                 <div className="text-center space-y-4">
//                   <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-secondary to-warning rounded-full flex items-center justify-center">
//                     <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
//                   </div>
//                   <h3 className="text-lg sm:text-xl font-bold">Fact Verification</h3>
//                   <p className="text-sm sm:text-base text-muted-foreground">Every piece of information is cross-referenced and verified against authoritative sources</p>
//                 </div>
//               </FloatingCard>

//               <FloatingCard delay={1.1}>
//                 <div className="text-center space-y-4">
//                   <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-warning to-danger rounded-full flex items-center justify-center">
//                     <Lightbulb className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
//                   </div>
//                   <h3 className="text-lg sm:text-xl font-bold">Smart Insights</h3>
//                   <p className="text-sm sm:text-base text-muted-foreground">AI-powered analysis provides context, implications, and connections you might have missed</p>
//                 </div>
//               </FloatingCard>
//             </>
//           ) : (
//             <>
//               <FloatingCard delay={0.9}>
//                 <div className="text-center space-y-4">
//                   <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
//                     <CheckCheck className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
//                   </div>
//                   <h3 className="text-lg sm:text-xl font-bold">Claim Verification</h3>
//                   <p className="text-sm sm:text-base text-muted-foreground">Automatically extract and verify individual claims from any message or statement</p>
//                 </div>
//               </FloatingCard>

//               <FloatingCard delay={1.0}>
//                 <div className="text-center space-y-4">
//                   <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-secondary to-warning rounded-full flex items-center justify-center">
//                     <Search className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
//                   </div>
//                   <h3 className="text-lg sm:text-xl font-bold">Multi-Source Research</h3>
//                   <p className="text-sm sm:text-base text-muted-foreground">Cross-reference claims against trusted fact-checking databases and reliable sources</p>
//                 </div>
//               </FloatingCard>

//               <FloatingCard delay={1.1}>
//                 <div className="text-center space-y-4">
//                   <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-warning to-danger rounded-full flex items-center justify-center">
//                     <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
//                   </div>
//                   <h3 className="text-lg sm:text-xl font-bold">Confidence Scoring</h3>
//                   <p className="text-sm sm:text-base text-muted-foreground">Get clear confidence scores and detailed explanations for each verification result</p>
//                 </div>
//               </FloatingCard>
//             </>
//           )}
//         </motion.div>

//         {/* Enhanced Chat Interface */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1.2 }}
//           className="max-w-6xl mx-auto px-4"
//         >
//           <Card className="glass-card flex flex-col overflow-hidden border-2 border-primary/20 h-[80vh] sm:h-[700px]">
//             <CardHeader className="border-b border-border/50 bg-gradient-to-r from-primary/5 to-secondary/5 p-4 sm:p-6">
//               <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
//                 <div className="flex items-center gap-3">
//                   <div className="relative">
//                     {mode === 'get-info' ? (
//                       <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
//                     ) : (
//                       <CheckCheck className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
//                     )}
//                     <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" />
//                   </div>
//                   <span className="text-lg sm:text-xl">
//                     {mode === 'get-info' ? 'AI Research Assistant' : 'Fact-Checking Assistant'}
//                   </span>
//                   <Badge variant="outline" className="text-green-600 border-green-600">
//                     <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
//                     Online
//                   </Badge>
//                 </div>
//                 <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
//                   <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
//                   {mode === 'get-info' ? 'Real-time Analysis' : 'Real-time Verification'}
//                 </div>
//               </CardTitle>
//             </CardHeader>
            
//             <CardContent className="flex-1 flex flex-col p-0 min-h-0">
//               {/* Messages Area */}
//               <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
//                 {/* Welcome Message - UPDATE BASED ON MODE */}
//                 <AnimatePresence>
//                   {showWelcome && messages.length === 0 && (
//                     <motion.div
//                       initial={{ opacity: 0, scale: 0.9 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       exit={{ opacity: 0, scale: 0.9 }}
//                       className="text-center space-y-6 sm:space-y-8 py-8 sm:py-12"
//                     >
//                       <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
//                         {mode === 'get-info' ? (
//                           <Bot className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
//                         ) : (
//                           <CheckCheck className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
//                         )}
//                       </div>
//                       <div className="space-y-4">
//                         <h3 className="text-xl sm:text-2xl font-bold text-gradient">
//                           {mode === 'get-info' 
//                             ? 'Welcome to Advanced AI Research' 
//                             : 'Welcome to Advanced Fact-Checking'
//                           }
//                         </h3>
//                         <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
//                           {mode === 'get-info'
//                             ? "Ask me anything and I'll provide comprehensive, fact-checked information with credible sources. From current events to complex topics, I'm here to help you understand the world better."
//                             : "Paste any claim, message, or statement and I'll verify its accuracy using trusted sources. I'll provide a confidence score and detailed analysis for each claim."
//                           }
//                         </p>
//                       </div>

//                       {/* Suggested Questions - UPDATE BASED ON MODE */}
//                       <div className="space-y-4">
//                         <h4 className="text-base sm:text-lg font-semibold flex items-center justify-center gap-2">
//                           <Target className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
//                           {mode === 'get-info' ? 'Popular Questions' : 'Example Claims to Verify'}
//                         </h4>
//                         <div className="grid grid-cols-1 gap-3 max-w-4xl mx-auto">
//                           {(mode === 'get-info' ? suggestedQuestions : factCheckQuestions).map((question, index) => (
//                             <motion.button
//                               key={index}
//                               initial={{ opacity: 0, y: 10 }}
//                               animate={{ opacity: 1, y: 0 }}
//                               transition={{ delay: 0.1 * index }}
//                               whileHover={{ scale: 1.02 }}
//                               whileTap={{ scale: 0.98 }}
//                               onClick={() => setInputValue(question)}
//                               className="p-3 text-left bg-muted/50 hover:bg-muted rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-200"
//                             >
//                               <p className="text-xs sm:text-sm font-medium">{question}</p>
//                             </motion.button>
//                           ))}
//                         </div>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>

//                 {/* Messages - KEEP EXISTING MESSAGE RENDERING CODE */}
//                 <AnimatePresence>
//                   {messages.map((message) => (
//                     <motion.div
//                       key={message.id}
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -20 }}
//                       className={`flex gap-3 sm:gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
//                     >
//                       {/* ... keep existing message rendering code ... */}
//                     </motion.div>
//                   ))}
//                 </AnimatePresence>

//                 {/* Enhanced Loading State - UPDATE BASED ON MODE */}
//                 {isLoading && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     className="flex gap-3 sm:gap-4"
//                   >
//                     <div className="flex-shrink-0">
//                       <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
//                         {mode === 'get-info' ? (
//                           <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
//                         ) : (
//                           <CheckCheck className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
//                         )}
//                       </div>
//                     </div>
//                     <div className="bg-muted/70 border border-border/50 p-3 sm:p-4 rounded-2xl">
//                       <div className="flex items-center gap-3 text-muted-foreground">
//                         <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
//                         <div className="space-y-1">
//                           <div className="text-xs sm:text-sm font-medium">{loadingStatus}</div>
//                           <div className="text-xs flex items-center gap-2">
//                             <Filter className="h-2 w-2 sm:h-3 sm:w-3" />
//                             {mode === 'get-info' 
//                               ? 'Analyzing sources • Cross-referencing facts • Verifying data'
//                               : 'Extracting claims • Researching sources • Verifying facts'
//                             }
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
                
//                 <div ref={messagesEndRef} />
//               </div>

//               {/* Enhanced Input Area - UPDATE PLACEHOLDER BASED ON MODE */}
//               <div className="border-t border-border/50 p-4 sm:p-6 bg-gradient-to-r from-muted/20 to-background/50">
//                 <div className="flex flex-col sm:flex-row gap-3">
//                   <Textarea
//                     value={inputValue}
//                     onChange={(e) => setInputValue(e.target.value)}
//                     onKeyDown={handleKeyPress}
//                     placeholder={
//                       mode === 'get-info' 
//                         ? "Ask me anything... I'll provide comprehensive, fact-checked information with sources"
//                         : "Paste any claim or message to verify... I'll check facts and provide confidence scores"
//                     }
//                     className="resize-none min-h-[60px] sm:min-h-[80px] max-h-32 sm:max-h-40 border-2 border-border/50 focus:border-primary/50 bg-background/80 text-sm sm:text-base"
//                     disabled={isLoading}
//                   />
//                   <Button
//                     onClick={handleSendMessage}
//                     disabled={!inputValue.trim() || isLoading}
//                     className="gradient-primary shrink-0 h-[60px] sm:h-[80px] px-4 sm:px-6 w-full sm:w-auto"
//                     size="icon"
//                   >
//                     {isLoading ? (
//                       <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" />
//                     ) : (
//                       <Send className="h-5 w-5 sm:h-6 sm:w-6" />
//                     )}
//                   </Button>
//                 </div>
                
//                 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 gap-2 text-xs text-muted-foreground">
//                   <p>Press Enter to send, Shift+Enter for new line</p>
//                   <div className="flex items-center gap-3 sm:gap-4">
//                     <span className="flex items-center gap-1">
//                       <Shield className="h-2 w-2 sm:h-3 sm:w-3" />
//                       {mode === 'get-info' ? 'Fact-checked responses' : 'Evidence-based verification'}
//                     </span>
//                     <span className="flex items-center gap-1">
//                       <Zap className="h-2 w-2 sm:h-3 sm:w-3" />
//                       {mode === 'get-info' ? 'Real-time research' : 'Real-time fact-checking'}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>
//       </motion.div>
//     </PageLayout>
//   );
// }

import { useState, useRef, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  MessageSquare, 
  Send, 
  Bot, 
  User, 
  Loader2, 
  ExternalLink, 
  Brain, 
  Sparkles, 
  Search, 
  BookOpen, 
  Shield,
  Zap,
  Star,
  Globe,
  Database,
  CheckCircle,
  Clock,
  TrendingUp,
  Award,
  Lightbulb,
  Target,
  Filter, FileText, History,
  CheckCheck,
  Info,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Cpu,
  Network
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { DetailedAnalysis } from '@/components/chat/DetailedAnalysis';

const API_BASE_URL = 'http://localhost:8000';

// Enhanced TypingEffect with better animation
const TypingEffect = ({ text, speed = 20, onComplete }: { text: string; speed?: number; onComplete?: () => void }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, onComplete]);

  return (
    <span className="leading-relaxed">
      {displayText}
      {currentIndex < text.length && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
          className="ml-0.5 inline-block w-2 h-4 bg-primary rounded-sm"
        />
      )}
    </span>
  );
};

// Enhanced Message Components
const VerdictBadge = ({ verdict, confidence }: { verdict: string; confidence: number }) => {
  const getVerdictConfig = (verdict: string) => {
    const config = {
      'TRUE': { color: 'bg-emerald-500', icon: ThumbsUp, text: 'text-emerald-700' },
      'FALSE': { color: 'bg-rose-500', icon: ThumbsDown, text: 'text-rose-700' },
      'MIXED': { color: 'bg-amber-500', icon: AlertTriangle, text: 'text-amber-700' },
      'UNVERIFIABLE': { color: 'bg-slate-500', icon: Eye, text: 'text-slate-700' }
    };
    return config[verdict as keyof typeof config] || config.UNVERIFIABLE;
  };

  const config = getVerdictConfig(verdict);
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      className="flex items-center gap-3 bg-gradient-to-r from-slate-50 to-blue-50/30  rounded-2xl border border-slate-200/60 shadow-sm"
    >
      <div className={` rounded-xl ${config.color} bg-opacity-10 border ${config.color.replace('bg-', 'border-')} border-opacity-20`}>
        <Icon className={`h-6 w-6 ${config.text}`} />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="font-bold text-slate-800 text-lg">Final Verdict</h3>
          <Badge variant="outline" className={`border-2 font-semibold ${config.text} ${config.color.replace('bg-', 'border-')}`}>
            {verdict}
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <Progress value={confidence} className="h-2 w-24 bg-slate-200" />
          <span className="text-sm font-medium text-slate-600">{confidence}% Confidence</span>
        </div>
      </div>
    </motion.div>
  );
};

const ClaimAnalysisCard = ({ claim, verdict, confidence, explanation, index }: {
  claim: string;
  verdict: string;
  confidence: string;
  explanation: string;
  index: number;
}) => {
  const getStatusColor = (verdict: string) => {
    switch (verdict.toLowerCase()) {
      case 'confirmed': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'refuted': return 'text-rose-600 bg-rose-50 border-rose-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
          {index + 1}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <p className="text-slate-800 font-medium text-sm leading-relaxed flex-1">{claim}</p>
            <Badge variant="outline" className={`text-xs font-semibold border-2 ${getStatusColor(verdict)}`}>
              {verdict}
            </Badge>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">{explanation}</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-16 bg-slate-200 rounded-full h-1.5">
              <div 
                className={`h-1.5 rounded-full ${
                  confidence === 'high' ? 'bg-emerald-500' : 
                  confidence === 'medium' ? 'bg-amber-500' : 'bg-slate-400'
                }`}
                style={{ width: confidence === 'high' ? '100%' : confidence === 'medium' ? '70%' : '40%' }}
              />
            </div>
            <span className="text-xs text-slate-500 capitalize">{confidence} confidence</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Enhanced Source Card
const SourceCard = ({ source, index }: { source: any; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05 }}
    whileHover={{ y: -2, scale: 1.02 }}
    className="group p-4 bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-sm hover:shadow-lg transition-all duration-300"
  >
    <div className="flex items-start justify-between gap-3">
      <div className="flex-1 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <h5 className="text-slate-800 font-semibold text-sm group-hover:text-blue-600 transition-colors truncate">
            {source.title}
          </h5>
          <ExternalLink className="h-3 w-3 text-slate-400 group-hover:text-blue-500 transition-colors" />
        </div>
        <p className="text-slate-600 text-xs leading-relaxed line-clamp-2">
          {source.snippet}
        </p>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full">
            <Globe className="h-3 w-3" />
            {source.domain}
          </span>
          <span className="flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-full">
            <Clock className="h-3 w-3" />
            {source.publishDate}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2">
        <Badge 
          variant={source.credibility >= 95 ? "default" : source.credibility >= 90 ? "secondary" : "outline"}
          className="text-xs font-semibold bg-gradient-to-r from-emerald-500 to-green-500 text-white border-0"
        >
          <CheckCircle className="h-3 w-3 mr-1" />
          {source.credibility}%
        </Badge>
        {source.credibility >= 95 && (
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
            <Star className="h-3 w-3 fill-current" />
            Trusted
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

// Enhanced Loading Animation
const LoadingDots = () => (
  <div className="flex space-x-1">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
        className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
      />
    ))}
  </div>
);

// Interfaces
interface ApiAnalysisResult {
  source_url: string;
  final_score: number;
  judgment: string;
  detailed_analysis: any[];
}

interface ApiFactCheckResult {
  correction: string;
  confidence_score: string;
  balanced_summary: string;
  misconception: string;
  biased_source: string;
}

interface ApiBiasJobData {
  status: 'running' | 'complete' | 'failed';
  topic: string;
  progress?: string;
  results?: {
    summary: {
      total_articles_analyzed: number;
      neutral_articles_found: number;
      biased_articles_found: number;
      fact_checks_generated: number;
    };
    analyses: ApiAnalysisResult[];
    fact_checks: any[];
  };
  error?: string;
}

interface ApiTimelineEvent {
  date: string;
  event: string;
  details: string;
}

interface ApiTimelineJobData {
  status: 'running' | 'complete' | 'failed';
  topic: string;
  progress?: string;
  results?: {
    background: string;
    timeline: ApiTimelineEvent[];
    conclusion: string;
  };
  error?: string;
}

type JobData = ApiBiasJobData | ApiTimelineJobData;

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  sources?: Array<{
    title: string;
    url: string;
    snippet: string;
    credibility: number;
    domain: string;
    publishDate: string;
  }>;
  confidence?: number;
  processingTime?: number;
  analyses?: ApiAnalysisResult[];
  title?: string; 
  icon?: React.ElementType;
  customComponents?: {
    verdict?: string;
    confidence?: number;
    claims?: any[];
  };
}

interface FactCheckResponse {
  success: boolean;
  run_id: string;
  result: {
    input_message: string;
    all_claims: any;
    research_evidence: any[];
    factcheck_evidence: any[];
    comprehensive_verdict: {
      overall_verdict: string;
      confidence_score: number;
      executive_summary: string;
      claim_by_claim_analysis: Array<{
        claim: string;
        verdict: string;
        confidence: string;
        detailed_explanation: string;
      }>;
      key_insights: Array<{
        insight: string;
        evidence: string[];
      }>;
    };
    timestamp: string;
  };
}

// Enhanced Floating Card with better styling
const FloatingCard = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay, duration: 0.6, type: "spring", stiffness: 100 }}
    whileHover={{ y: -8, scale: 1.02 }}
    className={`glass-card p-6 rounded-2xl border border-white/20 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl shadow-2xl shadow-blue-500/10 hover:shadow-blue-500/20 transition-all duration-500 ${className}`}
  >
    {children}
  </motion.div>
);

// Enhanced Stat Card
const StatCard = ({ icon: Icon, value, label, gradient, description }: { 
  icon: any; 
  value: string; 
  label: string; 
  gradient: string;
  description?: string;
}) => (
  <motion.div
    whileHover={{ scale: 1.05, y: -5 }}
    className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-slate-50/80 to-blue-50/40 border border-slate-200/60 shadow-lg hover:shadow-xl transition-all duration-300 group"
  >
    <div className={`absolute inset-0 ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
    <div className="relative flex items-center gap-4">
      <div className={`p-3 rounded-xl ${gradient} bg-opacity-10 border border-white/20 shadow-lg`}>
        <Icon className="h-6 w-6 text-slate-700" />
      </div>
      <div>
        <div className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
          {value}
        </div>
        <div className="text-sm font-semibold text-slate-700">{label}</div>
        {description && (
          <div className="text-xs text-slate-500 mt-1">{description}</div>
        )}
      </div>
    </div>
  </motion.div>
);

export default function AskAI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [loadingStatus, setLoadingStatus] = useState('AI is researching your question...');
  const [mode, setMode] = useState<'get-info' | 'verify-info'>('get-info');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const pollingIntervalRef = useRef<number | null>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -25]);
  
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (messages.length > 0 && !showWelcome) {
      scrollToBottom();
    }
  }, [messages, showWelcome]);

  useEffect(() => {
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, []);

  // Formatting functions
  const formatTimelineResponse = (data: ApiTimelineJobData): Omit<Message, 'id' | 'type' | 'timestamp'> => {
    if (!data.results) {
      return { content: "❌ I'm sorry, but I couldn't generate a timeline for that topic." };
    }
    const { background, timeline, conclusion } = data.results;

    let content = `## 📜 Historical Timeline Analysis\n\n`;
    content += `### 📖 Background\n${background}\n\n`;
    content += `---\n\n### 🗓️ Timeline of Events\n\n`;
    timeline.forEach(item => {
      content += `- **${item.date}:** ${item.event}\n`;
    });
    content += `\n---\n\n### 🎯 Conclusion\n${conclusion}`;

    return {
      title: "Historical Timeline",
      icon: History,
      content,
    };
  };

  const formatBiasResponse = (data: ApiBiasJobData): Omit<Message, 'id' | 'type' | 'timestamp'> => {
    if (!data.results) {
      return { content: "❌ I'm sorry, but I couldn't retrieve any bias analysis results." };
    }
    const { summary, analyses, fact_checks } = data.results;

    let content = `## 🎭 Bias Analysis Report\n\n`;
    content += `### 📊 Summary\nI analyzed **${summary.total_articles_analyzed}** articles on this topic. \n\n`;
    content += `• ✅ **Neutral Sources:** ${summary.neutral_articles_found}\n`;
    content += `• ⚠️ **Biased Sources:** ${summary.biased_articles_found}\n`;
    content += `• 🔍 **Fact Checks Generated:** ${summary.fact_checks_generated}\n\n`;
    
    if (fact_checks.length > 0) {
      content += `---\n\n### 🔍 Fact-Checks & Corrections\n\n`;
      fact_checks.forEach((fc, index) => {
        content += `#### ${index + 1}. 🎯 Correction for Common Misconception\n`;
        content += `**Misconception:** *"${fc.misconception}"*\n\n`;
        content += `**✅ Correction:** ${fc.correction}\n\n`;
        content += `**Confidence:** ${fc.confidence_score}\n\n`;
      });
    }

    const sources = analyses.map(analysis => ({
      title: new URL(analysis.source_url).hostname.replace('www.', ''),
      url: analysis.source_url,
      snippet: `Bias Assessment: ${analysis.judgment}`,
      credibility: Math.round((1 - Math.abs(analysis.final_score)) * 100),
      domain: new URL(analysis.source_url).hostname,
      publishDate: 'N/A',
    }));

    const averageCredibility = sources.reduce((acc, src) => acc + src.credibility, 0) / (sources.length || 1);

    return {
      title: "Bias & Fact-Check Report",
      icon: FileText,
      content,
      sources,
      analyses, 
      confidence: Math.round(averageCredibility),
    };
  };

  const formatFactCheckResponse = (data: FactCheckResponse): Omit<Message, 'id' | 'type' | 'timestamp'> => {
    if (!data.success || !data.result) {
      return { content: "❌ I'm sorry, but I couldn't verify this information. Please try again with a different claim." };
    }

    const { comprehensive_verdict } = data.result;
    
    let content = `## 🔍 Fact-Check Analysis Complete\n\n`;
    
    // Executive Summary
    content += `### 📋 Executive Summary\n${comprehensive_verdict.executive_summary}\n\n`;
    
    // Claim Analysis
    if (comprehensive_verdict.claim_by_claim_analysis && comprehensive_verdict.claim_by_claim_analysis.length > 0) {
      content += `### 🔬 Detailed Claim Analysis\n\n`;
      comprehensive_verdict.claim_by_claim_analysis.forEach((analysis, index) => {
        const emoji = analysis.verdict === 'confirmed' ? '✅' : analysis.verdict === 'refuted' ? '❌' : '⚠️';
        content += `${emoji} **Claim ${index + 1}:** "${analysis.claim}"\n`;
        content += `   • **Status:** ${analysis.verdict} (${analysis.confidence} confidence)\n`;
        content += `   • **Analysis:** ${analysis.detailed_explanation}\n\n`;
      });
    }

    // Key Insights
    if (comprehensive_verdict.key_insights && comprehensive_verdict.key_insights.length > 0) {
      content += `### 💡 Key Insights\n\n`;
      comprehensive_verdict.key_insights.forEach((insight, index) => {
        content += `• ${insight.insight}\n`;
      });
    }

    // Recommendations
    content += `\n### 🛡️ Recommendations\n`;
    content += `• Always verify information from multiple trusted sources\n`;
    content += `• Check the date and context of the information\n`;
    content += `• Be cautious of claims that seem too good to be true\n`;

    return {
      title: "Fact-Check Report",
      icon: CheckCheck,
      content,
      confidence: Math.round(comprehensive_verdict.confidence_score * 100),
      customComponents: {
        verdict: comprehensive_verdict.overall_verdict,
        confidence: comprehensive_verdict.confidence_score,
        claims: comprehensive_verdict.claim_by_claim_analysis
      }
    };
  };

  const pollForJobCompletion = async (startUrl: string, resultsUrlBase: string, topic: string, onProgress: (status: string) => void): Promise<JobData> => {
    const startResponse = await fetch(`${API_BASE_URL}${startUrl}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
    });
    if (!startResponse.ok) throw new Error(`Failed to start job at ${startUrl}`);
    
    const { job_id } = await startResponse.json();

    return new Promise((resolve, reject) => {
      pollingIntervalRef.current = window.setInterval(async () => {
        try {
          const resultsResponse = await fetch(`${API_BASE_URL}${resultsUrlBase}/${job_id}`);
          if (!resultsResponse.ok) throw new Error(`Failed to fetch results for job ${job_id}`);
          
          const responseJson = await resultsResponse.json();
          const data = responseJson.data;

          if (data.status === 'running') {
            onProgress(data.progress || 'Processing...');
          } else if (data.status === 'complete') {
            clearInterval(pollingIntervalRef.current!);
            pollingIntervalRef.current = null;
            resolve(data);
          } else if (data.status === 'failed') {
            clearInterval(pollingIntervalRef.current!);
            pollingIntervalRef.current = null;
            reject(new Error(data.error || 'The analysis job failed.'));
          }
        } catch (pollError) {
          clearInterval(pollingIntervalRef.current!);
          pollingIntervalRef.current = null;
          reject(pollError);
        }
      }, 3000);
    });
  };

  const handleFactCheck = async (message: string): Promise<FactCheckResponse> => {
    const response = await fetch(`${API_BASE_URL}/api/factcheck`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: message,
        run_id: `factcheck-${Date.now()}`
      }),
    });

    if (!response.ok) {
      throw new Error(`Fact-check API error: ${response.statusText}`);
    }

    return response.json();
  };

  // Enhanced loading status with better messages
  const getLoadingMessages = (mode: string, phase?: string) => {
    const messages = {
      'get-info': [
        "🔍 Researching latest information...",
        "📚 Analyzing multiple sources...",
        "⚡ Processing historical context...",
        "🎯 Cross-referencing facts...",
        "✨ Generating comprehensive insights..."
      ],
      'verify-info': [
        "🔎 Extracting claims from message...",
        "🌐 Searching fact-checking databases...",
        "⚖️ Analyzing evidence credibility...",
        "📊 Calculating confidence scores...",
        "🛡️ Generating verification report..."
      ]
    };

    const modeMessages = messages[mode as keyof typeof messages] || messages['get-info'];
    return phase ? `${phase}\n${modeMessages[Math.floor(Math.random() * modeMessages.length)]}` : modeMessages[0];
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    const topic = inputValue;
    setInputValue('');
    setIsLoading(true);
    setShowWelcome(false);
    const startTime = Date.now();

    try {
      if (mode === 'get-info') {
        setLoadingStatus("Phase 1/2: Generating historical timeline...");
        const timelineData = await pollForJobCompletion(
          "/api/timeline/generate", 
          "/api/timeline/results", 
          topic, 
          (progress) => setLoadingStatus(`Phase 1/2: ${progress}`)
        ) as ApiTimelineJobData;
        
        const formattedTimeline = formatTimelineResponse(timelineData);
        const timelineBotMessage: Message = {
          id: `bot-timeline-${Date.now()}`,
          type: 'bot',
          timestamp: new Date(),
          ...formattedTimeline
        };
        setMessages(prev => [...prev, timelineBotMessage]);

        setLoadingStatus("Phase 2/2: Analyzing articles for bias...");
        const biasData = await pollForJobCompletion(
          "/api/bias/analyze-topic", 
          "/api/bias/results", 
          topic, 
          (progress) => setLoadingStatus(`Phase 2/2: ${progress}`)
        ) as ApiBiasJobData;

        const formattedBias = formatBiasResponse(biasData);
        const endTime = Date.now();
        const biasBotMessage: Message = {
          id: `bot-bias-${Date.now()}`,
          type: 'bot',
          timestamp: new Date(),
          processingTime: (endTime - startTime) / 1000,
          ...formattedBias
        };
        setMessages(prev => [...prev, biasBotMessage]);

      } else {
        setLoadingStatus(getLoadingMessages('verify-info'));
        const factCheckData = await handleFactCheck(topic);
        
        const formattedFactCheck = formatFactCheckResponse(factCheckData);
        const endTime = Date.now();
        const factCheckBotMessage: Message = {
          id: `bot-factcheck-${Date.now()}`,
          type: 'bot',
          timestamp: new Date(),
          processingTime: (endTime - startTime) / 1000,
          ...formattedFactCheck
        };
        
        // Add typing delay for better UX
        setTimeout(() => {
          setMessages(prev => [...prev, factCheckBotMessage]);
          setIsLoading(false);
        }, 1000);
      }

    } catch (error) {
      console.error('An error occurred during processing:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: `## ❌ Verification Failed\n\nI encountered an issue while processing your request. This could be due to:\n\n• 🔄 **Temporary service interruption**\n• 🌐 **Network connectivity issues**\n• ⏰ **High server load**\n\n**Please try again in a moment.** If the problem persists, consider rephrasing your query.`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
    } finally {
      setLoadingStatus('AI is researching your question...');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Enhanced message rendering with custom components
  const renderMessageContent = (message: Message) => {
    if (message.type === 'user') {
      return (
        <div className="prose prose-sm sm:prose-base max-w-none">
          <div className="text-white font-medium leading-relaxed">
            {message.content}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Custom Verdict Component */}
        {message.customComponents?.verdict && (
          <VerdictBadge 
            verdict={message.customComponents.verdict} 
            confidence={message.customComponents.confidence * 100}
          />
        )}

        {/* Main Content */}
        <div className="prose prose-sm sm:prose-base max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.content}
          </ReactMarkdown>
        </div>

        {/* Claim Analysis */}
        {message.customComponents?.claims && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-700">
              <Cpu className="h-4 w-4" />
              <h4 className="font-semibold text-sm">Detailed Claim Analysis</h4>
            </div>
            <div className="space-y-3">
              {message.customComponents.claims.map((claim: any, index: number) => (
                <ClaimAnalysisCard
                  key={index}
                  index={index}
                  claim={claim.claim}
                  verdict={claim.verdict}
                  confidence={claim.confidence}
                  explanation={claim.detailed_explanation}
                />
              ))}
            </div>
          </div>
        )}

        {/* Sources */}
        {message.sources && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-slate-700">
              <Network className="h-4 w-4" />
              <h4 className="font-semibold text-sm">Verified Sources</h4>
              <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                {message.sources.length} sources analyzed
              </Badge>
            </div>
            <div className="grid gap-3 max-h-80 overflow-y-auto pr-2">
              {message.sources.map((source, index) => (
                <SourceCard key={index} source={source} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const suggestedQuestions = {
    'get-info': [
      "🚀 What are the latest breakthroughs in quantum computing?",
      "🌱 How is AI transforming sustainable agriculture practices?",
      "💡 Explain neural networks and their real-world applications",
      "🌍 Current trends in renewable energy technology",
      "🏥 AI advancements in medical diagnosis and treatment"
    ],
    'verify-info': [
      "🔍 Verify: 'New study shows coffee prevents all types of cancer'",
      "⚠️ Fact-check: 'WHO announced a new global pandemic alert'", 
      "📱 Check: 'Apple releasing iPhone 16 with holographic display'",
      "🌪️ Verify: 'Massive hurricane predicted to hit East Coast tomorrow'",
      "💊 Fact-check: 'New miracle drug cures Alzheimer's completely'"
    ]
  };

  return (
    <PageLayout className="py-4 sm:py-8 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 min-h-screen">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="space-y-8 sm:space-y-12"
      >
        {/* Enhanced Hero Section */}
        <div className="text-center space-y-8 sm:space-y-12 relative">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl" />
          </div>

          {/* Mode Toggle - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center mb-8"
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-2 border border-slate-200/60 shadow-2xl shadow-blue-500/10">
              <div className="flex gap-2">
                <Button
                  variant={mode === 'get-info' ? 'default' : 'ghost'}
                  size="lg"
                  onClick={() => setMode('get-info')}
                  className={`rounded-xl px-8 py-3 text-sm font-semibold transition-all duration-300 ${
                    mode === 'get-info' 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                      : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
                  }`}
                >
                  <Info className="h-4 w-4 mr-2" />
                  Get Information
                </Button>
                <Button
                  variant={mode === 'verify-info' ? 'default' : 'ghost'}
                  size="lg"
                  onClick={() => setMode('verify-info')}
                  className={`rounded-xl px-8 py-3 text-sm font-semibold transition-all duration-300 ${
                    mode === 'verify-info' 
                      ? 'bg-gradient-to-r from-emerald-600 to-green-600 text-white shadow-lg shadow-emerald-500/25' 
                      : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
                  }`}
                >
                  <CheckCheck className="h-4 w-4 mr-2" />
                  Verify Claims
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Title Section */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-3   bg-white/80 backdrop-blur-xl rounded-2xl border border-slate-200/60 shadow-2xl shadow-blue-500/10"
          >
            <Sparkles className="h-3 w-6 text-blue-600 animate-pulse" />
            <span className="text-slate-800 font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {mode === 'get-info' ? 'AI-Powered Research Assistant' : 'Advanced Fact-Checking System'}
            </span>
            <Sparkles className="h-3 w-6 text-purple-600 animate-pulse" />
          </motion.div>
          
          {/* Enhanced Main Title */}
          <motion.h1 
            className="text-5xl sm:text-5xl md:text-7xl font-black text-center leading-tight"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="bg-gradient-to-r from-slate-800 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              <TypingEffect text={mode === 'get-info' ? "Ask AI" : "Verify Info"} speed={100} />
            </span>
          </motion.h1>
          
          {/* Enhanced Description */}
          <motion.p 
            className="text-m sm:text-l text-slate-600 max-w-4xl mx-auto leading-relaxed px-4 font-medium"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {mode === 'get-info' 
              ? "Unlock comprehensive, fact-checked insights with our advanced AI research assistant. Get verified information from trusted sources with real-time analysis and expert-level understanding."
              : "Verify claims, debunk misinformation, and get evidence-based fact-checking. Our AI analyzes statements against trusted sources to provide accurate verification with confidence scores."
            }
          </motion.p>

          {/* Enhanced Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto mt-12 px-4"
          >
            {mode === 'get-info' ? (
              <>
                <StatCard 
                  icon={Database} 
                  value="50M+" 
                  label="Sources" 
                  gradient="from-blue-500 to-cyan-500"
                  description="Verified databases"
                />
                <StatCard 
                  icon={Shield} 
                  value="99.2%" 
                  label="Accuracy" 
                  gradient="from-emerald-500 to-green-500"
                  description="Fact-checked results"
                />
                <StatCard 
                  icon={Zap} 
                  value="< 3s" 
                  label="Speed" 
                  gradient="from-amber-500 to-orange-500"
                  description="Response time"
                />
                <StatCard 
                  icon={Globe} 
                  value="190+" 
                  label="Languages" 
                  gradient="from-purple-500 to-pink-500"
                  description="Global coverage"
                />
              </>
            ) : (
              <>
                <StatCard 
                  icon={CheckCheck} 
                  value="100K+" 
                  label="Claims Verified" 
                  gradient="from-emerald-500 to-green-500"
                  description="Accuracy analysis"
                />
                <StatCard 
                  icon={Shield} 
                  value="98.7%" 
                  label="Trust Score" 
                  gradient="from-blue-500 to-cyan-500"
                  description="Source reliability"
                />
                <StatCard 
                  icon={Zap} 
                  value="< 5s" 
                  label="Verification" 
                  gradient="from-amber-500 to-orange-500"
                  description="Fast analysis"
                />
                <StatCard 
                  icon={Database} 
                  value="25+" 
                  label="Trusted Sources" 
                  gradient="from-purple-500 to-pink-500"
                  description="Fact-check databases"
                />
              </>
            )}
          </motion.div>
        </div>

        {/* Enhanced Features Section */}
        <motion.div
          style={{ y: y2 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto px-4"
        >
          {mode === 'get-info' ? (
            <>
              <FloatingCard delay={0.9}>
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25">
                    <Search className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">Deep Research</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">Advanced algorithms search through millions of verified sources to provide comprehensive answers with proper citations</p>
                </div>
              </FloatingCard>

              <FloatingCard delay={1.0}>
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/25">
                    <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">Fact Verification</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">Every piece of information is cross-referenced and verified against authoritative sources for maximum accuracy</p>
                </div>
              </FloatingCard>

              <FloatingCard delay={1.1}>
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/25">
                    <Lightbulb className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">Smart Insights</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">AI-powered analysis provides context, implications, and connections you might have missed with expert commentary</p>
                </div>
              </FloatingCard>
            </>
          ) : (
            <>
              <FloatingCard delay={0.9}>
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/25">
                    <CheckCheck className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">Claim Verification</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">Automatically extract and verify individual claims from any message or statement with detailed analysis</p>
                </div>
              </FloatingCard>

              <FloatingCard delay={1.0}>
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25">
                    <Search className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">Multi-Source Research</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">Cross-reference claims against trusted fact-checking databases and reliable sources for comprehensive verification</p>
                </div>
              </FloatingCard>

              <FloatingCard delay={1.1}>
                <div className="text-center space-y-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/25">
                    <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">Confidence Scoring</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">Get clear confidence scores and detailed explanations for each verification result with transparency metrics</p>
                </div>
              </FloatingCard>
            </>
          )}
        </motion.div>

        {/* Enhanced Chat Interface */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="max-w-6xl mx-auto px-4"
        >
          <Card className="glass-card flex flex-col overflow-hidden border-2 border-blue-200/30 bg-white/80 backdrop-blur-xl shadow-2xl shadow-blue-500/10 h-[80vh] sm:h-[700px]">
            <CardHeader className="border-b border-slate-200/50 bg-gradient-to-r from-blue-50/50 to-purple-50/50 p-4 sm:p-6">
              <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    {mode === 'get-info' ? (
                      <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                    ) : (
                      <CheckCheck className="h-5 w-5 sm:h-6 sm:w-6 text-emerald-600" />
                    )}
                    <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" />
                  </div>
                  <span className="text-lg sm:text-xl font-bold text-slate-800">
                    {mode === 'get-info' ? 'AI Research Assistant' : 'Fact-Checking Assistant'}
                  </span>
                  <Badge variant="outline" className="text-green-600 border-green-600 bg-green-50">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                    Online
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                  <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                  {mode === 'get-info' ? 'Real-time Analysis' : 'Real-time Verification'}
                </div>
              </CardTitle>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col p-0 min-h-0">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
                {/* Welcome Message */}
                <AnimatePresence>
                  {showWelcome && messages.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center space-y-6 sm:space-y-8 py-8 sm:py-12"
                    >
                      <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25">
                        {mode === 'get-info' ? (
                          <Bot className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                        ) : (
                          <CheckCheck className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                        )}
                      </div>
                      <div className="space-y-4">
                        <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                          {mode === 'get-info' 
                            ? 'Welcome to Advanced AI Research' 
                            : 'Welcome to Advanced Fact-Checking'
                          }
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto px-4 leading-relaxed">
                          {mode === 'get-info'
                            ? "Ask me anything and I'll provide comprehensive, fact-checked information with credible sources. From current events to complex topics, I'm here to help you understand the world better."
                            : "Paste any claim, message, or statement and I'll verify its accuracy using trusted sources. I'll provide a confidence score and detailed analysis for each claim."
                          }
                        </p>
                      </div>

                      {/* Suggested Questions */}
                      <div className="space-y-4">
                        <h4 className="text-base sm:text-lg font-semibold flex items-center justify-center gap-2 text-slate-700">
                          <Target className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                          {mode === 'get-info' ? 'Popular Questions' : 'Example Claims to Verify'}
                        </h4>
                        <div className="grid grid-cols-1 gap-3 max-w-4xl mx-auto">
                          {(mode === 'get-info' ? suggestedQuestions['get-info'] : suggestedQuestions['verify-info']).map((question, index) => (
                            <motion.button
                              key={index}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 * index }}
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setInputValue(question)}
                              className="p-3 text-left bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200/60 hover:border-blue-300 hover:bg-blue-50/30 transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">{question}</p>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Messages */}
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className={`flex gap-3 sm:gap-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {message.type === 'bot' && (
                        <div className="flex-shrink-0">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                            <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                          </div>
                        </div>
                      )}
                      
                      <div className={`max-w-[90%] sm:max-w-[85%] ${message.type === 'user' ? 'order-2' : ''}`}>
                        <div className={`p-3 sm:p-4 rounded-2xl ${
                          message.type === 'user' 
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white ml-auto shadow-lg shadow-blue-500/25' 
                            : 'bg-white/90 backdrop-blur-sm border border-slate-200/60 shadow-lg shadow-slate-500/5'
                        }`}>
                          {message.type === 'bot' && message.title && (
                            <div className="flex items-center gap-2 mb-3 border-b border-slate-200/50 pb-2">
                              {message.icon && <message.icon className="h-4 w-4 text-blue-600" />}
                              <h3 className="font-semibold text-sm text-slate-800">{message.title}</h3>
                            </div>
                          )}
                          
                          {renderMessageContent(message)}
                          
                          {/* Confidence and Processing Time */}
                          {message.type === 'bot' && message.confidence && (
                            <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-slate-500">
                              <div className="flex items-center gap-2">
                                <Award className="h-3 w-3 sm:h-4 sm:w-4" />
                                <span>Confidence: {message.confidence}%</span>
                                <Progress value={message.confidence} className="w-12 sm:w-16 h-2 bg-slate-200" />
                              </div>
                              {message.processingTime && (
                                <div className="flex items-center gap-1">
                                  <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                                  <span>{message.processingTime.toFixed(1)}s</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                        {message.type === 'bot' && message.analyses && message.analyses.length > 0 && (
                          <DetailedAnalysis analyses={message.analyses} />
                        )}
                        <div className="flex items-center gap-2 mt-2 px-2 text-xs text-slate-400">
                          <span>{message.timestamp.toLocaleTimeString()}</span>
                          {message.type === 'bot' && (
                            <>
                              <span>•</span>
                              <TrendingUp className="h-2 w-2 sm:h-3 sm:w-3" />
                              <span>Verified</span>
                            </>
                          )}
                        </div>
                      </div>

                      {message.type === 'user' && (
                        <div className="flex-shrink-0 order-1">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center shadow-lg shadow-slate-500/25">
                            <User className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Enhanced Loading State */}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3 sm:gap-4"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                        {mode === 'get-info' ? (
                          <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        ) : (
                          <CheckCheck className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                        )}
                      </div>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm border border-slate-200/60 p-3 sm:p-4 rounded-2xl shadow-lg shadow-slate-500/5 flex-1">
                      <div className="flex items-center gap-3 text-slate-600">
                        <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 animate-spin text-blue-600" />
                        <div className="space-y-1 flex-1">
                          <div className="text-xs sm:text-sm font-medium text-slate-800">{loadingStatus}</div>
                          <div className="text-xs flex items-center gap-2 text-slate-500">
                            <Filter className="h-2 w-2 sm:h-3 sm:w-3" />
                            {mode === 'get-info' 
                              ? 'Analyzing sources • Cross-referencing facts • Verifying data'
                              : 'Extracting claims • Researching sources • Verifying facts'
                            }
                          </div>
                          <div className="pt-2">
                            <LoadingDots />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Enhanced Input Area */}
              <div className="border-t border-slate-200/50 p-4 sm:p-6 bg-gradient-to-r from-blue-50/30 to-purple-50/20 backdrop-blur-sm">
                <div className="flex flex-col sm:flex-row gap-3">
                  <Textarea
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder={
                      mode === 'get-info' 
                        ? "Ask me anything... I'll provide comprehensive, fact-checked information with sources 📚"
                        : "Paste any claim or message to verify... I'll check facts and provide confidence scores 🔍"
                    }
                    className="resize-none min-h-[60px] sm:min-h-[80px] max-h-32 sm:max-h-40 border-2 border-slate-200/60 focus:border-blue-300 focus:ring-2 focus:ring-blue-200/50 bg-white/80 backdrop-blur-sm text-sm sm:text-base rounded-xl placeholder-slate-400 transition-all duration-300"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isLoading}
                    className="gradient-primary shrink-0 h-[60px] sm:h-[80px] px-4 sm:px-6 w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 border-0 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    size="icon"
                  >
                    {isLoading ? (
                      <Loader2 className="h-5 w-5 sm:h-6 sm:w-6 animate-spin" />
                    ) : (
                      <Send className="h-5 w-5 sm:h-6 sm:w-6" />
                    )}
                  </Button>
                </div>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-4 gap-2 text-xs text-slate-500">
                  <p>Press Enter to send, Shift+Enter for new line</p>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="flex items-center gap-1">
                      <Shield className="h-2 w-2 sm:h-3 sm:w-3" />
                      {mode === 'get-info' ? 'Fact-checked responses' : 'Evidence-based verification'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Zap className="h-2 w-2 sm:h-3 sm:w-3" />
                      {mode === 'get-info' ? 'Real-time research' : 'Real-time fact-checking'}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </PageLayout>
  );
}