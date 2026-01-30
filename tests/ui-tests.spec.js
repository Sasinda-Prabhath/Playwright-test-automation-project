const { test, expect } = require('@playwright/test');

// UI Tests

test('Pos_UI_0025: UI test - output displays correctly', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('meeka UI test ekakata vitharayi.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'මේක UI test එකකට විතරයි. output එක හරියට පෙන්නන්න ඕනෙ.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_UI_0025: Pass');
  } catch (error) {
    console.log('✗ Pos_UI_0025: Fail');
    throw error;
  }
});

test('Neg_UI_0011: Multi-line input display', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('mama gedhara yanavaa\napi heta enavaa\napi passe kathaa karamu');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedLines = [
      'මම ගෙදර යනවා',
      'අපි හෙට එනවා',
      'අපි පස්සෙ කතා කරමු'
    ];
    for (const line of expectedLines) {
      expect(pageText.includes(line)).toBe(true);
    }
    console.log('✓ Neg_UI_0011: Pass');
  } catch (error) {
    console.log('✗ Neg_UI_0011: Fail');
    throw error;
  }
});

