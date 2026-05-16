import { ReactNode, useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Files, 
  CheckSquare, 
  Settings, 
  Search, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  Plus,
  PanelLeftOpen,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../utils';
import { useAuth, useWorkspace } from '../context';
import { Button } from '../components/ui/Base';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const { activeWorkspace } = useWorkspace();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close sidebar on navigation on mobile
  useEffect(() => {
    if (isMobile) setIsSidebarOpen(false);
  }, [location.pathname, isMobile]);

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: FileText, label: 'Notes', path: '/notes' },
    { icon: MessageSquare, label: 'AI Chats', path: '/chats' },
    { icon: Files, label: 'Files', path: '/files' },
    { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
  ];

  return (
    <div className="flex h-screen bg-[#09090b] overflow-hidden text-zinc-100">
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isMobile && isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          width: isMobile ? (isSidebarOpen ? 280 : 0) : (isSidebarOpen ? 260 : 72),
          x: isMobile && !isSidebarOpen ? -280 : 0
        }}
        className={cn(
          "fixed md:relative inset-y-0 left-0 z-50 flex flex-col border-r border-zinc-800 bg-[#09090b] shrink-0",
          isMobile && "shadow-2xl shadow-black"
        )}
      >
        <div className="p-4 border-b border-zinc-800/50">
          <div className={cn("flex items-center gap-3", !isSidebarOpen && !isMobile && "justify-center")}>
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0 font-bold">
              {activeWorkspace?.icon}
            </div>
            {(isSidebarOpen || isMobile) && (
              <div className="flex-1 min-w-0">
                <h2 className="text-sm font-semibold truncate">{activeWorkspace?.name}</h2>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-medium">Pro Plan</p>
              </div>
            )}
          </div>
        </div>

        <div className="px-3 py-2">
           <button 
             onClick={() => setIsSearchOpen(true)}
             className={cn(
               "flex items-center gap-3 w-full p-2 rounded-lg text-zinc-400 hover:bg-zinc-800 transition-colors group",
               !isSidebarOpen && !isMobile && "justify-center"
             )}
           >
             <Search className="w-5 h-5 shrink-0" />
             {(isSidebarOpen || isMobile) && <span className="text-sm group-hover:text-zinc-200">Search...</span>}
             {(isSidebarOpen || isMobile) && <span className="ml-auto text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700 text-zinc-500 uppercase">⌘K</span>}
           </button>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 p-2 rounded-lg transition-all group",
                isActive ? "bg-indigo-600/10 text-indigo-400" : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200",
                !isSidebarOpen && !isMobile && "justify-center"
              )}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              {(isSidebarOpen || isMobile) && <span className="text-sm font-medium">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto p-3 space-y-1 border-t border-zinc-800/50">
          <NavLink
            to="/settings"
            className={({ isActive }) => cn(
              "flex items-center gap-3 p-2 rounded-lg transition-all group",
              isActive ? "bg-indigo-600/10 text-indigo-400" : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200",
              !isSidebarOpen && !isMobile && "justify-center"
            )}
          >
            <Settings className="w-5 h-5 shrink-0" />
            {(isSidebarOpen || isMobile) && <span className="text-sm font-medium">Settings</span>}
          </NavLink>
          
          <button
            onClick={logout}
            className={cn(
              "flex items-center gap-3 w-full p-2 rounded-lg text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400 transition-all",
              !isSidebarOpen && !isMobile && "justify-center"
            )}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {(isSidebarOpen || isMobile) && <span className="text-sm font-medium">Logout</span>}
          </button>

          {(isSidebarOpen || isMobile) && (
             <div className="flex items-center gap-3 p-2 mt-4">
                <img src={user?.avatar} alt="Avatar" className="w-8 h-8 rounded-full bg-zinc-800" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user?.name}</p>
                  <p className="text-xs text-zinc-500 truncate">{user?.email}</p>
                </div>
             </div>
          )}
        </div>

        {!isMobile && (
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            {isSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        )}
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative bg-[#09090b]">
        <header className="h-14 border-b border-zinc-800 flex items-center justify-between px-4 md:px-6 bg-[#09090b] shrink-0">
           <div className="flex items-center gap-4">
              {isMobile && (
                <button 
                  onClick={() => setIsSidebarOpen(true)}
                  className="p-2 -ml-2 text-zinc-400 hover:text-white"
                >
                  <PanelLeftOpen className="w-5 h-5" />
                </button>
              )}
              <h1 className="text-lg font-semibold capitalize truncate">
                {location.pathname === '/' ? 'Dashboard' : location.pathname.split('/')[1]}
              </h1>
           </div>
           
           <div className="flex items-center gap-3">
              <Button variant="secondary" size="sm" className="hidden sm:flex gap-2">
                <Plus className="w-4 h-4" /> New Project
              </Button>
           </div>
        </header>
        
        <div className="flex-1 overflow-y-auto bg-[#09090b] p-4 md:p-6 pb-20">
          {children}
        </div>
      </main>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-4 border-b border-zinc-800 flex items-center gap-3">
                <Search className="w-5 h-5 text-zinc-500" />
                <input 
                  autoFocus
                  placeholder="Search anything..."
                  className="flex-1 bg-transparent border-none outline-none text-lg text-zinc-100 placeholder:text-zinc-600"
                />
                <kbd className="hidden sm:block text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700 text-zinc-500 uppercase font-sans">ESC</kbd>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Recent</h3>
                  <div className="space-y-1">
                    {['Product Roadmap', 'Deep Learning Notes', 'Meeting with AI Team'].map((item) => (
                      <div key={item} className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800 cursor-pointer transition-colors group">
                        <div className="p-2 rounded-lg bg-zinc-800 group-hover:bg-zinc-700">
                          <FileText className="w-4 h-4 text-zinc-400 group-hover:text-indigo-400" />
                        </div>
                        <span className="text-sm font-medium">{item}</span>
                        <Sparkles className="ml-auto w-3.5 h-3.5 text-zinc-700 group-hover:text-amber-500/50" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
