import { test, expect } from '@playwright/test';
const APP_URL = 'http://127.0.0.1:5500/tests/registration.html';
// Flow A
test('Flow A - Negative Scenario (Last Name missing)', async ({ page }) => {

  await page.goto(APP_URL);

  console.log('FLOW A');
  console.log('URL   :', page.url());
  console.log('Title :', await page.title());

  await page.waitForSelector('#fname');
  await page.fill('#fname', 'Avinash');
  await page.fill('#email', 'Avinash@gmail.com');
  await page.fill('#phone', '9876543210');
  await page.check('input[value="Male"]');
  await page.fill('#password', 'Avi@123');
  await page.fill('#confirm', 'Avi@123');
  await page.check('#terms');

  await expect(page.locator('#submitBtn')).toBeDisabled();

  const lastNameClass = await page.getAttribute('#lname', 'class');
  expect(lastNameClass).toContain('invalid');

  await page.screenshot({
    path: 'screenshots/flowA-error.png',
    fullPage: true
  });
});

//Flow B

test('Flow B - Positive Scenario (Successful Registration)', async ({ page }) => {
  await page.goto(APP_URL);

  console.log('FLOW B');
  console.log('URL   :', page.url());
  console.log('Title :', await page.title());

  await page.waitForSelector('#fname');
  await page.fill('#fname', 'Avinash');
  await page.fill('#lname', 'kaja');
  await page.fill('#email', 'Avinash@gmail.com');
  await page.fill('#phone', '9876543210');
  await page.check('input[value="Male"]');
  await page.selectOption('#country', 'India');
  await page.selectOption('#state', 'AndhraPradesh');
  await page.selectOption('#city', 'Rajamandry');
  await page.fill('#password', 'Avi@123');
  await page.fill('#confirm', 'Avi@123');
  await page.check('#terms');
  await expect(page.locator('#submitBtn')).toBeEnabled();
  await page.click('#submitBtn');
  await expect(page.locator('#successMsg')).toHaveText('Registration Successful!');

  await page.screenshot({
    path: 'screenshots/flowB-success.png',
    fullPage: true
  });
});
//Flow C

test('Flow C - Form Logic Validation', async ({ page }) => {
  await page.goto(APP_URL);

  console.log('FLOW C');
  console.log('URL   :', page.url());
  console.log('Title :', await page.title());

  await page.waitForSelector('#fname');
  await page.selectOption('#country', 'USA');
  await page.selectOption('#state', 'Texas');
  await page.selectOption('#city', 'Dallas');

  const selectedCity = await page.locator('#city').inputValue();
  expect(selectedCity).toBe('Dallas');

  
  await page.fill('#password', 'abc');
  await expect(page.locator('#strength')).toContainText('Weak');

  await page.fill('#password', 'Avi@123');
  await expect(page.locator('#strength')).toContainText('Strong');

  
  await page.fill('#confirm', 'Wrong123');
  const confirmClass = await page.getAttribute('#confirm', 'class');
  expect(confirmClass).toContain('invalid');
  await expect(page.locator('#submitBtn')).toBeDisabled();
});


