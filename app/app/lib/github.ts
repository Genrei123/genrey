// Server-only: fetches real GitHub contribution data via the GraphQL API.
// Only ever call this from a Server Component — it reads GITHUB_TOKEN, which
// must never reach the client bundle.

const GITHUB_GRAPHQL_ENDPOINT = "https://api.github.com/graphql";

export const GITHUB_USERNAME = "Genrei123";

export type GithubActivityDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

export type GithubActivity = {
  weeks: GithubActivityDay[][];
  totalContributions: number;
  currentStreak: number;
};

const QUERY = /* GraphQL */ `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

function levelFor(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0) return 0;
  if (max <= 0) return 1;
  const ratio = count / max;
  if (ratio > 0.75) return 4;
  if (ratio > 0.5) return 3;
  if (ratio > 0.25) return 2;
  return 1;
}

function computeCurrentStreak(days: { count: number }[]): number {
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) streak++;
    else break;
  }
  return streak;
}

/** Returns live contribution data, or null if no token is configured or the request fails. */
export async function getGithubActivity(login: string = GITHUB_USERNAME): Promise<GithubActivity | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
      // Contribution data doesn't need to be second-fresh.
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const json = await res.json();
    const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) return null;

    const allDays = (calendar.weeks as any[]).flatMap((week) =>
      (week.contributionDays as any[]).map((day) => ({
        date: day.date as string,
        count: day.contributionCount as number,
      })),
    );

    const maxCount = Math.max(...allDays.map((d) => d.count), 0);

    const weeks: GithubActivityDay[][] = (calendar.weeks as any[]).map((week) =>
      (week.contributionDays as any[]).map((day) => ({
        date: day.date as string,
        count: day.contributionCount as number,
        level: levelFor(day.contributionCount, maxCount),
      })),
    );

    return {
      weeks,
      totalContributions: calendar.totalContributions as number,
      currentStreak: computeCurrentStreak(allDays),
    };
  } catch {
    return null;
  }
}
