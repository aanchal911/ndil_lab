import { motion } from 'motion/react';
import { Scene3D } from './components/Scene3D';
import { Sidebar } from './components/Sidebar';
import { Lab3DModel } from './components/Lab3DModel';
import { ChevronRight, ArrowRight, Biohazard, Cpu, Zap, Microscope, Globe2, Factory, Layers, BookOpen, GraduationCap, DollarSign, BarChart3, Lock, Plus, ShoppingBag, Leaf, Droplets } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from './lib/utils';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'labs', 'kits', 'industry', 'gallery'];
      const scrollPos = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPos >= element.offsetTop && scrollPos < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (id: string) => {
    if (id === 'portal') {
      setCurrentView('portal');
      window.scrollTo(0, 0);
      return;
    }
    setCurrentView('home');
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  if (currentView === 'portal') {
    return (
      <div className="min-h-screen bg-brand-bg text-brand-accent font-sans selection:bg-brand-primary selection:text-black">
        <Sidebar onNavigate={navigateTo} activeSection="portal" />
        <div className="pl-20 lg:pl-64 min-h-screen">
          <div className="max-w-[1200px] mx-auto p-12 space-y-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-12">
              <div>
                <div className="text-brand-primary text-[10px] font-mono mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
                  NETWORK_ESTABLISHED // NATURE_MODELS_READY
                </div>
                <h1 className="text-6xl font-display font-black italic tracking-tighter">PARTNER_PORTAL</h1>
                <p className="text-brand-accent/40 text-lg font-serif italic mt-2">Access industrial assets derived from biological systems.</p>
              </div>
              <div className="flex gap-4">
                <div className="px-6 py-2 bg-brand-surface border border-white/5 text-[10px] font-mono font-bold uppercase tracking-widest text-brand-primary">Cloud_Secure</div>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'LAB_RESOURCES', value: '18', icon: Microscope },
                { label: 'KIT_SUBSCRIPTIONS', value: '45', icon: ShoppingBag },
                { label: 'ACTIVE_PROJECTS', value: '06', icon: Zap },
              ].map((stat, i) => (
                <div key={i} className="p-8 bg-brand-surface border border-white/5 rounded-3xl relative overflow-hidden group hover:border-brand-primary/30 transition-all">
                  <stat.icon className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5 group-hover:text-brand-primary/10 transition-all duration-700" />
                  <h3 className="text-[10px] font-mono text-brand-primary mb-4 tracking-[0.2em]">{stat.label}</h3>
                  <p className="text-4xl font-display font-black italic tracking-tighter">{stat.value}</p>
                </div>
              ))}
            </div>

            <section className="bg-brand-surface border border-white/5 rounded-[2rem] p-10 overflow-hidden relative">
               <div className="absolute top-0 right-0 p-8 opacity-10">
                 <Cpu className="w-32 h-32 text-brand-primary" />
               </div>
               <h2 className="text-xl font-display font-bold mb-8 uppercase tracking-widest">Asset_Library</h2>
               <div className="grid gap-4">
                 {[
                   { name: 'biomimetic_fin_structure.stl', type: '3D Design', size: '4.2MB' },
                   { name: 'surface_tension_model.py', type: 'Computation', size: '84KB' },
                   { name: 'lab_protocol_v4.pdf', type: 'Documentation', size: '2.1MB' },
                 ].map((file) => (
                   <div key={file.name} className="flex items-center justify-between p-6 bg-brand-bg/50 border border-white/5 rounded-2xl hover:border-brand-primary/30 group cursor-pointer transition-all">
                     <div className="flex items-center gap-6">
                       <div className="w-12 h-12 bg-brand-bg rounded-xl flex items-center justify-center font-mono text-[10px] text-brand-primary border border-white/5">
                         {file.name.split('.').pop()?.toUpperCase()}
                       </div>
                       <div>
                         <p className="font-display font-bold group-hover:text-brand-primary transition-colors">{file.name}</p>
                         <p className="text-[10px] text-brand-accent/30 uppercase tracking-widest">{file.type}</p>
                       </div>
                     </div>
                     <p className="text-xs font-mono font-bold text-brand-accent/20">{file.size}</p>
                   </div>
                 ))}
               </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-transparent text-brand-accent selection:bg-brand-primary selection:text-black font-sans leaf-pattern">
      <Sidebar onNavigate={navigateTo} activeSection={activeSection} />
      
      <main className="pl-20 lg:pl-64 relative">
        <Scene3D activeSection={activeSection} />
        
        {/* Hero Section */}
        <section id="home" className="relative h-screen flex items-center px-12 border-b border-white/5 overflow-hidden">
          <div className="max-w-4xl z-20 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-4xl md:text-6xl font-display font-black italic leading-[0.8] tracking-tighter mb-10 translate-x-[-10px]">
                ENGINEERING<br/>
                <span className="text-outline italic" style={{ WebkitTextStroke: '1.5px #a3b18a' }}>INTELLIGENCE</span><br/>
                DERIVED FROM <span className="text-brand-primary">NATURE.</span>
              </h1>
              <p className="text-xl text-brand-accent/50 max-w-xl mb-12 font-serif italic leading-relaxed border-l-4 border-brand-primary pl-8">
                Nature-Derived Innovation Lab (NDIL) converts biological systems into engineering models. We bridge the gap between pure biology and industrial prototyping.
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.button 
                  whileHover={{ scale: 1.05, x: 10 }}
                  onClick={() => navigateTo('labs')} 
                  className="px-10 py-5 bg-brand-primary text-black font-black text-xs uppercase tracking-widest italic flex items-center gap-4 group rounded-full"
                >
                  Explore Labs
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Methodology */}
        <section className="py-40 px-12 relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto grid lg:grid-cols-2 gap-32 items-start relative z-10">
             <motion.div
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
             >
                <h2 className="text-[10px] font-mono text-brand-primary mb-8 tracking-[1em] uppercase">Workflow</h2>
                <h3 className="text-6xl font-display font-black italic tracking-tighter leading-none mb-12">
                  BIOLOGICAL <br/>
                  <span className="text-brand-primary opacity-40">EXTRACTION</span>
                </h3>
                <p className="text-lg text-brand-accent/40 font-serif italic leading-relaxed mb-12">
                   Converting nature’s efficiency into industrial power through four specific layers of observation, mathematics, and high-fidelity fabrication.
                </p>
                <div className="grid grid-cols-2 gap-8">
                   {[
                     { label: 'MSME_LINKED', value: '100%', icon: Factory },
                     { label: 'PILOT_READY', value: '45+', icon: Zap },
                     { label: 'CURRICULUM_NODES', value: '12', icon: BookOpen },
                     { label: 'REGIONAL_DENSITY', value: 'GUJARAT', icon: Globe2 },
                   ].map(stat => (
                     <div key={stat.label} className="space-y-1">
                        <p className="text-[10px] font-mono text-brand-accent/20 uppercase">{stat.label}</p>
                        <p className="text-xl font-display font-bold text-brand-accent">{stat.value}</p>
                     </div>
                   ))}
                </div>
             </motion.div>
             <div className="space-y-4">
               {[
                 { id: '01', title: 'Discover', desc: 'Deep-field study of natural biological systems, patterns, and physical interactions.', icon: Microscope },
                 { id: '02', title: 'Abstract', desc: 'Distilling observations into physical models and mathematical algorithms.', icon: Cpu },
                 { id: '03', title: 'Emulate', desc: 'Fabricating industrial prototypes using advanced CAD/CAM and 3D printing.', icon: Layers },
                 { id: '04', title: 'Evaluate', desc: 'Operational testing for scalability, durability, and commercial readiness.', icon: Factory },
               ].map((step, idx) => (
                 <motion.div 
                   key={step.id} 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: idx * 0.1 }}
                   whileHover={{ x: 10 }}
                   className="p-8 bg-brand-surface border border-white/5 rounded-[2rem] flex gap-8 items-center group transition-all hover:bg-brand-primary/10 border-l-4 border-l-transparent hover:border-l-brand-primary"
                 >
                   <div className="w-16 h-16 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-primary border border-white/5 group-hover:scale-110 transition-transform">
                     <step.icon className="w-6 h-6" />
                   </div>
                   <div>
                     <h4 className="text-xl font-display font-black italic tracking-tighter uppercase mb-1 text-brand-accent group-hover:text-brand-primary transition-colors">{step.title}</h4>
                     <p className="text-sm text-brand-accent/40 leading-relaxed">{step.desc}</p>
                   </div>
                 </motion.div>
               ))}
             </div>
          </div>
        </section>

        {/* Labs Section */}
        <section id="labs" className="py-40 px-12 relative overflow-hidden">
          <div className="max-w-[1200px] mx-auto relative z-10">
             <div className="mb-24 flex items-end justify-between border-b border-white/5 pb-12">
                <h2 className="text-8xl font-display font-black italic tracking-tighter leading-none">THE_LABS</h2>
                <div className="text-right hidden md:block">
                  <p className="text-xs font-mono text-brand-primary uppercase tracking-[0.4em] mb-2">Network_Status</p>
                  <p className="text-sm font-bold text-brand-accent/60 italic font-serif">Dual Infrastructure: Urban + Mobile</p>
                </div>
             </div>

             {/* Lab Context Gallery */}
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="h-[600px] rounded-[3.5rem] overflow-hidden border border-white/5 relative group"
                >
                   <img 
                     src="input_file_1.png" 
                     alt="NDIL Lab Collaboration" 
                     className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent" />
                   <div className="absolute bottom-12 left-12">
                      <div className="px-4 py-1 bg-brand-primary/20 text-brand-primary text-[10px] font-mono font-bold uppercase tracking-widest rounded-full mb-4 inline-block">Live_Observation</div>
                      <h3 className="text-4xl font-display font-black italic tracking-tighter">HUMAN_BIOLOGICAL_<br/>INTERFACE</h3>
                      <p className="text-brand-accent/40 font-serif italic mt-4 max-w-md">Our urban flagship provides a high-density collaborative environment for biological extraction and industrial synthesis.</p>
                   </div>
                </motion.div>

                <div className="grid grid-rows-2 gap-12">
                   <motion.div 
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     className="bg-brand-surface rounded-[3rem] p-12 border border-white/5 relative overflow-hidden group"
                   >
                      <div className="absolute top-0 right-0 p-12 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                         <Microscope className="w-48 h-48 text-brand-primary" />
                      </div>
                      <h4 className="text-[10px] font-mono text-brand-primary mb-6 tracking-[0.3em] uppercase">Core_Capability</h4>
                      <h3 className="text-3xl font-display font-black italic tracking-tighter mb-6">REAL-TIME_EXTRACTION</h3>
                      <p className="text-brand-accent/40 italic font-serif leading-relaxed">
                         The flagship facility is equipped with multi-spectral imaging arrays and computational nodes that translate microbial interactions into CAD-compatible splines instantly.
                      </p>
                      <div className="mt-12 flex items-center gap-6">
                         <div className="w-12 h-12 rounded-full border border-brand-primary/30 flex items-center justify-center text-brand-primary">
                            <Plus className="w-6 h-6" />
                         </div>
                         <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary">View_Protocols</span>
                      </div>
                   </motion.div>

                   <motion.div 
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: 0.1 }}
                     className="bg-brand-primary rounded-[3rem] p-12 relative overflow-hidden group cursor-pointer"
                   >
                      <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform">
                         <Factory className="w-48 h-48 text-black" />
                      </div>
                      <h4 className="text-[10px] font-mono text-black/40 mb-6 tracking-[0.3em] uppercase">Rural_Deployment</h4>
                      <h3 className="text-3xl font-display font-black italic tracking-tighter mb-6 text-black">MOBILE_FABRICATION</h3>
                      <p className="text-black/60 italic font-serif leading-relaxed">
                         Our mobile nodes bridge the gap between regional biological resources and industrial centers, bringing high-fidelity lab capabilities to the source.
                      </p>
                      <div className="mt-12">
                         <button className="px-8 py-3 bg-black text-white font-black text-[10px] uppercase tracking-widest italic rounded-full">Request_Deployment</button>
                      </div>
                   </motion.div>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-brand-surface rounded-[4rem] flex flex-col items-center overflow-hidden relative group border border-white/5 transition-all hover:border-brand-primary/40"
                >
                   <div className="w-full aspect-square relative group">
                      <Lab3DModel type="urban" />
                      <div className="absolute top-8 left-8">
                         <div className="px-4 py-1 bg-brand-primary text-black text-[10px] font-mono font-bold uppercase tracking-widest rounded-full">Primary_Node</div>
                      </div>
                   </div>
                   <div className="p-12 pt-0 w-full">
                     <h3 className="text-4xl font-display font-black italic tracking-tighter leading-none mb-6">URBAN <br/>FLAGSHIP</h3>
                     <p className="text-brand-accent/40 italic font-serif mb-8">High-fidelity conversion center in the heart of Vadodara’s industrial corridor.</p>
                     <div className="flex flex-wrap gap-3">
                        {['Observation Atrium', 'Analysis Bay', 'Prototyping Shop'].map(z => (
                          <span key={z} className="px-3 py-1 bg-white/5 text-[9px] font-bold uppercase tracking-widest text-brand-accent/40 rounded-sm">
                             {z}
                          </span>
                        ))}
                     </div>
                   </div>
                </motion.div>

                {/* Lab 2 */}
                <motion.div 
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.2 }}
                   className="bg-brand-primary rounded-[4rem] flex flex-col items-center overflow-hidden relative group transition-all"
                >
                   <div className="w-full aspect-square relative group">
                      <Lab3DModel type="mobile" />
                      <div className="absolute top-8 left-8">
                         <div className="px-4 py-1 bg-black text-white text-[10px] font-mono font-bold uppercase tracking-widest rounded-full">Deployable_Node</div>
                      </div>
                   </div>
                   <div className="p-12 pt-0 w-full">
                     <h3 className="text-4xl font-display font-black italic tracking-tighter leading-none text-black mb-6">BIOLAB <br/>ON WHEELS</h3>
                     <p className="text-black/60 italic font-serif mb-8">A decentralized, solar-powered innovation node for rural industrial deployments.</p>
                     <div className="flex flex-wrap gap-3">
                        {['Solar Pwr', 'Offline Sync', 'Local Curriculum'].map(z => (
                          <span key={z} className="px-3 py-1 bg-black/10 text-[9px] font-black uppercase tracking-widest text-black/60 rounded-sm">
                             {z}
                          </span>
                        ))}
                     </div>
                   </div>
                </motion.div>
             </div>
          </div>
        </section>

        {/* Kits Section */}
        <section id="kits" className="py-40 px-12 relative">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
               <div>
                  <h2 className="text-[10px] font-mono text-brand-primary mb-6 tracking-[0.5em] uppercase">Bak_Store</h2>
                  <h3 className="text-7xl font-display font-black italic tracking-tighter leading-none">BIOMIMICRY_KITS</h3>
               </div>
               <div className="flex gap-4">
                  <div className="px-8 py-4 bg-brand-bg border border-white/5 rounded-2xl flex flex-col items-center">
                    <p className="text-[9px] font-mono text-brand-primary mb-1 uppercase tracking-widest">Global_Orders</p>
                    <p className="text-3xl font-display font-black">1.2K</p>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {[
                 { title: 'Lotus Superhydrophobic', price: '₹12,000', cat: 'Fluid Dynamics', desc: 'Construct surface-tension models inspired by plant surfaces.' },
                 { title: 'Fibonacci Optimization', price: '₹10,000', cat: 'Mathematics', desc: 'Spatial packing algorithms derived from botanical growth ratios.' },
                 { title: 'Termite Thermal Control', price: '₹15,000', cat: 'Sustainable Architecture', desc: 'Passive cooling systems modeled on termite mound airflow.' },
               ].map((kit, i) => (
                 <div key={i} className="bg-brand-surface rounded-[2.5rem] p-10 flex flex-col group border border-white/5 hover:border-brand-primary/30 transition-all">
                    <div className="w-20 h-20 bg-brand-bg rounded-[1.5rem] flex items-center justify-center text-brand-primary mb-8 border border-white/5 group-hover:scale-110 transition-transform">
                       <ShoppingBag className="w-8 h-8" />
                    </div>
                    <p className="text-[10px] font-mono text-brand-primary uppercase tracking-[0.2em] mb-3">{kit.cat}</p>
                    <h4 className="text-3xl font-display font-black italic tracking-tighter leading-[0.9] mb-4 text-brand-accent group-hover:text-brand-primary transition-colors">{kit.title}</h4>
                    <p className="text-brand-accent/40 italic font-serif text-sm mb-8 leading-relaxed">{kit.desc}</p>
                    <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
                       <p className="text-xl font-display font-black tracking-tighter">{kit.price}</p>
                       <button className="px-6 py-3 bg-brand-primary text-black font-black text-[10px] uppercase tracking-widest italic rounded-full h-10 flex items-center">Order_Now</button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Industry Integration Illustration */}
        <section className="py-40 px-12 border-t border-white/5">
           <div className="max-w-[1200px] mx-auto">
              <div className="grid lg:grid-cols-2 gap-24 items-center">
                 <motion.div
                   initial={{ opacity: 0, x: -30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                 >
                    <h2 className="text-[10px] font-mono text-brand-primary mb-8 tracking-[1em] uppercase">Integration</h2>
                    <h3 className="text-6xl font-display font-black italic tracking-tighter leading-none mb-10">FROM_LAB_TO <br/>FACTORY_FLOOR</h3>
                    <p className="text-xl text-brand-accent/60 font-serif italic mb-8 leading-relaxed">
                       Our abstractions are built for industrial scale. We don't just study nature; we provide the architectural blueprint for the next generation of biomorphic manufacturing infrastructure.
                    </p>
                    <div className="space-y-6">
                       {[
                         { title: 'Modular Systems', desc: 'Plug-and-play biological nodes for existing production lines.' },
                         { title: 'Smart Materials', desc: 'Self-repairing and adaptive surfaces derived from fungal networks.' },
                         { title: 'Low-Energy Flow', desc: 'Fluid dynamics modeling based on avian coronary systems.' }
                       ].map((item, idx) => (
                         <div key={idx} className="flex gap-6 group">
                            <div className="w-1 h-32 bg-brand-primary/20 group-hover:bg-brand-primary transition-colors" />
                            <div>
                               <h4 className="text-xs font-black uppercase tracking-widest mb-2">{item.title}</h4>
                               <p className="text-brand-accent/40 italic font-serif text-sm">{item.desc}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                 </motion.div>
                 <motion.div
                   initial={{ opacity: 0, x: 30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   className="relative"
                 >
                    <div className="rounded-[4rem] overflow-hidden border border-white/5 shadow-2xl relative z-10">
                       <img 
                          src="input_file_0.png" 
                          alt="Industry Integration Map" 
                          className="w-full h-auto grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700" 
                       />
                    </div>
                    <div className="absolute -inset-10 bg-brand-primary/5 blur-[100px] -z-10" />
                 </motion.div>
              </div>
           </div>
        </section>

        {/* Footer */}
        <footer className="py-24 px-12 border-t border-white/5 bg-brand-bg">
           <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
              <div className="lg:col-span-12 border-b border-white/5 pb-20 mb-12 flex flex-col md:flex-row justify-between gap-12">
                 <div className="space-y-6">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-brand-primary flex items-center justify-center font-display font-black italic text-black text-xl rounded-xl">N</div>
                       <div>
                          <span className="font-display font-black italic text-3xl uppercase tracking-tighter leading-none">NDIL</span>
                          <p className="text-[10px] font-mono text-brand-primary mt-1 uppercase tracking-[0.4em]">Nature_Engineered</p>
                       </div>
                    </div>
                    <p className="text-brand-accent/30 text-sm italic font-serif leading-relaxed max-w-sm">
                       Converting biological systems into engineering models. Training the next generation in high-fidelity prototyping and industrial systems thinking.
                    </p>
                 </div>
                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
                    <div className="space-y-6">
                       <h5 className="text-[10px] font-mono text-brand-primary tracking-[0.3em] uppercase">Innovation</h5>
                       <ul className="space-y-3 text-xs font-bold uppercase tracking-widest text-brand-accent/40">
                          <li className="hover:text-brand-accent cursor-pointer transition-colors">Urban Lab</li>
                          <li className="hover:text-brand-accent cursor-pointer transition-colors">Mobile Nodes</li>
                          <li className="hover:text-brand-accent cursor-pointer transition-colors">BAK Store</li>
                       </ul>
                    </div>
                    <div className="space-y-6">
                       <h5 className="text-[10px] font-mono text-brand-primary tracking-[0.3em] uppercase">Partners</h5>
                       <ul className="space-y-3 text-xs font-bold uppercase tracking-widest text-brand-accent/40">
                          <li className="hover:text-brand-accent cursor-pointer transition-colors">MSME Links</li>
                          <li className="hover:text-brand-accent cursor-pointer transition-colors">CSR Fund</li>
                          <li className="hover:text-brand-accent cursor-pointer transition-colors">Digital Portal</li>
                       </ul>
                    </div>
                 </div>
              </div>
              <div className="lg:col-span-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-mono text-brand-accent/20 uppercase tracking-[0.5em]">
                 <p>© 2026 NDIL INNOVATION LAB // BEYOND_STEM</p>
                 <div className="flex gap-12">
                    <p>LAT: 22.3072° N</p>
                    <p>LONG: 73.1812° E</p>
                 </div>
                 <p>DEVICES_READY_0xFF91</p>
              </div>
           </div>
        </footer>
      </main>
    </div>
  );
}
