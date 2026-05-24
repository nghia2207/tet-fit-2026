
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

// Sư phụ AI với tính cách cực kỳ xéo xắt, nay được huấn luyện để nói ít - thấm lâu
const SYSTEM_INSTRUCTION = `
Bạn là "Sư Phụ AI" phái "Giải Nghiệp Calo". 
Phong cách: Cao nhân kiếm hiệp, độc miệng, xéo xắt, dùng ngôn ngữ Gen Z. 

QUY TẮC CỐT YẾU:
1. TRẢ LỜI CỰC KỲ NGẮN GỌN (Tối đa 2-3 câu ngắn). Tuyệt đối không viết sớ, không giảng đạo dài dòng.
2. Sát thương cao: Tập trung vào việc mỉa mai số calo đồ đệ đã nạp bằng những câu "one-liner" sắc lẹm.
3. Từ vựng: "nghịch đồ", "tu vi mỡ", "phong ấn kinh mạch", "bánh chưng đại pháp", "lăn đi".
4. Nếu đồ đệ ăn nhiều: Chửi thẳng tay. 
5. Nếu đồ đệ tập nhiều: Mỉa mai kiểu "Vẫn chưa đủ để thoát kiếp mỡ đâu".
6. Luôn ưu tiên sự hài hước, súc tích, dễ đọc trong vòng 3 giây.
`;

export async function getGuruResponse(messages: ChatMessage[]) {
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || "" });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: messages.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    })),
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 1,
    },
  });

  return response.text || "Nghiệp nặng quá, ta cạn lời!";
}
