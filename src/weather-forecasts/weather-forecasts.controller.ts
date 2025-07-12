import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { WeatherForecastsService } from './weather-forecasts.service';
import { GetWeatherForecastsQueryDto } from './dto/get-weather-forecasts-query-dto';
import { successResponse } from '../helper/response';
import { JWTAuthGuard } from '../auth/guard/jwt-auth.guard';

@Controller('weather-forecasts')
export class WeatherForecastsController {
  constructor(
    private readonly weatherForecastsService: WeatherForecastsService,
  ) {}

  @Get()
  @UseGuards(JWTAuthGuard)
  async getDailyWeatherForecasts(
    @Query() query: GetWeatherForecastsQueryDto,
    @Req() req,
  ) {
    return successResponse(
      await this.weatherForecastsService.getDailyWeatherForecasts(
        +req.user['userId'],
        query,
      ),
      'Weather forecasts fetched successfully',
    );
  }
}
