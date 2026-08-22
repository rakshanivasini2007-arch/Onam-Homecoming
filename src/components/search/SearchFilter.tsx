import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { TravelMode } from '../../types/travel';
import { Filter, RotateCcw, Bus, Train, Sparkles, Clock, IndianRupee } from 'lucide-react';

export const SearchFilter: React.FC = () => {
  const { filters, setFilters, resetFilters } = useTravel();

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-amber-900/5 border border-amber-200/80 space-y-6">
      {/* Filter Header */}
      <div className="flex items-center justify-between pb-4 border-b border-amber-100">
        <div className="flex items-center gap-2 text-emerald-950 font-bold text-base">
          <Filter className="w-4 h-4 text-emerald-700" />
          <span>Filter Results</span>
        </div>
        <button
          onClick={resetFilters}
          className="flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-900 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Travel Mode */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-2.5">
          Travel Mode
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(
            [
              { id: 'all', label: 'All', icon: Sparkles },
              { id: 'bus', label: 'Buses', icon: Bus },
              { id: 'train', label: 'Trains', icon: Train }
            ] as { id: TravelMode; label: string; icon: any }[]
          ).map((item) => {
            const Icon = item.icon;
            const isSelected = filters.mode === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setFilters((prev) => ({ ...prev, mode: item.id }))}
                className={`flex flex-col items-center justify-center p-2.5 rounded-2xl border text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-emerald-900 border-emerald-900 text-amber-300 shadow-md'
                    : 'bg-[#FAF7F2] border-amber-200/70 text-slate-700 hover:border-amber-400'
                }`}
              >
                <Icon className={`w-4 h-4 mb-1 ${isSelected ? 'text-amber-400' : 'text-emerald-800'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Departure Time Slots */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-2.5">
          Departure Time
        </label>
        <div className="space-y-1.5 text-xs">
          {[
            { id: 'all', label: 'Any Time' },
            { id: 'morning', label: 'Morning (05:00 - 12:00)' },
            { id: 'afternoon', label: 'Afternoon (12:00 - 17:00)' },
            { id: 'evening', label: 'Evening (17:00 - 21:00)' },
            { id: 'night', label: 'Night (21:00 - 05:00)' }
          ].map((slot) => (
            <label
              key={slot.id}
              className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-colors ${
                filters.departureTime === slot.id
                  ? 'bg-amber-100/80 text-emerald-950 font-bold'
                  : 'hover:bg-amber-50 text-slate-600'
              }`}
            >
              <span className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-emerald-700" />
                {slot.label}
              </span>
              <input
                type="radio"
                name="departureTime"
                checked={filters.departureTime === slot.id}
                onChange={() =>
                  setFilters((prev) => ({
                    ...prev,
                    departureTime: slot.id as any
                  }))
                }
                className="text-emerald-800 focus:ring-emerald-700"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Max Price Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold uppercase tracking-wider text-emerald-950">
            Max Budget / Seat
          </label>
          <span className="text-xs font-bold text-emerald-900 flex items-center">
            <IndianRupee className="w-3 h-3" />
            {filters.maxPrice}
          </span>
        </div>
        <input
          type="range"
          min="500"
          max="3500"
          step="50"
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              maxPrice: parseInt(e.target.value, 10)
            }))
          }
          className="w-full accent-emerald-800 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1">
          <span>₹500</span>
          <span>₹2,000</span>
          <span>₹3,500</span>
        </div>
      </div>

      {/* Festive Notice Box */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30">
        <p className="text-[11px] font-bold text-amber-900 flex items-center gap-1 mb-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          Onam Special Operators
        </p>
        <p className="text-[10px] text-emerald-900/80 leading-relaxed">
          All listed KSRTC Gajaraj & Southern Railways services include Onam Tatkal quota safeguards.
        </p>
      </div>
    </div>
  );
};
