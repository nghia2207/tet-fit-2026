<div align="center">
<img width="1200" height="475" alt="Tết Fit Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# 🏮 Tết Fit - Tu Luyện Calo Đạo 🏮

*Ứng dụng Web AI hỗ trợ theo dõi sức khỏe, kiểm soát lượng Calo dịp Tết kết hợp với AI (Google Gemini) đưa ra lời khuyên cá nhân hóa.*

[![React](https://img.shields.io/badge/React-19.0-blue?logo=react&logoColor=white)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript&logoColor=white)](#)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple?logo=vite&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)](#)
[![Google Gemini](https://img.shields.io/badge/AI-Google_Gemini-orange?logo=google&logoColor=white)](#)

</div>

## 📖 1. Giới thiệu Dự án (Introduction)

**Tết Fit - Tu Luyện Calo Đạo** là một ứng dụng Web tương tác được xây dựng nhằm giải quyết nỗi lo "tăng cân ngày Tết" của mọi người. Thay vì là một ứng dụng đếm calo khô khan, dự án sử dụng concept "Nghiệp Chướng" (lượng calo nạp vào từ đồ ăn) và "Giải Nghiệp" (lượng calo tiêu hao qua vận động).

Điểm nhấn kỹ thuật của dự án là việc tích hợp **Trí tuệ nhân tạo (Google Gemini API)** dưới hình tượng "Vị Thiền Sư" (Guru Chat). Dựa vào dữ liệu ăn uống và tập luyện thực tế của người dùng, AI sẽ đóng vai trò như một huấn luyện viên cá nhân ảo, đưa ra những phân tích, nhận xét và lời khuyên mang tính hài hước nhưng vẫn đảm bảo tính khoa học về dinh dưỡng.

##  2. Tính năng Cốt lõi (Key Features)

- 🍳 **Quản lý "Nghiệp chướng" (Food/Calorie Tracking):** 
  - Giao diện trực quan phân loại các món ăn đặc trưng ngày Tết (Món chính, Ăn vặt, Đồ uống).
  - Tính năng tìm kiếm món ăn nhanh chóng (Real-time search).
  - Tính năng "Combo Nghiệp Chướng" giúp người dùng thêm nhanh nhiều món ăn cùng lúc.
- 🏃‍♂️ **"Giải Nghiệp Đạo" (Exercise Tracking):** 
  - Đề xuất các bài tập quy đổi lượng calo dư thừa (Net Kcal) thành số lần hít đất (Burpees) cụ thể.
  - Tích hợp nhiều môn thể thao (Chạy bộ, Đạp xe, Nhảy dây...) với mức tiêu hao calo mỗi phút chuẩn khoa học.
- 🤖 **Trợ lý ảo AI "Guru Chat":** 
  - Theo dõi lượng calo chênh lệch (Net Kcal) theo thời gian thực.
  - Sử dụng AI tạo sinh (Google Gemini) để cung cấp lời khuyên sức khỏe, động viên tinh thần với phong cách ngôn ngữ độc đáo.
- 📊 **Nhật ký tu luyện (Food & Exercise Diary):** 
  - Ghi nhận chi tiết lịch sử ăn uống và tập luyện.
  - Hiển thị bảng tóm tắt "Nghiệp lực" rõ ràng.
- 💾 **Lưu trữ Offline (Local Storage):** Dữ liệu được lưu trữ trực tiếp trên trình duyệt, không lo mất dữ liệu khi tải lại trang, đảm bảo tính riêng tư cho người dùng.

##  3. Kiến trúc & Công nghệ (Tech Stack)

Dự án được xây dựng trên hệ sinh thái Modern Web Development mới nhất:

- **Ngôn ngữ:** TypeScript (đảm bảo Type Safety chặt chẽ cho toàn bộ ứng dụng).
- **Core Framework:** React 19 (sử dụng tối đa Functional Component và React Hooks: `useState`, `useEffect`, `useMemo`).
- **Trình đóng gói (Bundler):** Vite (tốc độ build cực nhanh, HMR tức thì).
- **Styling:** Tailwind CSS (tùy biến giao diện linh hoạt, UI/UX mượt mà với micro-animations).
- **AI Integration:** `@google/genai` (SDK chính thức của Google để kết nối và tạo prompt với mô hình Gemini).
- **Icons:** FontAwesome.

##  4. Cấu trúc Thư mục (Folder Structure)

```text
tet-fit-2026/
├── components/          # Chứa các React Components tái sử dụng
│   ├── AccountModal.tsx # Form đăng nhập / thu thập thông tin người dùng
│   ├── ComboList.tsx    # Gợi ý combo món ăn
│   ├── FoodDiary.tsx    # Nhật ký ăn uống & tập luyện
│   ├── GuruChat.tsx     # Component xử lý logic chat với AI Gemini
│   └── KarmaDisplay.tsx # Bảng hiển thị tóm tắt lượng Calo (Nghiệp)
├── services/
│   └── gemini.ts        # Service gọi API kết nối với Google Gemini
├── App.tsx              # Component gốc, chứa logic state tổng của ứng dụng
├── constants.tsx        # Chứa dữ liệu tĩnh (Danh sách món ăn Tết, Bài tập)
├── types.ts             # Định nghĩa Type/Interface cho TypeScript
├── vite.config.ts       # Cấu hình Vite
└── package.json         # Chứa thông tin thư viện và scripts
```

##  5. Hướng dẫn Cài đặt & Chạy dự án Local (Step-by-Step)

Để tự chạy dự án này trên máy tính của bạn, hãy làm theo các bước thật chi tiết dưới đây:

### 5.1. Yêu cầu hệ thống (Prerequisites)
- Đã cài đặt **Node.js** (phiên bản v18.0.0 trở lên). Bạn có thể kiểm tra bằng lệnh: `node -v`
- Đã cài đặt Git.
- (Tùy chọn) Code Editor như VS Code.

### 5.2. Các bước cài đặt

**Bước 1: Clone mã nguồn về máy**
Mở Terminal (hoặc Command Prompt / Git Bash) và chạy lệnh:
```bash
git clone https://github.com/<tên-github-của-bạn>/tet-fit-2026.git
cd tet-fit-2026
```

**Bước 2: Cài đặt thư viện (Dependencies)**
```bash
npm install
```

**Bước 3: Lấy API Key của Google Gemini**
Để tính năng Guru Chat hoạt động, bạn cần có API Key từ Google:
1. Truy cập [Google AI Studio](https://aistudio.google.com/).
2. Đăng nhập bằng tài khoản Google của bạn.
3. Nhấn vào nút **"Get API key"** hoặc **"Create API key"**.
4. Tạo một API key mới và copy đoạn mã đó.

**Bước 4: Cấu hình biến môi trường**
1. Tại thư mục gốc của dự án, bạn sẽ thấy file `.env.local` (hoặc hãy tạo file này nếu chưa có).
2. Mở file `.env.local` và thêm dòng sau (thay `chuoi_api_key_cua_ban` bằng key bạn vừa copy):
```env
VITE_GEMINI_API_KEY=chuoi_api_key_cua_ban
```
*(Lưu ý: Prefix `VITE_` là bắt buộc để Vite có thể đọc được biến môi trường này).*

**Bước 5: Khởi chạy ứng dụng**
Chạy lệnh khởi động Development Server:
```bash
npm run dev
```
Terminal sẽ hiển thị đường link local (thường là `http://localhost:5173`). Bạn giữ `Ctrl` và Click vào link đó (hoặc copy dán vào trình duyệt) để trải nghiệm ứng dụng.

##  6. Xử lý lỗi thường gặp (Troubleshooting)

- **Lỗi không gọi được AI (Lỗi 500 / Fetch Failed):** 
  - Nguyên nhân: API Key bị sai, hết hạn mức miễn phí, hoặc thiếu chữ `VITE_` trong biến môi trường.
  - Cách khắc phục: Kiểm tra lại file `.env.local`, đảm bảo key chính xác. Tắt terminal đang chạy `npm run dev` bằng tổ hợp phím `Ctrl + C` và chạy lại lệnh đó để Vite nhận biến môi trường mới.
- **Lỗi cổng (Port in use):**
  - Nếu cổng 5173 đã bị chiếm dụng, Vite sẽ tự đổi sang cổng khác (ví dụ 5174). Hãy chú ý đường link hiển thị trên Terminal.

##  7. Hướng phát triển tiếp theo (Roadmap)

- [ ] **Backend Database:** Thay thế LocalStorage bằng MongoDB/Firebase để đồng bộ dữ liệu người dùng trên nhiều thiết bị.
- [ ] **Authentication:** Tích hợp tính năng đăng nhập SSO với Google / Facebook / Github.
- [ ] **Computer Vision:** Tích hợp Gemini Vision API để người dùng chỉ cần chụp ảnh mâm cơm Tết, AI sẽ tự động nhận diện món ăn và tính toán calo.
- [ ] **Báo cáo (Report):** Export báo cáo sức khỏe chi tiết theo tuần/tháng dưới dạng PDF.

