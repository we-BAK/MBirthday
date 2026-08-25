import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Stethoscope, Sparkles, Send, Star, ShieldCheck, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DoctorWishes({ name = 'Maki' }) {
  const [wishes, setWishes] = useState([
    {
      id: 1,
      sender: 'Your Forever Bestie',
      badge: '🩺 Future Chief of Medicine',
      text: 'May every patient you touch feel your incredible warmth and grace. You are born to heal!',
      color: 'border-teal-300 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40',
      tagColor: 'bg-teal-500 text-white',
    },
    {
      id: 2,
      sender: 'Family & Loved Ones',
      badge: '💖 Pure Blessing',
      text: 'መድኃኔዓለም መልካሙን ሁሉ አብዝቶ ይስጥሽ፤ ትርጉም ያለውና በበረከት የተሞላ ዘመን ያድርግልሽ!',
      color: 'border-pink-300 dark:border-pink-800 bg-pink-50/70 dark:bg-pink-950/40',
      tagColor: 'bg-pink-500 text-white',
    },
    {
      id: 3,
      sender: 'Med School Cheerleaders',
      badge: '🎓 Top Honors MD',
      text: 'Ace every exam, crush every clinical rotation, and remember we are cheering for you 24/7!',
      color: 'border-purple-300 dark:border-purple-800 bg-purple-50/70 dark:bg-purple-950/40',
      tagColor: 'bg-purple-500 text-white',
    },
  ]);

  const [senderInput, setSenderInput] = useState('');
  const [wishInput, setWishInput] = useState('');
  const [selectedBadge, setSelectedBadge] = useState('🩺 Master Doctor');

  const badgeOptions = [
    '🩺 Master Doctor',
    '🎓 Med School Star',
    '💖 Best Sister',
    '✨ Endless Joy & Peace',
    '🍰 Birthday Queen',
  ];

  const handleAddWish = (e) => {
    e.preventDefault();
    if (!wishInput.trim()) return;

    const newWish = {
      id: Date.now(),
      sender: senderInput.trim() || 'Anonymous Well-Wisher',
      badge: selectedBadge,
      text: wishInput.trim(),
      color: 'border-teal-300 dark:border-teal-800 bg-gradient-to-br from-teal-50/80 via-white to-pink-50/80 dark:from-slate-900 dark:to-slate-800',
      tagColor: 'bg-gradient-to-r from-teal-500 to-pink-500 text-white',
    };

    setWishes([newWish, ...wishes]);
    setSenderInput('');
    setWishInput('');

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#14b8a6', '#ec4899', '#a855f7'],
    });
  };

  return (
    <section className="py-16 px-4 w-full" id="wishes">
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-purple-700 dark:border-purple-900/50 dark:bg-purple-950/60 dark:text-purple-300">
            <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
            Wall of Blessings & Honor
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Wishes & Prayers for Dr. {name} 🌟🩺
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
            Leave your personalized birthday prayer or blessing for Dr. Maki on her honor wall!
          </p>
        </div>

        {/* Grid Layout: Input Form & Wishes Display */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          
          {/* Wish Input Form */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-200/80 bg-white/90 p-6 sm:p-8 shadow-xl backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-teal-500" /> Write a Blessing Card
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Post your words of encouragement for her medical journey and special day.
            </p>

            <form onSubmit={handleAddWish} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Your Bestie / Sister"
                  value={senderInput}
                  onChange={(e) => setSenderInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm outline-none focus:border-teal-500 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Select Honor Badge
                </label>
                <select
                  value={selectedBadge}
                  onChange={(e) => setSelectedBadge(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm outline-none focus:border-teal-500 dark:text-white"
                >
                  {badgeOptions.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                  Your Wish / Prayer
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your heartfelt wish or prayer here..."
                  value={wishInput}
                  onChange={(e) => setWishInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm outline-none focus:border-teal-500 dark:text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-teal-500 to-purple-600 hover:opacity-95 text-white font-bold text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" /> Post Wish to Wall ✨
              </button>
            </form>
          </div>

          {/* Wishes Grid Cards */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            <AnimatePresence initial={false}>
              {wishes.map((w) => (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`rounded-2xl border p-5 shadow-sm transition-transform hover:-translate-y-1 ${w.color}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-xs ${w.tagColor}`}>
                      {w.badge}
                    </span>
                    <Heart className="h-4 w-4 text-rose-500 fill-rose-500" />
                  </div>

                  <p className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200 font-medium">
                    "{w.text}"
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 text-xs font-extrabold text-slate-600 dark:text-slate-400 flex items-center justify-between">
                    <span>— {w.sender}</span>
                    <Stethoscope className="h-3.5 w-3.5 text-teal-500" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
