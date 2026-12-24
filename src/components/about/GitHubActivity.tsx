"use client";

import { useState } from "react";
import data from "@/data/github-contributions.json";
import { profile } from "@/data/profile";
import SectionTag from "../SectionTag";
import Reveal, { SplitReveal } from "../fx/Reveal";

type Day = { date: string; count: number; level: number };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// GitHub's own green, dark → bright on the dark page: brighter means more contributions
const LEVELS = ["rgba(242,239,233,0.07)", "#0e4429", "#006d32", "#26a641", "#39d353"];

const DAYS: Day[] = (data.days as [string, number, number][]).map(([date, count, level]) => ({ date, count, level }));
// GitHub's calendar starts on a Sunday, so every 7 days is one column
const WEEKS: Day[][] = [];
for (let i = 0; i < DAYS.length; i += 7) WEEKS.push(DAYS.slice(i, i + 7));

const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d, wd: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
};
const longDate = (iso: string) => {
  const { y, m, d, wd } = parse(iso);
  return `${WEEKDAYS[wd]}, ${d} ${MONTHS[m]} ${y}`;
};
const fmt = (n: number) => n.toLocaleString("en-IN");

// streaks and the busiest day, from the same data the grid draws
let longest = 0;
let run = 0;
for (const d of DAYS) {
  run = d.count ? run + 1 : 0;
  longest = Math.max(longest, run);
}
const ACTIVE = DAYS.filter((d) => d.count).length;
const BUSIEST = DAYS.reduce((a, b) => (b.count > a.count ? b : a), DAYS[0]);

// month labels sit above the first column that starts in a new month; a label with no room
// before the next one (a month that only just begins at either edge) is left out
const MONTH_STARTS = WEEKS.flatMap((w, i) => {
  const m = parse(w[0].date).m;
  const prev = i ? parse(WEEKS[i - 1][0].date).m : -1;
  return m !== prev ? [{ col: i, label: MONTHS[m] }] : [];
});
const MONTH_COLS = MONTH_STARTS.filter((m, i) => (MONTH_STARTS[i + 1]?.col ?? WEEKS.length) - m.col >= 3);

// monthly totals for the table view
const MONTHLY = DAYS.reduce<{ key: string; label: string; total: number; active: number }[]>((acc, d) => {
  const { y, m } = parse(d.date);
  const key = `${y}-${m}`;
  let row = acc.find((r) => r.key === key);
  if (!row) acc.push((row = { key, label: `${MONTHS[m]} ${y}`, total: 0, active: 0 }));
  row.total += d.count;
  if (d.count) row.active += 1;
  return acc;
}, []);

const CELL = 11;
const STEP = 14;
const LEFT = 30;
const TOP = 18;
const VW = LEFT + WEEKS.length * STEP;
const VH = TOP + 7 * STEP;

const STATS = [
  { value: fmt(data.total), label: "Contributions" },
  { value: fmt(data.commits), label: "Commits" },
  { value: fmt(data.repositories), label: "New repositories" },
  { value: fmt(ACTIVE), label: "Days with code" },
  { value: `${longest} days`, label: "Best streak" },
  { value: `${BUSIEST.count}`, label: "Most in one day" },
];

/**
 * A year of GitHub contributions as a calendar heatmap: one cell per day, one column per week.
 * Real numbers from GitHub's contribution calendar — refreshed with `npm run github`.
 */
