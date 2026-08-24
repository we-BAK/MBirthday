import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Upload, Trash2, Image as ImageIcon } from 'lucide-react';

const defaultMemories = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
    title: 'Unforgettable Trips',
    desc: 'That iconic road trip we will talk about forever!'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
    title: 'Late Night Chats',
    desc: 'Hours of non-stop laughing and deep talks.'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1200&q=80',
    title: 'Partner in Crime',
    desc: 'Always ready for every spontaneous plan.'
  }
];

export default function MemoryGallery() {
  const [memories, setMemories] = useState(() => {
    const saved = localStorage.getItem('birthday_memories');
    return saved ? JSON.parse(saved) : defaultMemories;
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const fileInputRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('birthday_memories', JSON.stringify(memories));
  }, [memories]);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95
    })
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newMemory = {
          id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
          url: reader.result,
          title: 'Special Memory',
          desc: 'Captured best moments together ✨'
        };
        setMemories((prev) => [...prev, newMemory]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDelete = (id) => {
    if (memories.length <= 1) return;
    const updated = memories.filter((m) => m.id !== id);
    setMemories(updated);
    if (currentIndex >= updated.length) {
      setCurrentIndex(updated.length - 1);
    }
  };

  const current = memories[currentIndex] || memories[0];

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Memory Lane 📸
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            Browse through your best moments or upload new photos to surprise your bestie!
          </p>
        </div>

        {/* Upload Button */}
        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            multiple
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-pink-500 hover:bg-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-transform active:scale-95"
          >
            <Upload className="h-4 w-4" />
            Upload Photos
          </button>
        </div>
      </div>

      {/* Main Slider Display */}
      {memories.length > 0 && (
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-2xl aspect-[16/10] max-h-[500px]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
              key={current.id}
              src={current.url}
              alt={current.title}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          {/* Dark Overlay with Caption */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-6 text-white z-10 flex items-end justify-between">
            <div>
              <h3 className="text-2xl font-bold">{current.title}</h3>
              <p className="text-sm text-slate-300 mt-1 max-w-md">{current.desc}</p>
            </div>

            {/* Delete current image button */}
            {memories.length > 1 && (
              <button
                onClick={() => handleDelete(current.id)}
                className="p-2.5 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-200 backdrop-blur transition-colors"
                title="Delete this photo"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-900/50 hover:bg-slate-900/80 text-white backdrop-blur transition-transform active:scale-90"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-slate-900/50 hover:bg-slate-900/80 text-white backdrop-blur transition-transform active:scale-90"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}

      {/* Thumbnail Navigation Strip */}
      <div className="flex items-center gap-3 mt-6 overflow-x-auto pb-2 scrollbar-none">
        {memories.map((mem, index) => (
          <button
            key={mem.id}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`relative flex-shrink-0 h-16 w-24 rounded-xl overflow-hidden border-2 transition-all ${
              index === currentIndex
                ? 'border-pink-500 scale-105 shadow-md'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={mem.url} alt={mem.title} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
}