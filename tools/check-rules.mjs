// Kiểm tra các luật trong DESIGN.md mà Stylelint không biểu diễn được.
// Chạy: npm run rules   (Node 20+; dùng postcss + git)
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import postcss from 'postcss';
import { splitSelectorList, parseComplex, normalizeSelector, unescapeCss } from './stylelint-schale.mjs';

const errors = [];
const fail = (msg) => errors.push(msg);

/* Liệt kê file .css trong css/ (bỏ qua node_modules) */
const cssFiles = fs.existsSync('css')
  ? fs.readdirSync('css', { recursive: true })
      .filter((f) => String(f).endsWith('.css'))
      .map((f) => path.join('css', String(f)))
  : [];

/* Luật A (DESIGN §2 + uxg1): vàng chanh --ylw/--ylw2 (#fde100/#d4bc00 và
   mọi dạng màu tương đương) chỉ dùng cho CTA chính .go và CTA lặp cùng
   loại theo hàng/thẻ .scn-file (AI Scanner), .nw-go (lộ trình Người mới).
   Neo chặt (lint1b, lọc độc lập bắt bản regex lỏng): MỌI selector trong
   selector list phải tự là CTA hợp lệ — compound cuối chứa đúng một
   class CTA, không :is/:not/:where/:has/attribute/universal; tổ tiên
   chỉ được là scope khai sẵn (id màn #s-new, .scn-calbtns, theme tối),
   nối descendant/child. '.evil .go', '.go,.evil', '.evil:not(.go)' đều đỏ. */
const YELLOW_RGB = [[253, 225, 0], [212, 188, 0]];
const CTA_CLASSES = ['go', 'scn-file', 'nw-go'];
const CTA_SCOPES = new Set(['#s-new', '.scn-calbtns', 'html[data-theme=dark]'].map(normalizeSelector));
const CTA_PSEUDOS = new Set(['hover', 'active', 'focus', 'focus-visible', 'disabled', 'visited', 'link']);

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  const f = (n) => {
    const k = (n + h * 12) % 12;
    return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
}

// Giá trị có chứa màu vàng chanh ở bất kỳ dạng nào không.
function hasYellow(rawValue) {
  const value = unescapeCss(rawValue);
  if (/var\(\s*--ylw2?(?![\w-])/.test(value)) return true;
  for (const m of value.matchAll(/#([0-9a-fA-F]{3,8})\b/g)) {
    let hex = m[1].toLowerCase();
    if (hex.length === 8) hex = hex.slice(0, 6);
    if (hex === 'fde100' || hex === 'd4bc00') return true;
  }
  for (const m of value.matchAll(/rgba?\(([^)]*)\)/gi)) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean).slice(0, 3);
    if (parts.length < 3) continue;
    const rgb = parts.map((p) => p.endsWith('%')
      ? Math.round(parseFloat(p) / 100 * 255)
      : Math.round(parseFloat(p)));
    if (YELLOW_RGB.some((y) => y.every((v, i) => Math.abs(v - rgb[i]) <= 2))) return true;
  }
  for (const m of value.matchAll(/hsla?\(([^)]*)\)/gi)) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) continue;
    const hue = parseFloat(parts[0]) * (parts[0].endsWith('turn') ? 360 : parts[0].endsWith('rad') ? 180 / Math.PI : 1);
    const sat = parseFloat(parts[1]) / 100, lig = parseFloat(parts[2]) / 100;
    if ([hue, sat, lig].some(Number.isNaN)) continue;
    const rgb = hslToRgb(hue, sat, lig);
    if (YELLOW_RGB.some((y) => y.every((v, i) => Math.abs(v - rgb[i]) <= 2))) return true;
  }
  return false;
}

