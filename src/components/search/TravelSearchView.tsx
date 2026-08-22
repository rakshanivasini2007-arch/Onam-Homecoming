import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { SearchFilter } from './SearchFilter';
import { TravelCard } from './TravelCard';
import { ArrowRightLeft, Calendar, Sparkles, SlidersHorizontal, MapPin, ArrowRight } from 'lucide-react';

export const TravelSearchView: React.FC = () => {
  const {
    fromCity,
    toCity,
    travelDate,
    filteredTravelOptions,
    filters,
    setFilters,
    setCurrentView,
    resetFilters
  } = useTravel();

  const sortOptions = [
    { id: 'price_asc', label: 'Lowest Price' },
    { id: 'duration_asc', label: 'Fastest Journey' },
    { id: 'departure_asc', label: 'Earliest Departure' },
    { id: 'rating_desc', label: 'Highest Rated' }
  ];

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#FAF7F2]">
      {/* Route Header Banner */}
      <div className="bg-emerald-950 text-white py-8 border-b border-amber-500/20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 text-xl sm:text-2xl font-serif font-bold text-amber-200">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  {fromCity}
                </span>
                <ArrowRight className="w-5 h-5 text-amber-400" />
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-5 h-5 text-amber-400" />
                  {toCity}
                </span>
              </div>
              <p className="text-xs text-emerald-200/80 mt-1 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                Travel Date: <span className="font-bold text-white">{travelDate || 'Sep 04, 2026'}</span> • Showing {filteredTravelOptions.length} festive services
              </p>
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('quick-search-section');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  setCurrentView('home');
                }
              }}
              className="px-4 py-2 rounded-xl bg-emerald-900 hover:bg-emerald-800 border border-amber-500/30 text-amber-300 text-xs font-semibold self-start md:self-auto transition-colors flex items-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Modify Search
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Filter Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <SearchFilter />
            </div>
          </div>

          {/* Right Travel Cards List */}
          <div className="lg:col-span-8 space-y-5">
            {/* Sorting Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white border border-amber-200/80 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 pl-2">
                Sort By:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        sortBy: opt.id as any
                      }))
                    }
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      filters.sortBy === opt.id
                        ? 'bg-emerald-900 text-amber-300 shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-amber-100/50 hover:text-emerald-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cards Feed */}
            {filteredTravelOptions.length > 0 ? (
              <div className="space-y-4">
                {filteredTravelOptions.map((option) => (
                  <TravelCard key={option.id} option={option} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 px-4 rounded-3xl bg-white border border-amber-200/80 shadow-md">
                <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-2xl mx-auto mb-4">
                  🌸
                </div>
                <h3 className="text-lg font-serif font-bold text-emerald-950">
                  No direct journeys match your active filters
                </h3>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  Try adjusting the maximum budget slider or selecting 'All' departure times to view all Onam special services.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-5 px-5 py-2.5 rounded-xl bg-emerald-900 text-amber-300 text-xs font-bold hover:bg-emerald-950 transition-colors shadow-sm"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
