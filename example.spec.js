//khai báo thư viện
const { test, expect } = require('@playwright/test');
const markDoneFileIn = require('./apiMarkDoneFileIn');
require('dotenv').config();


function assertRequiredEnv() {
  const required = ['TKT_EMAIL', 'TKT_PASS'];
  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Missing ${key} in environment. Add it to .env or set the variable before running tests.`);
    }
  }
}

test.describe('Auth', () => {
  test('Login 3D Staging', async ({ page }) => {
    test.setTimeout(120000);
    assertRequiredEnv();

    await page.goto('/login');
    await page.waitForTimeout(2000);

    // Điền username và password
    await page.fill('input[name="username"]', process.env.TKT_EMAIL);
    await page.fill('input[name="password"]', process.env.TKT_PASS);

    // Click nút đăng nhập
    await page.click('button[type="submit"]');
    await page.waitForTimeout(5000);
    // Click button "Lỗi thêu"
    await page.locator('//a[@href="/embroidery-error"]').click();
    await page.waitForTimeout(5000);

    await page.getByText('Thống kê lỗi thêu').click();

    // Click vào ô chọn loại sản phẩm
    await page.locator('.ant-select-selection__rendered', { hasText: 'Vui lòng chọn loại sản phẩm bạn muốn tìm kiếm' }).click();

    // Đợi input xuất hiện
    await page.waitForSelector('.ant-select-search__field');

    // Fill từ khóa vào ô tìm kiếm loại sản phẩm
    await page.fill('.ant-select-search__field', process.env.Product_type);

    // Click vào lựa chọn đầu tiên trong dropdown
    const firstOption = await page.locator('.ant-select-dropdown-menu-item, .ant-select-item-option').first();
    await firstOption.click();

    // Blur ra ngoài bằng cách click vào body
    await page.click('body');

    // Search loại lỗi
    // Click vào ô chọn loại sản phẩm
    await page.locator('.ant-select-selection__rendered', { hasText: 'Search loại lỗi' }).click()

    // Fill từ khóa vào ô tìm kiếm loại sản phẩm
    await page.fill('input.ant-input', process.env.Loai_loi);

    // Blur ra ngoài bằng cách click vào body
    await page.click('body');

    // Click vào ô chọn brand name
    await page.locator('.ant-select-selection__rendered', { hasText: 'Chọn brand name' }).click();
    await page.waitForTimeout(5000);
    // Đợi input xuất hiện
    await page.waitForSelector('//*[@id="root"]/div/div/main/div/div/div/div/div[2]/div/div[4]/div/div/div/ul/li/div/input');

    // Fill từ khóa vào ô tìm kiếm brand name
    await page.fill('//*[@id="root"]/div/div/main/div/div/div/div/div[2]/div/div[4]/div/div/div/ul/li/div/input', 'UID');

        // Blur ra ngoài bằng cách click vào body
    await page.click('body');

    await page.locator('button.ant-btn-primary', { hasText: 'Export' }).click();

    await page.pause();
  });
});
