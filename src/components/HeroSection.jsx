import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Heart, Sparkles, Award, Star } from 'lucide-react';
import ConfettiButton from './ConfettiButton';

export default function HeroSection({ bestieName = 'Maki' }) {
  return (
    <section className="relative isolate flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-16 text-center">
      
      {/* Ambient Radial Background Glows */}
      <div className="absolute -left-20 top-12 h-72 w-72 rounded-full bg-teal-300/20 blur-3xl" />
      <div className="absolute -right-20 bottom-12 h-80 w-80 rounded-full bg-pink-300/25 blur-3xl" />
      <div className="absolute left-1/2 top-10 -translate-x-1/2 h-64 w-64 rounded-full bg-purple-300/20 blur-3xl" />

      {/* Floating Medical & Birthday Elements */}
      <div className="absolute left-6 sm:left-16 top-24 text-3xl animate-float">🩺</div>
      <div className="absolute right-8 sm:right-20 top-28 text-3xl animate-float [animation-delay:1.2s]">✨</div>
      <div className="absolute bottom-24 left-10 text-3xl animate-float [animation-delay:2.4s]">💖</div>
      <div className="absolute bottom-28 right-12 text-3xl animate-float [animation-delay:1.8s]">🎂</div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-7xl mx-auto"
      >
        {/* Dr. Maki Special Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50/90 px-4 py-1.5 text-xs sm:text-sm font-extrabold text-teal-700 shadow-sm backdrop-blur dark:border-teal-900/60 dark:bg-teal-950/70 dark:text-teal-300">
          <Stethoscope className="h-4 w-4 animate-heartbeat text-teal-500" />
          Dr. {bestieName}'s Special Day 🩺✨
        </div>

        {/* Main Title */}
        <h1 className="mt-6 text-5xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl leading-tight">
          Happy Birthday,{' '}
          <span className="bg-gradient-to-r from-pink-500 via-teal-500 to-purple-600 bg-clip-text text-transparent">
            Dr. {bestieName}!
          </span>
        </h1>

        {/* Subtitle / Teaser */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
          To our favorite future doctor, best sister, and shelter of heart — today we celebrate your brilliance, your healing warmth, and the incredible joy you bring into every life. 🥳🩺✨
        </p>

        {/* Doctor Badges Grid */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50/80 px-3 py-1.5 dark:border-pink-900/40 dark:bg-pink-950/40">
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> Pure Heart of Gold
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50/80 px-3 py-1.5 dark:border-teal-900/40 dark:bg-teal-950/40">
            <Stethoscope className="h-3.5 w-3.5 text-teal-500" /> Future Top Doctor MD
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200 bg-purple-50/80 px-3 py-1.5 dark:border-purple-900/40 dark:bg-purple-950/40">
            <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" /> One in a Million Sister
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ConfettiButton />
          <a
            href="#prescription"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-teal-200 bg-white/90 px-6 py-4 text-base font-bold text-teal-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:text-teal-800 hover:shadow-teal-500/10 dark:border-slate-700 dark:bg-slate-900/80 dark:text-teal-300"
          >
            <Stethoscope className="h-5 w-5" /> View Doctor Rx
          </a>
        </div>
      </motion.div>
    </section>
  );
}