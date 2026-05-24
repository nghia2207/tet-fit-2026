# Rule 02 — Tech Stack & Dependencies

## Core Stack
| Công nghệ | Phiên bản | Vai trò |
|---|---|---|
| React | 19.0 | UI Framework (Functional Components + Hooks) |
| TypeScript | 5.7 | Type Safety cho toàn bộ codebase |
| Vite | 6.0 | Bundler, Dev Server, HMR |
| Tailwind CSS | 3.4 | Styling utility-first |
| @google/genai | ^1.35.0 | SDK chính thức gọi Google Gemini API |
| FontAwesome | CDN | Icon set (nhúng qua `<link>` trong `index.html`) |
| DiceBear | CDN API | Generate avatar SVG cho người dùng |

## Dev Dependencies
- `@vitejs/plugin-react` — Plugin React cho Vite
- `@types/react`, `@types/react-dom` — TypeScript types
- `autoprefixer`, `postcss` — Xử lý CSS Tailwind
- `typescript` — TypeScript compiler

## Môi trường cần thiết
- Node.js ≥ 18.0.0
- npm (package manager mặc định của dự án)
- Không cần Docker, database hay backend server

## Scripts
```bash
npm run dev      # Khởi động dev server tại localhost:5173
npm run build    # Build production (tsc && vite build)
npm run preview  # Preview bản build production
```

## Quy tắc khi thêm dependency
- **Hỏi trước** khi thêm bất kỳ thư viện nào mới
- Ưu tiên giải pháp thuần React/TypeScript nếu có thể
- Không thêm thư viện có kích thước lớn nếu không cần thiết (dự án là SPA nhỏ)
- Không dùng thư viện UI component (MUI, Chakra...) — đã dùng Tailwind
