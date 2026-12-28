const STEPS = 120;

export const CURVE_START = { x: 30, y: 505 };
export const CURVE_END = { x: 580, y: 55 };

function easeInOut(t: number) {
  return t < 0.5 ? 8 * t ** 4 : 1 - 8 * (1 - t) ** 4;
}

export const CURVE_PATH = Array.from({ length: STEPS + 1 }, (_, i) => {
  const t = i / STEPS;
  const x = CURVE_START.x + (CURVE_END.x - CURVE_START.x) * t;
  const y = CURVE_START.y + (CURVE_END.y - CURVE_START.y) * easeInOut(t);
  return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
}).join("");
