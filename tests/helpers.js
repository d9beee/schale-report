// Dùng chung cho các bài kiểm tra.
import fs from 'node:fs';
import path from 'node:path';

/* Các màn (hash) lấy từ trang thật: sảnh, TA/GA, banner, học sinh... */
export const SCREENS = ['home', 'live', 'banners', 'tier', 'pvp', 'ue', 'teams', 'tasks', 'roster', 'jfd', 'frr'];

/* Hash -> id màn trong DOM, để test chỉ quét màn đang mở (base1) */
export const SCREEN_ID = {
  home: '#home', live: '#s-raid', banners: '#s-banner', tier: '#s-stu',
  pvp: '#s-pvp', ue: '#s-ue', teams: '#s-boss', tasks: '#s-task',
  roster: '#s-roster', jfd: '#s-jfd', frr: '#s-frr',
};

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
  // Khóa thư mục để nhiều worker ghi baseline không đè mất key của nhau (base1).
  const lock = `${f}.lock`;
  const deadline = Date.now() + 30_000;
  for (;;) {
    try { fs.mkdirSync(lock); break; }
    catch {
      if (Date.now() > deadline) throw new Error(`Không lấy được khóa ghi baseline ${lock}`);
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
    }
  }
  try {
    const data = readBaseline(name);
    data[key] = value;
    const sorted = Object.fromEntries(Object.entries(data).sort(([a], [b]) => a.localeCompare(b)));
    fs.writeFileSync(f, JSON.stringify(sorted, null, 2) + '\n');
  } finally {
    fs.rmdirSync(lock);
  }
}
export const UPDATING = !!process.env.UPDATE_BASELINE;

/* Mở một màn ở theme chỉ định, đảm bảo đã qua cổng và đúng theme */
export async function openScreen(page, screen, theme) {
  const t = THEMES[theme];
  // Gieo trạng thái mẫu xác định thay cho tests/state.json ghi tay (lint1):
  // đã qua điều khoản ba_terms_v1, roster mẫu, changelog đã đọc bản hiện tại.
  // Không dữ liệu cá nhân; theme vẫn ép bằng đồng hồ như cũ.
  await page.addInitScript(() => {
    try {
      localStorage.setItem('ba_terms_v1', '1');
      localStorage.setItem('ba_rbase', JSON.stringify('demo'));
      localStorage.setItem('ba_clog', '2.0');
    } catch {}
  });
  await page.clock.setFixedTime(new Date(t.time)); // chỉ cố định Date, các timer vẫn chạy
  await page.goto(`/#${screen}`, { waitUntil: 'domcontentloaded' });
  // Trang giữ kết nối nền (Spine/audio/ảnh CDN) nên networkidle không bao giờ
  // yên hẳn: chờ tối đa 4s rồi đi tiếp, tránh mỗi test treo 30s (base1).
  await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(1200); // chờ màn mở + loading

  // Cổng điều khoản chưa qua => file state hết hạn
  const gate = page.getByText('Trượt để vào sảnh');
  if (await gate.isVisible().catch(() => false)) {
    throw new Error('Còn kẹt ở cổng điều khoản: khóa ba_terms_v1 trong tests/helpers.js có thể đã cũ, kiểm tra phiên bản điều khoản trong js/app.js.');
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
