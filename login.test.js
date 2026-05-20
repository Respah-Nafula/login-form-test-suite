const { test, expect } = require('@playwright/test');

// Test 1 — Valid login
test('Valid login should redirect to success page', async ({ page }) => {
  
  // Go to the login page
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Fill in the username and password
  await page.fill('#username', 'student');
  await page.fill('#password', 'Password123');

  // Click the login button
  await page.click('#submit');

  // Assert the user lands on the success page
  await expect(page).toHaveURL(/logged-in-successfully/);
  await expect(page.locator('h1')).toContainText('Logged In Successfully');
});

// Test 2 — Wrong password
test('Wrong password should show error message', async ({ page }) => {

  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.fill('#username', 'student');
  await page.fill('#password', 'wrongpassword');

  await page.click('#submit');

  // Assert error message appears
  await expect(page.locator('#error')).toBeVisible();
  await expect(page.locator('#error')).toContainText('Your password is invalid!');
});

// Test 3 — Wrong username
test('Wrong username should show error message', async ({ page }) => {

  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.fill('#username', 'wronguser');
  await page.fill('#password', 'Password123');

  await page.click('#submit');

  // Assert error message appears
  await expect(page.locator('#error')).toBeVisible();
  await expect(page.locator('#error')).toContainText('Your username is invalid!');
});

// Test 4 — Empty fields
test('Empty fields should show error message', async ({ page }) => {

  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Leave fields empty and click submit
  await page.click('#submit');

  // Assert error message appears
  await expect(page.locator('#error')).toBeVisible();
});
test('Password field should be masked', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  const passwordField = page.locator('#password');
  await expect(passwordField).toBeVisible();
  const passwordType = await passwordField.getAttribute('type');
  expect(passwordType).toBe('password');
});
test('Username field should accept input', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Type in username and verify it was entered correctly
  await page.fill('#username', 'student');
  const value = await page.locator('#username').inputValue();
  expect(value).toBe('student');
});
test('Login button should be visible and enabled', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Check button is visible
  await expect(page.locator('#submit')).toBeVisible();

  // Check button is enabled
  await expect(page.locator('#submit')).toBeEnabled();
});
test('Login page should have correct title', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await expect(page).toHaveTitle('Test Login | Practice Test Automation');
});
test('Error message should not show on valid login', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // First trigger an error
  await page.fill('#username', 'wronguser');
  await page.fill('#password', 'wrongpassword');
  await page.click('#submit');

  // Confirm error shows
  await expect(page.locator('#error')).toBeVisible();

  // Now login correctly
  await page.fill('#username', 'student');
  await page.fill('#password', 'Password123');
  await page.click('#submit');

  // Confirm successful redirect
  await expect(page).toHaveURL(/logged-in-successfully/);
});
test('Take screenshot on failed login', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.fill('#username', 'wronguser');
  await page.fill('#password', 'wrongpassword');
  await page.click('#submit');

  // Take a screenshot and save it as evidence
  await page.screenshot({ path: 'failed-login.png' });

  // Confirm error is visible
  await expect(page.locator('#error')).toBeVisible();
});