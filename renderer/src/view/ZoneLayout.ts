export function layoutZone(w: number, h: number, zoneId: string, count: number): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [];
  const isP2 = zoneId.includes("p2");

  let baseX = w / 2 + 45;
  let baseY = h / 2;
  let spacing = 92;

  if (zoneId.includes("deck")) {
    baseX = 105;
    baseY = isP2 ? 115 : h - 115;
    spacing = 3; // neat stacked deck
  } else if (zoneId.includes("hand")) {
    baseY = isP2 ? 115 : h - 115;
    spacing = Math.min(92, Math.max(46, Math.floor((w - 260) / Math.max(1, count))));
  } else if (zoneId.includes("table")) {
    baseY = isP2 ? 245 : 365;
    spacing = Math.min(92, Math.max(46, Math.floor((w - 260) / Math.max(1, count))));
  }

  const startX = baseX - ((count - 1) * spacing) / 2;

  for (let i = 0; i < count; i++) {
    pts.push({ x: startX + i * spacing, y: baseY });
  }
  return pts;
}
