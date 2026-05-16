import { useState } from 'react';
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  FileText, 
  Clock, 
  Star,
  Sparkles,
  Save,
  Share2,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button, Card, Input } from '../components/ui/Base';
import { cn, formatDate } from '../utils';

export default function NotesPage() {
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>('1');
  const [notes] = useState([
    { id: '1', title: 'Product Roadmap 2025', content: '# Product Roadmap\n\n- Phase 1: AI Core Integration\n- Phase 2: Collaborative Workspaces\n- Phase 3: Mobile App Launch', updatedAt: new Date().toISOString() },
    { id: '2', title: 'Meeting Notes: Q1 Sync', content: 'Discussed budget and hiring plan.', updatedAt: new Date().toISOString() },
    { id: '3', title: 'Research: Vector DBs', content: 'Exploring Pinecone vs Milvus for our search infra.', updatedAt: new Date().toISOString() },
  ]);

  const selectedNote = notes.find(n => n.id === selectedNoteId);

  return (
    <div className="h-[calc(100vh-140px)] -mx-6 -my-6 flex">
      {/* Sidebar - List */}
      <div className="w-80 border-r border-zinc-800 flex flex-col bg-zinc-900/20">
        <div className="p-4 space-y-4">
           <div className="flex items-center justify-between">
              <h2 className="font-semibold px-2">Folders</h2>
              <Button size="icon" variant="ghost">
                <Plus className="w-4 h-4" />
              </Button>
           </div>
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input 
                placeholder="Search notes..." 
                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-lg py-1.5 pl-9 pr-3 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
              />
           </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 space-y-1">
           {notes.map((note) => (
             <button
               key={note.id}
               onClick={() => setSelectedNoteId(note.id)}
               className={cn(
                 "w-full text-left p-3 rounded-lg transition-all group relative",
                 selectedNoteId === note.id ? "bg-zinc-800 text-white" : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
               )}
             >
               <h3 className="text-sm font-medium truncate mb-1">{note.title}</h3>
               <div className="flex items-center gap-2 text-[10px]">
                  <Clock className="w-3 h-3" /> {formatDate(note.updatedAt)}
               </div>
               <div className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Star className="w-3.5 h-3.5 hover:text-amber-400" />
               </div>
             </button>
           ))}
        </div>
      </div>

      {/* Editor Main */}
      <div className="flex-1 flex flex-col bg-[#09090b]">
        <AnimatePresence mode="wait">
          {selectedNoteId ? (
            <motion.div 
              key={selectedNoteId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex-1 flex flex-col"
            >
              <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-8">
                 <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                       <FileText className="w-3 h-3" />
                       <span>Workspace</span>
                       <span>/</span>
                       <span className="text-zinc-100">{selectedNote?.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="tag">Strategy</span>
                       <span className="tag">Draft</span>
                    </div>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 mr-4">
                       <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                       Autosaved
                    </div>
                    <Button variant="ghost" size="icon">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Share2 className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="w-4 h-4 text-rose-500/70" />
                    </Button>
                 </div>
              </div>

              <div className="flex-1 overflow-y-auto px-8 md:px-20 py-12 scroll-smooth">
                <div className="max-w-3xl mx-auto space-y-8">
                   <textarea
                     className="w-full bg-transparent border-none outline-none text-4xl font-bold placeholder:text-zinc-800 resize-none h-auto"
                     value={selectedNote?.title}
                     placeholder="Page Title"
                     rows={1}
                     style={{ height: 'auto' }}
                   />
                   
                   <textarea
                     className="w-full bg-transparent border-none outline-none text-lg text-zinc-300 placeholder:text-zinc-800 resize-none min-h-[500px] leading-relaxed"
                     value={selectedNote?.content}
                     placeholder="Start typing or use AI to draft..."
                   />
                </div>
              </div>

              {/* Floating Toolbar */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-1 glass p-1.5 rounded-2xl shadow-2xl">
                 <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-zinc-800/80">B</Button>
                 <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-zinc-800/80 italic font-serif">I</Button>
                 <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-zinc-800/80 underline font-serif">U</Button>
                 <div className="w-px h-4 bg-zinc-800 mx-1" />
                 <Button variant="ghost" size="sm" className="h-8 text-[10px] gap-2">
                    <Sparkles className="w-3 w-3 text-indigo-400" /> Ask AI
                 </Button>
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-600 gap-4">
               <FileText className="w-16 h-16 opacity-10" />
               <p>Select a note or create a new one</p>
               <Button variant="secondary" size="sm">
                  <Plus className="w-4 h-4 mr-2" /> New Note
               </Button>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
