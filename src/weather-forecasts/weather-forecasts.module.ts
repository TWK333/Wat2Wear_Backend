import { Module } from '@nestjs/common';
import { WeatherForecastsService } from './weather-forecasts.service';
import { WeatherForecastsController } from './weather-forecasts.controller';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [NotificationsModule],
  controllers: [WeatherForecastsController],
  providers: [WeatherForecastsService],
  exports: [WeatherForecastsService],
})
export class WeatherForecastsModule {}
