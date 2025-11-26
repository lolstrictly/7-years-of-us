import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MediaType, Memory } from '../types';
import { Play, Pause } from 'lucide-react';

interface PolaroidProps {
  memory: Memory;
  index: number;
}

const Polaroid: React.FC<PolaroidProps> = ({ memory, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleVideo = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8, y: 50, rotate: 0 }}
      animate={isInView ? { 
        opacity: 1, 
        scale: 1, 
        y: 0, 
        rotate: memory.rotation 
      } : {}}
      transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.1 }}
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 50, transition: { duration: 0.3 } }}
      className="relative group mx-auto w-full max-w-[320px]"
    >
      {/* Golden Frame Container */}
      <div className="bg-cream p-4 pb-16 shadow-[0_10px_40px_rgba(146,43,33,0.3)] rounded-sm border-4 border-double border-gold-500 outline outline-2 outline-maroon-900 outline-offset-2 relative z-10">
        
        {/* Decorative Corners */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-maroon-700"></div>
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-maroon-700"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-maroon-700"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-maroon-700"></div>

        <div className="aspect-[4/5] overflow-hidden bg-maroon-100 relative shadow-inner border border-maroon-200">
          {memory.type === MediaType.VIDEO ? (
            <div className="w-full h-full relative cursor-pointer" onClick={toggleVideo}>
              <video 
                ref={videoRef}
                src={memory.url} 
                className="w-full h-full object-cover" 
                loop 
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              <div className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-300 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
                  <div className="bg-cream/90 p-4 rounded-full backdrop-blur-sm shadow-lg border-2 border-gold-500 transform group-hover:scale-110 transition-transform">
                      {isPlaying ? <Pause className="text-maroon-700 fill-current w-6 h-6" /> : <Play className="text-maroon-700 fill-current w-6 h-6 ml-1" />}
                  </div>
              </div>
            </div>
          ) : (
            <img 
              src={memory.url} 
              alt={memory.caption} 
              className="w-full h-full object-cover sepia-[0.2]" // Slight sepia for vintage bollywood feel
              loading="lazy"
            />
          )}
        </div>
        
        <div className="absolute bottom-4 left-0 right-0 text-center px-4">
          <p className="font-script text-3xl text-maroon-900 transform -rotate-2 drop-shadow-sm">{memory.caption}</p>
          {memory.date && <div className="mt-2 inline-block px-3 py-0.5 border-t border-b border-gold-500">
            <p className="font-heading text-xs text-maroon-700 uppercase tracking-widest">{memory.date}</p>
          </div>}
        </div>
      </div>
    </motion.div>
  );
};

export default Polaroid;