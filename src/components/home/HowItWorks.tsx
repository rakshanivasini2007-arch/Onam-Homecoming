import React from 'react';
import { Compass, Search, Ticket, Sparkles } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Plan Your Route',
      description: 'Choose your origin, native home destination in Kerala, and preferred festive travel dates.',
      icon: Compass,
      accent: 'from-amber-400 to-yellow-500',
      badge: 'Step 1'
    },
    {
      step: '02',
      title: 'Discover Travel',
      description: 'Compare KSRTC Swift AC Sleepers, private luxury coaches, and high-speed Vande Bharat trains.',
      icon: Search,
      accent: 'from-emerald-500 to-emerald-700',
      badge: 'Step 2'
    },
    {
      step: '03',
      title: 'Reserve Your Seat',
      description: 'Pick your exact upper/lower sleeper berth or train coach seat with live interactive deck maps.',
      icon: Ticket,
      accent: 'from-orange-500 to-amber-600',
      badge: 'Step 3'
    },
    {
      step: '04',
      title: 'Celebrate Onam',
      description: 'Coordinate doorstep station pickup with family, share your live ETA, and enjoy Onasadya!',
      icon: Sparkles,
      accent: 'from-rose-500 to-amber-500',
      badge: 'Step 4'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#FAF7F2] via-amber-50/30 to-[#FAF7F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3">
            <span>✨</span>
            <span>Simple, Stress-Free Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-emerald-950">
            How Onam Homecoming Works
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            From city bustle to traditional courtyard pookalams in four seamless steps.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-3xl p-6 sm:p-7 bg-white shadow-xl shadow-amber-900/5 border border-amber-200/60 hover:border-amber-400 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-serif font-black text-amber-500/80">
                      {item.step}
                    </span>
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-100/70 text-emerald-900 text-[10px] font-bold uppercase tracking-wider mb-2">
                    {item.badge}
                  </span>

                  <h3 className="text-lg font-bold text-emerald-950 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-amber-100/80 flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <span>Guaranteed Booking</span>
                  <span className="text-amber-500">✓</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
