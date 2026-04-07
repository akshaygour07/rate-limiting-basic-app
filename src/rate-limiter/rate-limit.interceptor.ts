import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request, Response } from 'express';
import { Observable } from 'rxjs';
import { appConfig } from '../config/app-config';
import { RATE_LIMIT_OPTIONS, RateLimitOptions } from './rate-limit.decorator';
import { RateLimiterService } from './rate-limiter.service';

@Injectable()
export class RateLimitInterceptor implements NestInterceptor {
  constructor(
    private readonly reflector: Reflector,
    private readonly rateLimiterService: RateLimiterService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const options = this.reflector.getAllAndOverride<RateLimitOptions>(
      RATE_LIMIT_OPTIONS,
      [context.getHandler(), context.getClass()],
    );

    if (!options) {
      return next.handle();
    }

    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const userId = request.header('x-user-id')?.trim();

    if (!userId) {
      throw new BadRequestException('x-user-id header is required');
    }

    const limit = options.limit ?? appConfig.defaultRateLimit;
    const windowMs = options.windowMs ?? appConfig.defaultWindowMs;
    const routeKey = `${context.getClass().name}:${context.getHandler().name}`;
    const result = this.rateLimiterService.checkLimit(
      `${userId}:${routeKey}`,
      limit,
      windowMs,
    );

    response.setHeader('X-RateLimit-Limit', limit);
    response.setHeader('X-RateLimit-Remaining', result.remaining);

    if (!result.allowed) {
      response.setHeader('Retry-After', Math.ceil(result.retryAfterMs / 1000));
      throw new HttpException('Rate limit exceeded', HttpStatus.TOO_MANY_REQUESTS);
    }

    return next.handle();
  }
}
