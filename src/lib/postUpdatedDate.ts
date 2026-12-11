import { execFileSync } from 'node:child_process';

const shanghaiDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function postUpdatedDate(filePath: string | undefined, fallback: Date): string {
  const fallbackDay = fallback.toISOString().slice(0, 10);
  if (!filePath) return fallbackDay;

  const timestamp = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], {
    encoding: 'utf8',
  }).trim();
  if (!timestamp) return fallbackDay;

  const commitDay = shanghaiDate.format(new Date(timestamp));
  return commitDay > fallbackDay ? commitDay : fallbackDay;
}
