// Flow's warnings that mean "slow down / you are blocked" (unusual activity, rate limit, quota).
// Only lines that appear after Generate is clicked count, so old page text and prompts don't trigger it.
export const LIMIT_RE = new RegExp([
  'unusual activity', 'bất thường', 'too many requests', 'rate.?limit', 'quota', 'try again later',
  'thử lại sau', 'reached (?:your|the) .{0,30}limit', 'đạt .{0,20}giới hạn', 'hết lượt',
  'out of credits', 'not enough credits', 'không đủ (?:tín dụng|credit)',
].join('|'), 'i');

export async function pageLines(page) {
  const text = await page.evaluate(() => document.body.innerText).catch(() => '');
  return new Set((text || '').split('\n').map(s => s.trim()).filter(Boolean));
}

/** The first new line on the page that reads like a limit / unusual-activity warning, or null. */
export async function newLimitAlert(page, before) {
  for (const line of await pageLines(page)) {
    if (!before.has(line) && line.length < 300 && LIMIT_RE.test(line)) return line;
  }
  return null;
}
