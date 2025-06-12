import { WeatherEnum } from '../enums/weather.enum';

export const mapWeatherCodeToCondition = (code: number): WeatherEnum => {
  //These codes are based on the Open-Meteo weather codes.
  const sunnyCode = [0];
  const partlyCloudyCode = [1];
  const cloudyCode = [2, 3, 45, 48];
  const drizzleCode = [51, 53, 55, 56, 57];
  const rainyCode = [61, 63, 65, 66, 67, 80, 81, 82];
  const snowyCode = [71, 73, 75, 77, 85, 86];
  const rainyThunderCode = [95, 96, 99];

  if (sunnyCode.includes(code)) {
    return WeatherEnum.SUNNY;
  }

  if (partlyCloudyCode.includes(code)) {
    return WeatherEnum.PARTLY_CLOUDY;
  }

  if (cloudyCode.includes(code)) {
    return WeatherEnum.CLOUDY;
  }

  if (drizzleCode.includes(code)) {
    return WeatherEnum.DRIZZLE;
  }

  if (rainyCode.includes(code)) {
    return WeatherEnum.RAINY;
  }

  if (snowyCode.includes(code)) {
    return WeatherEnum.SNOWY;
  }

  if (rainyThunderCode.includes(code)) {
    return WeatherEnum.RAIN_THUNDER;
  }

  return WeatherEnum.PARTLY_CLOUDY; // Default condition if no match is found
};
