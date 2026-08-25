// src/App.jsx
import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import HeroSection from './components/HeroSection';
import MemoryGallery from './components/MemoryGallery';
import MessageCard from './components/MessageCard';
import DancingSingingSurprise from './components/DancingSingingSurprise';

export default function App() {
  const bestieName = "Maki";
  const personalMessage = "Happy Birthday, Maki! To my favorite chaos coordinator: thank you for another year of laughs, deep talks, and endless support. The world is better because you're in it. Here's to making legendary memories together!";

  useEffect(() => {
    // Create a special flower/flourish confetti effect
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    // Define custom 'leaf' and 'petal' colors
    const colors = ['#ec4899', '#fdf2f8', '#d946ef', '#f0abfc'];

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
        shapes: ['circle'],
        gravity: 0.8,
        scalar: 1.2,
        drift: 1,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
        shapes: ['circle'],
        gravity: 0.8,
        scalar: 1.2,
        drift: -1,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    // Delay slightly to ensure browser has loaded
    const flourishTimer = setTimeout(() => {
      frame();
    }, 300);

    // Cleanup timer on unmount
    return () => clearTimeout(flourishTimer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <HeroSection bestieName={bestieName} />
      
      {/* Animated Dancing Character and Singing Voice */}
      <DancingSingingSurprise name={bestieName} />
      
      <MemoryGallery />
      <MessageCard message={personalMessage} />
      
      <footer className="py-8 text-center text-sm text-slate-500">
        Crafted with ❤️ just for Maki on her special day.
      </footer>
    </div>
  );
}