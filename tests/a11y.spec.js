// Quét tiếp cận (axe-core, WCAG 2.2 AA) cho từng màn x theme.
// Chỉ chạy trên iPhone và laptop để tiết kiệm thời gian (lỗi tiếp cận hầu như không phụ thuộc cỡ màn).
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { SCREENS, THEMES, openScreen, readBaseline, writeBaseline, UPDATING } from './helpers.js';

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const baseline = readBaseline('a11y');

for (const theme of Object.keys(THEMES)) {
  for (const screen of SCREENS) {
    test(`a11y · ${screen} · ${theme}`, async ({ page }, info) => {
      test.skip(!['iphone', 'laptop'].includes(info.project.name), 'chỉ iPhone + laptop');
      await openScreen(page, screen, theme);

      const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze();
      const found = [...new Set(violations.map((v) => v.id))].sort();
      const key = `${info.project.name}|${theme}|${screen}`;

      if (UPDATING) { writeBaseline('a11y', key, found); return; }

      // Chỉ lỗi MỚI (không có trong mức nền) mới làm hỏng test
      const allowed = baseline[key] ?? [];
      const fresh = violations.filter((v) => !allowed.includes(v.id));
      expect(
        fresh.map((v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.length} chỗ, ví dụ ${v.nodes[0]?.target?.join(' ')}`),
        `Lỗi tiếp cận mới ở ${key}. Sửa, hoặc nếu chấp nhận tạm thì chạy npm run baseline.`
      ).toEqual([]);
    });
  }
}
