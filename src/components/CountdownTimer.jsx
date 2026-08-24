import React, { useState, useEffect } from 'react';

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
    <div className="my-12 flex justify-center gap-4 text-center">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="flex flex-col rounded-2xl bg-white/60 dark:bg-slate-800/60 p-4 shadow-sm backdrop-blur border border-slate-200/50 dark:border-slate-700/50 min-w-[75px]">
          <span className="text-3xl font-bold text-purple-600 dark:text-purple-400">{value}</span>
          <span className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">{label}</span>
        </div>
      ))}
    </div>
  );
}