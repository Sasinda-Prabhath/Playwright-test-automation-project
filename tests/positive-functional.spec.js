const { test, expect } = require('@playwright/test');
const { executeAndRecordTest } = require('./test-helper');

// Positive Functional Tests

test('Pos_Fun_0001: Convert simple daily action sentence', async ({ page }) => {
  const result = await executeAndRecordTest(
    page,
    'Pos_Fun_0001',
    'Convert simple daily action sentence',
    'mama raeeta vaeda karanavaa.',
    'මම රෑට වැඩ කරනවා.'
  );
  
  expect(result.passed).toBe(true);
});

test('Pos_Fun_0002: Convert compound activity sentence', async ({ page }) => {
  try {
    // Navigate to the application
    await page.goto('/');
    
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    
    // Find and fill the Singlish input textarea
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('api gedhara giyaa saha raeeta kanna bath hadhanavaa.');
    
    // Wait a moment for auto-translation
    await page.waitForTimeout(3000);
    
    // Check for the expected output
    const pageText = await page.textContent('body');
    const expectedOutput = 'අපි ගෙදර ගියා සහ රෑට කන්න බත් හදනවා.';
    
    // Verify Sinhala text is present
    const hasSinhalaText = /[\u0D80-\u0DFF]+/.test(pageText);
    console.log(`Has Sinhala text on page: ${hasSinhalaText}`);
    console.log(`Expected output found: ${pageText.includes(expectedOutput)}`);
    
    // Assert the expected output is present
    expect(pageText.includes(expectedOutput)).toBe(true);
    
    console.log('✓ Pos_Fun_0002: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0002: Fail');
    console.error('Error details:', error.message);
    throw error;
  }
});

test('Pos_Fun_0003: Convert conditional complex sentence', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('oya velaava thiyenavaanam api hamu vemu.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'ඔය වෙලාව තියෙනවානම් අපි හමු වෙමු.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0003: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0003: Fail');
    throw error;
  }
});

test('Pos_Fun_0004: Convert interrogative greeting', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('oyaa hari dha?');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'ඔයා හරි ද?';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0004: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0004: Fail');
    throw error;
  }
});

test('Pos_Fun_0005: Convert direct command', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('issarahata yanna.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'ඉස්සරහට යන්න.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0005: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0005: Fail');
    throw error;
  }
});

test('Pos_Fun_0006: Convert future tense plan', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('api heta udhee gamana yamu.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'අපි හෙට උදේ ගමන යමු.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0006: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0006: Fail');
    throw error;
  }
});

test('Pos_Fun_0007: Convert negative statement', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('mata adha vaeda karanna baee.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'මට අද වැඩ කරන්න බෑ.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0007: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0007: Fail');
    throw error;
  }
});

test('Pos_Fun_0008: Convert polite help request', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('karuNaakaralaa magee vaedee balanna puLuvandha?');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'කරුණාකරලා මගේ වැඩේ බලන්න පුළුවන්ද?';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0008: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0008: Fail');
    throw error;
  }
});

test('Pos_Fun_0009: Convert informal slang sentence', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('ela vaedak machan.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'එල වැඩක් මචන්.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0009: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0009: Fail');
    throw error;
  }
});

test('Pos_Fun_0010: Convert emotional daily phrase', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('mata poddak amaruyi.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'මට පොඩ්ඩක් අමරුයි.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0010: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0010: Fail');
    throw error;
  }
});

test('Pos_Fun_0011: Convert multi-word expression', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('poddak innako.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'පොඩ්ඩක් ඉන්නකො.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0011: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0011: Fail');
    throw error;
  }
});

test('Pos_Fun_0013: Convert repeated emphasis words', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('tika tika vaedak karanavaa.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'ටික ටික වැඩක් කරනවා.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0013: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0013: Fail');
    throw error;
  }
});

test('Pos_Fun_0014: Convert past tense action', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('api raee gedhara aavaa.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'අපි රෑ ගෙදර ආවා.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0014: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0014: Fail');
    throw error;
  }
});

test('Pos_Fun_0015: Convert plural pronoun question', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('oyaalaa adha enavadha?');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'ඔයාලා අද එනවද?';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0015: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0015: Fail');
    throw error;
  }
});

test('Pos_Fun_0016: Preserve English brand name', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('WhatsApp message ekak yavanna.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'WhatsApp message එකක් යවන්න.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0016: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0016: Fail');
    throw error;
  }
});

test('Pos_Fun_0017: Preserve place name', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('api Colombo gamanak yanava.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'අපි Colombo ගමනක් යනව.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0017: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0017: Fail');
    throw error;
  }
});

test('Pos_Fun_0018: Handle currency format', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('mata USD 250 thiyenavaa.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'මට USD 250 තියෙනවා.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0018: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0018: Fail');
    throw error;
  }
});

test('Pos_Fun_0019: Handle time format', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('class eka 12.00 ta patan gannavaa.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'class එක 12.00 ට පටන් ගන්නවා.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0019: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0019: Fail');
    throw error;
  }
});

test('Pos_Fun_0020: Handle date format', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('meeting eka 25/12/2025 thiyenavaa.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'meeting එක 25/12/2025 තියෙනවා.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0020: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0020: Fail');
    throw error;
  }
});

test('Pos_Fun_0021: Handle extra spaces', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('mama  adha  office  giyaa.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'මම  අද  office  ගියා.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0021: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0021: Fail');
    throw error;
  }
});

test('Pos_Fun_0022: Multi-line input conversion', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('adha vaessa vahinavaa. api gedhara innavaa.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'අද වැස්ස වහිනවා. අපි ගෙදර ඉන්නවා.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0022: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0022: Fail');
    throw error;
  }
});

test('Pos_Fun_0023: Long paragraph robustness', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('78 veni nidhahas dhina saemarumata adhaala perahuru saha uthsava katayuthu heethuven kolaBa nagarayee visheeSha raTha vaahana saelaesmak adha (30) sita kriyathmaka vana bava poliisiya pavasayi. Mema kaalaya thula kolaBa nagarayee raTha vaahana gamanaagamanaya siima siimaa kiriima, vikalpa maarga Bhaavithaa kiriima venuven mema raTha vaahana saelaesma kriyaathmaka vee.');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = '78 වෙනි නිදහස් දින සැමරුමට අදාල පෙරහුරු සහ උත්සව කටයුතු හේතුවෙන් කොලඹ නගරයේ විශේෂ රථ වාහන සැලැස්මක් අද (30) සිට ක්‍රියත්මක වන බව පොලීසිය පවසයි. මෙම කාලය තුල කොලඹ නගරයේ රථ වාහන ගමනාගමනය සීම සීමා කිරීම, විකල්ප මාර්ග භාවිතා කිරීම වෙනුවෙන් මෙම රථ වාහන සැලැස්ම ක්‍රියාත්මක වේ.';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0023: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0023: Fail');
    throw error;
  }
});

test('Pos_Fun_0024: Casual question usage', async ({ page }) => {
  try {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const inputField = page.locator('textarea').first();
    await inputField.waitFor({ state: 'visible' });
    await inputField.clear();
    await inputField.fill('adha monavadha karanne?');
    await page.waitForTimeout(3000);
    const pageText = await page.textContent('body');
    const expectedOutput = 'අද මොනවද කරන්නේ?';
    expect(pageText.includes(expectedOutput)).toBe(true);
    console.log('✓ Pos_Fun_0024: Pass');
  } catch (error) {
    console.log('✗ Pos_Fun_0024: Fail');
    throw error;
  }
});

