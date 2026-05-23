
import React from 'react';
import { TET_COMBOS, TET_FOODS } from '../constants';
import { FoodCombo, FoodItem } from '../types';

interface ComboListProps {
  onAddCombo: (items: FoodItem[]) => void;
}

const ComboList: React.FC<ComboListProps> = ({ onAddCombo }) => {
  const handleComboClick = (combo: FoodCombo) => {
    const itemsToAdd = combo.items.map(id => TET_FOODS.find(f => f.id === id)).filter(Boolean) as FoodItem[];
    onAddCombo(itemsToAdd);
  };

  const colors = [
    'bg-[#b91c1c]',
    'bg-[#b91c1c]',
    'bg-[#b91c1c]',
    'bg-[#b91c1c]'
  ];

  return (
    <div className="flex gap-6 overflow-x-auto pb-6 no-scrollbar">
      {TET_COMBOS.map((combo, idx) => (
        <button
          key={combo.id}
          onClick={() => handleComboClick(combo)}
          className={`flex-shrink-0 w-72 ${colors[idx]} text-white p-7 rounded-[32px] shadow-lg border border-yellow-500/30 hover:brightness-110 transition-all text-left group`}
        >
          <h3 className="text-xl font-bold mb-2 text-[#facc15] tracking-tight">{combo.name}</h3>
          <p className="text-[11px] text-white/80 leading-relaxed line-clamp-2 mb-6">{combo.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black bg-[#facc15] text-red-900 px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">COMBO SỐC</span>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
               <i className="fa-solid fa-plus text-yellow-400"></i>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ComboList;
