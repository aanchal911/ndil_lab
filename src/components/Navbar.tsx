import { motion } from 'motion/react';
import { Menu, X, ChevronRight, FlaskConical, Truck, ShoppingBag, Users, LayoutDashboard } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/src/lib/utils';

export function Navbar({ onNavigate }: { onNavigate: (section: string) => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Labs', id: 'labs', icon: FlaskConical },
    { name: 'Kits', id: 'kits', icon: ShoppingBag },
    { name: 'Industry', id: 'industry', icon: Users },
    { name: 'Gallery', id: 'gallery', icon: ChevronRight },
    { name: 'Portal', id: 'portal', icon: LayoutDashboard },
  ];

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500 px-8 py-0",
      isScrolled ? "bg-brand-bg/90 backdrop-blur-md border-b border-white/10" : "bg-transparent h-20"
    )}>
      <div className="max-w-[1440px] h-16 mx-auto flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onNavigate('home')}
        >
          <div className="w-8 h-8 bg-brand-primary rounded-sm flex items-center justify-center font-display font-bold text-black text-xs italic">
            NDIL
          </div>
          <span className="font-display font-bold text-sm tracking-tighter uppercase hidden sm:block">
            Nature-Derived <span className="text-brand-primary">Innovation</span> Lab
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, idx) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => onNavigate(item.id)}
              className="text-[11px] uppercase tracking-[0.2em] font-semibold text-white/60 hover:text-brand-primary transition-all relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all group-hover:w-full"></span>
            </motion.button>
          ))}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-brand-primary text-black font-black text-[10px] uppercase tracking-widest italic"
          >
            PITCH_PORTAL
          </motion.button>
        </div>

        {/* Mobile Menu Trigger */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden absolute top-full left-0 w-full bg-brand-bg/95 backdrop-blur-2xl border-b border-white/10 py-12 px-8 flex flex-col gap-8"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className="text-4xl font-display font-black italic text-left hover:text-brand-primary transition-colors tracking-tighter flex items-center justify-between group"
            >
              {item.name.toUpperCase()}
              <ChevronRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
