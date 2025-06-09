import { Controller, Get, Query } from '@nestjs/common';
import { WeatherForecastsService } from './weather-forecasts.service';
import { GetWeatherForecastsQueryDto } from './dto/get-weather-forecasts-query-dto';

@Controller('weather-forecasts')
export class WeatherForecastsController {
  constructor(
    private readonly weatherForecastsService: WeatherForecastsService,
  ) {}

  @Get()
  getWeatherForecasts(@Query() query: GetWeatherForecastsQueryDto) {
    return this.weatherForecastsService.getWeatherForecasts(query);
  }
}
