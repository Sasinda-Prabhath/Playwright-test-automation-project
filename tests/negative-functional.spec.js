const { test, expect } = require('@playwright/test');

// Negative Functional Tests

test('Neg_Fun_0001: Convert simple daily action sentence', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('mamagamanaavaa');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'මම ගමන ආවා';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0001: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0001: Fail');
    throw error;
  }
});

test('Neg_Fun_0002: oyaaennaeththanapiyanava', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('oyaaennaeththanapiyanava');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'ඔයා එන්නැත්තන් අපියනව';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0002: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0002: Fail');
    throw error;
  }
});

test('Neg_Fun_0003: Test with extra letters', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('elaaaa vaedeee');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'එල වැඩෙ';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0003: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0003: Fail');
    throw error;
  }
});

test('Neg_Fun_0004: Test with excessive punctuation', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('adha vaessadha???');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'අද වැස්සද?';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0004: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0004: Fail');
    throw error;
  }
});

test('Neg_Fun_0005: Test with special characters', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('api #office giyaa');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'අපි office ගියා';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0005: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0005: Fail');
    throw error;
  }
});

test('Neg_Fun_0006: Test with typos', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('email ek evnna puLuvndha?');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'email එක එවන්න පුලුවන්ද?';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0006: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0006: Fail');
    throw error;
  }
});

test('Neg_Fun_0007: WiFiconnectvelaaneththanEmailevannabaee', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('WiFiconnectvelaaneththanEmailevannabaee');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'WiFi connect වෙලා නැත්තන් Email එවන්න බෑ';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0007: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0007: Fail');
    throw error;
  }
});

test('Neg_Fun_0008: Test with number in word', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('Col0mbo yanavaa');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'Colombo යනවා';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0008: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0008: Fail');
    throw error;
  }
});

test('Neg_Fun_0009: Test with missing punctuation', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('mama gedhara yanavaa api enne');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'මම ගෙදර යනවා. අපි එන්නෙ';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0009: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0009: Fail');
    throw error;
  }
});

test('Neg_Fun_0010: Test with tense mismatch', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('api heta giyaa');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'අපි හෙට යනව';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Neg_Fun_0010: Pass');
  } catch (error) {
    console.log('✗ Neg_Fun_0010: Fail');
    throw error;
  }
});
