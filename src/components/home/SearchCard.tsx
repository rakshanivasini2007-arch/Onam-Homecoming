import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { POPULAR_CITIES } from '../../data/mockData';
import {
  MapPin,
  Calendar,
  Bus,
  Train,
  Sparkles,
  ArrowRightLeft,
  Search
} from 'lucide-react';
import { TravelMode } from '../../types/travel';

export const SearchCard: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const {
    fromCity,
    setFromCity,
    toCity,
    setToCity,
    travelDate,
    setTravelDate,
    returnDate,
    setReturnDate,
    travelMode,
    setTravelMode,
    searchTravel
  } = useTravel();

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchTravel();
  };

  return (
    <div
      className={`relative z-20 w-full max-w-5xl mx-auto rounded-3xl p-6 sm:p-8 bg-white/95 backdrop-blur-xl shadow-2xl border border-amber-400/40 ${
        compact ? 'shadow-lg border-amber-300/30 p-5' : 'gold-glow'
      }`}
    >
      {/* Top Banner Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-amber-100">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌴</span>
          <div>
            <h3 className="text-base sm:text-lg font-serif font-bold text-emerald-950">
              Quick Journey Search
            </h3>
            <p className="text-xs text-slate-500">
              Guaranteed seats on KSRTC Swift, Private Volvos & Southern Railways
            </p>
          </div>
        </div>

        {/* Travel Mode Pills */}
        <div className="inline-flex p-1 rounded-2xl bg-emerald-50 border border-emerald-100">
          {(
            [
              { id: 'all', label: 'All Modes', icon: Sparkles },
              { id: 'bus', label: 'Buses Only', icon: Bus },
              { id: 'train', label: 'Trains Only', icon: Train }
            ] as { id: TravelMode; label: string; icon: any }[]
          ).map((item) => {
            const Icon = item.icon;
            const isSelected = travelMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTravelMode(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-emerald-900 text-amber-300 shadow-md'
                    : 'text-emerald-900 hover:text-emerald-950 hover:bg-emerald-100/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-400' : 'text-emerald-700'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSearchSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* From City */}
          <div className="md:col-span-5 relative">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-900 mb-1">
              Leaving From (Origin)
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
              <select
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-amber-50/40 border border-amber-200/80 focus:border-emerald-700 focus:bg-white focus:outline-none text-sm font-semibold text-slate-800 transition-all cursor-pointer"
              >
                <optgroup label="Major Hubs">
                  <option value="Bengaluru">Bengaluru (Majestic / Madiwala)</option>
                  <option value="Chennai">Chennai (CMBT / Central)</option>
                  <option value="Hyderabad">Hyderabad (MGBS / Secunderabad)</option>
                  <option value="Mumbai">Mumbai (Borivali / Dadar)</option>
                  <option value="Delhi">Delhi (NDLS / Sarai Kale Khan)</option>
                </optgroup>
                <optgroup label="Kerala Cities">
                  <option value="Kochi">Kochi (Ernakulam)</option>
                  <option value="Kozhikode">Kozhikode</option>
                  <option value="Thiruvananthapuram">Thiruvananthapuram</option>
                </optgroup>
              </select>
            </div>
          </div>

          {/* Swap Button */}
          <div className="md:col-span-2 flex justify-center -my-1 md:my-0 md:pt-5">
            <button
              type="button"
              onClick={handleSwapCities}
              className="p-2.5 rounded-full bg-amber-100 hover:bg-amber-200 text-emerald-900 border border-amber-300 shadow-sm transition-transform hover:rotate-180 duration-300"
              title="Swap Origin and Destination"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* To City */}
          <div className="md:col-span-5 relative">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-900 mb-1">
              Going Home To (Destination)
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-amber-600 absolute left-3.5 top-3.5" />
              <select
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-amber-50/40 border border-amber-200/80 focus:border-emerald-700 focus:bg-white focus:outline-none text-sm font-semibold text-slate-800 transition-all cursor-pointer"
              >
                <optgroup label="Kerala Destinations">
                  <option value="Kochi">Kochi (Vytilla / Ernakulam Jn)</option>
                  <option value="Thiruvananthapuram">Thiruvananthapuram (Central)</option>
                  <option value="Kozhikode">Kozhikode (Mavoor Rd / Railway)</option>
                  <option value="Thrissur">Thrissur (Swaraj Round / Station)</option>
                  <option value="Kottayam">Kottayam (KSRTC / Station)</option>
                  <option value="Palakkad">Palakkad (KSRTC / Jn)</option>
                  <option value="Kannur">Kannur (Central)</option>
                  <option value="Alappuzha">Alappuzha (KSRTC / Backwaters)</option>
                </optgroup>
                <optgroup label="Other Hubs">
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="Chennai">Chennai</option>
                </optgroup>
              </select>
            </div>
          </div>
        </div>

        {/* Date Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 pt-2 items-center">
          <div className="md:col-span-4">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-900 mb-1">
              Onam Travel Date
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
              <input
                type="date"
                required
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-amber-50/40 border border-amber-200/80 focus:border-emerald-700 focus:bg-white focus:outline-none text-xs font-semibold text-slate-800 cursor-pointer"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-900 mb-1">
              Return Journey <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                placeholder="Optional return"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-amber-50/40 border border-amber-200/80 focus:border-emerald-700 focus:bg-white focus:outline-none text-xs font-semibold text-slate-800 cursor-pointer"
              />
            </div>
          </div>

          <div className="md:col-span-4 sm:col-span-2 pt-2 sm:pt-4 md:pt-4">
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-900 to-emerald-950 text-amber-300 hover:text-amber-200 font-bold text-sm shadow-xl hover:shadow-emerald-900/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 border border-amber-400/30 group"
            >
              <Search className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>Find My Journey Home</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
