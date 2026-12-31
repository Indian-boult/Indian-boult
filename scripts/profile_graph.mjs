// The snake generator reads its counts from the GitHub API, which leaves out reviews
// on your own pull requests. The graph on the profile page counts them, so this answers
// the generator's API call with the days from that page. If the page can't be read,
// the call goes to the API as before.

const LEVELS = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
const DAY = 86_400_000;
const realFetch = globalThis.fetch;

async function readDays(login) {
  const res = await realFetch(`https://github.com/users/${login}/contributions`, {
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  const counts = new Map();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g))
    counts.set(id, text === "No" ? 0 : Number(text.replaceAll(",", "")));

  const days = [];
  for (const [cell] of html.matchAll(/<td[^>]*\sdata-date="[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    const level = cell.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(cell.match(/\sid="([^"]+)"/)?.[1]);
    if (!date || level === undefined || count === undefined) throw new Error(`cannot read this day: ${cell}`);
    days.push({ date, contributionCount: count, contributionLevel: LEVELS[level] });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  if (days.length < 360) throw new Error(`found only ${days.length} days`);
  days.forEach((day, i) => {
    if (i && Date.parse(day.date) - Date.parse(days[i - 1].date) !== DAY)
      throw new Error(`gap in the days before ${day.date}`);
  });
  return days;
}

function toWeeks(days) {
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = [];
  days.forEach((day, i) => {
    const week = Math.floor((i + offset) / 7);
    weeks[week] ??= { contributionDays: [] };
    weeks[week].contributionDays.push({ ...day, weekday: (i + offset) % 7 });
  });
  return weeks;
}

globalThis.fetch = async (url, options) => {
  if (String(url) !== "https://api.github.com/graphql") return realFetch(url, options);

  const { login } = JSON.parse(options.body).variables;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const weeks = toWeeks(await readDays(login));
      console.log("using the graph on the profile page");
      return Response.json({ data: { user: { contributionsCollection: { contributionCalendar: { weeks } } } } });
    } catch (error) {
      console.log(`::warning::profile graph attempt ${attempt} failed, ${error.message}`);
      if (attempt < 3) await new Promise((done) => setTimeout(done, attempt * 5_000));
    }
  }
  return realFetch(url, options);
};
