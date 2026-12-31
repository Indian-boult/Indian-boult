// Reads the daily counts from the public contribution graph on a GitHub profile. The GitHub
// API leaves out reviews on your own pull requests and private work, and this graph has them.

const DAY = 86_400_000;
const pageFetch = globalThis.fetch;

export const dateAgo = (days) => new Date(Date.now() - days * DAY).toISOString().slice(0, 10);

// Returns every day up to today, and fails unless the page covers `first` to `last`.
export async function readDays(login, { query = "", first, last }) {
  const res = await pageFetch(`https://github.com/users/${login}/contributions${query}`, {
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  const counts = new Map();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*([\d,]+|No) contribution/g))
    counts.set(id, text === "No" ? 0 : Number(text.replaceAll(",", "")));

  const today = dateAgo(0);
  const days = [];
  for (const [cell] of html.matchAll(/<td[^>]*\sdata-date="[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    if (date > today) continue;
    const level = cell.match(/data-level="([0-4])"/)?.[1];
    const count = counts.get(cell.match(/\sid="([^"]+)"/)?.[1]);
    if (!date || level === undefined || count === undefined) throw new Error(`cannot read this day: ${cell}`);
    days.push({ date, count, level: Number(level) });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  if (!days.length) throw new Error("found no days");
  if (days[0].date > first || days.at(-1).date < last)
    throw new Error(`the page covers ${days[0].date} to ${days.at(-1).date}, not ${first} to ${last}`);
  days.forEach((day, i) => {
    if (i && Date.parse(day.date) - Date.parse(days[i - 1].date) !== DAY)
      throw new Error(`gap in the days before ${day.date}`);
  });
  return days;
}

export async function withRetries(work) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      console.log(`::warning::profile graph attempt ${attempt} failed, ${error.message}`);
      if (attempt === 3) throw error;
      await new Promise((done) => setTimeout(done, attempt * 5_000));
    }
  }
}
