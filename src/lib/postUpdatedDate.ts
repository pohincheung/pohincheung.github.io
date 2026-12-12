import { execFileSync } from 'node:child_process';
import { statSync } from 'node:fs';
import path from 'node:path';

const shanghaiDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function formatMtimeDay(absPath: string): string | undefined {
  try {
    return shanghaiDate.format(statSync(absPath).mtime);
  } catch {
    return undefined;
  }
}

export function postUpdatedDate(
  filePath: string | undefined,
  fallback: Date,
  options?: { cwd?: string },
): string {
  const fallbackDay = fallback.toISOString().slice(0, 10);
  if (!filePath) return fallbackDay;

  const cwd = options?.cwd ?? process.cwd();
  const absPath = path.resolve(cwd, filePath);

  let candidateDay: string | undefined;

  try {
    const status = execFileSync('git', ['status', '--porcelain', '--', filePath], {
      cwd,
      encoding: 'utf8',
    }).trim();

    if (status) {
      candidateDay = formatMtimeDay(absPath);
    } else {
      const timestamp = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], {
        cwd,
        encoding: 'utf8',
      }).trim();
      if (timestamp) {
        candidateDay = shanghaiDate.format(new Date(timestamp));
      }
    }
  } catch {
    candidateDay = formatMtimeDay(absPath);
  }

  if (!candidateDay) {
    candidateDay = formatMtimeDay(absPath);
  }

  return candidateDay && candidateDay > fallbackDay ? candidateDay : fallbackDay;
}
