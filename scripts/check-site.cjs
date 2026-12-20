const assert = require('node:assert/strict');
const { mkdir, writeFile } = require('node:fs/promises');
const { chromium } = require('playwright-core');

const base = process.env.SITE_URL || 'http://127.0.0.1:4174';
const output = 'review/reflekt/site';
const end = 28030;
const shots = [
  ['01-surface', 0, 8],
  ['02-surface-to-preview', 475, 13.67],
  ['03-mask-preview', 900, 15],
  ['04-preview-to-intro', 2100, 25.8],
  ['05-intro', 2640, 27],
  ['06-intro-to-reel', 3190, 32.2],
  ['07-reel-wide', 4340, 41.8],
  ['08-reel-to-work', 4900, 44.3],
  ['09-dive-routes', 5380, 46],
  ['10-moving-route-plates', 6797, 57.2],
  ['11-wreck-and-reef', 8497, 69.2],
  ['12-route-to-scope', 9790, 74.4],
  ['13-scope', 10500, 81.5],
  ['14-scope-to-experiences', 12170, 98.7],
  ['15-first-experience', 12830, 100],
  ['16-reef-experience', 13720, 106],
  ['17-next-experience', 14560, 112],
  ['18-wreck-experience', 15220, 116.5],
  ['19-return-experience', 15730, 118],
  ['20-planning-experience', 16360, 123.3],
  ['21-experiences-to-process', 16997, 129.2],
  ['22-process-meet', 17950, 135.5],
  ['23-process-prepare', 18710, 142],
  ['24-process-descend', 19560, 148.5],
  ['25-process-surface', 20490, 154.2],
  ['26-process-to-questions', 21170, 159.5],
  ['27-questions', 21670, 160],
  ['28-questions-to-team', 22520, 171.67],
  ['29-team-mask', 23150, 173],
  ['30-team-mask-turn', 23797, 178.3],
  ['31-team-panel-reveal', 24600, 184.5],
  ['32-team-proof', 25620, 192],
  ['33-team-to-notes', 26347, 196.6],
  ['34-field-notes', 26940, 202.7],
  ['35-notes-to-contact', 27490, 203.6],
  ['36-contact', end, 211],
];

async function jump(page, logicalY) {
  return page.evaluate(async (ratio) => {
    scrollTo(0, ratio * (document.documentElement.scrollHeight - innerHeight));
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return {
      scrollY,
      width: document.documentElement.scrollWidth,
      pinned: document.querySelector('.stage').getBoundingClientRect().top,
      active: document.querySelector('.scene[data-active]')?.id,
      visible: [...document.querySelectorAll('.scene[data-visible]')].map((scene) => scene.id),
    };
  }, logicalY / end);
}

async function stressMotion(page, width, height) {
  for (const [y, scene] of [[28030, 'shore'], [0, 'surface'], [2630, 'intro'],
    [4100, 'reel'], [18000, 'process'], [0, 'surface'], [28030, 'shore'],
    [4050, 'reel'], [5300, 'dives'], [0, 'surface']]) {
    const view = await jump(page, y);
    assert.equal(view.active, scene);
    assert.ok(view.visible.length <= 2 && view.visible.includes(scene));
  }
  const before = await jump(page, 7000);
  const progressBefore = await page.evaluate(() => scrollY / (document.documentElement.scrollHeight - innerHeight));
  await page.setViewportSize({ width: width > 640 ? 390 : 1440, height: height - 70 });
  await page.waitForFunction(({ scene, progress }) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    return document.querySelector('.scene[data-active]')?.id === scene &&
      Math.abs(scrollY / max - progress) < .01;
  }, { scene: before.active, progress: progressBefore });
  await page.setViewportSize({ width, height });
  await page.waitForFunction(({ scene, progress }) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    return document.querySelector('.scene[data-active]')?.id === scene &&
      Math.abs(scrollY / max - progress) < .01;
  }, { scene: before.active, progress: progressBefore });
}

