
import React, { useState } from 'react';
import { DiaryEntry } from '../types';

interface FoodDiaryProps {
  entries: DiaryEntry[];
  onClear: () => void;
}

const FoodDiary: React.FC<FoodDiaryProps> = ({ entries, onClear }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={`bg-[#fffcf5] rounded-[40px] shadow-soft border border-orange-100 overflow-hidden flex flex-col transition-all duration-500 ease-in-out ${isCollapsed ? 'h-[80px]' : 'h-[500px]'}`}>
      <div className="bg-orange-50/30 p-6 border-b border-orange-50 flex justify-between items-center cursor-pointer hover:bg-orange-50/50 transition-colors" onClick={() => setIsCollapsed(!isCollapsed)}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-100/50 flex items-center justify-center text-orange-600 shadow-sm">
            <i className={`fa-solid ${isCollapsed ? 'fa-book' : 'fa-book-open'} text-lg`}></i>
          </div>
          <div>
            <h3 className="text-[11px] font-black text-orange-800 uppercase tracking-widest">
              SỔ TAY GIẢI NGHIỆP
            </h3>
            <p className="text-[9px] text-orange-400 font-bold uppercase mt-0.5">
              {entries.length} BẢN GHI TU LUYỆN
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {!isCollapsed && entries.length > 0 && (
            <button 
              onClick={(e) => { e.stopPropagation(); onClear(); }}
              className="bg-white text-[9px] font-black text-orange-400 hover:text-red-500 transition-colors uppercase tracking-widest border border-orange-100 px-4 py-1.5 rounded-full shadow-sm"
            >
              ĐỐT SỚ
            </button>
          )}
          <i className={`fa-solid ${isCollapsed ? 'fa-chevron-down' : 'fa-chevron-up'} text-orange-300 text-xs`}></i>
        </div>
      </div>

      {!isCollapsed && (
        <div className="flex-1 overflow-y-auto p-6 custom-scroll bg-white/30 animate-fadeIn">
          {entries.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-30 grayscale p-10">
              <i className="fa-solid fa-scroll text-6xl mb-4 text-orange-200"></i>
              <p className="text-xs font-bold text-orange-800 italic">Sổ tay trắng trơn... <br/> Ngươi chưa tạo nghiệp cũng chưa giải nghiệp sao?</p>
            </div>
          ) : (
            <div className="space-y-4 relative">
              <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-orange-100/50"></div>
              
              {[...entries].reverse().map((entry) => (
                <div key={entry.id} className="relative pl-12 group transition-all">
                  <div className={`absolute left-0 top-1 w-10 h-10 rounded-full border-4 border-[#fffcf5] z-10 flex items-center justify-center shadow-sm transition-all group-hover:scale-110 ${
                    entry.type === 'food' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'
                  }`}>
                    <span className="text-lg">{entry.icon}</span>
                  </div>

                  <div className="bg-white p-4 rounded-full border border-orange-50 shadow-sm group-hover:shadow-md transition-all group-hover:border-orange-200">
                    <div className="flex justify-between items-center px-4">
                      <div>
                        <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-tight line-clamp-1">{entry.name}</h4>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">{entry.timestamp}</p>
                      </div>
                      <div className={`text-[11px] font-black px-4 py-1.5 rounded-full shadow-sm ${
                        entry.type === 'food' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'
                      }`}>
                        {entry.type === 'food' ? '+' : '-'}{entry.calories} <span className="text-[8px] uppercase font-bold">Kcal</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FoodDiary;