export default function GitHubActivity({ index = "06" }: { index?: string }) {
  const [hover, setHover] = useState<{ day: Day; col: number; row: number } | null>(null);
  const github = profile.socials.find((s) => s.label === "GitHub")?.href ?? `https://github.com/${data.login}`;

  return (
    <section className="relative px-6 py-24 md:px-12 md:py-36">
      <SectionTag index={index} label="Activity — Code, most days" />

      <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
        <SplitReveal
          as="h2"
          text={`${fmt(data.total)} contributions in a year.`}
          accent={["year"]}
          className="block font-display text-[10vw] font-black uppercase leading-[0.9] tracking-[-0.04em] md:text-[4.2vw]"
        />
        <Reveal as="p" delay={150} className="max-w-sm text-base leading-relaxed text-muted">
          Every square is a day on GitHub — commits, new repositories and the rest. Brighter means busier. Hover a day to
          see it.
        </Reveal>
      </div>

      {/* headline numbers */}
      <Reveal as="dl" delay={100} className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        {STATS.map((s) => (
          <div key={s.label} className="bg-background px-5 py-5 md:px-6 md:py-6">
            <dt className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted">{s.label}</dt>
            <dd className="mt-2 font-display text-3xl font-black tracking-[-0.03em] text-ink md:text-4xl">{s.value}</dd>
          </div>
        ))}
      </Reveal>

      {/* the calendar */}
      <Reveal delay={200} className="mt-6 rounded-2xl border border-line bg-panel p-5 md:p-8">
        <div className="overflow-x-auto pb-2" data-lenis-prevent-touch>
          <div className="relative min-w-[720px]" onMouseLeave={() => setHover(null)}>
            <svg
              viewBox={`0 0 ${VW} ${VH}`}
              className="block w-full"
              role="img"
              aria-label={`GitHub contributions from ${longDate(DAYS[0].date)} to ${longDate(DAYS.at(-1)!.date)}: ${fmt(data.total)} in total, on ${ACTIVE} days. Monthly totals are in the table below.`}
            >
              {MONTH_COLS.map((m) => (
                <text key={m.col} x={LEFT + m.col * STEP} y={11} className="fill-muted font-mono" fontSize={8.5}>
                  {m.label}
                </text>
              ))}
              {[1, 3, 5].map((r) => (
                <text key={r} x={0} y={TOP + r * STEP + 8.5} className="fill-muted font-mono" fontSize={8}>
                  {WEEKDAYS[r]}
                </text>
              ))}
              {WEEKS.map((w, col) =>
                w.map((day, row) => {
                  const on = hover?.day.date === day.date;
                  return (
                    <rect
                      key={day.date}
                      x={LEFT + col * STEP}
                      y={TOP + row * STEP}
                      width={CELL}
                      height={CELL}
                      rx={2.5}
                      fill={LEVELS[day.level]}
                      stroke={on ? "#f2efe9" : "none"}
                      strokeWidth={on ? 1.2 : 0}
                      onMouseEnter={() => setHover({ day, col, row })}
                    >
                      <title>{`${day.count} on ${longDate(day.date)}`}</title>
                    </rect>
                  );
                })
              )}
            </svg>

            {hover && (
              <div
                role="status"
                className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-line bg-background/95 px-3 py-2 shadow-xl backdrop-blur"
                style={{
                  left: `${((LEFT + hover.col * STEP + CELL / 2) / VW) * 100}%`,
                  top: `calc(${((TOP + hover.row * STEP) / VH) * 100}% - 6px)`,
                }}
              >
                <p className="font-display text-sm font-black text-ink">
                  {hover.day.count ? `${hover.day.count} contribution${hover.day.count === 1 ? "" : "s"}` : "No contributions"}
                </p>
                <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-muted">{longDate(hover.day.date)}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-muted">
          <a href={github} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold">
            @{data.login} on GitHub ↗
          </a>
          <div className="flex items-center gap-2" aria-hidden="true">
            Less
            {LEVELS.map((c) => (
              <span key={c} className="h-[11px] w-[11px] rounded-[3px]" style={{ background: c }} />
            ))}
            More
          </div>
        </div>

        {/* table view of the same data */}
        <details className="group mt-5 border-t border-line pt-4">
          <summary className="cursor-pointer list-none font-mono text-[10px] tracking-[0.2em] uppercase text-muted transition-colors hover:text-ink">
            <span className="group-open:hidden">+ Show monthly totals</span>
            <span className="hidden group-open:inline">− Hide monthly totals</span>
          </summary>
          <table className="mt-4 w-full max-w-xl text-left text-sm">
            <caption className="sr-only">GitHub contributions per month</caption>
            <thead className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted">
              <tr>
                <th scope="col" className="py-2 font-normal">Month</th>
                <th scope="col" className="py-2 text-right font-normal">Contributions</th>
                <th scope="col" className="py-2 text-right font-normal">Active days</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {MONTHLY.map((m) => (
                <tr key={m.key} className="border-t border-line">
                  <th scope="row" className="py-2 font-normal text-ink">{m.label}</th>
                  <td className="py-2 text-right text-ink">{fmt(m.total)}</td>
                  <td className="py-2 text-right text-muted">{m.active}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>

        <p className="mt-4 font-mono text-[10px] tracking-[0.2em] uppercase text-muted/70">Updated {longDate(data.fetchedAt)}</p>
      </Reveal>
    </section>
  );
}
