import React from 'react';

export const PookalamPetals: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Decorative Traditional Kerala Lamp Silhouette / Floating Marigold Petals */}
      <div className="absolute top-10 left-[8%] w-6 h-6 rounded-full bg-amber-400/20 blur-[1px] animate-float-slow" />
      <div className="absolute top-40 right-[12%] w-8 h-8 rounded-full bg-orange-500/20 blur-[1px] animate-float-delayed" />
      <div className="absolute top-72 left-[18%] w-5 h-5 rounded-full bg-emerald-600/15 blur-[1px] animate-float-slow" />
      <div className="absolute bottom-32 right-[8%] w-10 h-10 rounded-full bg-yellow-400/25 blur-[1px] animate-float-delayed" />
      <div className="absolute bottom-16 left-[5%] w-7 h-7 rounded-full bg-red-500/20 blur-[1px] animate-float-slow" />
      
      {/* Subtle Pookalam Geometric Vector in background corner */}
      <svg
        className="absolute -right-24 -top-24 w-96 h-96 text-amber-500/5 animate-spin-slow pointer-events-none"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeWidth="3" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M100 10 L115 70 L175 70 L125 110 L145 170 L100 135 L55 170 L75 110 L25 70 L85 70 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="20" fill="currentColor" fillOpacity="0.2" />
      </svg>

      <svg
        className="absolute -left-20 bottom-10 w-80 h-80 text-emerald-800/5 animate-spin-slow pointer-events-none"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M100 20 C140 20 180 60 180 100 C180 140 140 180 100 180 C60 180 20 140 20 100 C20 60 60 20 100 20 Z" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
        <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </div>
  );
};
