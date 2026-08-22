import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { POPULAR_ROUTES } from '../../data/mockData';
import { ArrowRight, Bus, Train, Clock, IndianRupee } from 'lucide-react';

export const PopularRoutes: React.FC = () => {
  const { setFromCity, setToCity, searchTravel } = useTravel();

  const handleRouteSelect = (from: string, to: string) => {
    setFromCity(from);
    setToCity(to);
    searchTravel();
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
              <span>🚀</span>
              <span>High Festive Frequency</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-emerald-950">
              Popular Onam Travel Corridors
            </h2>
            <p className="mt-2 text-slate-600 text-sm max-w-lg">
              Book the most preferred high-speed routes connecting major Indian tech cities directly to Kerala.
            </p>
          </div>
          <p className="text-xs text-amber-700 font-semibold mt-4 md:mt-0 flex items-center gap-1">
            <span>🔥 85% seats filling fast for Uthradam & Thiruvonam</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {POPULAR_ROUTES.map((route) => (
            <div
              key={route.id}
              className="group relative rounded-3xl overflow-hidden bg-[#FAF7F2] border border-amber-200/80 shadow-md hover:shadow-2xl hover:border-amber-400 transition-all duration-300 flex flex-col"
            >
              {/* Image Banner */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={route.image}
                  alt={`${route.from} to ${route.to}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/30 to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-400 text-emerald-950 text-[11px] font-extrabold uppercase tracking-wider shadow">
                  {route.tag}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="flex items-center gap-2 text-lg font-bold">
                    <span>{route.from}</span>
                    <ArrowRight className="w-4 h-4 text-amber-400" />
                    <span>{route.to}</span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-amber-100">
                    <Bus className="w-4 h-4 text-emerald-700" />
                    <div>
                      <span className="block text-[10px] text-slate-500">Buses Daily</span>
                      <span className="font-bold text-emerald-950">{route.busesCount} options</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-amber-100">
                    <Train className="w-4 h-4 text-amber-600" />
                    <div>
                      <span className="block text-[10px] text-slate-500">Trains Daily</span>
                      <span className="font-bold text-emerald-950">{route.trainsCount} options</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-amber-100">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Avg {route.avgDuration}</span>
                  </div>

                  <div className="text-right">
                    <span className="block text-[10px] text-slate-500">Starting from</span>
                    <span className="text-base font-bold text-emerald-900 flex items-center justify-end">
                      <IndianRupee className="w-3.5 h-3.5" />
                      {route.startingPrice}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleRouteSelect(route.from, route.to)}
                  className="w-full py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-amber-300 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>Explore Route</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
