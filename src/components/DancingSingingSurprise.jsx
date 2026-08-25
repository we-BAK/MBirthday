import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function DancingSingingSurprise({ name = "Maki" }) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Function to sing Happy Birthday using Web Speech API
  const singHappyBirthday = () => {
    if (!('speechSynthesis' in window)) {
      alert("Browser speech synthesizer isn't supported in this browser.");
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const lyrics = [
      `Happy Birthday to you,`,
      `Happy Birthday to you,`,
      `Happy Birthday dear ${name},`,
      `Happy Birthday to you!`
    ];

    lyrics.forEach((line, index) => {
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.rate = 0.85; // Slightly slower tempo for singing feel
      utterance.pitch = 1.2 + (index % 2) * 0.2; // Alternate pitch slightly
      
      if (index === lyrics.length - 1) {
        utterance.onend = () => setIsPlaying(false);
      }

      window.speechSynthesis.speak(utterance);
    });
  };

  const toggleSongAndDance = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      singHappyBirthday();
    }
  };

  // Clean up speech synthesis when component unmounts
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return (
    <section className="py-12 px-4 max-w-2xl mx-auto text-center">
      <div className="rounded-3xl bg-gradient-to-br from-pink-100 via-purple-50 to-indigo-100 dark:from-slate-900 dark:to-purple-950/40 p-8 shadow-xl border border-pink-200/50 dark:border-purple-800/30">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
          Special Birthday Performer! 🎤🕺
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
          Press play to start the birthday song and watch them dance!
        </p>

        {/* Dancing Character Frame */}
        <div className="relative flex items-center justify-center h-48 my-4 overflow-hidden">
          <motion.div
            animate={
              isPlaying
                ? {
                    scale: [1, 1.15, 0.95, 1.1, 1],
                    rotate: [0, -12, 12, -8, 8, 0],
                    y: [0, -20, 0, -15, 0],
                  }
                : { y: [0, -6, 0] } // Idle subtle float
            }
            transition={
              isPlaying
                ? { repeat: Infinity, duration: 1.2, ease: "easeInOut" }
                : { repeat: Infinity, duration: 3, ease: "easeInOut" }
            }
            className="text-8xl select-none cursor-pointer filter drop-shadow-lg"
            onClick={toggleSongAndDance}
          >
            💃
          </motion.div>

          {/* Floating Musical Notes when playing */}
          {isPlaying && (
            <>
              <motion.div
                initial={{ opacity: 0, y: 10, x: -30 }}
                animate={{ opacity: [0, 1, 0], y: -60, x: -50 }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute text-2xl text-pink-500"
              >
                🎵
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10, x: 30 }}
                animate={{ opacity: [0, 1, 0], y: -60, x: 50 }}
                transition={{ repeat: Infinity, duration: 1.8, delay: 0.4 }}
                className="absolute text-2xl text-purple-500"
              >
                🎶
              </motion.div>
            </>
          )}
        </div>

        {/* Play / Pause Toggle Button */}
        <button
          onClick={toggleSongAndDance}
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white shadow-md transition-all active:scale-95 ${
            isPlaying
              ? 'bg-amber-500 hover:bg-amber-600'
              : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90'
          }`}
        >
          {isPlaying ? (
            <>
              <VolumeX className="h-5 w-5" /> Pause Song
            </>
          ) : (
            <>
              <Volume2 className="h-5 w-5" /> Sing Happy Birthday!
            </>
          )}
        </button>
      </div>
    </section>
  );
}