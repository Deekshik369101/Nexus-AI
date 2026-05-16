import { useState } from 'react';
import { 
  Plus, 
  MoreHorizontal, 
  Clock, 
  AlertCircle, 
  Calendar,
  ChevronRight,
  GripVertical
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button, Card } from '../components/ui/Base';
import { cn } from '../utils';

type Priority = 'low' | 'medium' | 'high';
type Status = 'todo' | 'in-progress' | 'completed';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  dueDate: string;
}

export default function TasksPage() {
  const [tasks] = useState<Task[]>([
    { id: '1', title: 'Implement Auth Flow', description: 'Setup Firebase Auth with Google Provider', priority: 'high', status: 'in-progress', dueDate: '2024-05-20' },
    { id: '2', title: 'Design Component Library', description: 'Create reusable UI patterns with Tailwind', priority: 'medium', status: 'todo', dueDate: '2024-05-25' },
    { id: '3', title: 'AI Integration Tests', description: 'Run benchmarks on Gemini vs GPT-4', priority: 'low', status: 'completed', dueDate: '2024-05-15' },
    { id: '4', title: 'Write Documentation', description: 'Technical docs for the new API endpoints', priority: 'medium', status: 'todo', dueDate: '2024-06-01' },
  ]);

  const columns: { status: Status; label: string; color: string }[] = [
    { status: 'todo', label: 'To Do', color: 'bg-zinc-500' },
    { status: 'in-progress', label: 'In Progress', color: 'bg-indigo-500' },
    { status: 'completed', label: 'Completed', color: 'bg-emerald-500' },
  ];

  return (
    <div className="h-[calc(100vh-140px)] -mx-6 -my-6 flex flex-col p-6 space-y-8 overflow-hidden">
      <header className="flex items-center justify-between">
         <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight">Project Board</h2>
            <p className="text-zinc-500 text-sm">Manage tasks and track progress effectively.</p>
         </div>
         <Button className="gap-2">
            <Plus className="w-4 h-4" /> New Task
         </Button>
      </header>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
         {columns.map((column) => (
           <div key={column.status} className="w-[350px] shrink-0 flex flex-col gap-4">
              <div className="flex items-center justify-between px-2">
                 <div className="flex items-center gap-3">
                    <div className={cn("w-2 h-2 rounded-full", column.color)} />
                    <h3 className="font-semibold text-zinc-100">{column.label}</h3>
                    <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full">
                       {tasks.filter(t => t.status === column.status).length}
                    </span>
                 </div>
                 <button className="text-zinc-500 hover:text-zinc-300 transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                 </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
                 {tasks.filter(t => t.status === column.status).map((task) => (
                   <motion.div
                     key={task.id}
                     layoutId={task.id}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                   >
                     <Card className="p-4 space-y-4 group hover:border-zinc-700 transition-all cursor-grab active:cursor-grabbing">
                        <div className="flex items-start justify-between gap-3">
                           <h4 className="text-sm font-medium leading-relaxed group-hover:text-indigo-400 transition-colors">
                             {task.title}
                           </h4>
                           <GripVertical className="w-4 h-4 text-zinc-700 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-xs text-zinc-500 line-clamp-2">{task.description}</p>
                        
                        <div className="flex items-center justify-between pt-2">
                           <div className="flex items-center gap-3">
                              <div className={cn(
                                "flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold",
                                task.priority === 'high' ? "text-rose-400" : task.priority === 'medium' ? "text-amber-400" : "text-blue-400"
                              )}>
                                 <AlertCircle className="w-3 h-3" />
                                 {task.priority}
                              </div>
                              <div className="flex items-center gap-1 text-[10px] text-zinc-500 uppercase tracking-wider">
                                 <Calendar className="w-3 h-3" />
                                 {task.dueDate}
                              </div>
                           </div>
                           <div className="flex -space-x-2">
                              {[1, 2].map((i) => (
                                <img 
                                  key={i} 
                                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + task.id}`} 
                                  className="w-6 h-6 rounded-full border-2 border-zinc-900 bg-zinc-800" 
                                  alt="avatar"
                                />
                              ))}
                           </div>
                        </div>
                     </Card>
                   </motion.div>
                 ))}
                 
                 <button className="w-full py-3 rounded-xl border border-dashed border-zinc-800 text-zinc-500 text-sm flex items-center justify-center gap-2 hover:bg-zinc-900/40 hover:border-zinc-700 transition-all group">
                    <Plus className="w-4 h-4 group-hover:text-indigo-400" />
                    <span>Add Task</span>
                 </button>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
