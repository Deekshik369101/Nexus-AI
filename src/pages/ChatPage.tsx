import { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  Paperclip, 
  Trash2, 
  Plus, 
  RotateCcw,
  User,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Button, Card } from '../components/ui/Base';
import { cn } from '../utils';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { id: '1', role: 'assistant', content: 'Hello! I am your AI assistant. I can help you summarize documents, write drafts, or analyze data. What can I do for you today?', timestamp: new Date().toISOString() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user' as const,
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Mock AI Response
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant' as const,
        content: `I've analyzed your request: "**${input}**". \n\nBased on the latest data in your workspace, I suggest prioritizing the Q3 roadmap. Would you like me to generate a draft for that?`,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-[calc(100vh-140px)] -mx-6 -my-6 flex overflow-hidden">
      {/* Sessions Sidebar */}
      <div className="w-72 border-r border-zinc-800 bg-zinc-900/20 flex flex-col hidden lg:flex">
         <div className="p-4">
            <Button className="w-full justify-start gap-2" variant="secondary">
               <Plus className="w-4 h-4" /> New Chat
            </Button>
         </div>
         <div className="flex-1 overflow-y-auto px-2 space-y-1">
            <div className="px-3 py-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Recent Chats</div>
            {['Document Analysis', 'Refactoring API', 'Brainstorming Nexus'].map((title, i) => (
              <button key={i} className="w-full text-left p-3 rounded-lg text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white transition-all truncate">
                {title}
              </button>
            ))}
         </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[#09090b] relative">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-10 space-y-8 scroll-smooth">
           <div className="max-w-3xl mx-auto space-y-8">
             {messages.map((msg) => (
               <motion.div
                 key={msg.id}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className={cn(
                   "flex gap-4 md:gap-6",
                   msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                 )}
               >
                 <div className={cn(
                   "w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center shrink-0 shadow-lg",
                   msg.role === 'assistant' ? "bg-indigo-600 text-white" : "bg-zinc-800 text-zinc-400"
                 )}>
                   {msg.role === 'assistant' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                 </div>
                 <div className={cn(
                   "flex-1 max-w-[80%] space-y-2",
                   msg.role === 'user' && "text-right flex flex-col items-end"
                 )}>
                   <Card className={cn(
                     "p-4 md:p-5",
                     msg.role === 'assistant' ? "bg-zinc-900/60 border-zinc-800" : "bg-indigo-600 text-white border-transparent"
                   )}>
                     <div className="markdown-body">
                       <ReactMarkdown>{msg.content}</ReactMarkdown>
                     </div>
                   </Card>
                   <span className="text-[10px] text-zinc-600 uppercase tracking-widest font-medium">
                     {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                   </span>
                 </div>
               </motion.div>
             ))}
             
             {isTyping && (
               <div className="flex gap-4 md:gap-6">
                 <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
                   <Bot className="w-5 h-5 text-white" />
                 </div>
                 <div className="flex items-center gap-1.5 p-4 bg-zinc-900/60 border border-zinc-800 rounded-2xl">
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" />
                 </div>
               </div>
             )}
           </div>
        </div>

        {/* Input area */}
        <div className="p-4 md:p-8 bg-gradient-to-t from-[#09090b] via-[#09090b] to-transparent">
           <div className="max-w-3xl mx-auto relative group">
              <div className="absolute inset-x-0 bottom-0 bg-indigo-500/20 blur-2xl h-10 opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <div className="relative flex items-end gap-2 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 p-2 pl-4 rounded-2xl focus-within:border-indigo-500/50 transition-all shadow-2xl">
                 <button className="p-2 text-zinc-500 hover:text-zinc-300 transition-colors mb-0.5">
                    <Paperclip className="w-5 h-5" />
                 </button>
                 <textarea
                   rows={1}
                   value={input}
                   onChange={(e) => setInput(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                   placeholder="Ask me anything..."
                   className="flex-1 bg-transparent border-none outline-none py-3 text-sm md:text-base resize-none max-h-40 placeholder:text-zinc-600"
                 />
                 <Button 
                   onClick={handleSend}
                   disabled={!input.trim()}
                   size="icon" 
                   className="h-10 w-10 shrink-0 mb-0.5 bg-indigo-600 hover:bg-indigo-500"
                 >
                    <Send className="w-4 h-4" />
                 </Button>
              </div>
              <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-zinc-600 uppercase tracking-widest font-bold">
                 <span>⌘+Enter to send</span>
                 <span className="w-1 h-1 bg-zinc-800 rounded-full" />
                 <span>Shift+Enter for new line</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
