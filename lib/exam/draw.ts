// The exam draw ("el sorteo"): N balls come out of the bombo and the
// opositor writes about one of them. What the draw screen and the settings
// need: how many balls, the odds, and a fair draw.

/** Used when neither the opositor nor their community says how many. */
export const DEFAULT_EXAM_BALLS = 4;
export const MIN_EXAM_BALLS = 1;
export const MAX_EXAM_BALLS = 10;

/** A whole number of balls in range, or null. */
export function parseExamBalls(value: unknown): number | null {
  const number =
    typeof value === "number"
      ? value
      : typeof value === "string" && value.trim() !== ""
        ? Number(value)
        : Number.NaN;

  return Number.isInteger(number) && number >= MIN_EXAM_BALLS && number <= MAX_EXAM_BALLS
    ? number
    : null;
}

/** The opositor's own number wins; then their community's; then 4. */
export function resolveExamBalls(own: unknown, community: unknown) {
  return parseExamBalls(own) ?? parseExamBalls(community) ?? DEFAULT_EXAM_BALLS;
}

/**
 * Chance that at least one of `drawn` balls is a topic you prepare, with
 * `total` topics in the bombo and `chosen` of them yours:
 * 1 - C(total - chosen, drawn) / C(total, drawn).
 * Worked as a product of fractions, so big syllabi never overflow.
 */
export function chanceOfOwnTopic(total: number, chosen: number, drawn: number) {
  if (!Number.isFinite(total) || total <= 0) return 0;

  const t = Math.floor(total);
  const e = Math.min(Math.max(Math.floor(chosen), 0), t);
  const n = Math.min(Math.max(Math.floor(drawn), 0), t);

  if (e === 0 || n === 0) return 0;
  if (t - e < n) return 1;

  // C(t - e, n) / C(t, n) = prod_{i=0}^{n-1} (t - e - i) / (t - i)
  let none = 1;

  for (let i = 0; i < n; i += 1) {
    none *= (t - e - i) / (t - i);
  }

  return 1 - none;
}

/** Fewest topics to reach `target` (0 to 1); null if not even all of them do. */
export function topicsForChance(total: number, drawn: number, target: number) {
  for (let chosen = 0; chosen <= total; chosen += 1) {
    if (chanceOfOwnTopic(total, chosen, drawn) >= target) return chosen;
  }

  return null;
}

/** "88 %", "más del 99 %", "menos del 1 %": a percentage people can read. */
export function formatChance(chance: number) {
  if (chance >= 1) return "100 %";
  if (chance <= 0) return "0 %";

  const percent = Math.round(chance * 100);

  if (percent >= 100) return "más del 99 %";
  if (percent <= 0) return "menos del 1 %";

  return `${percent} %`;
}

/**
 * `count` different items picked at random (a partial Fisher-Yates).
 * `random` is there so tests can make it predictable.
 */
export function drawBalls<T>(items: readonly T[], count: number, random: () => number = Math.random) {
  const pool = [...items];
  const take = Math.min(Math.max(Math.floor(count), 0), pool.length);

  for (let i = 0; i < take; i += 1) {
    const j = i + Math.floor(random() * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, take);
}
