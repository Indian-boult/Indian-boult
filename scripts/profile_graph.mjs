// The snake generator asks the GitHub API for its counts. This answers that call with the days
// from the public profile graph. If the page can't be read, the call goes to the API as before.

import { dateAgo, readDays, withRetries } from "./profile_days.mjs";

const LEVELS = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
const realFetch = globalThis.fetch;

function toWeeks(days) {
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = [];
  days.forEach(({ date, count, level }, i) => {
    const week = Math.floor((i + offset) / 7);
    weeks[week] ??= { contributionDays: [] };
    weeks[week].contributionDays.push({
      date,
      weekday: (i + offset) % 7,
      contributionCount: count,
      contributionLevel: LEVELS[level],
    });
  });
  return weeks;
}

globalThis.fetch = async (url, options) => {
  if (String(url) !== "https://api.github.com/graphql") return realFetch(url, options);

  const { login } = JSON.parse(options.body).variables;
  try {
    const weeks = toWeeks(await withRetries(() => readDays(login, { first: dateAgo(360), last: dateAgo(1) })));
    console.log("using the graph on the profile page");
    return Response.json({ data: { user: { contributionsCollection: { contributionCalendar: { weeks } } } } });
  } catch {
    return realFetch(url, options);
  }
};
