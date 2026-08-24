import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Heart } from 'lucide-react';

export default function MessageCard({ message }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-16 px-4 max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
        A Special Note For You 💌
      </h2>
      
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer rounded-3xl bg-gradient-to-br from-purple-600 to-pink-500 p-1 shadow-xl transition-transform hover:scale-[1.02]"
      >
        <div className="rounded-[22px] bg-white dark:bg-slate-900 p-8 min-h-[220px] flex flex-col items-center justify-center">
          {!isOpen ? (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="flex flex-col items-center gap-3">
              <MailOpen className="h-12 w-12 text-pink-500 animate-bounce" />
              <p className="font-semibold text-slate-700 dark:text-slate-200">Click to open your envelope</p>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Heart className="h-8 w-8 text-red-500 mx-auto mb-4 fill-red-500" />
              <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                "{message}"
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}