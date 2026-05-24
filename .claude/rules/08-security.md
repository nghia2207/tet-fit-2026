# Rule 08 — Security & API Key Management

## ⚠️ CRITICAL: API Key Hardcoded Issue

Hiện tại `vite.config.ts` có vấn đề bảo mật nghiêm trọng:
```typescript
// vite.config.ts — NGUY HIỂM, ĐỪNG LÀM NÀY
define: {
  'process.env.API_KEY': JSON.stringify('AIzaSyCo3faTYIJIqqICzot0h-bvOGtaQbMnVsQ')
}
```
> ❌ **API Key bị hardcode trực tiếp vào source code** → lộ khi push lên GitHub!

## Cách đúng: Dùng biến môi trường

### 1. Lưu API Key trong `.env.local`
```env
# .env.local (đã có trong .gitignore via *.local)
VITE_GEMINI_API_KEY=AIzaSy...your_real_key_here
```

### 2. Đọc trong vite.config.ts (đúng chuẩn)
```typescript
// vite.config.ts — ĐÚNG
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true }
  // KHÔNG cần define process.env nữa
})
```

### 3. Đọc trong service
```typescript
// services/gemini.ts — ĐÚNG
const ai = new GoogleGenAI({ 
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || "" 
});
```

> Vite tự động inject biến `VITE_*` từ `.env.local` vào `import.meta.env`.

## .gitignore phải có
```gitignore
.env
.env.local        # ← đã có qua *.local rule
.env.*.local
```
> File `.env.local` đã được gitignore bởi `*.local` pattern. ✅

## Files không được commit
| File | Lý do |
|---|---|
| `.env.local` | Chứa API key thực |
| `.env` | Có thể chứa secrets |
| `node_modules/` | Đã gitignore ✅ |
| `dist/` | Build output, đã gitignore ✅ |

## Checklist trước khi push GitHub
- [ ] Không có API key nào hardcode trong `vite.config.ts`
- [ ] Không có API key nào trong `services/gemini.ts`
- [ ] `.env.local` được gitignore
- [ ] README có hướng dẫn tạo `.env.local` cho người clone repo
