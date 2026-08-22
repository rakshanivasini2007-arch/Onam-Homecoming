import React, { useState } from 'react';
import { X, Sparkles, Heart, Utensils } from 'lucide-react';

interface SadyaItem {
  id: string;
  name: string;
  malayalam: string;
  position: string; // position on the leaf
  desc: string;
  flavor: string;
  top: string;
  left: string;
}

export const SADYA_ITEMS: SadyaItem[] = [
  {
    id: 's1',
    name: 'Upperi (Banana Chips)',
    malayalam: 'ഉപ്പേരി',
    position: 'Bottom Left',
    desc: 'Crispy raw banana slices fried in pure cold-pressed coconut oil.',
    flavor: 'Crispy & Savory',
    top: '75%',
    left: '12%'
  },
  {
    id: 's2',
    name: 'Sharkara Varatti',
    malayalam: 'ശർക്കര വരട്ടി',
    position: 'Bottom Left',
    desc: 'Thick jaggery-coated banana chunks spiced with dried ginger (Chukku) and cumin.',
    flavor: 'Sweet & Aromatic',
    top: '75%',
    left: '24%'
  },
  {
    id: 's3',
    name: 'Inji Puli',
    malayalam: 'ഇഞ്ചിപ്പുളി',
    position: 'Top Left',
    desc: 'Sweet, sour, and fiery ginger-tamarind pickle with green chillies and jaggery.',
    flavor: 'Tangy & Spicy (Digestive)',
    top: '25%',
    left: '14%'
  },
  {
    id: 's4',
    name: 'Manga Curry (Mango Pickle)',
    malayalam: 'മാങ്ങാക്കറി',
    position: 'Top Left',
    desc: 'Fresh cut raw mango cubes tempered with mustard, fenugreek, and red chilli.',
    flavor: 'Zesty & Piquant',
    top: '22%',
    left: '26%'
  },
  {
    id: 's5',
    name: 'Avial',
    malayalam: 'അവിയൽ',
    position: 'Top Center',
    desc: 'Medley of 10 native vegetables cooked with coarse grated coconut, curd, and curry leaves.',
    flavor: 'Creamy Coconut & Herbaceous',
    top: '20%',
    left: '42%'
  },
  {
    id: 's6',
    name: 'Olan',
    malayalam: 'ഓലൻ',
    position: 'Top Center',
    desc: 'Delicate ash gourd and red cowpeas simmered gently in fresh thick coconut milk.',
    flavor: 'Mellow & Soothing',
    top: '22%',
    left: '56%'
  },
  {
    id: 's7',
    name: 'Kalan',
    malayalam: 'കാളൻ',
    position: 'Top Right',
    desc: 'Thick sour yogurt and raw plantain curry enriched with black pepper and coconut paste.',
    flavor: 'Tangy & Peppery',
    top: '25%',
    left: '70%'
  },
  {
    id: 's8',
    name: 'Thoran (Cabbage & Beans)',
    malayalam: 'തോരൻ',
    position: 'Top Right',
    desc: 'Finely chopped vegetables stir-fried dry with grated coconut, shallots, and green chilli.',
    flavor: 'Fresh & Crunchy',
    top: '28%',
    left: '84%'
  },
  {
    id: 's9',
    name: 'Kerala Matta Rice & Ghee Parippu',
    malayalam: 'ചോറും നെയ്യ് പരിപ്പും',
    position: 'Bottom Center',
    desc: 'Plump red Matta rice topped with golden moong dal mash and a generous drizzle of desi cow ghee.',
    flavor: 'Hearty & Comforting',
    top: '65%',
    left: '48%'
  },
  {
    id: 's10',
    name: 'Palada Pradhaman',
    malayalam: 'പാലട പ്രഥമൻ',
    position: 'Bottom Right',
    desc: 'The king of Kerala desserts! Steamed rice flakes slow-cooked in condensed milk and sugar for hours.',
    flavor: 'Rich, Creamy & Pinkish-Gold',
    top: '70%',
    left: '74%'
  },
  {
    id: 's11',
    name: 'Parippu Payasam',
    malayalam: 'പരിപ്പ് പായസം',
    position: 'Far Bottom Right',
    desc: 'Roasted moong dal simmered in dark melted jaggery, cardamom, and thick coconut cream with fried coconut bites.',
    flavor: 'Warm Caramel Jaggery',
    top: '72%',
    left: '88%'
  }
];

