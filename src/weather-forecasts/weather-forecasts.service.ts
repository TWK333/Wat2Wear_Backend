import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { handleErrorResponse } from 'src/helper/errorResponse';
import { mapWeatherCodeToCondition } from './helper/map-weather-code-to-condition';
import { WeatherEnum } from './enums/weather.enum';
import { convertDateToDayMonth } from 'src/helper/convertDateToDayMonth';

interface WeatherData {
  date: string;
  condition: WeatherEnum;
  minTemperature: number;
  maxTemperature: number;
}
@Injectable()
export class WeatherForecastsService {
  constructor(private readonly configService: ConfigService) {}

  async getDailyWeatherForecasts(query) {
    const url = this.configService.get('OpenMeteo.apiUrl');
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
        console.error('Error fetching weather data:', error);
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

    return weatherData;
  }
}
