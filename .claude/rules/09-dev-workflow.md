# Rule 09 — Dev Workflow

## Khởi chạy dự án local
```bash
# 1. Cài dependencies (chỉ lần đầu hoặc khi thêm package mới)
npm install

# 2. Chạy dev server
npm run dev
# → Mở http://localhost:5173 tự động (đã cấu hình open: true)
```

## Yêu cầu môi trường
- **Node.js**: v18.0.0 trở lên (`node -v` để kiểm tra)
- **API Key**: File `.env.local` phải tồn tại với `VITE_GEMINI_API_KEY=...`
- **Port**: 5173 (Vite tự chuyển sang port khác nếu bị chiếm)

## Xử lý lỗi thường gặp

### Lỗi Guru Chat không phản hồi (500 / Fetch Failed)
1. Kiểm tra `.env.local` có đúng key chưa
2. Restart dev server (`Ctrl+C` → `npm run dev`)
3. Kiểm tra quota Gemini API tại [Google AI Studio](https://aistudio.google.com)
4. Thử đổi model sang `gemini-2.0-flash` trong `services/gemini.ts`

### Lỗi TypeScript khi build
```bash
npm run build   # Chạy tsc trước để phát hiện type errors
```

### Port bị chiếm
Vite tự chuyển sang port khác (5174, 5175...). Xem URL hiển thị trong terminal.

## Git Workflow
```bash
git add .
git commit -m "feat: mô tả thay đổi ngắn gọn"
git push origin main
```

### Commit message convention
- `feat:` — Tính năng mới
- `fix:` — Sửa bug
- `style:` — Thay đổi UI, CSS
- `refactor:` — Tái cấu trúc code, không thay đổi behavior
- `docs:` — Cập nhật README, CLAUDE.md, rule files
- `chore:` — Cập nhật config, dependencies

## Deploy (Vercel/Netlify)
```bash
# Build production
npm run build
# Output: dist/ folder

# Preview locally
npm run preview
```

### Biến môi trường khi deploy
Phải set `VITE_GEMINI_API_KEY` trong dashboard của Vercel/Netlify:
- Vercel: Settings → Environment Variables
- Netlify: Site Settings → Environment Variables

## Vite Config hiện tại
```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true  // Tự mở browser khi chạy npm run dev
  }
})
```
> ⚠️ Xem Rule 08 về vấn đề API key bị hardcode trong config cũ.
