// Quét tiếp cận (axe-core, WCAG 2.2 AA) cho từng màn x theme.
// Chỉ chạy trên iPhone và laptop để tiết kiệm thời gian (lỗi tiếp cận hầu như không phụ thuộc cỡ màn).
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { SCREENS, SCREEN_ID, THEMES, openScreen, readBaseline, writeBaseline, UPDATING } from './helpers.js';

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const baseline = readBaseline('a11y');

for (const theme of Object.keys(THEMES)) {
  for (const screen of SCREENS) {
    test(`a11y · ${screen} · ${theme}`, async ({ page }, info) => {
      test.setTimeout(600_000); // axe trên DOM ~30k node, máy yếu quét chậm (base1)
      test.skip(!['iphone', 'laptop'].includes(info.project.name), 'chỉ iPhone + laptop');
      await openScreen(page, screen, theme);

      // Chỉ quét màn đang mở + khung dùng chung: màn ẩn được quét khi chính
      // nó mở, tránh lỗi của màn khác lọt vào key này (base1).
      // meta-viewport tắt tường minh: khóa zoom là ngoại lệ Sensei chốt
      // 04/12/2026 (DESIGN §8), không ghi vào baseline như nợ (base1).
      // Chia việc hai project cho nhanh mà vẫn phủ đủ (base1): iPhone giữ
      // target-size (phụ thuộc cỡ màn), laptop giữ color-contrast (màu theo
      // theme, không phụ thuộc cỡ màn); rule còn lại quét ở cả hai.
      const skipRule = info.project.name === 'iphone' ? 'color-contrast' : 'target-size';
      const { violations } = await new AxeBuilder({ page }).withTags(WCAG)
        .include(SCREEN_ID[screen]).include('#topbar').include('#dock')
        .disableRules(['meta-viewport', skipRule]).analyze();
      // Baseline ghi số chỗ theo từng rule: thêm chỗ mới cùng rule vẫn đỏ (base1).
      const found = Object.fromEntries(
        violations.map((v) => [v.id, v.nodes.length]).sort(([a], [b]) => a.localeCompare(b))
      );
      const key = `${info.project.name}|${theme}|${screen}`;

      if (UPDATING) { writeBaseline('a11y', key, found); return; }

      // Chỉ lỗi MỚI hoặc tăng số chỗ so với mức nền mới làm hỏng test
      const allowed = baseline[key] ?? {};
      const fresh = violations.filter((v) => v.nodes.length > (allowed[v.id] ?? 0));
      expect(
        fresh.map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.length} chỗ, ví dụ ${v.nodes[0]?.target?.join(' ')}`),
        `Lỗi tiếp cận mới ở ${key}. Sửa, hoặc nếu chấp nhận tạm thì chạy npm run baseline.`
      ).toEqual([]);
    });
  }
}
