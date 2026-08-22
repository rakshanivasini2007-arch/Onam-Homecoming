import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { SMART_RECOMMENDATIONS } from '../../data/mockData';
import { Sparkles, CheckCircle2, ArrowRight, Clock, MapPin, IndianRupee } from 'lucide-react';

export const SmartRecommendations: React.FC = () => {
  const { allTravelOptions, startSeatSelection, showToast } = useTravel();

  const handleSelectRecommendation = (travelOptionId: string) => {
    const target = allTravelOptions.find((opt) => opt.id === travelOptionId);
    if (target) {
      startSeatSelection(target);
      showToast('Smart Pick Selected', `Opening seat reservation for ${target.provider}`, 'success');
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#FAF7F2] to-amber-50/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Journey Intelligence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-emerald-950">
            Your Smart Onam Travel Assistant
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Personalized recommendations curated for comfort, timing, and zero festive travel fatigue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SMART_RECOMMENDATIONS.map((rec) => (
            <div
              key={rec.id}
              className="relative rounded-3xl bg-white p-7 shadow-xl shadow-amber-900/5 border-2 border-amber-300/70 hover:border-amber-400 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Badge */}
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold shadow-sm">
                  {rec.badge}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-emerald-950 mb-1 group-hover:text-emerald-800 transition-colors">
                  {rec.title}
                </h3>
                <p className="text-xs text-emerald-700 font-semibold mb-3">
                  Operator: {rec.provider}
                </p>

                <p className="text-xs text-slate-600 italic bg-amber-50/70 p-3 rounded-2xl border border-amber-100 mb-5 leading-relaxed">
                  “{rec.tagline}”
                </p>

                {/* Timing details */}
                <div className="space-y-2 mb-6 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> Departure
                    </span>
                    <span className="font-bold text-slate-800">{rec.departure}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" /> Arrival
                    </span>
                    <span className="font-bold text-emerald-900">{rec.arrival}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200">
                    <span className="text-slate-500">Duration</span>
                    <span className="font-semibold text-slate-700">{rec.duration}</span>
                  </div>
                </div>

                {/* Why this option list */}
                <div className="space-y-2 mb-6">
                  <span className="text-xs font-bold text-emerald-950 uppercase tracking-wider block">
                    Why this option?
                  </span>
                  {rec.reasons.map((reason, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Price & Button */}
              <div className="pt-4 border-t border-amber-100 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] text-slate-500">All-Inclusive Fare</span>
                  <span className="text-xl font-black text-emerald-950">
                    {rec.price}
                  </span>
                </div>

                <button
                  onClick={() => handleSelectRecommendation(rec.travelOptionId)}
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-950 text-amber-300 hover:text-amber-200 text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
                >
                  <span>View Seats</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
