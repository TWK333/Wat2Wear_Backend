import { Controller, Get, Query } from '@nestjs/common';
import { WeatherForecastsService } from './weather-forecasts.service';
import { GetWeatherForecastsQueryDto } from './dto/get-weather-forecasts-query-dto';
import { successResponse } from 'src/helper/response';

@Controller('weather-forecasts')
export class WeatherForecastsController {
  constructor(
    private readonly weatherForecastsService: WeatherForecastsService,
  ) {}

  @Get()
  async getDailyWeatherForecasts(@Query() query: GetWeatherForecastsQueryDto) {
    return successResponse(
      await this.weatherForecastsService.getDailyWeatherForecasts(query),
      'Weather forecasts fetched successfully',
    );
  }
}
