/** A message is a string, or `{ one, other }` for plurals (chosen by `params.count`). */
export type Message = string | { one: string; other: string };

/**
 * One namespace of messages. Keys are written once in English; the Persian object must have exactly the same keys,
 * so the compiler flags a missing translation.
 *
 *   export const messages = defineMessages(
 *     { 'home.title': 'Dashboard', 'home.links': { one: '{count} link', other: '{count} links' } },
 *     { 'home.title': 'داشبورد', 'home.links': { one: '{count} لینک', other: '{count} لینک' } },
 *   );
 */
export function defineMessages<const K extends string>(en: Record<K, Message>, fa: Record<K, Message>) {
  return { en, fa };
}
