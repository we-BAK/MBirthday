// src/components/HeroSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import ConfettiButton from './ConfettiButton';

export default function HeroSection({ bestieName }) {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Floating Glows */}
      <div className="absolute -top-10 -left-10 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl" />
      <div className="absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-purple-400/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10"
      >
        <span className="rounded-full bg-pink-100 px-4 py-1.5 text-sm font-semibold text-pink-600 dark:bg-pink-950/60 dark:text-pink-300">
          🎂 It's Time To Celebrate!
        </span>
        
        <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl">
          Happy Birthday,{' '}
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
            {bestieName}!
          </span>
        </h1>
        
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          To the absolute best person in the world — today is all about celebrating you, our endless memories, and all the chaos we create together! 🥳✨
        </p>

        <div className="mt-8">
          <ConfettiButton />
        </div>
      </motion.div>
    </section>
  );
}