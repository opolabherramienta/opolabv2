// Limits of the public calculator (/calculadora-de-bolas). They live here,
// not in the client component, because the page reads them on the server.
export const MIN_PUBLIC_TOPICS = 10;
export const MAX_PUBLIC_TOPICS = 100;
export const DEFAULT_PUBLIC_TOPICS = 75;

/** Topics of the syllabus asked for in the address (?temas=71), or 75. */
export function parsePublicTopics(value: unknown) {
  const number = Number(Array.isArray(value) ? value[0] : value);

  return Number.isInteger(number) && number >= MIN_PUBLIC_TOPICS && number <= MAX_PUBLIC_TOPICS
    ? number
    : DEFAULT_PUBLIC_TOPICS;
}
