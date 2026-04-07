import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { appConfig } from './config/app-config';
import { RateLimit } from './rate-limiter/rate-limit.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @RateLimit()
  getHello() {
    return this.appService.getHello();
  }

  @Get('fast')
  @RateLimit({
    limit: appConfig.fastRateLimit,
    windowMs: appConfig.fastWindowMs,
  })
  getFastRoute() {
    return this.appService.getFastRoute();
  }
}
