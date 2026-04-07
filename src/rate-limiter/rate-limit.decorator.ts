import { applyDecorators, SetMetadata, UseInterceptors } from '@nestjs/common';
import { RateLimitInterceptor } from './rate-limit.interceptor';

export const RATE_LIMIT_OPTIONS = 'rate-limit-options';

export type RateLimitOptions = {
  limit?: number;
  windowMs?: number;
};

export function RateLimit(options: RateLimitOptions = {}) {
  return applyDecorators(
    SetMetadata(RATE_LIMIT_OPTIONS, options),
    UseInterceptors(RateLimitInterceptor),
  );
}
