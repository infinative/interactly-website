// Each stop is [perceptual lightness, chroma]. Reduce chroma towards black
// and white. The middle stops pick up the cord, blue ink and paper in the care journey.
export const palettes = {
  primary: { name: "Persimmon", keyTone: 53, hue: 36, stops: [[0, 0], [35, 0.109], [53, 0.176], [73, 0.146], [91, 0.047], [100, 0]] },
  secondary: { name: "Indigo", keyTone: 38, hue: 269, stops: [[0, 0], [38, 0.082], [61, 0.111], [83, 0.058], [100, 0]] },
  neutral: { name: "Paper and charcoal", keyTone: 24, hue: 82, stops: [[0, 0], [25, 0.002], [70, 0.011], [96, 0.014], [98, 0.009], [100, 0]] },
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