async function checkWheelPacing(page, width, height) {
  const target = width === 1440 ? 350 : 335;
  await jump(page, 1580);
  await page.mouse.move(width / 2, height / 2);
  await page.waitForFunction(() => {
    const distance = document.documentElement.scrollHeight - innerHeight;
    return Math.abs(scrollY - distance * 1580 / 28030) < 2;
  });
  await page.waitForTimeout(100);
  await page.evaluate(() => {
    const layer = document.querySelector('.intro');
    const startY = scrollY;
    window.wheelSamples = new Promise((resolve) => {
      const deadline = performance.now() + 3500;
      let started;
      const samples = [];
      function sample(now) {
        if (now >= deadline) return resolve(samples);
        if (scrollY > startY && started === undefined) started = now;
        if (started !== undefined) {
          const offset = layer.hasAttribute('data-visible')
            ? parseFloat(layer.style.getPropertyValue('--scene-offset'))
            : 100;
          samples.push({ ms: now - started, offset });
          if (now - started >= 2500) return resolve(samples);
        }
        requestAnimationFrame(sample);
      }
      requestAnimationFrame(sample);
    });
  });
  await page.mouse.wheel(0, target);
  const samples = await page.evaluate(() => window.wheelSamples);
  const halfway = samples.find(({ offset }) => offset < 50);
  const settled = samples.find(({ offset }) => offset < 1);
  assert.ok(halfway && halfway.ms >= 475, 'one wheel step should ease through the first half of the handoff');
  assert.ok(settled && settled.ms >= 1100, 'the handoff should settle gradually');
  assert.equal(samples.at(-1).offset, 0);
  await page.mouse.wheel(0, -target);
  await page.waitForFunction(() => document.querySelector('.hero[data-active]') &&
    !document.querySelector('.intro[data-visible]'));
  await page.mouse.wheel(0, target);
  await page.waitForFunction(() => document.querySelector('.intro[data-visible]'));
  await page.mouse.wheel(0, -target);
  await page.waitForFunction(() => !document.querySelector('.intro[data-visible]'));
  assert.equal(await page.locator('.scene[data-active]').getAttribute('id'), 'surface');
  await page.waitForTimeout(1100);
  return { halfwayMs: Math.round(halfway.ms), settledMs: Math.round(settled.ms) };
}

async function checkFastHandoffs(browser, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  try {
    await page.goto(base);
    await jump(page, 1450);
    await page.mouse.move(width / 2, height / 2);
    await page.waitForTimeout(100);
    for (const [delta, expected] of [
      [1450, ['surface', 'intro', 'reel', 'dives']],
      [-1450, ['dives', 'reel', 'intro', 'surface']],
    ]) {
      await page.evaluate((last) => {
        const deadline = performance.now() + 8000;
        const visited = [];
        window.fastHandoffs = new Promise((resolve) => {
          function record(now) {
            const current = document.querySelector('.scene[data-active]')?.id;
            if (current && visited.at(-1) !== current) visited.push(current);
            if (current === last || now >= deadline) return resolve(visited);
            requestAnimationFrame(record);
          }
          requestAnimationFrame(record);
        });
      }, expected.at(-1));
      await page.mouse.wheel(0, delta);
      assert.deepEqual(await page.evaluate(() => window.fastHandoffs), expected);
      if (delta > 0) {
        await page.waitForFunction(() =>
          getComputedStyle(document.getElementById('dives')).getPropertyValue('--scene-offset').trim() === '0%');
      }
    }
  } finally {
    await page.close();
  }
}

