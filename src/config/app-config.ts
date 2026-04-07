import { existsSync, readFileSync } from 'fs';
import { join } from 'path';

const envPath = join(process.cwd(), '.env');

if (existsSync(envPath)) {
  const lines = readFileSync(envPath, 'utf-8').split(/\r?\n/);

  for (const line of lines) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith('#')) {
      continue;
    }

    const [key, value] = trimmedLine.split('=');

    if (key && value && !process.env[key]) {
      process.env[key] = value.trim();
    }
  }
}

function getNumber(key: string, fallback: number) {
  const value = Number(process.env[key]);
  return Number.isFinite(value) ? value : fallback;
}

export const appConfig = {
  port: getNumber('PORT', 3000),
  defaultRateLimit: getNumber('RATE_LIMIT_DEFAULT', 5),
  defaultWindowMs: getNumber('RATE_LIMIT_WINDOW_MS', 10000),
  fastRateLimit: getNumber('RATE_LIMIT_FAST', 2),
  fastWindowMs: getNumber('RATE_LIMIT_FAST_WINDOW_MS', 5000),
};
