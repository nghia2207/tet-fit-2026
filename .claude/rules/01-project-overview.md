# Rule 01 — Project Overview

## Tên dự án
**Tết Fit - Tu Luyện Calo Đạo** (codename: `tet-fit-2026`)

## Mô tả
Ứng dụng web tương tác giúp người dùng theo dõi lượng calo nạp vào ("Nghiệp Chướng") và tiêu hao ("Giải Nghiệp") trong dịp Tết. Tích hợp AI Google Gemini đóng vai "Vị Sư Phụ" để đưa ra lời khuyên hài hước, cá nhân hóa.

## Concept cốt lõi
| Thuật ngữ dự án | Ý nghĩa thực tế |
|---|---|
| Nghiệp Chướng | Lượng calo nạp vào từ đồ ăn |
| Giải Nghiệp | Lượng calo tiêu hao qua vận động |
| Tu Vi Mỡ | Trạng thái thặng dư calo |
| Sư Phụ / Guru | AI Assistant (Google Gemini) |
| Xuất Thế | Reset dữ liệu hôm nay |
| Thoát Tục | Đăng xuất & xóa toàn bộ dữ liệu |

## Tính năng chính
1. **Food Tracking** — Phân loại theo Món Chính / Ăn Vặt / Đồ Uống, tìm kiếm real-time
2. **Combo System** — Thêm nhanh nhiều món cùng lúc theo "Combo Nghiệp Chướng"
3. **Exercise Tracking** — Ghi nhận vận động, quy đổi net kcal sang số burpee
4. **Guru Chat (AI)** — Chat với AI Gemini đóng vai Sư Phụ xéo xắt
5. **Food Diary** — Lịch sử ăn uống & tập luyện trong ngày
6. **User Profile** — Avatar dicebear, tên, mục tiêu calo cá nhân
7. **Offline Storage** — Mọi data lưu LocalStorage, không cần backend

## Mục tiêu
- Ứng dụng hoàn chỉnh, chạy 100% phía client (không có backend)
- Phù hợp demo CV, deploy lên Vercel/Netlify
- Code sạch, dễ mở rộng
