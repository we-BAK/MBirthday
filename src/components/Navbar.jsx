import React from 'react';
import { Stethoscope, Sparkles, Heart, Music, Image as ImageIcon, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Navbar({ bestieName = 'Maki' }) {
  const triggerHeaderConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.2 },
      colors: ['#14b8a6', '#ec4899', '#a855f7', '#fbbf24'],
    });
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/75 dark:bg-slate-950/80 border-b border-teal-200/50 dark:border-slate-800/60 shadow-xs transition-all">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-teal-500 to-pink-500 text-white shadow-md group-hover:scale-105 transition-transform">
            <Stethoscope className="h-5 w-5 animate-heartbeat" />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-slate-900 dark:text-white block">
              Dr. {bestieName}'s Birthday 🩺
            </span>
            <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider block">
              Celebration Portal
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-200/60 dark:border-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300">
          <a href="#prescription" className="px-3 py-1.5 rounded-full hover:text-teal-600 dark:hover:text-teal-400 hover:bg-white dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5">
            <Stethoscope className="h-3.5 w-3.5 text-teal-500" />
            Doctor Rx
          </a>
          <a href="#stage" className="px-3 py-1.5 rounded-full hover:text-purple-600 dark:hover:text-purple-400 hover:bg-white dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5">
            <Music className="h-3.5 w-3.5 text-purple-500" />
            Live Stage
          </a>
          <a href="#memories" className="px-3 py-1.5 rounded-full hover:text-pink-600 dark:hover:text-pink-400 hover:bg-white dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5">
            <ImageIcon className="h-3.5 w-3.5 text-pink-500" />
            Memories
          </a>
          <a href="#letter" className="px-3 py-1.5 rounded-full hover:text-rose-600 dark:hover:text-rose-400 hover:bg-white dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5 text-rose-500" />
            Letter
          </a>
        </nav>

        {/* Quick Confetti Action Button */}
        <button
          onClick={triggerHeaderConfetti}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-teal-500 to-pink-500 px-4 py-2 text-xs font-bold text-white shadow-md hover:opacity-90 active:scale-95 transition-all"
        >
          <Sparkles className="h-3.5 w-3.5 animate-spin" />
          Celebrate 🎉
        </button>

      </div>
    </header>
  );
}
