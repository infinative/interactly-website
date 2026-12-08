// Each stop is [perceptual lightness, chroma]. Reduce chroma towards black
// and white. The middle stops preserve the ink blue, red cord and warm paper.
export const palettes = {
  primary: { hue: 257, stops: [[0, 0], [37, 0.081], [65, 0.105], [85, 0.047], [100, 0]] },
  secondary: { hue: 34, stops: [[0, 0], [49, 0.155], [68, 0.14], [90, 0.04], [100, 0]] },
  neutral: { hue: 86, stops: [[0, 0], [25, 0.007], [70, 0.012], [95, 0.013], [100, 0]] },
};

/** @param {keyof typeof palettes} family @param {number} tone */
export function colorAt(family, tone) {
  const { hue, stops } = palettes[family];
  const end = stops.findIndex(([lightness]) => lightness >= tone);
  if (tone === 0 || tone === 100) return `oklch(${tone}% 0 0)`;
  const [a, from] = stops[end - 1];
  const [b, to] = stops[end];
  const chroma = from + (to - from) * (tone - a) / (b - a);
  return `oklch(${tone}% ${Number(chroma.toFixed(5))} ${hue})`;
}
