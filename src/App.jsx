// src/App.jsx
import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import FlowerShower from './components/FlowerShower';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DoctorPrescription from './components/DoctorPrescription';
import DancingSingingSurprise from './components/DancingSingingSurprise';
import MemoryGallery from './components/MemoryGallery';
import MessageCard from './components/MessageCard';

export default function App() {
  const bestieName = 'Maki';

  // Handwritten birthday message for Maki
  const amharicLetter = `ዝም ብዬ ሳስብ "ለምን ይሆን ይህችን ሴት አብዝቼ የምወዳት?" ብዬ ራሴን ጠየቅኩ። መልሱ ግን አጭርና ግልጽ ነበር፦ አንቺን አለመውደድ አይቻልም!

እህቴ፣ የልብ ጓደኛዬ፣ ስከፋ የምሮጥብሽና መሸሸጊያዬ፣ የኔ ባለመልካም ህሊና... በጣም ነው የምወድሽ! Sometimes, some people are truly a part of us. የሰው ልጅ ተወልዶ ለሌላው ትርጉም የሚሰጠው የልብ ሰላም ሲሆን ነው፤ የነገርሽ ሁሉ — መወለድሽ፣ ስኬትሽ፣ መኖርሽ— ለኔ ትልቅ ደስታ ነው። You are one of those rare and special people in my life.

የቤተሰባችን ዶክተር! በርትተሽ ተማሪ፤ እኔም መንፈሴም ከጎንሽ ነን። መድኃኔዓለም መልካሙን ሁሉ አብዝቶ ይስጥሽ፤ ትርጉም ያለውና በበረከት የተሞላ ዘመን ያድርግልሽ!

Love you so much, and wishing you all the very best! Happy Birthday! 🎂✨`;

  useEffect(() => {
    const duration = 2800;
    const end = Date.now() + duration;

    const colors = ['#14b8a6', '#ec4899', '#c084fc', '#fbbf24', '#a78bfa', '#f472b6'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
        gravity: 0.8,
        scalar: 1.1,
        drift: 1,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
        gravity: 0.8,
        scalar: 1.1,
        drift: -1,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    const flourishTimer = setTimeout(frame, 250);
    return () => clearTimeout(flourishTimer);
  }, []);

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(circle_at_top,_rgba(20,184,166,0.14),_transparent_35%),linear-gradient(180deg,#fffafc_0%,#f4fbf9_35%,#f7f3ff_70%,#fdf2f8_100%)] text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100 overflow-x-hidden">
      
      {/* Flourishing Flower Shower on Web Open */}
      <FlowerShower />

      {/* Sticky Top Header Navigation */}
      <Navbar bestieName={bestieName} />

      {/* Main Full-Width Content Sections */}
      <main className="w-full px-4 sm:px-8 space-y-12">
        <HeroSection bestieName={bestieName} />
        <DoctorPrescription name={bestieName} />
        <DancingSingingSurprise name={bestieName} />
        <MemoryGallery />
        <MessageCard message={amharicLetter} />
      </main>

      {/* Footer */}
      <footer className="py-12 w-full text-center text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200/40 dark:border-slate-800/40 mt-20">
        <p className="font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-1.5">
          Crafted with ❤️ for Dr. {bestieName} on her special day 🩺✨
        </p>
        <p className="text-xs text-slate-400 mt-1">
          May Medhane Alem bless your medical journey with wisdom, joy, and peace.
        </p>
      </footer>

    </div>
  );
}