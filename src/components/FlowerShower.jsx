import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

export default function FlowerShower() {
  const [flowers, setFlowers] = useState([]);
  const [isVisible, setIsVisible] = useState(true);

  const flowerEmojis = ['🌸', '🌺', '🌹', '🌷', '🌻', '💐', '✨', '💖', '🩺'];

  useEffect(() => {
    // 1. Generate floating flower particle coordinates
    const generated = Array.from({ length: 32 }).map((_, i) => ({
      id: i,
      emoji: flowerEmojis[i % flowerEmojis.length],
      left: Math.random() * 100, // percentage
      size: Math.random() * 1.5 + 1.2, // rem
      duration: Math.random() * 3 + 3.5, // seconds
      delay: Math.random() * 1.5, // seconds
      rotate: Math.random() * 360,
    }));
    setFlowers(generated);

    // 2. Trigger colorful blossom confetti burst
    const end = Date.now() + 3000;
    const colors = ['#f472b6', '#fb7185', '#34d399', '#a78bfa', '#fbbf24'];

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.6 },
        colors,
        ticks: 200,
        gravity: 0.7,
        scalar: 1.2,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.6 },
        colors,
        ticks: 200,
        gravity: 0.7,
        scalar: 1.2,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();

    // Fade out ambient overlay after 6 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 6500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {/* Floating Blooming Flower Particles */}
          {flowers.map((f) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: -40, x: 0, rotate: 0, scale: 0.5 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: ['0vh', '105vh'],
                x: [0, (f.id % 2 === 0 ? 40 : -40)],
                rotate: [0, f.rotate],
                scale: [0.5, 1.2, 1, 0.8],
              }}
              transition={{
                duration: f.duration,
                delay: f.delay,
                ease: 'easeOut',
              }}
              style={{
                position: 'absolute',
                left: `${f.left}%`,
                fontSize: `${f.size}rem`,
                top: 0,
              }}
            >
              {f.emoji}
            </motion.div>
          ))}

          {/* Welcome Flower Banner */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: [0, 1, 1, 0], y: 0, scale: 1 }}
            transition={{ duration: 4.5, times: [0, 0.2, 0.8, 1] }}
            className="absolute top-20 inset-x-0 flex justify-center px-4"
          >
            <div className="rounded-full bg-gradient-to-r from-pink-500/90 via-rose-500/90 to-teal-500/90 px-6 py-2.5 text-white font-extrabold text-sm sm:text-base shadow-2xl backdrop-blur-md border border-white/40 flex items-center gap-2">
              <span className="text-xl">🌸</span>
              <span>Flowers Blooming for Dr. Maki! Happy Birthday!</span>
              <span className="text-xl">🌸</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
