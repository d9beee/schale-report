// Ghi lại trạng thái "đã qua cổng điều khoản + đã chọn roster" để các bài kiểm tra bỏ qua bước này.
// Cách dùng (xem README-TOOLING.md): mở 2 cửa sổ terminal
//   1) npm run serve        2) npm run state
import { chromium } from '@playwright/test';
import readline from 'node:readline/promises';

const browser = await chromium.launch({ headless: false });
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: 'vi-VN' });
const page = await context.newPage();
await page.goto('http://127.0.0.1:4173/');

console.log('\nTrong cửa sổ trình duyệt vừa mở:');
console.log(' 1. Đọc hết điều khoản, bấm đồng ý, kéo để vào sảnh.');
console.log(' 2. Nếu app hỏi roster: chọn "xem roster mẫu" (để kết quả ổn định).');
console.log(' 3. Quay lại đây và nhấn Enter.\n');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
await rl.question('Nhấn Enter khi đã vào tới sảnh... ');
rl.close();

await context.storageState({ path: 'tests/state.json' });
await browser.close();
console.log('Đã lưu tests/state.json');
