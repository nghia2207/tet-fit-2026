# Rule 06 — State Management & LocalStorage

## State Architecture
Toàn bộ global state nằm trong `App.tsx` — dự án **không dùng** Redux, Zustand, hay Context API.

## State Variables
```typescript
// App.tsx — Global State
const [user, setUser] = useState<UserProfile | null>()       // Thông tin người dùng
const [counts, setCounts] = useState<KarmaState>()           // Số lượng từng món ăn đã ăn
const [exerciseCounts, setExerciseCounts] = useState<KarmaState>()  // Phút tập từng bài
const [diary, setDiary] = useState<DiaryEntry[]>()           // Lịch sử ăn & tập
const [activeCategory, setActiveCategory] = useState()       // Tab đang active (Main/Snack/Drink)
const [searchQuery, setSearchQuery] = useState('')            // Search box
```

## Computed Values (Derived State)
```typescript
const foodKcal = useMemo(...)     // Tổng kcal nạp vào
const burnedKcal = useMemo(...)   // Tổng kcal đã đốt
const netKcal = foodKcal - burnedKcal   // Chênh lệch
const burpeeCount = Math.max(0, Math.ceil(netKcal / 12))  // Số burpee cần làm
const filteredFoods = useMemo(...)  // Danh sách món sau filter
```

## LocalStorage Keys
| Key | Dữ liệu |
|---|---|
| `tet_fit_user` | `UserProfile` object (JSON) |
| `tet_fit_counts` | `KarmaState` — `{ [foodId]: count }` |
| `tet_fit_ex_counts` | `KarmaState` — `{ [exerciseId]: minutes }` |
| `tet_fit_diary` | `DiaryEntry[]` array (tối đa 100 entries) |

## Persistence Pattern
```typescript
// Lưu vào localStorage mỗi khi state thay đổi
useEffect(() => {
  localStorage.setItem('tet_fit_user', JSON.stringify(user));
  localStorage.setItem('tet_fit_diary', JSON.stringify(diary));
  localStorage.setItem('tet_fit_counts', JSON.stringify(counts));
  localStorage.setItem('tet_fit_ex_counts', JSON.stringify(exerciseCounts));
}, [user, diary, counts, exerciseCounts]);

// Đọc từ localStorage khi khởi tạo (lazy initializer)
const [counts, setCounts] = useState<KarmaState>(() => {
  const saved = localStorage.getItem('tet_fit_counts');
  return saved ? JSON.parse(saved) : {};
});
```

## Quy tắc về State
1. **Không tạo state mới** mà có thể derived từ state hiện có — dùng `useMemo`
2. **Diary giới hạn 100 entries**: `.slice(-100)` khi `setDiary`
3. Khi reset ("Xuất Thế"): Clear `counts`, `exerciseCounts`, `diary` — **giữ lại** `user`
4. Khi logout ("Thoát Tục"): `localStorage.clear()` + `window.location.reload()`
5. Khi thêm LocalStorage key mới, phải update bảng key ở trên và xử lý cả trong reset/logout
