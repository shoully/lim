export function layoutZone(w: number, h: number, zoneId: string, count: number): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [];

  let baseX = w / 2;
  let baseY = h / 2;

  if (zoneId.includes("hand")) baseY = h - 160;
  if (zoneId.includes("deck")) { baseX = 120; baseY = h - 180; }
  if (zoneId.includes("table")) baseY = h / 2 + 80;

  const spacing = 30;
  const startX = baseX - ((count - 1) * spacing) / 2;

  for (let i = 0; i < count; i++) pts.push({ x: startX + i * spacing, y: baseY });
  return pts;
}