import React, { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';

export default function CountdownTimer({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="my-10 flex flex-col items-center">
      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 mb-3">
        <Activity className="h-4 w-4 animate-pulse" />
        Countdown To Celebration
      </div>

      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-center">
        {Object.entries(timeLeft).map(([label, value]) => (
          <div
            key={label}
            className="flex flex-col rounded-2xl bg-white/70 dark:bg-slate-900/70 p-4 shadow-md backdrop-blur border border-teal-200/50 dark:border-slate-800 min-w-[80px] sm:min-w-[90px] transition-transform hover:scale-105"
          >
            <span className="text-3xl sm:text-4xl font-extrabold text-teal-600 dark:text-teal-400 tracking-tight">
              {String(value).padStart(2, '0')}
            </span>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}