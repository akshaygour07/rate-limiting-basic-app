import { Module } from '@nestjs/common';
import { RateLimitInterceptor } from './rate-limit.interceptor';
import { RateLimiterService } from './rate-limiter.service';

@Module({
  providers: [RateLimiterService, RateLimitInterceptor],
  exports: [RateLimiterService, RateLimitInterceptor],
})
export class RateLimiterModule {}
