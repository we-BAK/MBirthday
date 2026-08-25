import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Upload, Trash2, Loader2, Plus, X, Image as ImageIcon, Stethoscope, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function MemoryGallery() {
  const defaultMemories = [
    {
      id: 'default-1',
      title: 'Medical School Journey 🩺📚',
      description: 'Studying hard, reaching milestones, and shining bright as the future doctor of our hearts!',
      image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'default-2',
      title: 'Sisterhood & Laughter 💖✨',
      description: 'Every moment shared together is a core memory filled with joy, peace, and endless smiles.',
      image_url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 'default-3',
      title: 'Celebrations & Dreams 🎂🥂',
      description: 'Here is to a year of massive breakthroughs, good health, and fulfilling every goal in your heart!',
      image_url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const [memories, setMemories] = useState(defaultMemories);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');

  const fileInputRef = useRef(null);

  // 1. Fetch memories from Supabase
  useEffect(() => {
    fetchMemories();
  }, []);

  const fetchMemories = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('memories')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching memories:', error.message);
      } else if (data && data.length > 0) {
        setMemories(data);
      }
    } catch (e) {
      console.warn('Supabase fetch fallback to defaults', e);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle File Selection Preview
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  // 2. Upload Photo + Title + Description to Supabase
  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile || !title.trim()) return;

    setIsUploading(true);

    try {
      const fileExt = selectedFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
      const filePath = `maki-photos/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('birthday-photos')
        .upload(filePath, selectedFile);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('birthday-photos')
        .getPublicUrl(filePath);

      const publicUrl = urlData.publicUrl;

      const { data: newRecord, error: dbError } = await supabase
        .from('memories')
        .insert([
          {
            title: title.trim(),
            description: description.trim() || 'A special doctor moment captured together!',
            image_url: publicUrl,
          },
        ])
        .select();

      if (dbError) throw dbError;

      if (newRecord) {
        setMemories((prev) => [...prev, newRecord[0]]);
        setCurrentIndex(memories.length);
        
        setTitle('');
        setDescription('');
        setSelectedFile(null);
        setPreviewUrl('');
        setIsModalOpen(false);
      }
    } catch (err) {
      console.error('Upload failed:', err.message);
      alert('Failed to upload memory. Please try again!');
    } finally {
      setIsUploading(false);
    }
  };

  // 3. Delete Memory
  const handleDelete = async (id) => {
    if (memories.length <= 1) return;

    if (!id.toString().startsWith('default')) {
      await supabase.from('memories').delete().eq('id', id);
    }

    const updated = memories.filter((m) => m.id !== id);
    setMemories(updated);
    if (currentIndex >= updated.length) {
      setCurrentIndex(updated.length - 1);
    }
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const current = memories[currentIndex];

  return (
    <section className="py-16 px-4 w-full mx-auto" id="memories">
      <div className="w-full max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-700 dark:border-teal-900/50 dark:bg-teal-950/60 dark:text-teal-300 mb-2">
            <Stethoscope className="h-3.5 w-3.5" />
            Photo Archive
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Our Precious Memories & Future Dreams 📸🩺
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            Explore our favorite moments together or upload a new photo memory for Dr. Maki!
          </p>
        </div>

        {/* Add Memory Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-teal-500 via-pink-500 to-purple-600 hover:opacity-95 px-5 py-3 text-sm font-bold text-white shadow-lg transition-transform active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add New Photo
        </button>
      </div>

      {/* Main Memory Display */}
      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-teal-500" />
        </div>
      ) : current ? (
        <div className="relative w-full overflow-hidden rounded-3xl bg-slate-950 shadow-2xl min-h-[420px] sm:min-h-[560px] max-h-[700px] aspect-[16/9] border border-slate-800">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
              key={current.id}
              src={current.image_url}
              alt={current.title}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 300 : -300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction < 0 ? 300 : -300 }}
              transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          {/* Text Overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent p-6 sm:p-8 text-white z-10 flex items-end justify-between">
            <div className="pr-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-950/80 px-2.5 py-1 rounded-full border border-teal-500/30">
                <Sparkles className="h-3 w-3" />
                Memory #{currentIndex + 1} of {memories.length}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mt-2">{current.title}</h3>
              <p className="text-sm sm:text-base text-slate-200 mt-2 max-w-3xl leading-relaxed font-medium">
                "{current.description}"
              </p>
            </div>

            {/* Delete button */}
            {memories.length > 1 && (
              <button
                onClick={() => handleDelete(current.id)}
                className="p-3 rounded-2xl bg-red-500/20 hover:bg-red-500/40 text-red-200 backdrop-blur transition-colors flex-shrink-0 border border-red-500/30"
                title="Delete photo"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Nav Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3.5 rounded-2xl bg-slate-950/60 hover:bg-slate-950 text-white backdrop-blur active:scale-90 border border-slate-700/50"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3.5 rounded-2xl bg-slate-950/60 hover:bg-slate-950 text-white backdrop-blur active:scale-90 border border-slate-700/50"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>
      ) : null}

      {/* Thumbnails */}
      <div className="flex items-center gap-3 mt-6 overflow-x-auto pb-2 scrollbar-none w-full">
        {memories.map((mem, index) => (
          <button
            key={mem.id}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`relative flex-shrink-0 sm:flex-1 h-20 sm:h-24 min-w-[120px] rounded-2xl overflow-hidden border-2 transition-all ${
              index === currentIndex
                ? 'border-teal-500 scale-105 shadow-xl ring-2 ring-teal-400/40'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={mem.image_url} alt={mem.title} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* UPLOAD MODAL POPUP */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-teal-100 dark:border-slate-800 relative"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white rounded-full"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-1">
                Add a Memory for Dr. Maki 📸
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                Upload a photo and write a caption for her special birthday album!
              </p>

              <form onSubmit={handleUploadSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Select Photo
                  </label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    accept="image/*"
                    className="hidden"
                  />

                  {previewUrl ? (
                    <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-slate-200">
                      <img src={previewUrl} alt="Preview" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-2 right-2 bg-slate-900/80 text-white text-xs px-3 py-1.5 rounded-xl backdrop-blur font-semibold"
                      >
                        Change Photo
                      </button>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="h-36 border-2 border-dashed border-teal-200 dark:border-slate-700 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-teal-50/50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <ImageIcon className="h-8 w-8 text-teal-400 mb-2" />
                      <span className="text-sm font-semibold text-teal-600 dark:text-teal-400">
                        Click to choose photo
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Memory Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Graduation Day / Lake Trip 🌅"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm outline-none focus:border-teal-500 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                    Caption / Story
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Write a sweet or funny story here..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm outline-none focus:border-teal-500 dark:text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isUploading || !selectedFile || !title.trim()}
                  className="w-full py-3.5 rounded-2xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-sm shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Saving Memory...
                    </>
                  ) : (
                    'Save & Publish Memory ✨'
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
}