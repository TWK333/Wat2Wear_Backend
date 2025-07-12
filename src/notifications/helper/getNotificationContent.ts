import { WeatherEnum } from '../../weather-forecasts/enums/weather.enum';
import { NotificationType } from '../enums/notificationType.enum';

const getNotificationContent = async (
  type: NotificationType,
  weatherConditions?: WeatherEnum,
) => {
  if (type === NotificationType.OUTFIT_REMINDER) {
    return {
      title: "Today's Outfit is Ready!",
      message: "You've scheduled this outfit for today. Time to shine!",
    };
  }

  if (type === NotificationType.WEATHER_ALERTS && weatherConditions) {
    switch (weatherConditions) {
      case WeatherEnum.SUNNY:
        return {
          title: "It's a Bright Day!",
          message: 'Perfect day for light and breathable outfits.',
        };
      case WeatherEnum.PARTLY_CLOUDY:
        return {
          title: 'Some Clouds Ahead',
          message: "It's partly cloudy. A light jacket might be helpful.",
        };
      case WeatherEnum.CLOUDY:
        return {
          title: 'Cloudy Skies Today',
          message: 'It may feel chilly — consider cozy layers.',
        };
      case WeatherEnum.DRIZZLE:
        return {
          title: 'Light Drizzle',
          message: 'Take an umbrella or hoodie — light rain expected.',
        };
      case WeatherEnum.RAINY:
        return {
          title: 'Rain Alert!',
          message: "Expect showers today. Don't forget your umbrella!",
        };
      case WeatherEnum.SNOWY:
        return {
          title: 'Snowy Weather',
          message: 'Bundle up and wear shoes with grip!',
        };
      case WeatherEnum.RAIN_THUNDER:
        return {
          title: 'Thunderstorm Warning!',
          message: 'Heavy rain and thunder expected. Be safe!',
        };
      default:
        return {
          title: 'Weather Update',
          message: 'Stay tuned for more updates.',
        };
    }
  }
};

export default getNotificationContent;
