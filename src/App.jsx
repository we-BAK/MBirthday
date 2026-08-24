import React from 'react';
import HeroSection from './components/HeroSection';
import MemoryGallery from './components/MemoryGallery';
import MessageCard from './components/MessageCard';

export default function App() {
  const bestieName = "Alex"; // Replace with your bestie's name
  const personalMessage = "Happy Birthday to my absolute favorite person! Thank you for always being there, making me laugh until my stomach hurts, and being the best friend anyone could ever ask for. Here's to another year of legendary adventures!";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <HeroSection bestieName={bestieName} />
      <MemoryGallery />
      <MessageCard message={personalMessage} />
      
      <footer className="py-8 text-center text-sm text-slate-500">
        Crafted with ❤️ just for you on your special day.
      </footer>
    </div>
  );
}