import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Heart, Stethoscope, ShieldCheck, Sparkles } from 'lucide-react';

export default function MessageCard({ message }) {
  const [isOpen, setIsOpen] = useState(false);

  // Handwritten Amharic + English message for Maki
  const personalMessage = message || `ዝም ብዬ ሳስብ "ለምን ይሆን ይህችን ሴት አብዝቼ የምወዳት?" ብዬ ራሴን ጠየቅኩ። መልሱ ግን አጭርና ግልጽ ነበር፦ አንቺን አለመውደድ አይቻልም!

እህቴ፣ የልብ ጓደኛዬ፣ ስከፋ የምሮጥብሽና መሸሸጊያዬ፣ የኔ ባለመልካም ህሊና... በጣም ነው የምወድሽ! Sometimes, some people are truly a part of us. የሰው ልጅ ተወልዶ ለሌላው ትርጉም የሚሰጠው የልብ ሰላም ሲሆን ነው፤ የነገርሽ ሁሉ — መወለድሽ፣ ስኬትሽ፣ መኖርሽ— ለኔ ትልቅ ደስታ ነው። You are one of those rare and special people in my life.

የቤተሰባችን ዶክተር! በርትተሽ ተማሪ፤ እኔም መንፈሴም ከጎንሽ ነን። መድኃኔዓለም መልካሙን ሁሉ አብዝቶ ይስጥሽ፤ ትርጉም ያለውና በበረከት የተሞላ ዘመን ያድርግልሽ!

Love you so much, and wishing you all the very best! Happy Birthday! 🎂✨`;

  return (
    <section className="py-16 px-4 w-full max-w-7xl mx-auto text-center" id="letter">
      {/* Import Google Handwriting Font Caveat */}
      <link
        href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap"
        rel="stylesheet"
      />

      <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-pink-700 dark:border-pink-900/50 dark:bg-pink-950/60 dark:text-pink-300 mb-3">
        <Heart className="h-4 w-4 text-rose-500 fill-rose-500 animate-pulse" />
        Rx From The Heart
      </div>

      <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-6">
        A Special Note For Dr. Maki 💌
      </h2>

      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer rounded-3xl bg-gradient-to-br from-teal-500 via-pink-500 to-purple-600 p-1 shadow-2xl transition-transform hover:scale-[1.01]"
      >
        <div className="rounded-[22px] bg-amber-50/95 dark:bg-slate-900 p-6 sm:p-10 min-h-[340px] flex flex-col items-center justify-center relative overflow-hidden">
          
          {!isOpen ? (
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="flex flex-col items-center gap-4">
              
              {/* Doctor's Wax Seal Stamp Envelope */}
              <div className="relative flex items-center justify-center">
                <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 p-1 shadow-xl flex items-center justify-center animate-bounce">
                  <div className="h-full w-full rounded-full border-2 border-dashed border-amber-200 flex items-center justify-center bg-rose-700 text-amber-200">
                    <Stethoscope className="h-10 w-10" />
                  </div>
                </div>
                <div className="absolute -top-1 -right-1 bg-teal-400 text-slate-900 rounded-full p-1 text-xs font-black shadow-sm">
                  Rx
                </div>
              </div>

              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100 text-xl">
                  Dr. Maki's Confidential Letter ✉️
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Tap to break the doctor's wax seal & open your letter
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full text-left"
            >
              <div className="flex items-center justify-between pb-4 border-b border-amber-200/60 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-2 text-rose-500 font-bold text-sm">
                  <Heart className="h-5 w-5 fill-rose-500 animate-pulse" />
                  <span>Handwritten Sisterly Love</span>
                </div>
                <span className="text-xs font-semibold text-slate-400">Tap card to fold letter</span>
              </div>

              {/* Lined Paper / Handwritten Styled Letter */}
              <div 
                className="p-6 md:p-8 rounded-2xl bg-[#fffef0] dark:bg-slate-800 shadow-inner border border-amber-200/80 dark:border-slate-700 leading-relaxed text-slate-900 dark:text-amber-100"
                style={{
                  backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #e2e8f0 31px, #e2e8f0 32px)',
                  backgroundAttachment: 'local',
                  fontFamily: '"Caveat", cursive, sans-serif',
                  fontSize: '1.5rem',
                  letterSpacing: '0.02em',
                }}
              >
                {personalMessage.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-6 whitespace-pre-line text-slate-800 dark:text-amber-100 font-medium">
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
}