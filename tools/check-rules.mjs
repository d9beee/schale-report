// Kiểm tra các luật trong DESIGN.md mà Stylelint không biểu diễn được.
// Chạy: npm run rules   (Node 20+; dùng postcss + git)
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import postcss from 'postcss';

const errors = [];
const fail = (msg) => errors.push(msg);

/* Liệt kê file .css trong css/ (bỏ qua node_modules) */
const cssFiles = fs.existsSync('css')
  ? fs.readdirSync('css', { recursive: true })
      .filter((f) => String(f).endsWith('.css'))
      .map((f) => path.join('css', String(f)))
  : [];

/* Luật A (mục 2): vàng chanh --ylw / --ylw2 chỉ dùng cho nút CTA .go */
const YELLOW = /var\(\s*--ylw2?\b|#fde100|#d4bc00/i;
const GO_SELECTOR = /\.go(?![\w-])/;
for (const file of cssFiles) {
  const root = postcss.parse(fs.readFileSync(file, 'utf8'), { from: file });
  root.walkDecls((decl) => {
    if (decl.prop.startsWith('--ylw')) return; // khai báo token thì được
    if (!YELLOW.test(decl.value)) return;
    const sel = decl.parent?.selector ?? '';
    if (!GO_SELECTOR.test(sel)) {
      fail(`[vàng chỉ ở .go] ${file}:${decl.source?.start?.line} "${sel}" dùng ${decl.prop}: ${decl.value}`);
    }
  });
}

/* Luật B (checklist mục 6): sửa css/ hoặc js/ thì phải đổi index.html (?v=) và _TEAM_NOTES.md */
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
