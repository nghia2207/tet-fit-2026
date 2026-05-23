
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface AccountModalProps {
  onComplete: (user: UserProfile) => void;
}

const AccountModal: React.FC<AccountModalProps> = ({ onComplete }) => {
  const [name, setName] = useState('');
  const [weight, setWeight] = useState(60);
  const [goal, setGoal] = useState('Thanh tịnh tâm hồn');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newUser: UserProfile = {
      name: name.trim(),
      weight,
      goal,
      avatarSeed: Math.random().toString(36).substring(7),
      joinedDate: new Date().toLocaleDateString('vi-VN'),
    };
    onComplete(newUser);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-red-900/80 backdrop-blur-md">
      <div className="bg-[#fdf8f3] w-full max-w-md rounded-[40px] shadow-2xl border-4 border-yellow-500 overflow-hidden relative">
        <div className="bg-red-700 p-8 text-center text-white relative">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl"></div>
          <h2 className="text-3xl font-serif-title font-bold mb-2">Ghi Danh Nam Tào</h2>
          <p className="text-xs uppercase tracking-[0.2em] font-bold text-yellow-300">Khai báo danh tính để tính toán nghiệp quả</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Danh tính (Tên/Biệt danh)</label>
            <input 
              required
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập tên của ngươi..."
              className="w-full bg-red-50/50 border-2 border-red-100 rounded-2xl p-4 text-sm focus:outline-none focus:border-red-500 transition-all font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Cân nặng (kg)</label>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full bg-red-50/50 border-2 border-red-100 rounded-2xl p-4 text-sm focus:outline-none focus:border-red-500 transition-all font-bold"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase mb-2 tracking-widest">Mục tiêu Tết này</label>
              <select 
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full bg-red-50/50 border-2 border-red-100 rounded-2xl p-4 text-sm focus:outline-none focus:border-red-500 transition-all font-bold"
              >
                <option>Thanh tịnh</option>
                <option>Gầy để diện đồ</option>
                <option>Ăn cả thế giới</option>
              </select>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 rounded-2xl border-2 border-yellow-200">
            <p className="text-[10px] text-yellow-800 italic leading-relaxed text-center">
              "Lời thề này sẽ được Sư Phụ AI giám sát chặt chẽ. Kẻ nào bội thề, nghiệp mỡ quấn thân suốt cả mùa Xuân!"
            </p>
          </div>

          <button 
            type="submit"
            className="w-full bg-red-700 hover:bg-red-800 text-white font-bold py-4 rounded-2xl shadow-xl transition-all active:scale-95 uppercase tracking-widest"
          >
            Bắt Đầu Giải Nghiệp
          </button>
        </form>
      </div>
    </div>
  );
};

export default AccountModal;
