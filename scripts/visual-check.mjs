import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto('http://127.0.0.1:4321', { waitUntil: 'networkidle' });
await mkdir('tmp', { recursive: true });
await page.screenshot({ path: 'tmp/home-desktop.png', fullPage: true });

const checks = await page.evaluate(() => {
  const hero = document.querySelector('.hero__image img');
  const cards = document.querySelectorAll('.post-card').length;
  const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
  return {
    title: document.title,
    heroLoaded: hero?.complete && hero.naturalWidth > 0,
    cards,
    overflow,
  };
});

await page.setViewportSize({ width: 390, height: 900 });
await page.reload({ waitUntil: 'networkidle' });
await page.screenshot({ path: 'tmp/home-mobile.png', fullPage: true });
checks.mobileOverflow = await page.evaluate(
  () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
);

await browser.close();

console.log(JSON.stringify(checks, null, 2));
