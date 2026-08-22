import React from 'react';
import { TESTIMONIALS } from '../../data/mockData';
import { Star, Quote, Heart } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-emerald-950 text-white relative overflow-hidden">
      {/* Decorative Kasavu ribbon */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3 border border-amber-500/30">
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            <span>Community Love</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-200">
            Loved by Malayalees Everywhere
          </h2>
          <p className="mt-2 text-emerald-200/80 text-sm">
            Hear from travellers who made their festive journey back home completely stress-free.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="relative rounded-3xl p-7 bg-emerald-900/50 border border-amber-500/30 backdrop-blur-md flex flex-col justify-between hover:border-amber-400 hover:bg-emerald-900/70 transition-all duration-300 shadow-xl"
            >
              <div>
                <Quote className="w-8 h-8 text-amber-400/40 mb-3" />
                <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed italic mb-6">
                  “{t.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-emerald-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-amber-400"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-amber-200">{t.name}</h4>
                    <p className="text-[10px] text-emerald-300/80">{t.role}</p>
                    <span className="text-[10px] text-amber-400 font-semibold">{t.route}</span>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 text-amber-400">
                  {[...Array(t.rating)].map((_, rIdx) => (
                    <Star key={rIdx} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
