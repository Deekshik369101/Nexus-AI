import { 
  Sparkles, 
  TrendingUp, 
  Clock, 
  FileText, 
  MessageSquare, 
  CheckCircle2, 
  Plus,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { Button, Card } from '../components/ui/Base';
import { useAuth } from '../context';
import { cn } from '../utils';

export default function DashboardHome() {
  const { user } = useAuth();

  const stats = [
    { label: 'Total Notes', value: '128', icon: FileText, color: 'text-blue-400' },
    { label: 'AI Chats', value: '42', icon: MessageSquare, color: 'text-purple-400' },
    { label: 'Tasks Done', value: '85%', icon: CheckCircle2, color: 'text-emerald-400' },
  ];

  const recentActivity = [
    { type: 'note', title: 'Q2 Strategy Outline', time: '2 hours ago' },
    { type: 'chat', title: 'Explaining Quantum Computing', time: '5 hours ago' },
    { type: 'file', title: 'financial_report_2024.pdf', time: 'Yesterday' },
  ];

  return (
    <div className="space-y-10 max-w-6xl">
      <header className="space-y-2">
         <motion.h2 
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="text-3xl font-bold tracking-tight"
          >
           Good morning, {user?.name}
         </motion.h2>
         <p className="text-zinc-500">Here's what's happening in your workspace today.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="flex items-center gap-4 group cursor-default hover:border-zinc-700 transition-colors" glow>
              <div className={`p-3 rounded-lg bg-zinc-800/50 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                 <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest">{stat.label}</p>
                 <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" /> Recent Activity
              </h3>
              <Button variant="ghost" size="sm">View All</Button>
           </div>
           
           <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                >
                  <Card className="hover:bg-zinc-800/40 cursor-pointer flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                          {activity.type === 'note' && <FileText className="w-4 h-4 text-blue-400" />}
                          {activity.type === 'chat' && <MessageSquare className="w-4 h-4 text-purple-400" />}
                          {activity.type === 'file' && <Sparkles className="w-4 h-4 text-amber-400" />}
                       </div>
                       <div>
                          <p className="text-sm font-medium">{activity.title}</p>
                          <p className="text-xs text-zinc-500">{activity.time}</p>
                       </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                  </Card>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Sidebar Mini-panel */}
        <div className="space-y-6">
           <Card className="bg-indigo-600/10 border-indigo-500/20 p-6 space-y-4">
              <div className="flex items-center gap-3">
                 <Sparkles className="w-6 h-6 text-indigo-400" />
                 <h3 className="font-semibold text-indigo-100">AI Summary</h3>
              </div>
              <p className="text-sm text-indigo-200/70 leading-relaxed">
                You have 3 research papers to review today. Your meeting notes from yesterday's sync have been summarized and tagged.
              </p>
              <Button className="w-full bg-indigo-500 hover:bg-indigo-600 text-white border-none">
                Start AI Search
              </Button>
           </Card>

           <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Upcoming Tasks</h3>
              <div className="space-y-3">
                 {[
                   { title: 'Revise UI Mockups', priority: 'High' },
                   { title: 'Update dependencies', priority: 'Low' },
                 ].map((task) => (
                   <div key={task.title} className="flex items-center justify-between p-3 rounded-lg border border-zinc-800 bg-zinc-900/40">
                      <span className="text-sm">{task.title}</span>
                      <span className={cn(
                        "tag",
                        task.priority === 'High' ? "text-rose-400 bg-rose-500/10 border border-rose-500/20" : "text-zinc-500 bg-zinc-800"
                      )}>
                        {task.priority}
                      </span>
                   </div>
                 ))}
                 <Button variant="secondary" className="w-full text-xs py-2">
                    <Plus className="w-3 h-3 mr-2" /> Add Task
                 </Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
