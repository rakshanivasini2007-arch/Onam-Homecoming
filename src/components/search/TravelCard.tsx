import React from 'react';
import { TravelOption } from '../../types/travel';
import { useTravel } from '../../context/TravelContext';
import {
  Bus,
  Train,
  Star,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  IndianRupee
} from 'lucide-react';

export const TravelCard: React.FC<{ option: TravelOption }> = ({ option }) => {
  const { startSeatSelection } = useTravel();

  const isBus = option.mode === 'bus';

  return (
    <div className="group rounded-3xl bg-white p-5 sm:p-6 shadow-xl shadow-amber-900/5 border border-amber-200/80 hover:border-amber-400 hover:shadow-2xl transition-all duration-300">
      {/* Top Banner with Provider & Tags */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-amber-100/80">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-md ${
              isBus
                ? 'bg-gradient-to-br from-emerald-700 to-emerald-950'
                : 'bg-gradient-to-br from-amber-600 to-amber-900'
            }`}
          >
            {isBus ? <Bus className="w-5 h-5" /> : <Train className="w-5 h-5" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold text-emerald-950">
                {option.provider}
              </h3>
              {option.tag && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-emerald-950 text-[10px] font-extrabold uppercase tracking-wide shadow-sm">
                  {option.tag}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {isBus ? option.busType : `${option.trainNumber} • ${option.trainType}`}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200/70">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
          <span className="text-xs font-bold text-emerald-950">{option.rating}</span>
          <span className="text-[10px] text-slate-500">({option.reviewsCount})</span>
        </div>
      </div>

      {/* Main Schedule & Route Row */}
      <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Departure */}
        <div className="md:col-span-4 flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-2xl font-black text-slate-900 font-mono">
              {option.departureTime}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold uppercase">
              {option.fromCity}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium truncate mt-0.5" title={option.fromStation}>
            {option.fromStation}
          </p>
        </div>

        {/* Journey Duration Vector */}
        <div className="md:col-span-4 flex flex-col items-center justify-center">
          <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            {option.duration}
          </span>
          <div className="w-full max-w-[160px] flex items-center my-1">
            <div className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
            <div className="h-0.5 flex-1 bg-gradient-to-r from-emerald-500 via-amber-400 to-amber-600" />
            <div className="w-2 h-2 rounded-full bg-amber-600 shrink-0" />
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            {option.isDirect ? 'Direct Express' : 'Connecting Route'}
          </span>
        </div>

        {/* Arrival */}
        <div className="md:col-span-4 flex flex-col md:items-end">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold uppercase">
              {option.toCity}
            </span>
            <span className="text-2xl font-black text-emerald-950 font-mono">
              {option.arrivalTime}
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium truncate mt-0.5" title={option.toStation}>
            {option.toStation}
          </p>
        </div>
      </div>

      {/* Amenities & Highlights */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
        {option.amenities.map((item, aIdx) => (
          <span
            key={aIdx}
            className="text-[11px] px-2.5 py-1 rounded-lg bg-amber-50/80 text-emerald-950 font-medium flex items-center gap-1 border border-amber-200/50"
          >
            <Sparkles className="w-2.5 h-2.5 text-amber-500" />
            {item}
          </span>
        ))}
      </div>

      {/* Bottom Booking Action Bar */}
      <div className="mt-5 pt-4 border-t border-amber-100/80 flex flex-wrap items-center justify-between gap-4">
        {/* Availability counter */}
        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full ${
              option.availableSeats <= 8
                ? 'bg-rose-100 text-rose-800 animate-pulse'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            {option.availableSeats} seats left
          </span>
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            out of {option.totalSeats} total
          </span>
        </div>

        {/* Price & View Seats Button */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="block text-[10px] text-slate-400 uppercase tracking-wider">Starts at</span>
            <span className="text-2xl font-black text-emerald-950 flex items-center justify-end font-mono">
              <IndianRupee className="w-4 h-4" />
              {option.basePrice}
            </span>
          </div>

          <button
            onClick={() => startSeatSelection(option)}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-900 to-emerald-950 hover:from-emerald-700 hover:to-emerald-900 text-amber-300 font-bold text-xs shadow-lg hover:shadow-emerald-950/30 hover:scale-105 transition-all flex items-center gap-2 border border-amber-400/40"
          >
            <span>View Seats</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
