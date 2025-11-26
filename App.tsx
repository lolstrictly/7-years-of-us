import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Heart, Sparkles, ChevronDown, Music, Flower, Star, Flame } from 'lucide-react';
import FloatingHearts from './components/FloatingHearts';
import MusicPlayer from './components/MusicPlayer';
import Polaroid from './components/Polaroid';
import { MEMORIES, LETTER_CONTENT, ANNIVERSARY_DATE, SEVEN_VOWS } from './constants';

declare global {
  interface Window {
    confetti: any;
  }
}

const App: React.FC = () => {
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [daysCount, setDaysCount] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  // Refs for scroll
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Calculate days together
  useEffect(() => {
    const start = new Date(ANNIVERSARY_DATE).getTime();
    const now = new Date().getTime();
    const diff = now - start;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    setDaysCount(days);
  }, []);

  // Hero Background Slideshow
  useEffect(() => {
    if (!isGiftOpen) return;
    const interval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % MEMORIES.filter(m => m.type === 'image').length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isGiftOpen]);

  const handleOpenGift = () => {
    setIsGiftOpen(true);
    // Trigger "Flower Shower" Confetti
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    
    // Marigold colors
    const colors = ['#F1C40F', '#D35400', '#C0392B']; 

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      window.confetti({ 
        particleCount, 
        spread: 100, 
        origin: { y: 0.6 },
        colors: colors,
        shapes: ['circle'], 
        scalar: 1.2
      });
    }, 250);
  };

  const heroImages = MEMORIES.filter(m => m.type === 'image');

  // Entrance Screen: The "Shagun" Envelope
  if (!isGiftOpen) {
    return (
      <div className="h-screen w-full bg-maroon-900 flex items-center justify-center flex-col relative overflow-hidden">
        {/* Mandala BG Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')]"></div>
        <FloatingHearts />
        
        <motion.div
          initial={{ scale: 0, rotate: 10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="z-10 cursor-pointer group relative"
          onClick={handleOpenGift}
        >
             {/* The Envelope */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
               className="w-80 h-52 bg-gradient-to-br from-red-600 to-maroon-800 rounded-lg shadow-2xl border-4 border-gold-500 relative flex items-center justify-center overflow-hidden"
             >
                {/* Envelope Flap design */}
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent border-t-[140px] border-t-gold-500 opacity-20"></div>
                
                {/* Center Seal */}
                <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center shadow-lg border-2 border-yellow-200 group-hover:scale-110 transition-transform duration-300">
                    <span className="font-heading text-maroon-900 text-2xl font-bold">7</span>
                </div>

                <div className="absolute bottom-4 text-gold-300 font-heading tracking-widest text-sm">OPEN SHAGUN</div>
             </motion.div>
             
             {/* Glow behind envelope */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/20 blur-3xl -z-10 rounded-full animate-pulse"></div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative" ref={containerRef}>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-300 via-red-500 to-gold-300 origin-left z-50"
        style={{ scaleX }}
      />
      
      <MusicPlayer />
      <FloatingHearts />

      {/* HERO SECTION: BOLLYWOOD STYLE */}
      <section className="h-screen relative overflow-hidden flex items-center justify-center bg-maroon-900">
        <div className="absolute inset-0 z-0 opacity-60">
          {heroImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: index === activeImageIndex ? 1 : 0 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 w-full h-full"
            >
              <img src={img.url} className="w-full h-full object-cover scale-110" alt="Background" />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-900 via-maroon-900/50 to-transparent"></div>
            </motion.div>
          ))}
        </div>

        <div className="z-10 text-center px-4 max-w-5xl mx-auto relative">
          {/* Decorative Top Border */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent mb-8"></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-gold-300 font-heading text-xl md:text-2xl tracking-[0.2em] uppercase mb-4 shadow-black drop-shadow-md">
              Starring Us In
            </h2>
            <h1 className="font-heading text-6xl md:text-9xl text-cream mb-2 drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] leading-none">
              7 YEARS
            </h1>
            <p className="font-script text-4xl md:text-6xl text-gold-400 mb-10 drop-shadow-md">
              Of Nautanki & Pyar
            </p>

            {/* Stats Bar */}
            <div className="inline-flex flex-wrap justify-center gap-4 md:gap-12 text-cream font-body border-t border-b border-gold-500/50 py-6 px-10 bg-maroon-900/40 backdrop-blur-sm rounded-lg">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-gold-400">{daysCount}</span>
                <span className="text-xs uppercase tracking-widest opacity-80">Days</span>
              </div>
              <div className="w-px h-10 bg-gold-500/30 hidden md:block"></div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-gold-400">∞</span>
                <span className="text-xs uppercase tracking-widest opacity-80">Drama</span>
              </div>
              <div className="w-px h-10 bg-gold-500/30 hidden md:block"></div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-gold-400">1</span>
                <span className="text-xs uppercase tracking-widest opacity-80">Jaan</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold-400"
        >
          <ChevronDown size={48} strokeWidth={1} />
        </motion.div>
      </section>

      {/* INTRO QUOTE */}
      <section className="py-20 bg-cream relative overflow-hidden border-b-8 border-double border-maroon-900">
        <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-gold-500 rounded-tl-3xl opacity-50 m-4"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-gold-500 rounded-br-3xl opacity-50 m-4"></div>
        
        <div className="max-w-3xl mx-auto text-center px-6 relative z-10">
          <Star className="w-12 h-12 text-gold-600 mx-auto mb-6 animate-spin-slow" />
          <p className="font-heading text-3xl md:text-5xl text-maroon-900 leading-snug">
            "Tum ho toh gata hai dil,<br/> tum nahi toh... bas bore hota hai dil."
          </p>
          <div className="flex justify-center items-center gap-4 mt-8">
             <div className="h-px w-12 bg-maroon-800"></div>
             <Heart className="w-6 h-6 text-maroon-600 fill-current" />
             <div className="h-px w-12 bg-maroon-800"></div>
          </div>
        </div>
      </section>

      {/* SAAT VACHAN (7 Vows) */}
      <section className="py-20 bg-maroon-800 text-cream relative">
         <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl text-gold-400 mb-4">Saat Vachan</h2>
            <p className="font-body text-maroon-200">Our 7 Promises (Official & Unofficial)</p>
         </div>

         <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SEVEN_VOWS.map((vow, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-maroon-900 border border-gold-500/30 p-6 rounded-xl relative ${i === 6 ? 'md:col-span-2 text-center bg-gradient-to-r from-maroon-900 via-red-900 to-maroon-900 border-gold-500' : ''}`}
              >
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center font-bold text-maroon-900 shadow-lg border-2 border-cream">
                    {i + 1}
                  </div>
                  <h3 className="font-heading text-xl text-gold-300 mb-2">{vow.sanskrit}</h3>
                  <p className="font-body text-lg italic opacity-90">"{vow.meaning}"</p>
                  {i === 6 && <Sparkles className="absolute top-4 right-4 text-gold-400 animate-pulse" />}
              </motion.div>
            ))}
         </div>
      </section>

      {/* MEMORY LANE */}
      <section className="py-32 bg-cream relative">
        <div className="max-w-5xl mx-auto px-4 relative">
            <div className="text-center mb-24">
               <h2 className="font-heading text-5xl md:text-6xl text-maroon-900 mb-4">Picture Abhi Baaki Hai</h2>
               <div className="w-24 h-1 bg-gold-500 mx-auto"></div>
            </div>
            
            {/* Center Floral Line */}
            <div className="absolute left-1/2 top-48 bottom-0 w-1 bg-repeat-y opacity-30 -translate-x-1/2 hidden md:block" style={{ backgroundImage: 'linear-gradient(to bottom, #922B21 50%, transparent 50%)', backgroundSize: '2px 20px' }}></div>

            <div className="space-y-32">
              {MEMORIES.map((memory, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div key={memory.id} className={`flex flex-col md:flex-row items-center gap-12 md:gap-20 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                      
                      {/* Timeline Marker */}
                      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-maroon-900 rounded-full items-center justify-center border-4 border-gold-500 shadow-xl z-10 transform hover:scale-125 transition-transform duration-300">
                        <Flower className="w-6 h-6 text-gold-400" />
                      </div>

                      {/* Content */}
                      <div className="w-full md:w-1/2 flex justify-center perspective-1000">
                        <Polaroid memory={memory} index={index} />
                      </div>
                      
                      {/* Text Side */}
                      <div className="w-full md:w-1/2 text-center md:text-left px-4">
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className={`${isEven ? 'md:text-right' : 'md:text-left'}`}
                          >
                             <div className="inline-block bg-maroon-100 px-4 py-1 rounded-sm border border-maroon-200 mb-4 transform -rotate-1">
                                <span className="font-heading text-maroon-800 text-lg">{memory.date}</span>
                             </div>
                             
                             <div className="relative">
                               <Quote className={`absolute -top-6 w-8 h-8 text-gold-500/40 ${isEven ? '-right-4 rotate-180' : '-left-4'}`} fill="currentColor" />
                               <h3 className="font-body font-bold text-2xl md:text-3xl text-maroon-900 mb-3 leading-tight">
                                  {memory.caption}
                               </h3>
                             </div>
                          </motion.div>
                      </div>
                  </div>
                );
              })}
            </div>
        </div>
      </section>

      {/* LOVE LETTER */}
      <section className="py-32 px-4 relative bg-maroon-950 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
            <div className="absolute top-10 left-10 w-64 h-64 bg-red-600 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-gold-600 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-2xl mx-auto relative z-10">
            <div className="bg-cream p-8 md:p-12 shadow-[0_0_60px_rgba(212,172,13,0.3)] relative border-8 border-double border-maroon-900 rounded-sm transform rotate-1">
               {/* Corner Ornaments */}
               <div className="absolute top-2 left-2 text-maroon-900"><Flower size={24} /></div>
               <div className="absolute top-2 right-2 text-maroon-900"><Flower size={24} /></div>
               <div className="absolute bottom-2 left-2 text-maroon-900"><Flower size={24} /></div>
               <div className="absolute bottom-2 right-2 text-maroon-900"><Flower size={24} /></div>
               
               <h3 className="font-heading text-4xl text-maroon-800 mb-8 text-center underline decoration-gold-500 underline-offset-8">
                 {LETTER_CONTENT.title}
               </h3>
               
               <div className="font-body text-xl text-maroon-900 leading-loose space-y-6 text-justify">
                 {LETTER_CONTENT.body.map((paragraph, i) => (
                   <motion.p 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 }}
                    viewport={{ once: true }}
                   >
                     {paragraph}
                   </motion.p>
                 ))}
               </div>

               <div className="mt-12 pt-6 border-t-2 border-dashed border-maroon-300 flex flex-col items-center gap-2">
                  <Heart className="text-red-600 fill-current animate-bounce" size={32} />
                  <p className="font-script text-5xl text-maroon-800">{LETTER_CONTENT.signature}</p>
               </div>
            </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gold-400 py-12 text-center border-t-4 border-gold-600">
         <div className="flex justify-center items-center gap-3 mb-4">
            <Flame className="text-orange-500" fill="currentColor" />
            <h2 className="font-heading text-2xl">Made with 100% Love & Drama</h2>
            <Flame className="text-orange-500" fill="currentColor" />
         </div>
         <p className="font-body text-cream/60">© {new Date().getFullYear()} - The Best Jodi Ever</p>
      </footer>
    </div>
  );
};

// Helper for Quotes in Memory Lane
const Quote = ({ className, fill }: { className?: string, fill?: string }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill={fill || "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
    <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"></path>
  </svg>
);

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

export default App;