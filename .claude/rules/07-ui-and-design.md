# Rule 07 — UI/UX & Design System

## Aesthetic (Phong cách thiết kế)
**Tết Retro Premium** — Kết hợp:
- Màu sắc truyền thống Tết (đỏ, vàng, kem)
- Typography hiện đại + kiểu serif trang trọng
- Glassmorphism & soft shadows
- Micro-animations tinh tế

## Color Palette
```css
/* Background */
--bg-main: #fcf8f1;        /* Kem ấm — nền trang chính */

/* Primary — Red */
--red-primary: #b91c1c;    /* Tailwind: red-700 */
--red-dark: #991b1b;       /* Tailwind: red-800 */
--red-accent: #dc2626;     /* Tailwind: red-600 */

/* Accent — Gold */
--gold: #facc15;           /* Tailwind: yellow-400 — dùng cho highlights, badges */

/* Neutral */
--white: #ffffff;
--gray-light: #f9fafb;     /* Tailwind: gray-50 */
--gray-text: #6b7280;      /* Tailwind: gray-500 */

/* Functional */
--green-exercise: #16a34a; /* Tailwind: green-600 */
```

## Typography
- **Font chính**: Được load qua Google Fonts trong `index.html`
- **Font class**: `font-serif-title` cho heading lớn (h1 "Tết Fit")
- **Sizes dùng nhiều**: `text-[10px]`, `text-[11px]`, `text-[13px]` (design nhỏ, dày chữ)
- **Weight**: Ưu tiên `font-bold`, `font-black` để tạo impact
- **Tracking**: Dùng `tracking-widest`, `tracking-[0.3em]` cho uppercase labels

## Border Radius Convention
```
Rounded-full  → Buttons, tags, badges, input fields
rounded-[40px] → Card containers lớn
rounded-[35px] → Food item cards, exercise cards
rounded-[32px] → User profile bar
rounded-[24px] → Icon containers
```

## Shadow Convention
```
shadow-soft → Class custom (định nghĩa trong index.html <style>)
shadow-xl   → Nút CTA chính (banner vàng)
shadow-lg   → Hover state của cards
shadow-sm   → Buttons nhỏ, icon containers
```

## Spacing
- Section spacing: `space-y-10`, `space-y-12`
- Card padding: `p-8`, `p-10`
- Grid layout chính: `grid-cols-1 lg:grid-cols-12` với `gap-12`

## Animation & Motion
```css
/* Petal floating animation — định nghĩa trong index.html */
.petal { animation: fall linear infinite; }

/* Hover interactions */
hover:scale-105    → Nút CTA
hover:scale-125    → Food icon (emoji)
group-hover:rotate-12 → Exercise icon
active:scale-95    → Nút bấm (feedback nhấn)
animate-pulse      → Banner thông báo chính
transition-all     → Default cho mọi interactive element
```

## Custom CSS Classes (định nghĩa trong index.html)
```css
.custom-scroll  → Styled scrollbar cho danh sách món ăn
.petal          → Falling petal animation
.font-serif-title → Font đặc biệt cho h1
.shadow-soft    → Box-shadow mềm custom
```

## Responsive Layout
- Mobile-first approach với Tailwind
- Breakpoint chính: `lg:` (1024px) — switch từ single-column sang 12-col grid
- Sidebar (KarmaDisplay, GuruChat) chiếm `lg:col-span-5`
- Main content chiếm `lg:col-span-7`

## Component Patterns
```jsx
// Card pattern chuẩn
<div className="bg-white rounded-[40px] shadow-soft p-8 border border-gray-100">

// Tab button pattern
<button className={`... ${active ? 'bg-[#facc15] text-red-900' : 'text-white/70'}`}>

// Counter button pattern
<button className="w-9 h-9 rounded-full bg-gray-50 hover:bg-red-50 hover:text-red-600 transition-all">
```
