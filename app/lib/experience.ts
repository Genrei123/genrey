const currentPosition = /\b(present|current|now|ongoing)\b/i;
const months = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];

export function isCurrentPosition(duration: string): boolean {
  return currentPosition.test(duration);
}

type ExperienceDate = { label: string; dateTime?: string };

const monthAndYear = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// The repository résumé supplies the start missing from this CMS duration.
const resumeStartDates: Record<string, string> = {
  "eastwest banking corporation": "June 2026",
};

function formatDatePart(value: string): ExperienceDate {
  if (isCurrentPosition(value)) return { label: "Present" };
  const match = value.match(/^([a-z]+)\s+((?:19|20)\d{2})$/i);
  const month = match ? months.indexOf(match[1].slice(0, 3).toLowerCase()) : -1;
  if (match && month >= 0) {
    return {
      label: monthAndYear.format(new Date(Date.UTC(Number(match[2]), month))),
      dateTime: `${match[2]}-${String(month + 1).padStart(2, "0")}`,
    };
  }
  return { label: value };
}

export function formatExperienceDates({
  company,
  duration,
}: {
  company: string;
  duration: string;
}): { start: ExperienceDate; end?: ExperienceDate } {
  const parts = duration.trim().split(/\s*[-–—]\s*/);
  const knownStart = resumeStartDates[company.trim().toLowerCase()];
  if (parts.length === 1 && isCurrentPosition(parts[0]) && knownStart) {
    parts.unshift(knownStart);
  }
  return {
    start: formatDatePart(parts[0]),
    end: parts.length === 2 ? formatDatePart(parts[1]) : undefined,
  };
}

function startDate(duration: string): number {
  const year = duration.match(/\b(19|20)\d{2}\b/)?.[0];
  if (!year) return 0;
  const month = duration.match(
    /\b(jan\w*|feb\w*|mar\w*|apr\w*|may|jun\w*|jul\w*|aug\w*|sep\w*|oct\w*|nov\w*|dec\w*)\b/i,
  )?.[0];
  return Date.UTC(
    Number(year),
    month ? Math.max(0, months.indexOf(month.toLowerCase().slice(0, 3))) : 0,
  );
}

/** CMS durations are display strings; alphabetic sorting does not give a chronology. */
export function sortExperience<T extends { duration: string }>(
  experiences: readonly T[],
): T[] {
  return [...experiences].sort(
    (a, b) =>
      Number(isCurrentPosition(b.duration)) -
        Number(isCurrentPosition(a.duration)) ||
      startDate(b.duration) - startDate(a.duration),
  );
}
