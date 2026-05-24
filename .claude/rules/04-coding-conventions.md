# Rule 04 — Coding Conventions

## Ngôn ngữ & Style
- **Ngôn ngữ chính**: TypeScript (strict mode)
- **React Pattern**: Functional Components + React Hooks
- **KHÔNG dùng**: Class components, `any` type, `// @ts-ignore`
- **Hooks được dùng**: `useState`, `useEffect`, `useMemo`, `useCallback`

## Naming Conventions
```typescript
// Components — PascalCase
const KarmaDisplay: React.FC<Props> = () => { ... }

// Hooks — camelCase với tiền tố "use"
const [counts, setCounts] = useState<KarmaState>({})

// Functions — camelCase, verb + noun
const addDiaryEntry = () => { ... }
const handleReset = () => { ... }  // Event handlers: "handle" prefix

// Types/Interfaces — PascalCase
interface UserProfile { ... }
type KarmaState = Record<string, number>

// Constants — UPPER_SNAKE_CASE cho data tĩnh
const TET_FOODS: FoodItem[] = [...]
const EXERCISES: Exercise[] = [...]

// Files — PascalCase cho components, camelCase cho services
// AccountModal.tsx, GuruChat.tsx
// gemini.ts, localStorage.ts
```

## TypeScript Rules
- Luôn khai báo type cho props của component
- Luôn dùng `interface` cho object shapes, `type` cho unions/intersections
- Không dùng `React.FC` nếu không có children phức tạp (nhưng hiện tại dự án đang dùng, giữ nhất quán)
- Luôn type return value của async functions

## File Structure trong Component
```typescript
// Thứ tự chuẩn trong một file component:
1. Imports (React, types, components, services, constants)
2. Interface/Type definitions (nếu chỉ dùng trong file này)
3. Component function
   a. State declarations (useState)
   b. Computed values (useMemo)
   c. Side effects (useEffect)
   d. Event handlers
   e. Render / return JSX
5. Export default
```

## JSX & Tailwind
- Dùng Tailwind utility classes trực tiếp trong JSX
- Với class name dài (>5 classes), có thể tách ra biến `const cls = "..."`
- Không tạo file CSS riêng trừ khi animation phức tạp (đã có `custom-scroll`, `petal` trong `index.html`)
- Dùng `clsx` hoặc template literal cho conditional classes

## Performance
- Bọc computed value đắt tiền trong `useMemo`
- Bọc callback truyền xuống component con trong `useCallback` nếu component con đó dùng `React.memo`
- Không dùng `index` làm `key` trong list nếu list có thể thay đổi thứ tự
