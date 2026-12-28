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
      let exemptTargets = 0;
      if (phone) {
        // Chỉ màn đang mở + khung dùng chung: màn ẩn đo khi chính nó mở,
        // và tránh getComputedStyle trên ~5.000 phần tử toàn DOM (base1).
        const sel = 'button, a[href], [role="tab"], [role="button"], summary, select, input:not([type=hidden])';
        const scoped = sel.split(', ').map((s) => `.screen.on ${s}, #topbar ${s}, #dock ${s}`).join(', ');
        document.querySelectorAll(scoped).forEach((el) => {
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('[aria-hidden="true"]')) return;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) return;
          if (Math.min(r.width, r.height) >= 44) return;
          // Ngoại lệ đã chốt, khai tường minh (base1) — không tính là nợ:
          // 1) Ô tích Roster 18px nằm trong nhãn chạm >= 44px (tap6, phương án A).
          const label = el.closest('label');
          if (el.matches('input[type="checkbox"]') && label) {
            const lr = label.getBoundingClientRect();
            if (lr.width >= 44 && lr.height >= 44) { exemptTargets++; return; }
          }
          // 2) Tên học sinh Roster: cao đủ 44px, bề rộng theo tên ngắn (tap6).
          if (el.matches('#s-roster .stu') && r.height >= 44) { exemptTargets++; return; }
          // 3) Link inline trong đoạn văn (ngoại lệ inline WCAG 2.5.8).
          if (el.matches('a[href]') && cs.display === 'inline') { exemptTargets++; return; }
          smallTargets++;
        });
      }
      return { overflowPx, smallTargets, exemptTargets };
    }, isPhone);

    const key = `${info.project.name}|${screen}`;
    if (UPDATING) { writeBaseline('layout', key, { overflowPx: m.overflowPx, smallTargets: m.smallTargets }); return; }

    const base = baseline[key] ?? { overflowPx: 0, smallTargets: 0 };
    expect(m.overflowPx, `Tràn ngang ${m.overflowPx}px ở ${key}`).toBeLessThanOrEqual(base.overflowPx);
    expect(m.smallTargets, `Có ${m.smallTargets} vùng bấm < 44px ở ${key} (mức nền ${base.smallTargets}, ngoại lệ đã chốt ${m.exemptTargets})`).toBeLessThanOrEqual(base.smallTargets);
  });
}
