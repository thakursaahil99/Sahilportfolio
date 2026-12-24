// Refreshes src/data/github-contributions.json — the last year of GitHub contributions shown on
// the About page. A GitHub Action (.github/workflows/github-activity.yml) runs it every day and
// commits the result; locally: `npm run github`.
// Auth: GITHUB_TOKEN if set, otherwise the token of the logged-in GitHub CLI (`gh auth token`).
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const LOGIN = "thakursaahil99";
const OUT = new URL("../src/data/github-contributions.json", import.meta.url);

const token = process.env.GITHUB_TOKEN || execSync("gh auth token", { encoding: "utf8" }).trim();
const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      totalCommitContributions
      totalPullRequestContributions
      totalRepositoryContributions
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query, variables: { login: LOGIN } }),
});
const json = await res.json();
if (!res.ok || json.errors) throw new Error(`GitHub API: ${res.status} ${JSON.stringify(json.errors ?? json)}`);

const c = json.data.user.contributionsCollection;
const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const data = {
  login: LOGIN,
  fetchedAt: new Date().toISOString().slice(0, 10),
  total: c.contributionCalendar.totalContributions,
  // with a token that isn't the owner's (the Action's), work in private repos only shows up as
  // "restricted" contributions; it is nearly all commits, so it is counted as commits
  commits: c.totalCommitContributions + c.restrictedContributionsCount,
  pullRequests: c.totalPullRequestContributions,
  repositories: c.totalRepositoryContributions,
  // one entry per day, oldest first: [date, count, level 0–4]
  days: c.contributionCalendar.weeks.flatMap((w) =>
    w.contributionDays.map((d) => [d.date, d.contributionCount, LEVEL[d.contributionLevel] ?? 0])
  ),
};
writeFileSync(OUT, JSON.stringify(data) + "\n");
console.log(`github: ${data.total} contributions, ${data.days.length} days, ${data.days[0][0]} → ${data.days.at(-1)[0]}`);
