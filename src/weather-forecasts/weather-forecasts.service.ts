import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { mapWeatherCodeToCondition } from './helper/map-weather-code-to-condition';
import { WeatherEnum } from './enums/weather.enum';
import { handleErrorResponse } from '../helper/errorResponse';
import { convertDateToDayMonth } from '../helper/convertDateToDayMonth';
import { GetWeatherForecastsQueryDto } from './dto/get-weather-forecasts-query-dto';
import { NotificationsService } from '../notifications/notifications.service';
import { NotificationType } from '../notifications/enums/notificationType.enum';

interface WeatherData {
  date: string;
  condition: WeatherEnum;
  minTemperature: number;
  maxTemperature: number;
}
@Injectable()
export class WeatherForecastsService {
  constructor(
    private readonly configService: ConfigService,
    private readonly notificationsService: NotificationsService,
  ) {}

  async getDailyWeatherForecasts(
    userId: number,
    query: GetWeatherForecastsQueryDto,
  ) {
    const url = this.configService.get<string>('OpenMeteo.apiUrl');
    const params = {
      latitude: query.latitude,
      longitude: query.longitude,
      daily: 'weather_code,temperature_2m_max,temperature_2m_min',
      timezone: 'auto',
    };

    // Fetching weather data from Open-Meteo API
    const response = await axios
      .get(url, { params })
      .then((res) => {
        return res.data;
      })
      .catch((error) => {
        handleErrorResponse(error);
      });

    const weatherData: WeatherData[] = [];
    for (let i = 0; i < response.daily.weather_code.length; i++) {
      const condition = mapWeatherCodeToCondition(
        response.daily.weather_code[i],
      );

      const formattedDate = convertDateToDayMonth(response.daily.time[i]);

      weatherData.push({
        date: formattedDate,
        condition: condition,
        minTemperature: response.daily.temperature_2m_min[i],
        maxTemperature: response.daily.temperature_2m_max[i],
      });
    }

    await this.createWeatherNotification(userId, weatherData[0]);
    return weatherData;
  }

  private async createWeatherNotification(
    userId: number,
    weatherData: WeatherData,
  ) {
    const notificationContent = {
      type: NotificationType.WEATHER_ALERTS,
      // sentAt: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours later
      sentAt: new Date(Date.now() + 10 * 1000), // 10 seconds later
    };

    return await this.notificationsService.sendNotification(
      userId,
      notificationContent,
      undefined,
      true,
      weatherData.condition as WeatherEnum,
    );
  }
}
