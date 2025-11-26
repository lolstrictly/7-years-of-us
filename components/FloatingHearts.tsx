import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FloatingHearts: React.FC = () => {
  const [petals, setPetals] = useState<{ id: number; left: number; delay: number; scale: number; color: string }[]>([]);

  useEffect(() => {
    const colors = ['#F1C40F', '#C0392B', '#E67E22', '#D35400']; // Marigold/Rose colors
    const newPetals = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      scale: Math.random() * 0.5 + 0.5,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute -top-10 opacity-60"
          style={{ left: `${petal.left}%`, color: petal.color }}
          initial={{ y: -50, opacity: 0, rotate: 0 }}
          animate={{
            y: 1000,
            opacity: [0, 0.8, 0],
            rotate: [0, 45, 90, 180, 360],
            x: [0, 20, -20, 0]
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear",
          }}
        >
          {/* Flower Petal Shape */}
          <svg width={20 * petal.scale} height={20 * petal.scale} viewBox="0 0 24 24" fill="currentColor">
             <path d="M12 2C12 2 14 8 18 10C22 12 18 16 12 16C6 16 2 12 6 10C10 8 12 2 12 2Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;