async function inspect(browser, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) errors.push(r.url()); });
  await page.goto(base, { waitUntil: 'load' });
  const outputDir = `${output}/${width}`;
  await mkdir(outputDir, { recursive: true });
  for (const delay of [140, 260, 350]) {
    await page.waitForTimeout(delay);
    await page.screenshot({ path: `${outputDir}/boot-${delay}.jpg`, type: 'jpeg', quality: 85 });
  }
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1100);
  await page.mouse.move(width * .8, height * .4);
  await page.waitForFunction(() => {
    const mask = document.querySelector('.mask');
    return Math.abs(parseFloat(mask.style.getPropertyValue('--view-turn')) - 9.8) < .08;
  });
  await page.mouse.move(0, 0);
  const broken = await page.locator('img[src]').evaluateAll(async (images) => {
    const decoded = await Promise.allSettled(images.map((img) => img.decode()));
    return images.filter((_, i) => decoded[i].status === 'rejected').map((img) => img.src);
  });
  assert.deepEqual(broken, []);
  const pacing = await checkWheelPacing(page, width, height);
  console.log(`${width}px wheel handoff`, pacing);
  await page.mouse.move(0, 0);
  const results = [];
  for (const [name, logicalY, referenceTime] of shots) {
    const view = await jump(page, logicalY);
    assert.equal(view.width, width, name);
    assert.ok(Math.abs(view.pinned) < 2 && view.visible.includes(view.active), name);
    if (name === '15-first-experience' || name === '19-return-experience') {
      const file = name === '15-first-experience' ? 'descent.jpg' : 'boat-entry-photo.webp';
      const currentPhoto = page.locator('.service-frame.current');
      assert.equal(await currentPhoto.getAttribute('src'), `/assets/${file}`);
      assert.equal(await currentPhoto.isVisible(), true);
    }
    if (name === '32-team-proof') await page.waitForTimeout(900);
    await page.screenshot({ path: `${outputDir}/${name}.jpg`, type: 'jpeg', quality: 87 });
    results.push({ name, logicalY, referenceTime, ...view });
  }
  assert.ok(results.at(-1).scrollY < 10000, 'the previous shorter-page requirement still holds');
  assert.equal(await page.locator('.mask-window').count(), 0, 'the mask glass should have no animated image layer');
  await jump(page, 2575);
  const fins = page.locator('.intro-fins');
  await fins.hover();
  const box = await fins.boundingBox();
  const finStart = await fins.evaluate((el) => getComputedStyle(el).transform);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 28, box.y + box.height / 2 - 30, { steps: 6 });
  await page.waitForFunction((start) => getComputedStyle(document.querySelector('.intro-fins')).transform !== start, finStart);
  await page.mouse.up();
  await page.waitForFunction((start) => getComputedStyle(document.querySelector('.intro-fins')).transform === start, finStart);
  for (const [position, expected] of [[3420, [1, 0, 0]], [4070, [1, 1, 0]], [4500, [1, 1, 1]]]) {
    await jump(page, position);
    const photos = page.locator('.reel-picture img');
    const snapshot = () => photos.evaluateAll((images) => images.map((image) => {
      const { opacity, transform } = getComputedStyle(image);
      return [Number(opacity), transform, image.getBoundingClientRect().toJSON()];
    }));
    const before = await snapshot();
    assert.deepEqual(before.map(([opacity]) => opacity), expected);
    assert.ok(before.every(([, transform]) => transform === 'none'));
    await page.mouse.move(width * .82, height * .42);
    await page.waitForTimeout(160);
    assert.deepEqual(await snapshot(), before);
  }
  await jump(page, 21730);
  await page.getByText('Where will we dive?').click();
  assert.equal(await page.locator('details[open]').count(), 1);
  await jump(page, 26940);
  if (width > 640) {
    await page.locator('.notes-grid a').first().hover();
    assert.equal(await page.locator('#notes img').count(), 3);
  }
  await jump(page, end);
  assert.equal(await page.locator('footer[data-active]').count(), 1);
  assert.equal(await page.getByRole('link', { name: 'Request a booking' }).getAttribute('href'), '/booking');
  await page.getByText('Back to the surface').focus();
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => scrollY < 2);
  assert.equal(page.url().split('#')[1], 'surface');
  await stressMotion(page, width, height);
  assert.deepEqual(errors, []);
  await writeFile(`${outputDir}/results.json`, JSON.stringify(results, null, 2) + '\n');
  await page.close();
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ['--disable-renderer-backgrounding', '--disable-background-timer-throttling'],
  });
  try {
    await inspect(browser, 1440, 900);
    await inspect(browser, 390, 844);
    await checkFastHandoffs(browser, 1440, 900);
    await checkFastHandoffs(browser, 390, 844);
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    await page.goto(base);
    assert.equal(await page.locator('.motion-ready').count(), 0);
    const photos = page.locator('.reel-picture img');
    assert.deepEqual(await photos.evaluateAll((images) => images.map((image) => Number(getComputedStyle(image).opacity))), [1, 0, 0]);
    await page.locator('.header-action').click();
    await page.waitForURL('**/booking');
    await page.getByRole('heading', { name: 'Booking request' }).waitFor();
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
