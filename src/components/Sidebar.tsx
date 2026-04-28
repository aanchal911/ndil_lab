import { motion } from 'motion/react';
import { FlaskConical, ShoppingBag, Users, ChevronRight, LayoutDashboard, Home, Leaf, Cpu, Globe2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export function Sidebar({ onNavigate, activeSection }: SidebarProps) {
  const navItems = [
    { name: 'Home', id: 'home', icon: Home },
    { name: 'The Labs', id: 'labs', icon: FlaskConical },
    { name: 'Kit Store', id: 'kits', icon: ShoppingBag },
    { name: 'Industry', id: 'industry', icon: Users },
    { name: 'Portfolio', id: 'gallery', icon: Globe2 },
    { name: 'Portal', id: 'portal', icon: LayoutDashboard },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-20 lg:w-64 border-r border-white/5 bg-brand-bg z-50 flex flex-col items-center lg:items-start py-8">
      <div className="px-6 mb-12 flex items-center gap-3 group cursor-pointer" onClick={() => onNavigate('home')}>
        <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center font-display font-bold text-black text-xl italic group-hover:scale-110 transition-transform">
          N
        </div>
        <div className="hidden lg:block leading-none">
          <p className="font-display font-bold text-xl tracking-tighter uppercase italic">NDIL</p>
          <p className="text-[8px] font-mono text-brand-primary uppercase tracking-[0.2em]">Nature_Derived</p>
        </div>
      </div>

      <nav className="flex-1 w-full px-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative",
              activeSection === item.id ? "bg-brand-primary/10 text-brand-primary" : "text-brand-accent/40 hover:bg-white/5 hover:text-brand-accent"
            )}
          >
            <item.icon className={cn("w-5 h-5", activeSection === item.id ? "text-brand-primary" : "group-hover:text-brand-accent")} />
            <span className="hidden lg:block font-bold text-sm uppercase tracking-widest">{item.name}</span>
            {activeSection === item.id && (
              <motion.div layoutId="active" className="absolute left-0 w-1 h-6 bg-brand-primary rounded-r-full" />
            )}
          </button>
        ))}
      </nav>

      <div className="px-4 w-full mt-auto">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-secondary to-brand-primary/20 border border-white/5 hidden lg:block overflow-hidden relative group">
           <Leaf className="absolute -bottom-4 -right-4 w-12 h-12 text-white/10 group-hover:rotate-12 transition-transform" />
           <p className="text-[9px] font-mono text-brand-accent/60 uppercase mb-1">Status</p>
           <p className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">Bio_System_Active</p>
        </div>
        <div className="mt-4 text-[9px] font-mono text-brand-accent/20 hidden lg:block px-2">
          VADODARA // 2026
        </div>
      </div>
    </aside>
  );
}
