// Cấu hình kiểm tra giao diện Schale Report (chạy trên bản tĩnh ở máy / CI).
import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const UPDATING = !!process.env.UPDATE_BASELINE; // ghi lại mức nền => chạy tuần tự để khỏi ghi đè nhau

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  timeout: 180_000, // axe quét DOM ~30k node mất 20-30s/màn (base1)
  workers: 2, // ghi baseline có khóa trong helpers.js (base1)
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    locale: 'vi-VN',
    timezoneId: 'Asia/Ho_Chi_Minh',  // theme tự đổi theo giờ VN
    reducedMotion: 'reduce',         // DESIGN.md mục 10: animation chạy xong ngay
    // Trạng thái đã qua cổng điều khoản + chọn roster (ghi bằng: npm run state)
    storageState: 'tests/state.json',
  },
  projects: [
    // Chuẩn kiểm nghiệm bắt buộc trong DESIGN.md mục 9
    { name: 'iphone',  use: { ...devices['iPhone 14 Pro Max'], viewport: { width: 430, height: 932 } } }, // WebKit
    { name: 'android', use: { ...devices['Pixel 7'], viewport: { width: 412, height: 915 } } }, // 412x915
    { name: 'tablet',  use: { ...devices['Desktop Chrome'], viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'laptop',  use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `npx serve -l ${PORT} --no-clipboard .`,
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
