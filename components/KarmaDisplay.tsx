
import React from 'react';

interface KarmaDisplayProps {
  totalBurpees: number;
  foodKcal: number;
  burnedKcal: number;
  netKcal: number;
}

const KarmaDisplay: React.FC<KarmaDisplayProps> = ({ totalBurpees, foodKcal, burnedKcal, netKcal }) => {
  const isPure = netKcal <= 0;

  return (
    <div className="bg-white rounded-[40px] p-8 shadow-soft border border-gray-100 relative overflow-hidden transition-all duration-500">
      <div className="relative z-10 text-center">
        <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mb-8">
          Cán Cân Nghiệp Quả
        </h2>
        
        <div className="flex items-center justify-center gap-6 mb-6">
          <div className="flex items-baseline">
            <span className={`text-8xl font-black tracking-tighter transition-colors duration-500 ${isPure ? 'text-green-500' : 'text-red-600'}`}>
              {netKcal > 0 ? `${netKcal}` : Math.abs(netKcal)}
            </span>
            <span className={`text-xl font-bold ml-2 ${isPure ? 'text-green-400' : 'text-red-400'}`}>KCAL</span>
          </div>
          <div className={`w-20 h-20 flex items-center justify-center rounded-full transition-all duration-500 ${isPure ? 'bg-green-50 text-green-400' : 'bg-red-50 text-red-500 animate-pulse'}`}>
            <i className={`fa-solid ${isPure ? 'fa-leaf' : 'fa-fire-flame-curved'} text-5xl`}></i>
          </div>
        </div>

        <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-10 shadow-sm transition-all ${isPure ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
           <span className="relative flex h-2 w-2 mr-1">
             <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isPure ? 'bg-green-400' : 'bg-red-400'}`}></span>
             <span className={`relative inline-flex rounded-full h-2 w-2 ${isPure ? 'bg-green-500' : 'bg-red-500'}`}></span>
           </span>
           {isPure ? 'ĐANG TÍCH CÔNG ĐỨC' : '🔥 NGHIỆP QUẤN THÂN'}
        </div>

        <div className="mb-10 p-6 bg-gray-50/50 rounded-[32px] border border-gray-100 inline-block px-12 relative">
           <p className="text-[10px] text-gray-400 font-bold uppercase mb-2 tracking-widest">Quy đổi giải nghiệp</p>
           <div className="flex items-center justify-center gap-3">
              <span className="w-12 h-12 rounded-full border-4 border-gray-200 flex items-center justify-center text-xl font-black text-gray-400 shadow-inner">
                {isPure ? '0' : totalBurpees}
              </span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">CÁI BURPEE</span>
           </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <div className="bg-red-50/30 rounded-[32px] p-5 border border-red-50 transition-transform hover:scale-105">
            <p className="text-[9px] font-bold text-red-400 uppercase mb-2 flex items-center justify-center gap-2">
              <i className="fa-solid fa-utensils"></i> NẠP VÀO
            </p>
            <div className="text-2xl font-black text-red-600">+{foodKcal} <span className="text-[10px] opacity-60">Kcal</span></div>
          </div>
          <div className="bg-green-50/30 rounded-[32px] p-5 border border-green-50 transition-transform hover:scale-105">
            <p className="text-[9px] font-bold text-green-400 uppercase mb-2 flex items-center justify-center gap-2">
              <i className="fa-solid fa-running"></i> TIÊU HAO
            </p>
            <div className="text-2xl font-black text-green-600">-{burnedKcal} <span className="text-[10px] opacity-60">Kcal</span></div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden shadow-inner">
            <div 
              className={`h-full transition-all duration-1000 ease-out rounded-full ${isPure ? 'bg-green-500' : 'bg-red-600'}`}
              style={{ width: isPure ? '100%' : `${Math.min((netKcal / 2000) * 100, 100)}%` }}
            ></div>
          </div>

          <div className="flex justify-between items-center px-1">
             <span className="text-[8px] font-bold text-gray-300 uppercase tracking-widest">THANH TỊNH</span>
             <span className="text-[8px] font-bold text-gray-300 uppercase tracking-widest">PHÁN XÉT</span>
          </div>

          <div className={`p-6 rounded-[32px] text-[11px] italic leading-relaxed text-center shadow-sm transition-colors ${isPure ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-800'}`}>
            {isPure 
                ? "Thân thủ khá thanh tịnh. Hãy giữ vững phong độ này trước khi mâm cỗ chiều nay 'ập' đến nhé!" 
                : "Nghiệp này không đùa được đâu! Nội công mỡ đã phong ấn toàn bộ kinh mạch của ngươi rồi!"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KarmaDisplay;
