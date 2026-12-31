// Draws the streak card from the public profile graph. If the graph can't be read, the card
// that is already published stays in place.
// Layout and flame icon from DenverCoder1/github-readme-streak-stats, MIT license.

import fs from "node:fs";
import { dateAgo, readDays, withRetries } from "./profile_days.mjs";

const LOGIN = process.env.GITHUB_REPOSITORY_OWNER;
const FIRST_YEAR = 2020;
const OUT = "dist/streak-card.svg";
const PUBLISHED = `https://raw.githubusercontent.com/${LOGIN}/${LOGIN}/output/streak-card.svg`;

const today = dateAgo(0);
const thisYear = Number(today.slice(0, 4));

async function readHistory() {
  const years = Array.from({ length: thisYear - FIRST_YEAR + 1 }, (_, i) => FIRST_YEAR + i);
  const pages = await Promise.all(
    years.map((year) => {
      const first = `${year}-01-01`;
      const end = `${year}-12-31`;
      const last = end < today ? end : dateAgo(1);
      return withRetries(() => readDays(LOGIN, { query: `?from=${first}&to=${end}`, first, last }));
    }),
  );
  return pages.flat();
}

// A day with no work yet doesn't end the streak until that day is over.
function streaks(days) {
  let current = null;
  let longest = { length: 0, start: today, end: today };
  for (const { date, count } of days) {
    if (count) {
      current = { length: (current?.length ?? 0) + 1, start: current?.start ?? date, end: date };
      if (current.length > longest.length) longest = current;
    } else if (date !== today) {
      current = null;
    }
  }
  return { current: current ?? { length: 0, start: today, end: today }, longest };
}

function show(date, withYear) {
  const options = { month: "short", day: "numeric", timeZone: "UTC", ...(withYear && { year: "numeric" }) };
  return new Date(date).toLocaleDateString("en-US", options);
}

function range({ start, end }) {
  const [startYear, endYear] = [start, end].map((date) => Number(date.slice(0, 4)));
  if (start === end) return show(end, endYear !== thisYear);
  return `${show(start, startYear !== endYear)} - ${show(end, endYear !== thisYear)}`;
}

function draw(days) {
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const { current, longest } = streaks(days);
  const since = show(days.find((day) => day.count)?.date ?? today, true);
  console.log(`total ${total} since ${since}, current ${current.length}, longest ${longest.length}`);

  const text = (x, y, size, fill, value, weight = 400) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}">${value}</text>`;
  const BLUE = "#70a5fd";
  const PURPLE = "#bf91f3";
  const TEAL = "#38bdae";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 495 195" width="495" height="195" role="img">
<title>${total.toLocaleString("en-US")} total contributions, current streak ${current.length}, longest streak ${longest.length}</title>
<mask id="gap"><rect width="495" height="195" fill="#fff"/><ellipse cx="247.5" cy="32" rx="13" ry="18"/></mask>
<rect width="495" height="195" rx="4.5" fill="#1a1b27"/>
<path d="M165 28V170M330 28V170" stroke="#e4e2e2"/>
<circle cx="247.5" cy="71" r="40" fill="none" stroke="${BLUE}" stroke-width="5" mask="url(#gap)"/>
<path transform="translate(247.5 19.5)" fill="${BLUE}" d="M1.5.67S2.24 3.32 2.24 5.47C2.24 7.53.89 9.2-1.17 9.2-3.23 9.2-4.79 7.53-4.79 5.47L-4.76 5.11C-6.78 7.51-8 10.62-8 13.99-8 18.41-4.42 22 0 22 4.42 22 8 18.41 8 13.99 8 8.6 5.41 3.79 1.5.67ZM-.29 19C-2.07 19-3.51 17.6-3.51 15.86-3.51 14.24-2.46 13.1-.7 12.74 1.07 12.38 2.9 11.53 3.92 10.16 4.31 11.45 4.51 12.81 4.51 14.2 4.51 16.85 2.36 19-.29 19Z"/>
<g font-family="'Segoe UI', Ubuntu, sans-serif" text-anchor="middle">
${text(82.5, 80, 28, BLUE, total.toLocaleString("en-US"), 700)}
${text(82.5, 116, 14, BLUE, "Total Contributions")}
${text(82.5, 146, 12, TEAL, `${since} - Present`)}
${text(247.5, 80, 28, PURPLE, current.length, 700)}
${text(247.5, 140, 14, PURPLE, "Current Streak", 700)}
${text(247.5, 166, 12, TEAL, range(current))}
${text(412.5, 80, 28, BLUE, longest.length, 700)}
${text(412.5, 116, 14, BLUE, "Longest Streak")}
${text(412.5, 146, 12, TEAL, range(longest))}
</g>
</svg>
`;
}

async function publishedCard() {
  const res = await fetch(PUBLISHED, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`no new card and no published card, HTTP ${res.status}`);
  console.log("::warning::keeping the published streak card");
  return res.text();
}

const card = await readHistory().then(draw, publishedCard);
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync(OUT, card);
