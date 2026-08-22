import React, { useState, useEffect } from 'react';
import { Sparkles, Heart } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer: React.FC = () => {
  // Target Thiruvonam 2026 (September 5, 2026 06:00:00 AM IST)
  const targetDate = new Date('2026-09-05T06:00:00').getTime();

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 14, hours: 8, minutes: 24, seconds: 12 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds }
  ];

  return (
    <div className="relative z-10 w-full max-w-4xl mx-auto my-6 px-4">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950/90 via-emerald-900/90 to-emerald-950/90 text-white p-6 sm:p-8 shadow-2xl border border-amber-500/40 backdrop-blur-md">
        {/* Subtle Kasavu Gold Ribbon Accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold tracking-wider uppercase border border-amber-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              Thiruvonam 2026 Countdown
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-100 flex items-center justify-center md:justify-start gap-2">
              The Journey Home Begins Soon
              <Heart className="w-5 h-5 text-red-400 fill-red-400 inline" />
            </h3>
            <p className="text-emerald-200/80 text-sm max-w-md">
              Kerala is getting ready for Pookalams, Sadya, and family reunions. Book your seat before festive rush!
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 shrink-0">
            {timeUnits.map((unit, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-2.5 sm:p-4 rounded-xl bg-black/30 border border-amber-500/30 shadow-inner min-w-[62px] sm:min-w-[78px]"
              >
                <span className="text-2xl sm:text-3xl font-bold font-mono text-amber-300">
                  {unit.value < 10 ? `0${unit.value}` : unit.value}
                </span>
                <span className="text-[10px] sm:text-xs text-amber-200/70 font-medium uppercase tracking-wider mt-0.5">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
