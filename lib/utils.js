export function parseWorkHours(text = '') {
  const h = text.match(/(\d+(\.\d+)?)\s*h/i);
  const m = text.match(/(\d+)\s*m/i);
  return (h ? parseFloat(h[1]) : 0) + (m ? parseInt(m[1], 10) / 60 : 0);
}

export function parseNumber(text = '') {
  const m = String(text || '').match(/\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
}

export function momentum(log) {
  let score = 0;
  if (parseWorkHours(log.work?.time) > 0 || log.work?.items?.length) score += 30;
  if (log.body?.length) score += 20;
  if (log.learning?.length) score += 15;
  if (log.observation) score += 15;
  if (log.alignment) score += 10;
  if (Object.values(log.nourishment || {}).some(Boolean)) score += 10;
  return Math.min(100, score);
}

export function getStats(logs) {
  const days = new Set(logs.map((log) => log.date)).size;
  const completion = Math.min(100, Math.round((days / 30) * 100));
  const avgMomentum = logs.length
    ? Math.round(logs.reduce((sum, log) => sum + momentum(log), 0) / logs.length)
    : 0;
  const workHours = logs.reduce((sum, log) => sum + parseWorkHours(log.work?.time), 0);
  const paceCount = {};
  logs.forEach((log) => {
    paceCount[log.pace] = (paceCount[log.pace] || 0) + 1;
  });
  const dominantPace = Object.entries(paceCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';
  return { days, completion, avgMomentum, workHours, dominantPace };
}
