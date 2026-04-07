import { Injectable } from '@nestjs/common';
import { appConfig } from './config/app-config';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: `Default rate limit: ${appConfig.defaultRateLimit} requests per ${appConfig.defaultWindowMs / 1000} seconds`,
    };
  }

  getFastRoute() {
    return {
      message: `Custom rate limit: ${appConfig.fastRateLimit} requests per ${appConfig.fastWindowMs / 1000} seconds`,
    };
  }
}
