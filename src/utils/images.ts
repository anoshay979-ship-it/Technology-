/**
 * Derives responsive WebP srcSet from an asset path like
 * "/src/assets/images/name_12345.webp" where a matching
 * "/src/assets/images/name_12345_640.webp" (600px wide) exists.
 */
export function getResponsiveSrcSet(src: string, isWideHero = false): string {
  if (!src.endsWith('.webp')) return '';
  const thumbSrc = src.replace(/\.webp$/, '_640.webp');
  const fullWidth = isWideHero ? 1200 : 960;
  return `${thumbSrc} 600w, ${src} ${fullWidth}w`;
}
