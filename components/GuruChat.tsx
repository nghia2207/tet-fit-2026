
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, FoodItem, Exercise, KarmaState, UserProfile } from '../types';
import { getGuruResponse } from '../services/gemini';
import { TET_FOODS, EXERCISES } from '../constants';

interface GuruChatProps {
  netKcal: number;
  counts: KarmaState;
  exerciseCounts: KarmaState;
  user: UserProfile;
}

const GuruChat: React.FC<GuruChatProps> = ({ netKcal, counts, exerciseCounts, user }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: `Hừ, lại là ngươi! Khai mau, hôm nay định "nạp nghiệp" bao nhiêu vào cái bụng đó rồi mới chịu đi tập đây?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', content: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const eatenItems = (Object.entries(counts) as [string, number][])
      .filter(([_, count]) => count > 0)
      .map(([id, count]) => {
        const food = TET_FOODS.find(f => f.id === id);
        return `${count} ${food?.portion} ${food?.name}`;
      })
      .join(', ') || "chưa nạp gì";

    const contextHeader = `[Đồ đệ: ${user.name}. Đã ăn: ${eatenItems}. Dư: ${netKcal} kcal.] `;

    try {
      const response = await getGuruResponse([
        ...messages,
        { role: 'user', content: contextHeader + userMessage.content }
      ]);
      setMessages(prev => [...prev, { role: 'model', content: response }]);
    } catch (error: any) {
      console.error("GuruChat API Error:", error);
      let errorMsg = 'Nghiệp nặng quá, ta cạn lời! (Lỗi không xác định)';
      
      if (error?.message?.includes('API key not valid') || error?.status === 400) {
        errorMsg = 'Này đồ đệ, Sư Phụ chưa có API Key hợp lệ (hoặc key bị sai). Hãy xem lại file .env.local và khởi động lại Vite nhé!';
      } else if (error?.status === 429) {
        errorMsg = 'Nhiều đồ đệ hỏi quá, Sư Phụ đang bận tu luyện. Lát nữa hỏi lại nha!';
      } else if (error?.status === 500) {
        errorMsg = 'Nội công Sư Phụ đang rối loạn (Lỗi Server từ Google). Lát thử lại nha đồ đệ!';
      } else {
        errorMsg = `Lỗi rớt mạng hoặc sai API: ${error?.message || 'Hãy check console trình duyệt.'}`;
      }
      
      setMessages(prev => [...prev, { role: 'model', content: errorMsg }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-white rounded-[40px] shadow-soft flex flex-col h-[650px] border border-gray-100 overflow-hidden transition-all duration-300">
      {/* Updated Header with fixed Image */}
      <div className="bg-[#b91c1c] text-white p-5 flex items-center justify-between relative shadow-lg">
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 rounded-full border-2 border-yellow-400 overflow-hidden bg-red-800 shadow-xl">
            {/* Using a more reliable avatar source */}
            <img 
               src="https://api.dicebear.com/7.x/big-ears-neutral/svg?seed=SifuAI&backgroundColor=b91c1c" 
               alt="Sư Phụ AI" 
               className="w-full h-full object-cover scale-110"
             />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-widest uppercase text-yellow-400">SƯ PHỤ AI PHÁN</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_#4ade80]"></span>
              <span className="text-[9px] font-black text-white/90 uppercase tracking-widest">ĐANG GIÁM SÁT NGƯỜI</span>
            </div>
          </div>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/5">
           <i className="fa-solid fa-yin-yang text-xl text-yellow-400/50 animate-spin-slow"></i>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-white custom-scroll">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-[30px] text-[13px] leading-relaxed shadow-sm transition-all ${
              m.role === 'user' 
                ? 'bg-blue-50 text-blue-900 rounded-tr-none border border-blue-100' 
                : 'bg-red-50/50 text-gray-800 rounded-tl-none border border-red-100/50 relative'
            }`}>
              {m.role === 'model' && (
                <div className="absolute -top-3 -left-1 text-red-200 opacity-50">
                   <i className="fa-solid fa-quote-left text-2xl"></i>
                </div>
              )}
              {m.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-red-50/50 p-4 rounded-[30px] rounded-tl-none border border-red-50/50">
              <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 bg-red-300 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-red-300 rounded-full animate-bounce delay-150"></div>
                <div className="w-1.5 h-1.5 bg-red-300 rounded-full animate-bounce delay-300"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-gray-50 space-y-4">
        <div className="relative group">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Thú nhận tội lỗi hoặc thanh minh..."
            className="w-full bg-gray-50 border-2 border-transparent rounded-full px-7 py-4 text-xs focus:ring-0 focus:border-red-100 transition-all placeholder:text-gray-300 font-medium"
          />
          <button 
            onClick={() => handleSend()}
            disabled={isTyping || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 bg-red-100 text-red-600 rounded-full flex items-center justify-center hover:bg-red-600 hover:text-white transition-all disabled:opacity-20 active:scale-90 shadow-sm"
          >
            <i className="fa-solid fa-paper-plane text-sm"></i>
          </button>
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
           <button onClick={() => handleSend("Con lỡ ăn nhiều...")} className="whitespace-nowrap bg-yellow-50 text-yellow-700 text-[9px] font-black px-4 py-2 rounded-full border border-yellow-100 hover:bg-yellow-100 transition-all uppercase tracking-wider">🥘 Con lỡ ăn nhiều...</button>
           <button onClick={() => handleSend("Con tập thế này đủ chưa?")} className="whitespace-nowrap bg-green-50 text-green-700 text-[9px] font-black px-4 py-2 rounded-full border border-green-100 hover:bg-green-100 transition-all uppercase tracking-wider">🤸 Con tập đủ chưa?</button>
           <button onClick={() => handleSend("Con rất thanh tịnh!")} className="whitespace-nowrap bg-blue-50 text-blue-700 text-[9px] font-black px-4 py-2 rounded-full border border-blue-100 hover:bg-blue-100 transition-all uppercase tracking-wider">🧘 Con thanh tịnh!</button>
        </div>
      </div>
    </div>
  );
};

export default GuruChat;
