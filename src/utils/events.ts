/**
 * Whether an event is still upcoming, decided against a given "now".
 *
 * The front page splits events into upcoming/past at build time with this one
 * predicate, so the two lists are exact complements — an event starting at
 * exactly "now" still counts as upcoming rather than falling out of both
 * lists (which separate isPast/isFuture checks would do).
 */
export const isUpcoming = (startDate: Date, now: Date = new Date()): boolean =>
  startDate.getTime() >= now.getTime();
