import { 
  User, 
  Shield, 
  Bell, 
  Cpu, 
  CreditCard,
  ChevronRight,
  Sparkles,
  Github,
  Twitter,
  Globe
} from 'lucide-react';
import { motion } from 'motion/react';
import { Button, Card, Input } from '../components/ui/Base';
import { useAuth } from '../context';

export default function SettingsPage() {
  const { user } = useAuth();

  const sections = [
    { title: 'Profile', icon: User, items: ['Public Portfolio', 'Email Address', 'Profile Picture'] },
    { title: 'Security', icon: Shield, items: ['Password', 'Two-factor Auth', 'Connected Apps'] },
    { title: 'Notifications', icon: Bell, items: ['Desktop Alerts', 'Email Summary', 'Push Notifications'] },
    { title: 'AI Configuration', icon: Cpu, items: ['Default Model (Gemini 1.5 Pro)', 'Tone of Voice', 'Knowledge Base Sync'] },
    { title: 'Subscription', icon: CreditCard, items: ['Manage Plan (Pro)', 'Billing History'] },
  ];

  return (
    <div className="max-w-4xl space-y-10">
      <header className="space-y-1">
         <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
         <p className="text-zinc-500">Manage your account preferences and integrations.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
         {/* Navigation Rail */}
         <nav className="space-y-1">
            {sections.map((s) => (
              <button key={s.title} className="w-full flex items-center gap-3 p-2.5 rounded-lg text-sm text-zinc-400 hover:bg-zinc-900 hover:text-white transition-all">
                <s.icon className="w-4 h-4" />
                <span>{s.title}</span>
              </button>
            ))}
         </nav>

         {/* Content Area */}
         <div className="md:col-span-3 space-y-8">
            <Card className="p-8 space-y-8">
               <div className="space-y-6">
                  <div className="flex items-center gap-6 pb-6 border-b border-zinc-800">
                     <img src={user?.avatar} alt="Avatar" className="w-20 h-20 rounded-2xl bg-zinc-800 shadow-xl border border-zinc-700" />
                     <div className="space-y-2">
                        <h3 className="text-lg font-semibold">Profile Photo</h3>
                        <div className="flex gap-2">
                           <Button size="sm">Update Photo</Button>
                           <Button variant="secondary" size="sm">Remove</Button>
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <Input label="Display Name" defaultValue={user?.name} />
                     <Input label="Email address" defaultValue={user?.email} />
                  </div>

                  <div className="space-y-2">
                     <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Bio</label>
                     <textarea 
                       className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg p-3 text-sm focus:ring-1 focus:ring-indigo-500 outline-none min-h-[100px]"
                       placeholder="Tell us a little about yourself..."
                       defaultValue="Product Designer & Researcher exploring the intersections of AI and human productivity."
                     />
                  </div>
               </div>

               <div className="flex items-center justify-end gap-3 pt-6 border-t border-zinc-800">
                  <Button variant="ghost">Cancel</Button>
                  <Button>Save Changes</Button>
               </div>
            </Card>

            <div className="space-y-4">
               <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500">Connected Accounts</h3>
               <div className="space-y-3">
                  {[
                    { name: 'GitHub', icon: Github, connected: true, user: 'deekshik-gowda' },
                    { name: 'Twitter', icon: Twitter, connected: false },
                  ].map((platform) => (
                    <Card key={platform.name} className="flex items-center justify-between group">
                       <div className="flex items-center gap-3">
                          <platform.icon className="w-5 h-5 text-zinc-400 group-hover:text-indigo-400 transition-colors" />
                          <span className="text-sm font-medium">{platform.name}</span>
                       </div>
                       {platform.connected ? (
                         <div className="flex items-center gap-4">
                            <span className="text-xs text-zinc-500">@{platform.user}</span>
                            <Button variant="ghost" size="sm" className="text-rose-400 hover:text-rose-300">Disconnect</Button>
                         </div>
                       ) : (
                         <Button variant="secondary" size="sm">Connect</Button>
                       )}
                    </Card>
                  ))}
               </div>
            </div>

            <Card className="bg-rose-500/5 border-rose-500/20 p-8 space-y-4">
               <div className="space-y-1">
                  <h3 className="font-semibold text-rose-100">Danger Zone</h3>
                  <p className="text-sm text-rose-200/50">Once you delete your workspace, there is no going back. Please be certain.</p>
               </div>
               <Button variant="danger" size="sm">Delete Workspace</Button>
            </Card>
         </div>
      </div>
    </div>
  );
}