export const SadyaGuideModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose
}) => {
  const [selectedItem, setSelectedItem] = useState<SadyaItem>(SADYA_ITEMS[4]); // Default Avial

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-5xl bg-emerald-950 rounded-3xl border-2 border-amber-400 shadow-2xl overflow-hidden text-white flex flex-col max-h-[90vh]">
        {/* Top Header */}
        <div className="p-6 bg-emerald-900/80 border-b border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center text-xl shadow">
              🍌
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                Traditional Plantain Leaf Feast
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-amber-100">
                Interactive Onasadya Guide (26 Delicacies)
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-emerald-950 text-amber-200 hover:text-white transition-colors border border-amber-500/30"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <p className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed max-w-3xl">
            In Kerala tradition, serving Sadya on a fresh plantain leaf follows an ancient scientific protocol. The leaf's tapered end points to the diner's left. Hover or tap each dish marker on the leaf below to explore its culinary heritage!
          </p>

          {/* Interactive Banana Leaf Graphic */}
          <div className="relative w-full h-[320px] sm:h-[380px] rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-600 to-emerald-800 border-4 border-emerald-900 shadow-2xl overflow-hidden p-4 select-none">
            {/* Banana leaf vein lines */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="w-full h-1.5 bg-yellow-200/60 top-1/2 -translate-y-1/2 absolute" />
              {[...Array(14)].map((_, i) => (
                <div
                  key={i}
                  className="absolute h-full w-0.5 bg-yellow-200/40 transform -rotate-45"
                  style={{ left: `${i * 7.5}%` }}
                />
              ))}
            </div>

            {/* Plantain Leaf Title */}
            <div className="absolute top-3 left-4 px-3 py-1 rounded-full bg-black/40 text-[10px] font-mono text-emerald-200 backdrop-blur-sm border border-white/10">
              🌿 Traditional Vazhayila (Plantain Leaf)
            </div>

            {/* Dish Hotspots */}
            {SADYA_ITEMS.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  style={{ top: item.top, left: item.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all p-1.5 sm:p-2 rounded-2xl flex flex-col items-center group cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400 text-emerald-950 scale-125 z-20 shadow-xl ring-4 ring-yellow-300'
                      : 'bg-black/60 hover:bg-black/80 text-amber-200 scale-100 z-10 border border-amber-400/40 hover:scale-110'
                  }`}
                  title={`${item.name} (${item.malayalam})`}
                >
                  <span className="text-xs sm:text-sm leading-none">🍽️</span>
                  <span className="text-[9px] font-bold truncate max-w-[65px] sm:max-w-[80px] mt-0.5 hidden sm:block">
                    {item.name.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Dish Insight Card */}
          {selectedItem && (
            <div className="p-6 rounded-3xl bg-emerald-900/60 border border-amber-400/50 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="text-xl sm:text-2xl font-serif font-black text-amber-300">
                    {selectedItem.name}
                  </span>
                  <span className="text-sm font-semibold text-emerald-300 font-serif">
                    {selectedItem.malayalam}
                  </span>
                </div>

                <p className="text-xs text-emerald-100 leading-relaxed">
                  {selectedItem.desc}
                </p>

                <div className="flex flex-wrap gap-2 pt-2 text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    Flavor: <strong>{selectedItem.flavor}</strong>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-800 text-emerald-200">
                    Leaf Position: <strong>{selectedItem.position}</strong>
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/40 border border-amber-500/30 text-center shrink-0 self-stretch sm:self-auto flex flex-col justify-center">
                <span className="text-2xl block mb-1">🥥</span>
                <span className="text-xs font-bold text-amber-200">100% Home Nostalgia</span>
                <span className="text-[10px] text-emerald-300/80">Made with pure coconut oil & love</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
