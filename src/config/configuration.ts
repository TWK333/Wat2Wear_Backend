import 'dotenv/config';

export default () => ({
  OpenMeteo: {
    apiUrl: 'https://api.open-meteo.com/v1/forecast',
  },
  ImageKit: {
    publicKey: process.env.IMAGEKIT_API_KEY,
    apiSecret: process.env.IMAGEKIT_API_SECRET,
    endPoint: process.env.IMAGEKIT_URL_ENDPOINT,
  },
});
