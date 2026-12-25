// Kiểm tra bố cục theo DESIGN.md §8: không tràn ngang, vùng bấm >= 44px (điện thoại).
import { test, expect } from '@playwright/test';
import { SCREENS, openScreen, readBaseline, writeBaseline, UPDATING } from './helpers.js';

const baseline = readBaseline('layout');

// Ngoại lệ Sensei chốt 04/12/2026 (DESIGN §8): khóa zoom viewport vì pinch zoom
// phá bố cục tablet; test WCAG 1.4.4 này skip có chủ đích, không phải bỏ sót.
test.skip('viewport không chặn phóng to (WCAG 1.4.4) — ngoại lệ khóa zoom Sensei chốt 04/12', async ({ page }) => {
  await page.goto('/');
  const content = await page.locator('meta[name="viewport"]').getAttribute('content');
  expect(content, 'Bỏ user-scalable=no và maximum-scale=1.0 khỏi thẻ viewport').not.toMatch(/user-scalable\s*=\s*(no|0)/i);
  expect(content).not.toMatch(/maximum-scale\s*=\s*1(\.0)?\b/i);
});

for (const screen of SCREENS) {
  test(`bố cục · ${screen}`, async ({ page }, info) => {
    await openScreen(page, screen, 'light');
    const isPhone = ['iphone', 'android'].includes(info.project.name);

    const m = await page.evaluate((phone) => {
      const overflowPx = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
      let smallTargets = 0;
      if (phone) {
        const sel = 'button, a[href], [role="tab"], [role="button"], summary, select, input:not([type=hidden])';
        document.querySelectorAll(sel).forEach((el) => {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('[aria-hidden="true"]')) return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (Math.min(r.width, r.height) < 44) smallTargets++;
        });
      }
      return { overflowPx, smallTargets };
    }, isPhone);

    const key = `${info.project.name}|${screen}`;
    if (UPDATING) { writeBaseline('layout', key, m); return; }

    const base = baseline[key] ?? { overflowPx: 0, smallTargets: 0 };
    expect(m.overflowPx, `Tràn ngang ${m.overflowPx}px ở ${key}`).toBeLessThanOrEqual(base.overflowPx);
    expect(m.smallTargets, `Có ${m.smallTargets} vùng bấm < 44px ở ${key} (mức nền ${base.smallTargets})`).toBeLessThanOrEqual(base.smallTargets);
  });
}
