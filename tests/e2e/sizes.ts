// The test matrix (01). Touch sizes need their own browser context (hasTouch, isMobile).
export const S = {
  S1: { width: 375, height: 667, touch: true },
  S2: { width: 390, height: 844, touch: true },
  S3: { width: 430, height: 932, touch: true },
  S4: { width: 844, height: 390, touch: true },
  S5: { width: 744, height: 1133, touch: true },
  S6: { width: 820, height: 1180, touch: true },
  S7: { width: 1180, height: 820, touch: true },
  S8: { width: 1024, height: 768, touch: false },
  S9: { width: 1280, height: 800, touch: false },
  S10: { width: 1440, height: 900, touch: false },
  S11: { width: 1920, height: 1080, touch: false },
  S12: { width: 800, height: 500, touch: false },
  S13: { width: 700, height: 800, touch: false },
  S14: { width: 768, height: 1024, touch: false },
  S15: { width: 767, height: 1024, touch: false },
  S16: { width: 1000, height: 499, touch: false },
  S17: { width: 1000, height: 500, touch: false },
  S18: { width: 412, height: 915, touch: true },
} as const;
export type SizeId = keyof typeof S;

// Options for test.use(): viewport plus touch emulation for touch sizes.
export const use = (id: SizeId) => {
  const { width, height, touch } = S[id];
  return touch ? { viewport: { width, height }, hasTouch: true, isMobile: true } : { viewport: { width, height } };
};

export const ZERO = 'http://localhost:4402';
export const MANY = 'http://localhost:4403';

// The real build (dist/, the real content), for the launch smoke check (08).
export const REAL = 'http://localhost:4404';
