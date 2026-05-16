import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Github } from 'lucide-react';
import { Button, Input, Card } from '../components/ui/Base';
import { useAuth } from '../context';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { user, login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
  };

  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm z-10"
      >
        <div className="flex flex-col items-center gap-2 mb-8 text-center">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome to Nexus</h1>
          <p className="text-zinc-500 text-sm">Your AI-powered productivity hub</p>
        </div>

        <Card className="p-8 space-y-6 bg-zinc-900/60 shadow-xl border-zinc-800/80">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="text"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Password</label>
                <a href="#" className="text-xs text-indigo-400 hover:text-indigo-300">Forgot?</a>
              </div>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-3 pt-2">
              <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                Sign In <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button 
                type="button" 
                variant="secondary" 
                className="w-full border-indigo-500/30 bg-indigo-500/5 text-indigo-300 hover:bg-indigo-500/10" 
                size="lg"
                onClick={() => login('guest@nexus.ai')}
                disabled={isLoading}
              >
                Sign in as Guest
              </Button>
            </div>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-900 px-2 text-zinc-500">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <Button variant="secondary" className="w-full py-2.5">
               <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                 <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.896 4.14-1.236 1.236-3.156 2.58-6.196 2.58-4.944 0-8.796-4.004-8.796-8.91s3.852-8.91 8.796-8.91c2.664 0 4.608 1.056 6.048 2.4l2.304-2.304C18.42 1.152 15.66 0 12.48 0 5.616 0 0 5.616 0 12.5s5.616 12.5 12.48 12.5c3.708 0 6.504-1.212 8.712-3.516 2.22-2.22 2.928-5.328 2.928-7.788 0-.756-.06-1.488-.18-2.184H12.48z"/>
               </svg>
               Google
             </Button>
             <Button variant="secondary" className="w-full py-2.5">
               <Github className="w-4 h-4 mr-2" />
               GitHub
             </Button>
          </div>
        </Card>

        <p className="mt-8 text-center text-sm text-zinc-500">
          Don't have an account?{' '}
          <a href="#" className="font-medium text-indigo-400 hover:text-indigo-300">
            Create an account
          </a>
        </p>
      </motion.div>
    </div>
  );
}
