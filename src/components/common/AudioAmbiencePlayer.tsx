import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, Music } from 'lucide-react';
import { useTravel } from '../../context/TravelContext';

export const AudioAmbiencePlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<any>(null);
  const { showToast } = useTravel();

  // Pentatonic scale frequencies in Hz (Kerala flute / festive melody notes)
  // Notes corresponding to Indian classical Mohanam / Bhupali raga (C D E G A C)
  const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];

  const playNote = (freq: number, duration = 1.2) => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    // Warm envelope
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  const toggleAmbience = () => {
    if (!isPlaying) {
      // Start audio context
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      setIsPlaying(true);
      showToast('Festive Ambience', 'Playing soft traditional Kerala temple notes 🌸', 'info');

      // Play continuous soft random notes from Mohanam raga
      intervalRef.current = setInterval(() => {
        const randomNote = notes[Math.floor(Math.random() * notes.length)];
        playNote(randomNote, 1.8);
      }, 1400);
    } else {
      setIsPlaying(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  return (
    <button
      onClick={toggleAmbience}
      className={`fixed bottom-6 left-6 z-40 p-3 rounded-2xl border flex items-center gap-2 text-xs font-bold shadow-2xl backdrop-blur-md transition-all duration-300 ${
        isPlaying
          ? 'bg-amber-400 border-amber-300 text-emerald-950 scale-105 ring-4 ring-amber-300/40'
          : 'bg-emerald-950/90 border-amber-500/40 text-amber-300 hover:bg-emerald-900 hover:scale-105'
      }`}
      title="Toggle Festive Kerala Soundscape"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 text-emerald-950 animate-bounce" />
          <span className="hidden sm:inline font-mono">Festive Music: ON</span>
        </>
      ) : (
        <>
          <Music className="w-4 h-4 text-amber-400" />
          <span className="hidden sm:inline">Festive Ambience</span>
        </>
      )}
    </button>
  );
};
