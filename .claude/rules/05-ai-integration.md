# Rule 05 — AI Integration (Google Gemini)

## Tổng quan
Dự án dùng `@google/genai` SDK v1.35+ để gọi **Google Gemini API** qua `services/gemini.ts`.

## Model đang dùng
```typescript
model: 'gemini-3-flash-preview'  // Fast, low-cost, phù hợp chatbot realtime
```
> ⚠️ Nếu model này deprecated, thử `gemini-2.0-flash` hoặc `gemini-1.5-flash`.

## API Call Pattern
```typescript
// services/gemini.ts
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const response = await ai.models.generateContent({
  model: 'gemini-3-flash-preview',
  contents: messages.map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.content }]
  })),
  config: {
    systemInstruction: SYSTEM_INSTRUCTION,
    temperature: 1,  // Cao để tăng sáng tạo, phong cách Sư Phụ xéo xắt
  },
});
return response.text || "Nghiệp nặng quá, ta cạn lời!";
```

## Persona của AI (Sư Phụ)
AI được prompt để đóng vai:
- Cao nhân kiếm hiệp, độc miệng, xéo xắt
- Ngôn ngữ Gen Z + phong cách kiếm hiệp
- **Trả lời cực ngắn** (tối đa 2-3 câu) — không giảng đạo dài dòng
- Dùng từ: "nghịch đồ", "tu vi mỡ", "phong ấn kinh mạch", "bánh chưng đại pháp"

## Error Handling
Khi thêm/sửa logic gọi AI, luôn phải có:
```typescript
try {
  const response = await getGuruResponse(messages);
  // handle success
} catch (error) {
  // Hiển thị thông báo lỗi thân thiện, KHÔNG để crash app
  setErrorMessage("Sư Phụ đang tu tâm, thử lại sau!");
}
```

## Quy tắc khi chỉnh AI
1. **Không thay đổi System Instruction** mà không có lý do rõ ràng — personality là core feature
2. Giữ `temperature: 1` để Sư Phụ không bị "nhàm"
3. Khi thêm context vào prompt (netKcal, danh sách món ăn), format rõ ràng trong message user
4. Khi gọi API, luôn show loading state trong UI (spinner hoặc "Sư Phụ đang suy nghĩ...")

## Rate Limit & Quota
- Gemini API có free tier với giới hạn request/phút
- Không tự động gọi API (không auto-refresh, không polling)
- Chỉ gọi khi user chủ động bấm nút "Hỏi Sư Phụ"
