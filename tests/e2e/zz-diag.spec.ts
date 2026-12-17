// TEMPORARY diagnostic for CI WebKit; never merged.
import { test } from '@playwright/test';
test('diag window animation', async ({ page, browserName }) => {
  await page.goto('/'); await page.getByTestId('window-close').click();
  await page.getByTestId('window').waitFor({ state: 'detached' });
  await page.evaluate(() => {
    const log = ((window as any).__log = [] as string[]);
    const t0 = performance.now();
    const at = () => Math.round(performance.now() - t0);
    for (const ev of ['animationstart', 'animationend', 'animationcancel', 'transitionstart'])
      document.addEventListener(ev, (e) => log.push(`${at()} ${ev} ${(e.target as Element).getAttribute?.('data-testid') ?? (e.target as Element).className} ${(e as AnimationEvent).animationName ?? ''}`), true);
    document.addEventListener('astro:before-swap', () => log.push(`${at()} before-swap`));
    document.addEventListener('astro:after-swap', () => log.push(`${at()} after-swap`));
    let frames = 0;
    const tick = () => {
      const w = document.querySelector('[data-testid="window"]');
      if (w) {
        const cs = getComputedStyle(w);
        log.push(`${at()} f${frames} anims=${w.getAnimations().map((a) => a.playState + ':' + a.effect?.getComputedTiming().duration).join(',')} name=${cs.animationName} dur=${cs.animationDuration} op=${cs.opacity} all=${document.getAnimations().length}`);
      }
      if (++frames < 40) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    log.push(`vt=${'startViewTransition' in document} rm=${matchMedia('(prefers-reduced-motion: reduce)').matches} ua=${navigator.userAgent}`);
  });
  await page.locator('[data-app="resume"]').click();
  await page.getByTestId('window-title').filter({ hasText: 'Resume' }).waitFor();
  await page.waitForTimeout(1000);
  console.log(`DIAG ${browserName}\n` + (await page.evaluate(() => (window as any).__log.join('\n'))));
});
