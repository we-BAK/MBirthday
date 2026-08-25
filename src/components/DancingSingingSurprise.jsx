import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, Sparkles, Heart, Stethoscope, Music, Disc, PartyPopper, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DancingSingingSurprise({ name = 'Maki' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePerformer, setActivePerformer] = useState('doctor'); // 'doctor', 'diva', 'teddy'
  const [currentLyricIndex, setCurrentLyricIndex] = useState(-1);
  const [stageLightColor, setStageLightColor] = useState('from-pink-500/20 via-purple-500/20 to-teal-500/20');
  const [soundEffectName, setSoundEffectName] = useState(null);

  const audioCtxRef = useRef(null);

  const performers = [
    {
      id: 'doctor',
      name: 'Dr. Maki Performer 🩺💃',
      avatar: '🩺👩‍⚕️🎂',
      subtitle: 'Chief Birthday Healer',
      glow: 'shadow-teal-500/50',
      badgeBg: 'bg-teal-500/20 text-teal-300 border-teal-500/40',
    },
    {
      id: 'diva',
      name: 'Superstar Diva 🎤✨',
      avatar: '💃✨🎶',
      subtitle: 'Pop Party Icon',
      glow: 'shadow-pink-500/50',
      badgeBg: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
    },
    {
      id: 'teddy',
      name: 'Dr. Bear Mascot 🧸🩺',
      avatar: '🧸👑🩺',
      subtitle: 'Cutest Celebration Assistant',
      glow: 'shadow-amber-500/50',
      badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    },
  ];

  const lyrics = [
    `Happy Birthday to you! 🎵`,
    `Happy Birthday to you! 🎶`,
    `Happy Birthday dear Dr. ${name}! 🩺🎂`,
    `Happy Birthday to you! 🎉✨`,
  ];

  // Helper to play synthesized notes using Web Audio API
  const playSynthesizedMelody = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Happy Birthday Notes (Frequency & Duration)
      // C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392.00, A4=440.00, B4=493.88, C5=523.25
      const noteSequence = [
        { freq: 261.63, duration: 0.35, delay: 0 },    // Hap-
        { freq: 261.63, duration: 0.35, delay: 0.4 },  // py
        { freq: 293.66, duration: 0.6, delay: 0.8 },   // Birth-
        { freq: 261.63, duration: 0.6, delay: 1.5 },   // day
        { freq: 349.23, duration: 0.6, delay: 2.2 },   // to
        { freq: 329.63, duration: 1.1, delay: 2.9 },   // you

        { freq: 261.63, duration: 0.35, delay: 4.2 },  // Hap-
        { freq: 261.63, duration: 0.35, delay: 4.6 },  // py
        { freq: 293.66, duration: 0.6, delay: 5.0 },   // Birth-
        { freq: 261.63, duration: 0.6, delay: 5.7 },   // day
        { freq: 392.00, duration: 0.6, delay: 6.4 },   // to
        { freq: 349.23, duration: 1.1, delay: 7.1 },   // you

        { freq: 261.63, duration: 0.35, delay: 8.4 },  // Hap-
        { freq: 261.63, duration: 0.35, delay: 8.8 },  // py
        { freq: 523.25, duration: 0.7, delay: 9.2 },   // Birth-
        { freq: 440.00, duration: 0.7, delay: 10.0 },  // day
        { freq: 349.23, duration: 0.7, delay: 10.8 },  // dear
        { freq: 329.63, duration: 0.7, delay: 11.6 },  // Dr. Maki
        { freq: 293.66, duration: 0.8, delay: 12.4 },

        { freq: 466.16, duration: 0.35, delay: 13.5 }, // Hap-
        { freq: 466.16, duration: 0.35, delay: 13.9 }, // py
        { freq: 440.00, duration: 0.7, delay: 14.3 },  // Birth-
        { freq: 349.23, duration: 0.7, delay: 15.1 },  // day
        { freq: 392.00, duration: 0.7, delay: 15.9 },  // to
        { freq: 349.23, duration: 1.4, delay: 16.7 },  // you!
      ];

      const now = ctx.currentTime;
      noteSequence.forEach(({ freq, duration, delay }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle'; // Warm chime sound
        osc.frequency.setValueAtTime(freq, now + delay);

        // Envelope
        gain.gain.setValueAtTime(0, now + delay);
        gain.gain.linearRampToValueAtTime(0.22, now + delay + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + delay);
        osc.stop(now + delay + duration + 0.05);
      });
    } catch (e) {
      console.warn('Web Audio synth error:', e);
    }
  };

  const triggerSoundFX = (type) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;

      if (type === 'heartbeat') {
        setSoundEffectName('💓 Stethoscope Heartbeat Pulse');
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(80, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.4, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'applause') {
        setSoundEffectName('👏 Crowd Cheer & Applause');
        confetti({ particleCount: 50, spread: 80, origin: { y: 0.6 } });
      } else if (type === 'horn') {
        setSoundEffectName('🎺 Party Fanfare Horn');
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(392, ctx.currentTime);
        osc.frequency.setValueAtTime(523.25, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.55);
      }
    } catch (e) {
      console.warn(e);
    }

    setTimeout(() => setSoundEffectName(null), 2000);
  };

  const stopPerformance = () => {
    setIsPlaying(false);
    setCurrentLyricIndex(-1);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const startPerformance = () => {
    stopPerformance();
    setIsPlaying(true);
    setCurrentLyricIndex(0);

    // Play musical melody
    playSynthesizedMelody();

    // Trigger Confetti Blast
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#14b8a6', '#ec4899', '#a855f7', '#f59e0b'],
    });

    // Vocal Speech Synthesis
    if ('speechSynthesis' in window) {
      lyrics.forEach((line, index) => {
        const utterance = new SpeechSynthesisUtterance(line.replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}]/gu, ''));
        utterance.rate = 0.88;
        utterance.pitch = 1.15 + (index % 2) * 0.1;
        utterance.lang = 'en-US';

        utterance.onstart = () => {
          setCurrentLyricIndex(index);
        };

        if (index === lyrics.length - 1) {
          utterance.onend = () => {
            setIsPlaying(false);
            setCurrentLyricIndex(-1);
          };
        }

        window.speechSynthesis.speak(utterance);
      });
    } else {
      // Fallback timer for lyrics if speech synth unavailable
      let idx = 0;
      const interval = setInterval(() => {
        idx++;
        if (idx < lyrics.length) {
          setCurrentLyricIndex(idx);
        } else {
          clearInterval(interval);
          setIsPlaying(false);
          setCurrentLyricIndex(-1);
        }
      }, 4000);
    }
  };

  const togglePerformance = () => {
    if (isPlaying) {
      stopPerformance();
    } else {
      startPerformance();
    }
  };

  useEffect(() => {
    return () => {
      stopPerformance();
    };
  }, []);

  const activeAvatarObj = performers.find((p) => p.id === activePerformer) || performers[0];

  return (
    <section className="px-4 py-16 w-full" id="stage">
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-300/80 bg-purple-100/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-purple-700 shadow-xs dark:border-purple-800/60 dark:bg-purple-950/60 dark:text-purple-300">
            <Disc className="h-4 w-4 animate-spin text-pink-500" />
            Exclusive Concert Experience
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Dr. Maki's Birthday Performer Stage 🎤🕺
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Select your performer avatar, activate concert lighting, and tap start for a full musical show!
          </p>
        </div>

        {/* Concert Stage Container */}
        <div className="relative overflow-hidden rounded-[36px] border border-purple-300/60 bg-gradient-to-b from-slate-950 via-purple-950/90 to-slate-950 p-6 sm:p-10 shadow-[0_30px_70px_rgba(168,85,247,0.25)] text-white">
          
          {/* Concert Spotlights Lighting Overlay */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Left Spotlight */}
            <div className={`absolute -top-20 -left-10 h-[350px] w-[180px] bg-gradient-to-b ${stageLightColor} blur-2xl animate-spotlight opacity-70`} />
            {/* Right Spotlight */}
            <div className={`absolute -top-20 -right-10 h-[350px] w-[180px] bg-gradient-to-b ${stageLightColor} blur-2xl animate-spotlight opacity-70 [animation-delay:3s]`} />
            
            {/* Stage Floor Mesh */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-purple-500/20 via-pink-500/10 to-transparent border-t border-purple-500/30" />
          </div>

          {/* Top Bar Controls */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-purple-800/40">
            
            {/* Performer Selector Tabs */}
            <div className="flex items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-2xl border border-purple-800/40 backdrop-blur">
              {performers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setActivePerformer(p.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                    activePerformer === p.id
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-sm scale-105'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>{p.avatar.slice(0, 4)}</span>
                  <span className="hidden sm:inline">{p.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>

            {/* Stage Light Color Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-purple-300 font-semibold hidden sm:inline">Spotlights:</span>
              <button
                onClick={() => setStageLightColor('from-pink-500/30 via-purple-500/30 to-indigo-500/30')}
                className="h-5 w-5 rounded-full bg-pink-500 ring-2 ring-white/20 hover:scale-110 transition-transform"
                title="Neon Pink Light"
              />
              <button
                onClick={() => setStageLightColor('from-teal-500/30 via-emerald-500/30 to-cyan-500/30')}
                className="h-5 w-5 rounded-full bg-teal-400 ring-2 ring-white/20 hover:scale-110 transition-transform"
                title="Medical Cyan Light"
              />
              <button
                onClick={() => setStageLightColor('from-amber-500/30 via-orange-500/30 to-purple-500/30')}
                className="h-5 w-5 rounded-full bg-amber-400 ring-2 ring-white/20 hover:scale-110 transition-transform"
                title="Golden Warm Light"
              />
            </div>
          </div>

          {/* MAIN STAGE DISPLAY */}
          <div className="relative z-10 my-8 flex flex-col items-center justify-center min-h-[260px]">
            
            {/* Stage Equalizer Bars */}
            <div className="absolute top-2 inset-x-8 flex justify-between items-end h-12 opacity-40 pointer-events-none">
              {[40, 70, 30, 90, 50, 80, 60, 100, 45, 75, 85, 35, 95, 65].map((h, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-t-full bg-gradient-to-t from-purple-500 to-pink-400 ${
                    isPlaying ? 'animate-[eq-bar_0.8s_ease-in-out_infinite_alternate]' : 'h-3'
                  }`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                />
              ))}
            </div>

            {/* 3D DANCING PERFORMER AVATAR */}
            <div className="relative cursor-pointer py-4" onClick={togglePerformance}>
              <motion.div
                animate={
                  isPlaying
                    ? {
                        scale: [1, 1.15, 0.95, 1.1, 1],
                        rotate: [0, -14, 14, -10, 10, 0],
                        y: [0, -22, 0, -16, 0],
                      }
                    : { y: [0, -8, 0], rotate: [0, 2, -2, 0] }
                }
                transition={
                  isPlaying
                    ? { repeat: Infinity, duration: 1.1, ease: 'easeInOut' }
                    : { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
                }
                className="relative text-8xl sm:text-9xl select-none filter drop-shadow-[0_20px_35px_rgba(236,72,153,0.5)] flex items-center justify-center"
              >
                {activeAvatarObj.avatar}
              </motion.div>

              {/* Floating Music & Stethoscope Particles */}
              {isPlaying && (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 10, x: -40 }}
                    animate={{ opacity: [0, 1, 0], y: -80, x: -70, rotate: -20 }}
                    transition={{ repeat: Infinity, duration: 1.6 }}
                    className="absolute top-0 text-3xl text-pink-400 font-bold"
                  >
                    🎵
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 10, x: 40 }}
                    animate={{ opacity: [0, 1, 0], y: -85, x: 75, rotate: 20 }}
                    transition={{ repeat: Infinity, duration: 1.9, delay: 0.3 }}
                    className="absolute top-0 text-3xl text-teal-300 font-bold"
                  >
                    🩺
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: [0, 1, 0], y: -95, scale: [0.8, 1.3, 0.9] }}
                    transition={{ repeat: Infinity, duration: 2.1, delay: 0.6 }}
                    className="absolute top-0 text-3xl text-amber-300"
                  >
                    💖
                  </motion.div>
                </>
              )}
            </div>

            {/* Karaoke Subtitles Banner */}
            <div className="mt-4 min-h-[48px] flex items-center justify-center text-center px-4">
              <AnimatePresence mode="wait">
                {currentLyricIndex >= 0 ? (
                  <motion.div
                    key={currentLyricIndex}
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    className="rounded-2xl bg-gradient-to-r from-pink-500/30 via-purple-500/40 to-teal-500/30 px-6 py-2 border border-pink-400/40 backdrop-blur-md shadow-lg"
                  >
                    <span className="font-extrabold text-lg sm:text-xl text-amber-200 tracking-wide">
                      {lyrics[currentLyricIndex]}
                    </span>
                  </motion.div>
                ) : (
                  <span className="text-xs font-semibold text-purple-300/80 uppercase tracking-widest">
                    ✨ Tap below to play the live birthday performance ✨
                  </span>
                )}
              </AnimatePresence>
            </div>

            {/* Active Sound FX Toast */}
            {soundEffectName && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 text-xs font-bold text-teal-300 bg-teal-950/80 px-3 py-1 rounded-full border border-teal-500/40"
              >
                {soundEffectName}
              </motion.div>
            )}

          </div>

          {/* CONTROLS & SOUND FX PADS */}
          <div className="relative z-10 pt-6 border-t border-purple-800/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Main Play / Pause Button */}
            <button
              type="button"
              onClick={togglePerformance}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-base font-extrabold text-white shadow-xl transition-all active:scale-95 ${
                isPlaying
                  ? 'bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 shadow-amber-500/30'
                  : 'bg-gradient-to-r from-teal-500 via-pink-500 to-purple-600 hover:opacity-95 shadow-pink-500/30 hover:scale-105'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-5 w-5 fill-current" />
                  Pause Concert
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 fill-current" />
                  Sing & Dance Happy Birthday! 🎉
                </>
              )}
            </button>

            {/* Sound FX Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => triggerSoundFX('heartbeat')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-purple-900/70 hover:bg-purple-800 px-3 py-2 text-xs font-bold text-purple-200 border border-purple-700/50 transition-all active:scale-90"
                title="Trigger Heartbeat Pulse"
              >
                <Stethoscope className="h-3.5 w-3.5 text-teal-400 animate-pulse" />
                Heartbeat 💓
              </button>
              <button
                onClick={() => triggerSoundFX('applause')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-purple-900/70 hover:bg-purple-800 px-3 py-2 text-xs font-bold text-pink-200 border border-purple-700/50 transition-all active:scale-90"
                title="Cheer & Applause"
              >
                <PartyPopper className="h-3.5 w-3.5 text-pink-400" />
                Cheer 👏
              </button>
              <button
                onClick={() => triggerSoundFX('horn')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-purple-900/70 hover:bg-purple-800 px-3 py-2 text-xs font-bold text-amber-200 border border-purple-700/50 transition-all active:scale-90"
                title="Party Fanfare Horn"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                Fanfare 🎺
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}