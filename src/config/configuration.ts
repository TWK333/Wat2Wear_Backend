import 'dotenv/config';

export default () => ({
  OpenMeteo: {
    apiUrl: 'https://api.open-meteo.com/v1/forecast',
  },
  // ImageKit: {
  //   publicKey: process.env.IMAGEKIT_API_KEY,
  //   apiSecret: process.env.IMAGEKIT_API_SECRET,
  //   endPoint: process.env.IMAGEKIT_URL_ENDPOINT,
  // },
  Cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  Auth: {
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiration: process.env.JWT_EXPIRES_IN || '1d',
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
    jwtRefreshExpiration: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  },
});
