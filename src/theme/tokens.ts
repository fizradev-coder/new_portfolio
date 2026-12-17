/**
 * Central theme tokens — the single source of truth for brand colour + type.
 * Values come straight from the brand kit. `applyTheme()` writes them to CSS
 * custom properties on :root, so every stylesheet reads var(--c-…) / var(--font-…).
 * Tints and shades are derived in CSS with color-mix() from these five colours,
 * so no new hues are ever introduced.
 */
export const theme = {
  colors: {
    orange: '#FF6D29', // primary accent
    brown: '#453027', // warm surface / glow base
    ink: '#161316', // page background
    grey: '#BABABA', // secondary text
    white: '#FFFFFF', // primary text
  },
  fonts: {
    // Poppins (bundled via @fontsource).
    sans: `"Poppins", "Helvetica Neue", Arial, sans-serif`,
  },
  weights: { regular: 400, medium: 500, semibold: 600 },
  radii: { pill: '999px', frame: '18px' },
  ease: { out: 'cubic-bezier(0.2, 0.7, 0.2, 1)', inOut: 'cubic-bezier(0.65, 0, 0.35, 1)' },
} as const;

export function applyTheme(root: HTMLElement = document.documentElement) {
  const s = root.style;
  Object.entries(theme.colors).forEach(([k, v]) => s.setProperty(`--c-${k}`, v));
  s.setProperty('--font-sans', theme.fonts.sans);
  Object.entries(theme.weights).forEach(([k, v]) => s.setProperty(`--w-${k}`, String(v)));
  s.setProperty('--r-pill', theme.radii.pill);
  s.setProperty('--r-frame', theme.radii.frame);
  s.setProperty('--ease-out', theme.ease.out);
  s.setProperty('--ease-in-out', theme.ease.inOut);
}
