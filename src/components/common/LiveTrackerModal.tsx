import React, { useState, useEffect } from 'react';
import { Booking } from '../../types/travel';
import { useTravel } from '../../context/TravelContext';
import {
  X,
  Navigation,
  Clock,
  Gauge,
  MapPin,
  Bus,
  Train,
  CheckCircle2,
  Share2,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

export const LiveTrackerModal: React.FC<{
  booking: Booking;
  onClose: () => void;
}> = ({ booking, onClose }) => {
  const { showToast } = useTravel();
  const [speed, setSpeed] = useState(74);

  // Speedometer fluctuation simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed(Math.floor(68 + Math.random() * 14));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const { travelOption, travelDate, pnr } = booking;
  const isBus = travelOption.mode === 'bus';

  const stops = travelOption.stops || [
    { station: travelOption.fromStation, time: travelOption.departureTime, isMajor: true },
    { station: 'Palakkad KSRTC Toll', time: '04:15 AM', isMajor: true },
    { station: 'Thrissur Swaraj Round', time: '05:20 AM', isMajor: true },
    { station: travelOption.toStation, time: travelOption.arrivalTime, isMajor: true }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl bg-slate-900 rounded-3xl border-2 border-amber-400 shadow-2xl overflow-hidden text-white flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 bg-emerald-950 border-b border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center shadow">
              {isBus ? <Bus className="w-5 h-5" /> : <Train className="w-5 h-5" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300">
                  Live Satellite GPS Connected
                </span>
              </div>
              <h3 className="text-lg font-bold text-amber-200">{travelOption.provider}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-emerald-900 text-emerald-200 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-7 overflow-y-auto space-y-6">
          {/* Real-time Dashboard Gauges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Current Speed</span>
                <span className="text-2xl font-black font-mono text-amber-300">{speed} km/h</span>
                <span className="text-[10px] text-emerald-400 block">Cruising Smoothly</span>
              </div>
              <Gauge className="w-8 h-8 text-amber-400" />
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Trip Schedule</span>
                <span className="text-xl font-black text-emerald-400">On Time</span>
                <span className="text-[10px] text-slate-400 block">ETA: {travelOption.arrivalTime}</span>
              </div>
              <Clock className="w-8 h-8 text-emerald-400" />
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Current Location</span>
                <span className="text-sm font-bold text-white block">Walayar - Palakkad</span>
                <span className="text-[10px] text-amber-400 block">Kerala Border Crossed</span>
              </div>
              <Navigation className="w-8 h-8 text-amber-400" />
            </div>
          </div>

          {/* Route Progression Timeline */}
          <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Live Station Timeline ({travelOption.fromCity} ➔ {travelOption.toCity})
            </h4>

            <div className="space-y-4 relative pl-4 border-l-2 border-amber-400/40 ml-2">
              {stops.map((st, idx) => {
                const isPassed = idx === 0;
                const isCurrent = idx === 1;
                return (
                  <div key={idx} className="relative flex items-center justify-between">
                    <div
                      className={`absolute -left-[23px] w-4 h-4 rounded-full border-2 ${
                        isPassed
                          ? 'bg-emerald-500 border-white'
                          : isCurrent
                          ? 'bg-amber-400 border-white ring-4 ring-amber-400/30 animate-pulse'
                          : 'bg-slate-700 border-slate-600'
                      }`}
                    />

                    <div>
                      <span className={`text-xs font-bold ${isCurrent ? 'text-amber-300' : 'text-white'}`}>
                        {st.station}
                      </span>
                      {isCurrent && (
                        <span className="ml-2 text-[10px] px-2 py-0.2 rounded bg-amber-400 text-slate-900 font-bold uppercase">
                          Current Approaching
                        </span>
                      )}
                    </div>

                    <span className="text-xs font-mono text-slate-400">{st.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              showToast('Location Shared', 'Live tracking link copied to clipboard for family WhatsApp.', 'success');
            }}
            className="px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 text-amber-300 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share Live GPS with Family
          </button>

          <button
            onClick={() => {
              showToast('SOS Alert', 'Conductor and 24x7 KSRTC emergency helpline notified.', 'info');
            }}
            className="px-4 py-2 rounded-xl bg-rose-950/70 hover:bg-rose-900 text-rose-300 text-xs font-bold transition-all flex items-center gap-1.5 border border-rose-800"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Onboard Conductor Assistance
          </button>
        </div>
      </div>
    </div>
  );
};