// Compound cuối là CTA hợp lệ: [tag].<đúng một class CTA>[class phụ]
// [pseudo trạng thái][::before/::after]. Không id/attribute/universal.
function isCtaCompound(compound) {
  let rest = compound;
  const tag = rest.match(/^[a-zA-Z][\w-]*/);
  if (tag) rest = rest.slice(tag[0].length);
  let ctaCount = 0;
  while (rest.length) {
    let m;
    if ((m = rest.match(/^\.([\w-]+)/))) {
      if (CTA_CLASSES.includes(m[1])) ctaCount++;
      rest = rest.slice(m[0].length); continue;
    }
    if ((m = rest.match(/^::(before|after)(?![\w-])/i))) {
      return ctaCount === 1 && rest.slice(m[0].length) === '';
    }
    if ((m = rest.match(/^:([a-z-]+)(?![\w(-])/i))) {
      if (!CTA_PSEUDOS.has(m[1].toLowerCase())) return false;
      rest = rest.slice(m[0].length); continue;
    }
    return false;
  }
  return ctaCount === 1;
}

function isAllowedYellowSelector(sel) {
  const { compounds, combinators } = parseComplex(sel);
  if (!compounds.length) return false;
  if (!isCtaCompound(compounds[compounds.length - 1])) return false;
  // Tổ tiên: chỉ scope khai sẵn, nối descendant/child, không sibling.
  for (let i = 0; i < compounds.length - 1; i++) {
    if (combinators[i] !== ' ' && combinators[i] !== '>') return false;
    if (!CTA_SCOPES.has(normalizeSelector(compounds[i]))) return false;
  }
  return true;
}

for (const file of cssFiles) {
  const root = postcss.parse(fs.readFileSync(file, 'utf8'), { from: file });
  root.walkDecls((decl) => {
    const sel = decl.parent?.selector ?? '';
    // Khai báo token chỉ được ở :root/html; đặt lại --ylw chỗ khác là dùng vàng.
    if (decl.prop === '--ylw' || decl.prop === '--ylw2') {
      const sels = splitSelectorList(sel).map(normalizeSelector);
      if (sels.length && sels.every((x) => x === ':root' || x === 'html')) return;
      fail(`[vàng chỉ ở CTA .go/.scn-file/.nw-go] ${file}:${decl.source?.start?.line} "${sel}" khai báo lại ${decl.prop}`);
      return;
    }
    if (!hasYellow(decl.value)) return;
    const sels = splitSelectorList(sel);
    if (!sels.length || !sels.every(isAllowedYellowSelector)) {
      fail(`[vàng chỉ ở CTA .go/.scn-file/.nw-go] ${file}:${decl.source?.start?.line} "${sel}" dùng ${decl.prop}: ${decl.value}`);
    }
  });
}

/* Luật B (DESIGN §8): sửa css/ hoặc js/ thì phải đổi index.html (?v=) và _TEAM_NOTES.md */
try {
  const base = process.env.BASE_REF || 'origin/main';
  const mergeBase = execSync(`git merge-base HEAD ${base}`, { stdio: ['ignore', 'pipe', 'ignore'] })
    .toString().trim();
  // so cây làm việc với điểm tách khỏi main: gồm cả thay đổi chưa commit
  const changed = execSync(`git diff --name-only ${mergeBase}`, { stdio: ['ignore', 'pipe', 'ignore'] })
    .toString().split('\n').filter(Boolean);
  const touchedAssets = changed.some((f) => f.startsWith('css/') || f.startsWith('js/'));
  if (touchedAssets) {
    if (!changed.includes('index.html')) fail('[?v=] Đã sửa css/ hoặc js/ nhưng index.html chưa đổi (cần tăng ?v=).');
    if (!changed.includes('_TEAM_NOTES.md')) fail('[_TEAM_NOTES] Đã sửa css/ hoặc js/ nhưng _TEAM_NOTES.md chưa ghi chú.');
  }
} catch {
  console.log(`(bỏ qua luật ?v=: không tìm thấy nhánh so sánh "${process.env.BASE_REF || 'origin/main'}")`);
}

if (errors.length) {
  console.error('\nVI PHẠM DESIGN.md:\n' + errors.map((e) => ' ✗ ' + e).join('\n') + '\n');
  process.exit(1);
}
console.log('check-rules: đạt.');
