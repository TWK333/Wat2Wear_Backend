import { Injectable } from '@nestjs/common';
import { fetchWeatherApi } from 'openmeteo';

@Injectable()
export class WeatherForecastsService {
  async getWeatherForecasts(query) {
    console.log('Query:', query);
    const params = {
      latitude: 3.046245,
      longitude: 101.768586,
      hourly: 'temperature_2m',
    };
    const url = 'https://api.open-meteo.com/v1/forecast';
    const responses = await fetchWeatherApi(url, params);

    // Process first location. Add a for-loop for multiple locations or weather models
    const response = responses[0];

    // Attributes for timezone and location
    const utcOffsetSeconds = response.utcOffsetSeconds();
    const timezone = response.timezone();
    const timezoneAbbreviation = response.timezoneAbbreviation();
    const latitude = response.latitude();
    const longitude = response.longitude();

    console.log('Timezone:', timezone ? timezone : 'No timezone available');
    console.log(
      'Timezone Abbreviation:',
      timezoneAbbreviation
        ? timezoneAbbreviation
        : 'No timezone abbreviation available',
    );
    console.log(
      'UTC Offset:',
      utcOffsetSeconds ? utcOffsetSeconds : 'No UTC offset available',
    );
    console.log('Latitude:', latitude ? latitude : 'No latitude available');
    console.log('Longitude:', longitude ? longitude : 'No longitude available');

    const hourly = response.hourly()!;

    // Note: The order of weather variables in the URL query and the indices below need to match!
    const weatherData = {
      hourly: {
        time: [
          ...Array(
            (Number(hourly.timeEnd()) - Number(hourly.time())) /
              hourly.interval(),
          ),
        ].map(
          (_, i) =>
            new Date(
              (Number(hourly.time()) +
                i * hourly.interval() +
                utcOffsetSeconds) *
                1000,
            ),
        ),
        temperature2m: hourly.variables(0)!.valuesArray()!,
      },
    };

    console.log('Weather Data:', weatherData);

    // `weatherData` now contains a simple structure with arrays for datetime and weather data
    for (let i = 0; i < weatherData.hourly.time.length; i++) {
      console.log(
        weatherData.hourly.time[i].toISOString(),
        weatherData.hourly.temperature2m[i],
      );
    }

    return 'Weather forecasts retrieved successfully';
  }
}
