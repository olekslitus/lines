/*
 * Values as a note's properties write them, from what a service, a feed or a page says: dates,
 * years and seasons, lengths, names. Every source writes them alike, so every note reads alike.
 */

/** A date's day, as written (`2009-10-24` of `2009-10-24T23:57:33-07:00`); undefined for anything else. */
export function dayOf(date: unknown): string | undefined {
  return typeof date === "string" ? /^\+?(\d{4}-\d{2}-\d{2})/.exec(date.trim())?.[1] : undefined;
}

/** A date's year, from a date (`1987-11-12`), a year, or words with a year in them (`September 1, 1990`). */
export function yearOf(date: unknown): string | undefined {
  if (typeof date === "number") return date > 0 ? String(date) : undefined;
  return typeof date === "string" ? /\b(\d{4})\b/.exec(date)?.[1] : undefined;
}

/** A season of a year as anime are said to come out in, in English as values are written: `Fall 2023`. */
export function seasonOf(season: unknown, year: unknown): string | undefined {
  const name = typeof season === "string" ? /^(winter|spring|summer|fall)$/i.exec(season.trim())?.[1] : undefined;
  return name && yearOf(year) ? `${name[0].toUpperCase()}${name.slice(1).toLowerCase()} ${yearOf(year)}` : undefined;
}

/** Seconds in an ISO 8601 duration (`PT2H46M`, `P0DT3M34S`), or undefined for anything else. */
export function isoSeconds(duration: unknown): number | undefined {
  if (typeof duration !== "string") return undefined;
  const match = /^P(?:(\d+)D)?(?:T(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)S)?)?$/i.exec(duration.trim());
  if (!match) return undefined;
  const [days, hours, minutes, seconds] = match.slice(1).map((part) => Number(part ?? 0));
  return Math.round(days * 86400 + hours * 3600 + minutes * 60 + seconds) || undefined;
}

/** How long a video, song or episode is, as a player shows it: `3:34`, `1:02:13`. */
export function clock(seconds: number | undefined): string | undefined {
  if (!seconds || seconds < 1) return undefined;
  const s = Math.round(seconds);
  const [h, m, rest] = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60];
  const pad = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${pad(m)}:${pad(rest)}` : `${m}:${pad(rest)}`;
}

/** How long a movie runs: `166 min`. */
export const runtime = (seconds: number | undefined) => (seconds && seconds >= 60 ? `${Math.round(seconds / 60)} min` : undefined);

/** Names as a property lists them: `Ada Lovelace, Charles Babbage`, each once. */
export const names = (list: (string | undefined)[]) => [...new Set(list.map((name) => name?.trim()).filter(Boolean))].join(", ") || undefined;

/** An item's properties, in order, leaving out those with nothing found. */
export const known = (properties: [string, string | number | undefined][]): [string, string][] =>
  properties.flatMap(([key, value]) => (value === undefined || value === "" ? [] : [[key, String(value)] as [string, string]]));
