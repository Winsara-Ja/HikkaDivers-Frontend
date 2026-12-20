const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const origin = process.env.SITE_URL || 'http://127.0.0.1:4174';

const checks = {
  ru: ['Пакеты.', 'Цены.', 'Места погружений.', 'Погружайтесь с местной командой.', 'Свяжитесь с нами.', 'Заявка на бронирование'],
  de: ['Angebote.', 'Preise.', 'Tauchgebiete.', 'Tauche mit dem Team vor Ort.', 'Kontakt.', 'Buchungsanfrage'],
};

(async () => {
  const { translations } = await import('../src/translations.js');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    for (const width of [1440, 390, 320]) {
      const page = await browser.newPage({ viewport: { width, height: 844 } });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      for (const language of ['ru', 'de']) {
        const headings = checks[language];
        await page.goto(`${origin}/#experiences`);
        await page.locator('#experiences[data-active]').waitFor();
        await page.evaluate(() => scrollTo(0, 15730 / 28030 * (document.documentElement.scrollHeight - innerHeight)));
        await page.locator('.service-list li.current').filter({ hasText: /Return to diving|Вернуться к дайвингу|Wieder einsteigen/ }).waitFor();
        const position = await page.evaluate(() => scrollY);
        await page.locator('.language-picker select').selectOption(language);
        await page.locator(`html[lang="${language}"]`).waitFor();
        const detail = translations['Tell us when you last dived so we can plan at a pace that fits.'][language];
        await page.locator('.service-detail').filter({ hasText: detail }).waitFor();
        assert.ok(Math.abs(await page.evaluate(() => scrollY) - position) < 3);
        const headerFits = await page.locator('.site-header').evaluate((header) => header.scrollWidth <= innerWidth);
        assert.ok(headerFits, `${language} header at ${width}px`);

        const paths = ['/packages', '/prices', '/locations', '/about', '/contact', '/booking?package=surf-beginner'];
        for (const [index, path] of paths.entries()) {
          await page.goto(origin + path, { waitUntil: 'domcontentloaded' });
          await page.getByRole('heading', { name: headings[index], exact: true }).waitFor();
          assert.equal(await page.locator('html').getAttribute('lang'), language);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        }
        const offer = translations['Beginner lesson · 2 hours'][language];
        const notesLabel = translations['Anything else? (optional)'][language];
        assert.match(await page.getByLabel(notesLabel).inputValue(), new RegExp(offer));
        const send = translations['Send booking request'][language];
        await page.getByRole('button', { name: send }).click();
        await page.getByText(translations['Enter a valid email address.'][language], { exact: true }).waitFor();
      }
      await page.goto(`${origin}/admin`);
      await page.getByRole('heading', { name: 'Staff sign in' }).waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally {
    await browser.close();
  }
  console.log('Russian and German public pages, language persistence, homepage position, booking errors, and English admin passed.');
})().catch((error) => { console.error(error); process.exitCode = 1; });
