import React from 'react';
import { FESTIVAL_STORIES } from '../../data/mockData';
import { Sparkles, Heart } from 'lucide-react';

export const FestivalStory: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-[#FAF7F2] to-[#FAF7F2] relative overflow-hidden">
      {/* Decorative Pookalam Radial Ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-200/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>Nostalgia & Heritage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-emerald-950">
            “Home is Where Onam Begins”
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            No matter how far tech jobs or life took you across cities, the fragrance of fresh marigolds, the crackle of banana chips in coconut oil, and the warmth of family smiles pull every Malayalee heart straight back home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FESTIVAL_STORIES.map((story, idx) => (
            <div
              key={idx}
              className="group rounded-3xl overflow-hidden bg-white border border-amber-200/70 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-900/90 text-amber-300 text-[11px] font-bold tracking-wide backdrop-blur-sm border border-amber-400/30">
                  {story.tag}
                </span>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h4 className="text-lg font-serif font-bold text-amber-100">{story.title}</h4>
                  <p className="text-xs text-amber-200/80">{story.subtitle}</p>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {story.desc}
                </p>

                <div className="mt-6 pt-4 border-t border-amber-100 flex items-center justify-between text-xs text-amber-800 font-bold">
                  <span>Celebrate Together</span>
                  <Sparkles className="w-4 h-4 text-amber-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
