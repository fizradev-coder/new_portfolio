/**
 * Loads Neue Montreal if (and only if) licensed .woff2 files exist in src/assets/fonts/.
 * Vite resolves the glob at build time, so there are no 404s and no console noise when the files are absent.
 */
const files = import.meta.glob('../assets/fonts/*.woff2', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

const weightOf = (name: string) => (/semi|600/i.test(name) ? '600' : /medium|500/i.test(name) ? '500' : '400');

export function loadBrandFonts() {
  Object.entries(files).forEach(([path, url]) => {
    const face = new FontFace('Neue Montreal', `url(${url}) format("woff2")`, { weight: weightOf(path), display: 'swap' });
    face.load().then((f) => document.fonts.add(f)).catch(() => {});
  });
}
