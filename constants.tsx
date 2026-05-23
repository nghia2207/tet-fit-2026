
import { FoodItem, Exercise, FoodCombo } from './types';

export const TET_FOODS: FoodItem[] = [
  // --- MÓN CHÍNH (Main) ---
  { id: 'banh-chung', name: 'Bánh Chưng', calories: 350, portion: '1/8 cái', category: 'Main', icon: '🍱' },
  { id: 'banh-tet', name: 'Bánh Tét', calories: 440, portion: '1 khoanh', category: 'Main', icon: '🎋' },
  { id: 'thit-kho', name: 'Thịt Kho Hột Vịt', calories: 450, portion: '1 bát nhỏ', category: 'Main', icon: '🍲' },
  { id: 'canh-kho-qua', name: 'Canh Khổ Qua', calories: 80, portion: '1 trái', category: 'Main', icon: '🥒' },
  { id: 'thit-dong', name: 'Thịt Đông', calories: 200, portion: '1 miếng lớn', category: 'Main', icon: '🧊' },
  { id: 'canh-mang', name: 'Canh Măng Chân Giò', calories: 300, portion: '1 bát', category: 'Main', icon: '🍜' },
  { id: 'gio-lua', name: 'Giò Lụa', calories: 120, portion: '3 miếng', category: 'Main', icon: '🍖' },
  { id: 'nem-ran', name: 'Nem Rán/Chả Giò', calories: 100, portion: '1 cái', category: 'Main', icon: '🌯' },
  { id: 'xo-ga', name: 'Xôi Gà', calories: 400, portion: '1 bát', category: 'Main', icon: '🍚' },
  { id: 'dua-hanh', name: 'Dưa Hành/Củ Kiệu', calories: 20, portion: '5 củ', category: 'Main', icon: '🧅' },
  { id: 'com-ruou', name: 'Cơm Rượu', calories: 150, portion: '1 bát nhỏ', category: 'Main', icon: '🥣' },
  { id: 'lap-xuong', name: 'Lạp Xưởng', calories: 300, portion: '1 cây', category: 'Main', icon: '🌭' },

  // --- ĂN VẶT (Snack) ---
  { id: 'hat-dua', name: 'Hạt Dưa', calories: 150, portion: '1 nắm', category: 'Snack', icon: '🌻' },
  { id: 'hat-huong-duong', name: 'Hạt Hướng Dương', calories: 130, portion: '1 nắm nhỏ', category: 'Snack', icon: '☀️' },
  { id: 'hat-dieu', name: 'Hạt Điều', calories: 160, portion: '10 hạt', category: 'Snack', icon: '🥜' },
  { id: 'mut-dua', name: 'Mứt Dừa', calories: 60, portion: '1 sợi dài', category: 'Snack', icon: '🥥' },
  { id: 'mut-hat-sen', name: 'Mứt Hạt Sen', calories: 40, portion: '1 hạt', category: 'Snack', icon: '🌸' },
  { id: 'mut-gung', name: 'Mứt Gừng', calories: 45, portion: '1 miếng', category: 'Snack', icon: '🫚' },
  { id: 'kho-bo', name: 'Khô Bò', calories: 110, portion: '1 miếng', category: 'Snack', icon: '🥩' },
  { id: 'keo-lac', name: 'Kẹo Lạc', calories: 180, portion: '1 miếng', category: 'Snack', icon: '🍬' },
  { id: 'mut-bi', name: 'Mứt Bí', calories: 70, portion: '1 miếng', category: 'Snack', icon: '🥒' },
  { id: 'o-mai', name: 'Ô Mai', calories: 35, portion: '1 quả', category: 'Snack', icon: '🍑' },
  { id: 'banh-thuan', name: 'Bánh Thuẫn', calories: 120, portion: '1 cái', category: 'Snack', icon: '🧁' },
  { id: 'keo-deo', name: 'Kẹo Dẻo/Thố', calories: 40, portion: '1 viên', category: 'Snack', icon: '🍭' },

  // --- ĐỒ UỐNG (Drink) ---
  { id: 'bia', name: 'Bia', calories: 150, portion: '1 lon', category: 'Drink', icon: '🍺' },
  { id: 'nuoc-ngot', name: 'Nước Ngọt', calories: 140, portion: '1 lon', category: 'Drink', icon: '🥤' },
  { id: 'ruou-vang', name: 'Rượu Vang', calories: 125, portion: '1 ly', category: 'Drink', icon: '🍷' },
  { id: 'tra-nong', name: 'Trà Nóng', calories: 2, portion: '1 tách', category: 'Drink', icon: '🍵' },
  { id: 'nuoc-cam', name: 'Nước Cam', calories: 110, portion: '1 ly', category: 'Drink', icon: '🍊' },
  { id: 'ruou-nep', name: 'Rượu Nếp', calories: 180, portion: '1 ly nhỏ', category: 'Drink', icon: '🍶' },
];

export const TET_COMBOS: FoodCombo[] = [
  { 
    id: 'combo-1', 
    name: 'Combo Sương Sương', 
    description: 'Vài hạt dưa, chút mứt sen và trà nóng. Nghiệp nhẹ như lông hồng.',
    items: ['hat-dua', 'mut-hat-sen', 'tra-nong']
  },
  { 
    id: 'combo-2', 
    name: 'Combo "Tới Bến"', 
    description: 'Bánh chưng, thịt kho và bia. Nội công chắc chắn sẽ bị phong tỏa bởi mỡ!',
    items: ['banh-chung', 'thit-kho', 'bia']
  },
  { 
    id: 'combo-3', 
    name: 'Đại Tiệc Miền Nam', 
    description: 'Bánh tét, thịt kho hột vịt và canh khổ qua. Nghiệp đắng lòng nhưng ngon!',
    items: ['banh-tet', 'thit-kho', 'canh-kho-qua']
  },
  { 
    id: 'combo-4', 
    name: 'Nhâm Nhi Khai Xuân', 
    description: 'Mứt dừa, mứt gừng, hạt điều và rượu vang. Tu vi tăng vọt, bụng cũng tăng theo.',
    items: ['mut-dua', 'mut-gung', 'hat-dieu', 'ruou-vang']
  }
];

export const EXERCISES: Exercise[] = [
  { id: 'burpee', name: 'Burpee', kcalPerMin: 12, icon: '🔥' },
  { id: 'running', name: 'Chạy Bộ', kcalPerMin: 10, icon: '🏃' },
  { id: 'squat', name: 'Squat', kcalPerMin: 8, icon: '🦵' },
  { id: 'tiktok', name: 'Nhảy Tiktok', kcalPerMin: 7, icon: '💃' },
  { id: 'rope', name: 'Nhảy Dây', kcalPerMin: 11, icon: '➰' },
  { id: 'cleaning', name: 'Lau Dọn Nhà Cửa', kcalPerMin: 5, icon: '🧹' },
  { id: 'walking', name: 'Đi Bộ Lễ Chùa', kcalPerMin: 4, icon: '🏮' },
];
