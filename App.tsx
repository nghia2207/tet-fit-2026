
import React, { useState, useMemo, useEffect } from 'react';
import { TET_FOODS, EXERCISES } from './constants';
import { KarmaState, FoodItem, UserProfile, DiaryEntry, Exercise } from './types';
import KarmaDisplay from './components/KarmaDisplay';
import ComboList from './components/ComboList';
import GuruChat from './components/GuruChat';
import AccountModal from './components/AccountModal';
import FoodDiary from './components/FoodDiary';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('tet_fit_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [counts, setCounts] = useState<KarmaState>(() => {
    const saved = localStorage.getItem('tet_fit_counts');
    return saved ? JSON.parse(saved) : {};
  });
  const [exerciseCounts, setExerciseCounts] = useState<KarmaState>(() => {
    const saved = localStorage.getItem('tet_fit_ex_counts');
    return saved ? JSON.parse(saved) : {};
  });
  const [diary, setDiary] = useState<DiaryEntry[]>(() => {
    const saved = localStorage.getItem('tet_fit_diary');
    return saved ? JSON.parse(saved) : [];
  });
  const [activeCategory, setActiveCategory] = useState<'Main' | 'Snack' | 'Drink'>('Main');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (user) {
      localStorage.setItem('tet_fit_user', JSON.stringify(user));
    }
    localStorage.setItem('tet_fit_diary', JSON.stringify(diary));
    localStorage.setItem('tet_fit_counts', JSON.stringify(counts));
    localStorage.setItem('tet_fit_ex_counts', JSON.stringify(exerciseCounts));
  }, [user, diary, counts, exerciseCounts]);

  const symbols = ['🌸', '🌼', '🧧', '✨'];
  const petals = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      char: symbols[Math.floor(Math.random() * symbols.length)],
      left: `${Math.random() * 100}%`,
      duration: `${Math.random() * 10 + 10}s`,
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 12 + 12}px`,
    }));
  }, []);

  const foodKcal = useMemo(() => {
    return (Object.entries(counts) as [string, number][]).reduce((acc, [id, count]) => {
      const food = TET_FOODS.find(f => f.id === id);
      return acc + (food ? food.calories * count : 0);
    }, 0);
  }, [counts]);

  const burnedKcal = useMemo(() => {
    return (Object.entries(exerciseCounts) as [string, number][]).reduce((acc, [id, count]) => {
      const ex = EXERCISES.find(e => e.id === id);
      return acc + (ex ? ex.kcalPerMin * count : 0);
    }, 0);
  }, [exerciseCounts]);

  const netKcal = foodKcal - burnedKcal;
  const burpeeCount = Math.max(0, Math.ceil(netKcal / 12));

  const addDiaryEntry = (type: 'food' | 'exercise', name: string, calories: number, icon: string) => {
    const newEntry: DiaryEntry = {
      id: Math.random().toString(36).substring(7) + Date.now(),
      type,
      name,
      calories,
      icon,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };
    setDiary(prev => [...prev, newEntry].slice(-100));
  };

  const updateCount = (id: string, delta: number) => {
    if (delta > 0) {
      const food = TET_FOODS.find(f => f.id === id);
      if (food) addDiaryEntry('food', food.name, food.calories, food.icon);
    }
    setCounts(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  const handleReset = () => {
    if (window.confirm("Ngươi chắc chắn muốn làm mới tâm hồn, xóa bỏ hết nghiệp quả và công đức để bắt đầu lại chứ?")) {
      setCounts({});
      setExerciseCounts({});
      setDiary([]);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Thoát tục? Mọi dữ liệu tu luyện của ngươi sẽ bị xóa sạch khỏi thế gian này!")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const filteredFoods = useMemo(() => {
    return TET_FOODS.filter(f => 
      f.category === activeCategory && 
      f.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeCategory, searchQuery]);

  if (!user) {
    return <AccountModal onComplete={setUser} />;
  }

  return (
    <div className="min-h-screen pb-24 relative bg-[#fcf8f1] selection:bg-red-100 selection:text-red-700">
      {petals.map((p) => (
        <div key={p.id} className="petal opacity-40 select-none pointer-events-none" style={{ left: p.left, animationDuration: p.duration, animationDelay: p.delay, fontSize: p.size }}>
          {p.char}
        </div>
      ))}

      <header className="pt-12 pb-16 text-center relative z-20 px-4">
        <div className="mb-4">
          <span className="text-red-700 font-black uppercase tracking-[0.7em] text-[10px]">XUÂN BÍNH NGỌ 2026</span>
        </div>
        <h1 className="text-7xl md:text-[140px] font-serif-title font-bold text-[#b91c1c] leading-none mb-10 drop-shadow-sm select-none">
          Tết Fit
        </h1>
        
        <div className="flex flex-col items-center gap-6">
          <div className="inline-flex items-center bg-[#facc15] px-12 py-3.5 rounded-full shadow-xl text-[11px] font-black uppercase tracking-[0.2em] text-red-900 border-2 border-red-700 animate-pulse transition-transform hover:scale-105 cursor-default">
             🏮 GIẢI NGHIỆP CALO - KHAI XUÂN NHƯ Ý 🏮
          </div>
          
          <button 
            onClick={handleReset}
            className="flex items-center gap-3 bg-white text-red-600 px-10 py-3 rounded-full text-[13px] font-bold border-2 border-black shadow-sm transition-all hover:bg-gray-50 active:scale-95 group uppercase tracking-wide"
          >
            <i className="fa-solid fa-wand-magic-sparkles text-red-600"></i>
            XUẤT THẾ - LÀM MỚI TÂM HỒN
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        <div className="lg:col-span-7 space-y-12">
          
          <section>
            <h3 className="text-xs font-black text-red-800 mb-6 flex items-center gap-2 uppercase tracking-[0.3em] ml-2">
              COMBO NGHIỆP CHƯỚNG NHANH <i className="fa-solid fa-bolt text-yellow-500"></i>
            </h3>
            <ComboList onAddCombo={(items) => {
               const newCounts = { ...counts };
               items.forEach(i => {
                 newCounts[i.id] = (newCounts[i.id] || 0) + 1;
                 addDiaryEntry('food', `Combo: ${i.name}`, i.calories, i.icon);
               });
               setCounts(newCounts);
            }} />
          </section>

          <div className="bg-white rounded-[40px] shadow-soft overflow-hidden border border-gray-100">
            <div className="bg-[#b91c1c] p-2 flex">
              {(['Main', 'Snack', 'Drink'] as const).map(cat => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)} 
                  className={`flex-1 py-4 rounded-full text-[10px] font-black tracking-widest transition-all ${activeCategory === cat ? 'bg-[#facc15] text-red-900 shadow-lg scale-[1.02]' : 'text-white/70 hover:text-white'}`}
                >
                  {cat === 'Main' ? '🏮 MÓN CHÍNH' : cat === 'Snack' ? '🍬 ĂN VẶT' : '🍺 ĐỒ UỐNG'}
                </button>
              ))}
            </div>
            <div className="p-8">
              <div className="relative mb-8">
                <i className="fa-solid fa-magnifying-glass absolute left-6 top-1/2 -translate-y-1/2 text-red-200"></i>
                <input 
                  type="text" 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  placeholder="Tìm món nghiệp chướng..." 
                  className="w-full bg-red-50/10 border-2 border-transparent rounded-full py-5 pl-16 pr-8 text-xs focus:ring-0 focus:border-red-100 transition-all placeholder:text-red-200 font-medium" 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[550px] overflow-y-auto pr-2 custom-scroll">
                {filteredFoods.map((food) => (
                  <div key={food.id} className="bg-white border border-gray-50 rounded-[35px] p-5 flex items-center justify-between hover:shadow-lg transition-all group hover:border-red-100">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl group-hover:scale-125 transition-transform duration-300 drop-shadow-sm">{food.icon}</span>
                      <div>
                        <h4 className="font-bold text-gray-800 text-[13px] tracking-tight">{food.name}</h4>
                        <p className="text-[10px] text-red-500 font-black mt-0.5">{food.calories} KCAL <span className="text-gray-300 font-bold ml-1">/ {food.portion}</span></p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateCount(food.id, -1)} className="w-9 h-9 rounded-full bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 font-bold transition-all shadow-sm">-</button>
                      <span className="w-5 text-center font-black text-red-700 text-sm">{counts[food.id] || 0}</span>
                      <button onClick={() => updateCount(food.id, 1)} className="w-9 h-9 rounded-full bg-gray-50 text-gray-400 hover:bg-red-50 hover:text-red-600 font-bold transition-all shadow-sm">+</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[40px] shadow-soft p-10 border border-gray-100">
            <h3 className="text-xs font-black text-gray-800 mb-8 flex items-center gap-3 uppercase tracking-[0.3em] ml-2">
              <i className="fa-solid fa-person-running text-green-500"></i> GIẢI NGHIỆP ĐẠO (VẬN ĐỘNG)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {EXERCISES.map((ex) => (
                <div key={ex.id} className="bg-green-50/10 rounded-[35px] p-5 flex items-center justify-between border border-transparent hover:border-green-100 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white rounded-[24px] shadow-sm flex items-center justify-center text-3xl group-hover:rotate-12 transition-transform duration-300">
                      {ex.icon}
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-700 text-[13px] tracking-tight">{ex.name}</h5>
                      <p className="text-[10px] text-green-600 font-black mt-0.5 uppercase">-{ex.kcalPerMin} KCAL/PHÚT</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setExerciseCounts(p => ({...p, [ex.id]: Math.max(0, (p[ex.id] || 0) - 1)}))} className="w-9 h-9 rounded-full bg-white text-green-400 shadow-sm font-bold hover:bg-green-50 transition-colors">-</button>
                    <span className="w-5 text-center font-black text-green-700 text-sm">{exerciseCounts[ex.id] || 0}</span>
                    <button onClick={() => {
                      addDiaryEntry('exercise', ex.name, ex.kcalPerMin, ex.icon);
                      setExerciseCounts(p => ({...p, [ex.id]: (p[ex.id] || 0) + 1}));
                    }} className="w-9 h-9 rounded-full bg-white text-green-400 shadow-sm font-bold hover:bg-green-50 transition-colors">+</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-10">
          <div className="bg-white/50 backdrop-blur-md rounded-[32px] p-4 flex items-center justify-between border border-white shadow-sm mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border-2 border-red-200 overflow-hidden bg-red-50">
                <img src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${user.avatarSeed}`} alt="User" />
              </div>
              <div>
                <p className="text-[10px] font-black text-red-800 uppercase tracking-widest">{user.name}</p>
                <p className="text-[8px] font-bold text-gray-400 uppercase">{user.goal}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="text-[9px] font-black text-gray-400 hover:text-red-500 transition-colors uppercase tracking-widest px-4 py-2">
              Thoát Tục <i className="fa-solid fa-right-from-bracket ml-1"></i>
            </button>
          </div>

          <KarmaDisplay 
            totalBurpees={burpeeCount} 
            foodKcal={foodKcal}
            burnedKcal={burnedKcal}
            netKcal={netKcal}
          />
          
          <FoodDiary entries={diary} onClear={() => setDiary([])} />
          
          <GuruChat 
            netKcal={netKcal} 
            counts={counts} 
            exerciseCounts={exerciseCounts} 
            user={user}
          />
        </div>
      </main>

      <footer className="mt-24 text-center px-6">
        <div className="w-24 h-1 bg-red-100 mx-auto mb-10 rounded-full opacity-50"></div>
        <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.8em] mb-6">XUÂN BÍNH NGỌ - TẾT KHAI TÂM GIẢI NGHIỆP 🐎</p>
        <div className="flex justify-center gap-12 text-2xl text-red-100/40">
          <i className="fa-solid fa-dragon hover:text-red-300 transition-colors cursor-default"></i>
          <i className="fa-solid fa-cloud hover:text-red-300 transition-colors cursor-default"></i>
          <i className="fa-solid fa-horse-head hover:text-red-300 transition-colors cursor-default"></i>
        </div>
        <p className="text-[9px] font-bold text-gray-300 mt-8 uppercase tracking-widest">© 2026 TET FIT - TU LUYỆN CALO ĐẠO</p>
      </footer>
    </div>
  );
};

export default App;
