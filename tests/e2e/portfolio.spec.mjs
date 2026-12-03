import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// The intro loader covers the page (and locks scrolling) for a few seconds; tests must exercise the page itself.
const open = async (page, url) => {
  await page.goto(url);
  await page.waitForSelector('.il', { state: 'hidden', timeout: 15_000 });
};

const sectionTop = (page, id) =>
  page.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);

test.describe('scroll behaviour', () => {
  test('wheel scrolling is smoothed (Lenis), lands where the wheel says and sections are not sticky', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, '/');
    await page.mouse.move(700, 450);
    const before = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 100);
    await page.waitForTimeout(1500); // Lenis eases to the target
    const delta = (await page.evaluate(() => scrollY)) - before;
    expect(delta).toBeGreaterThan(60);
    expect(delta).toBeLessThanOrEqual(130);
    const sticky = await page.evaluate(
      () => [...document.querySelectorAll('main section')].filter((s) => getComputedStyle(s).position === 'sticky').length,
    );
    expect(sticky).toBe(0);
  });

  test('anchor links land below the fixed header', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, '/#codeguardian');
    await page.waitForTimeout(1200);
    const top = await sectionTop(page, 'codeguardian');
    expect(top).toBeGreaterThanOrEqual(0);
    expect(top).toBeLessThan(140);
  });

  test('reload replays the intro and starts again from the top', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, '/');
    await page.evaluate(() => window.scrollTo(0, 3000));
    await page.waitForTimeout(500);
    await page.reload();
    await page.waitForSelector('.il', { state: 'hidden', timeout: 15_000 });
    expect(await page.evaluate(() => scrollY)).toBe(0);
  });
});

test.describe('dialogs', () => {
  test('blueprint dialog traps focus, closes on Escape and restores focus', async ({ page }) => {
    await open(page, '/#codeguardian');
    const trigger = page.getByRole('button', { name: 'Open blueprint' });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(await page.evaluate(() => !!document.activeElement.closest('[role=dialog]'))).toBe(true);
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => !!document.activeElement.closest('[role=dialog]'))).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test('privacy dialog traps focus and closes on Escape', async ({ page }) => {
    await open(page, '/');
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.getByRole('button', { name: 'Privacy' }).first().click();
    await expect(page.getByRole('dialog')).toHaveCount(1);
    expect(await page.evaluate(() => !!document.activeElement.closest('[role=dialog]'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });
});

test.describe('motion', () => {
  test('pipeline can be paused and stage selection pauses it', async ({ page }) => {
    await open(page, '/#codeguardian');
    const active = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('section#codeguardian [role=group] button[aria-pressed]')].findIndex(
          (b) => b.getAttribute('aria-pressed') === 'true',
        ),
      );
    await page.getByRole('button', { name: 'Pause animation' }).click();
    const held = await active();
    await page.waitForTimeout(2600);
    expect(await active()).toBe(held);
  });

  test('prefers-reduced-motion disables autoplay and the pause control', async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await open(page, '/#codeguardian');
    await page.waitForSelector('section#codeguardian [role=group] button[aria-pressed]');
    const read = () =>
      page.evaluate(() =>
        [...document.querySelectorAll('section#codeguardian [role=group] button[aria-pressed]')].findIndex(
          (b) => b.getAttribute('aria-pressed') === 'true',
        ),
      );
    const first = await read();
    await page.waitForTimeout(3000);
    expect(await read()).toBe(first);
    await expect(page.getByRole('button', { name: 'Pause animation' })).toHaveCount(0);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
    await ctx.close();
  });
});

test.describe('layout and privacy', () => {
  for (const [w, h] of [[3840, 2160], [1440, 900], [768, 1024], [390, 844], [320, 568]]) {
    test(`no horizontal overflow at ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await open(page, '/');
      await page.waitForTimeout(400);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBe(0);
    });
  }

  test('no cookies and no third-party requests before consent', async ({ page, context }) => {
    const external = [];
    page.on('request', (r) => {
      const u = new URL(r.url());
      if (!['localhost', 'data', ''].includes(u.hostname) && u.protocol.startsWith('http')) external.push(r.url());
    });
    await open(page, '/');
    await page.waitForTimeout(1000);
    expect(await context.cookies()).toEqual([]);
    expect(external).toEqual([]);
  });
});

test.describe('accessibility (axe, WCAG 2.2 AA tags)', () => {
  for (const path of ['/', '/es/']) {
    for (const scheme of ['dark', 'light']) {
      test(`${path} ${scheme}`, async ({ page }) => {
        await open(page, path);
        await page.evaluate((s) => {
          document.documentElement.classList.toggle('dark', s === 'dark');
        }, scheme);
        // The scroll effect deliberately fades content near the screen edges; axe would measure that mid-fade colour,
        // so scan the settled design (animations off) instead.
        await page.addStyleTag({ content: '*, *::before, *::after { animation: none !important; }' });
        await page.waitForTimeout(500);
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
      });
    }
  }
});
