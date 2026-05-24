# Rule 03 — Architecture & Folder Structure

## Cấu trúc thư mục
```
tet-fit-2026/
├── .claude/
│   └── rules/               # Rule files này
├── components/              # React components tái sử dụng
│   ├── AccountModal.tsx     # Form đăng ký / thu thập thông tin người dùng lần đầu
│   ├── ComboList.tsx        # Combo gợi ý thêm nhanh nhiều món ăn
│   ├── FoodDiary.tsx        # Nhật ký ăn uống & tập luyện
│   ├── FoodSelector.tsx     # (Component phụ) chọn món ăn
│   ├── GuruChat.tsx         # Chat UI + logic gọi Gemini AI
│   └── KarmaDisplay.tsx     # Bảng tóm tắt Nghiệp/Công đức (Kcal summary)
├── services/
│   └── gemini.ts            # Service layer gọi Google Gemini API
├── App.tsx                  # Root component — chứa toàn bộ global state
├── constants.tsx            # Data tĩnh: danh sách TET_FOODS[], EXERCISES[]
├── types.ts                 # TypeScript interfaces/types toàn dự án
├── index.tsx                # Entry point React (ReactDOM.createRoot)
├── index.html               # HTML shell, nhúng CDN (FontAwesome, Google Fonts)
├── vite.config.ts           # Cấu hình Vite (port, define, plugins)
├── tsconfig.json            # TypeScript compiler config
├── package.json             # Dependencies & scripts
├── .env.local               # Biến môi trường (VITE_GEMINI_API_KEY) — KHÔNG commit
├── .gitignore               # Ignore node_modules, dist, *.local
└── README.md                # Tài liệu dự án
```

## Data Flow (Luồng dữ liệu)
```
App.tsx (Global State)
  ├── counts / exerciseCounts → KarmaDisplay (hiển thị tổng kcal)
  ├── diary → FoodDiary (hiển thị lịch sử)
  ├── netKcal, counts, user → GuruChat → services/gemini.ts → Gemini API
  ├── constants.tsx (TET_FOODS, EXERCISES) → App.tsx (data source)
  └── user (UserProfile) → AccountModal (onboarding lần đầu)
```

## Nguyên tắc kiến trúc
- **Single Source of Truth**: Tất cả state toàn cục nằm trong `App.tsx`
- **Props Down**: Data truyền xuống components qua props, không dùng Context/Redux
- **Services Layer**: Mọi external API call phải đặt trong `services/` folder
- **Types Centralized**: Tất cả interface/type định nghĩa trong `types.ts`, không inline
- **Constants Separated**: Data tĩnh (danh sách món ăn, bài tập) để trong `constants.tsx`

## Quy tắc khi thêm tính năng mới
1. Thêm type mới → `types.ts`
2. Thêm data tĩnh → `constants.tsx`
3. Thêm API call → `services/`
4. Thêm UI component → `components/`
5. State toàn cục → `App.tsx`
