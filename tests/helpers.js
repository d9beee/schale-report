// Dùng chung cho các bài kiểm tra.
import fs from 'node:fs';
import path from 'node:path';

/* Các màn (hash) lấy từ trang thật: sảnh, TA/GA, banner, học sinh... */
export const SCREENS = ['home', 'live', 'banners', 'tier', 'pvp', 'ue', 'teams', 'tasks', 'roster', 'jfd', 'frr'];

/* Giờ cố định để ép theme (DESIGN.md mục 2: sáng 06:00-18:00, tối 18:00-06:00 giờ VN) */
export const THEMES = {
  light: { time: '2026-12-12T10:00:00+07:00', themeColor: '#6CC4FF' },
  dark:  { time: '2026-12-12T21:00:00+07:00', themeColor: '#1E222D' },
};

const BASE_DIR = path.resolve('tests/baseline');

/* Đọc / ghi "mức nền" (ratchet): chỉ cho phép lỗi cũ, chặn lỗi mới */
export function readBaseline(name) {
  const f = path.join(BASE_DIR, `${name}.json`);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
}
export function writeBaseline(name, key, value) {
  const f = path.join(BASE_DIR, `${name}.json`);
  const data = readBaseline(name);
  data[key] = value;
  const sorted = Object.fromEntries(Object.entries(data).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(f, JSON.stringify(sorted, null, 2) + '\n');
}
export const UPDATING = !!process.env.UPDATE_BASELINE;

/* Mở một màn ở theme chỉ định, đảm bảo đã qua cổng và đúng theme */
export async function openScreen(page, screen, theme) {
  const t = THEMES[theme];
  await page.clock.setFixedTime(new Date(t.time)); // chỉ cố định Date, các timer vẫn chạy
  await page.goto(`/#${screen}`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200); // chờ màn mở + loading

  // Cổng điều khoản chưa qua => file state hết hạn
  const gate = page.getByText('Trượt để vào sảnh');
  if (await gate.isVisible().catch(() => false)) {
    throw new Error('Còn kẹt ở cổng điều khoản. Chạy lại: npm run state (xem README-TOOLING.md).');
  }

  // Kiểm tra theme đã ép đúng chưa (thanh trình duyệt đổi theo theme, DESIGN.md mục 2)
  if (process.env.THEME_GUARD !== 'off') {
    const got = await page.evaluate(
      () => document.querySelector('meta[name="theme-color"]')?.getAttribute('content') ?? ''
    );
    if (got.toLowerCase() !== t.themeColor.toLowerCase()) {
      throw new Error(
        `Ép theme "${theme}" không thành công: meta theme-color = "${got}", cần "${t.themeColor}". ` +
        'Có thể app không đọc giờ từ Date. Đặt THEME_GUARD=off để bỏ qua, hoặc đổi cách ép theme trong tests/helpers.js.'
      );
    }
  }
}
