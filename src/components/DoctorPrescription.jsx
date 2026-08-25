import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stethoscope, Activity, Heart, Pill, Award, Sparkles, CheckCircle2, ShieldCheck, Smile } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DoctorPrescription({ name = 'Maki' }) {
  const [activeTab, setActiveTab] = useState(null);

  const prescriptions = [
    {
      id: 'dose1',
      icon: Pill,
      badge: 'Daily Dose',
      color: 'from-pink-500 to-rose-500',
      textColor: 'text-pink-600 dark:text-pink-400',
      bgColor: 'bg-pink-50 dark:bg-pink-950/40',
      borderColor: 'border-pink-200 dark:border-pink-800/40',
      title: 'Joy & Pure Happiness (1000mg)',
      frequency: 'Take 3 times daily with a big smile',
      description: 'Guaranteed to boost serotonin, cause spontaneous laughter, and remove all remaining exam stress!',
      effect: '💊 Serotonin boosted to 100%! Smile activated!',
    },
    {
      id: 'dose2',
      icon: Activity,
      badge: 'Vital Signs',
      color: 'from-teal-500 to-emerald-500',
      textColor: 'text-teal-600 dark:text-teal-400',
      bgColor: 'bg-teal-50 dark:bg-teal-950/40',
      borderColor: 'border-teal-200 dark:border-teal-800/40',
      title: 'Diagnosis: Perfection & Pure Virtue',
      frequency: 'Permanent condition',
      description: 'Physical & emotional checkup shows 100% genuine warmth, incomparable sisterhood, and master doctor potential.',
      effect: '🩺 Patient is officially the most amazing doctor in the world!',
    },
    {
      id: 'dose3',
      icon: Heart,
      badge: 'Cardiology',
      color: 'from-purple-500 to-violet-500',
      textColor: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-950/40',
      borderColor: 'border-purple-200 dark:border-purple-800/40',
      title: 'Sisterly Love & Protection (Unlimited)',
      frequency: 'Continuous IV Infusion 24/7',
      description: 'Always available as your shelter, confidante, and biggest cheerleader in every step of your medical career.',
      effect: '💖 Heart rate synced with pure love & endless support!',
    },
    {
      id: 'dose4',
      icon: Award,
      badge: 'Refill Status',
      color: 'from-amber-500 to-orange-500',
      textColor: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-950/40',
      borderColor: 'border-amber-200 dark:border-amber-800/40',
      title: 'Refill: Birthday Cake & Blessings',
      frequency: 'Refills valid for lifetime',
      description: 'Authorized by Medhane Alem for a year filled with purpose, abundant blessings, peace, and high honors.',
      effect: '🎂 Refill granted! Year of endless blessings unlocked!',
    },
  ];

  const handleTakeDose = (p) => {
    setActiveTab(p.id);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.75 },
      colors: ['#ec4899', '#14b8a6', '#a855f7', '#f59e0b'],
    });
  };

  return (
    <section className="relative px-4 py-16">
      {/* Background ECG Heartbeat Line */}
      <div className="absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 opacity-15 dark:opacity-20 pointer-events-none">
        <svg viewBox="0 0 1200 120" className="w-full h-24 text-teal-500 stroke-current fill-none stroke-[2]">
          <path d="M0,60 L300,60 L320,20 L335,100 L350,40 L365,75 L380,60 L700,60 L720,10 L735,110 L750,30 L765,80 L780,60 L1200,60" />
        </svg>
      </div>

      <div className="w-full max-w-7xl mx-auto">
        {/* Header Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 shadow-sm dark:border-teal-900/50 dark:bg-teal-950/60 dark:text-teal-300">
            <Stethoscope className="h-4 w-4 animate-heartbeat text-teal-500" />
            Official Medical Prescription
          </div>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Dr. {name}'s Birthday Prescription 🩺📋
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Authorized by the Best Friend Department of Healing & Celebration. Tap each prescription item to take your daily dose!
          </p>
        </div>

        {/* Prescription Card Body */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 sm:p-10 shadow-[0_25px_50px_-12px_rgba(20,184,166,0.12)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
          
          {/* Clinic Header Stamp */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-slate-200/60 dark:border-slate-800 gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400">
                <Stethoscope className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-lg flex items-center gap-2">
                  Bestie Medical Clinic & Healers
                  <ShieldCheck className="h-4 w-4 text-teal-500 inline" />
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Rx ID: #MAKI-BDAY-{new Date().getFullYear()} • Department of Sisterhood
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-teal-200 bg-teal-50/50 px-3.5 py-1.5 text-right dark:border-teal-900/50 dark:bg-teal-950/30">
              <span className="text-[10px] font-bold uppercase text-teal-600 dark:text-teal-400 block">Patient Name</span>
              <span className="font-extrabold text-sm text-slate-800 dark:text-slate-100">Dr. {name} (MD)</span>
            </div>
          </div>

          {/* Rx Big Symbol */}
          <div className="my-6 flex items-center justify-between">
            <span className="font-serif text-5xl font-black italic tracking-tighter text-teal-600/80 dark:text-teal-400/80 select-none">
              ℞
            </span>
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
              <Smile className="h-3.5 w-3.5" /> 100% Efficacy Guaranteed
            </span>
          </div>

          {/* Prescriptions Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {prescriptions.map((p) => {
              const IconComponent = p.icon;
              const isActive = activeTab === p.id;

              return (
                <motion.div
                  key={p.id}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTakeDose(p)}
                  className={`cursor-pointer rounded-2xl border p-5 transition-all relative overflow-hidden ${p.bgColor} ${p.borderColor} ${
                    isActive ? 'ring-2 ring-teal-500 shadow-md' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${p.textColor} bg-white/80 dark:bg-slate-900/80 shadow-xs`}>
                      {p.badge}
                    </span>
                    <div className={`p-2 rounded-xl bg-gradient-to-br ${p.color} text-white shadow-xs`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                  </div>

                  <h4 className="mt-3 font-bold text-slate-900 dark:text-white text-base">
                    {p.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {p.frequency}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {p.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-200/50 dark:border-slate-800/50">
                    <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Click to Administer
                    </span>
                    <span className="text-xs">💊</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Active Dose Feedback Toast */}
          <AnimatePresence mode="wait">
            {activeTab && (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.96 }}
                className="mt-6 rounded-2xl bg-gradient-to-r from-teal-500 via-emerald-600 to-teal-600 p-4 text-white shadow-lg flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 animate-spin text-amber-300 flex-shrink-0" />
                  <p className="font-bold text-sm">
                    {prescriptions.find((p) => p.id === activeTab)?.effect}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveTab(null);
                  }}
                  className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold hover:bg-white/30 transition-colors"
                >
                  Dismiss
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Prescription Footer Sign-Off */}
          <div className="mt-8 pt-6 border-t border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-slate-500 dark:text-slate-400 gap-2">
            <div>
              <span className="font-semibold text-slate-700 dark:text-slate-300">Physician Signature: </span>
              <span className="font-serif italic text-pink-600 dark:text-pink-400 font-bold text-base">Your Loving Best Friend & Sister ❤️</span>
            </div>
            <div className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400 font-semibold">
              <Activity className="h-4 w-4 animate-pulse" /> Always with you in spirit & prayer
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
