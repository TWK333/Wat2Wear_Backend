import 'dotenv/config';

export default () => ({
  node_env: process.env.NODE_ENV || 'production',
  port: parseInt(process.env.PORT, 10) || 3000,
  appUrl: process.env.APP_URL,
  pythonServiceUrl: process.env.PYTHON_MICRO_SERVICE_URL,
  appDeepLink: process.env.APP_DEEP_LINK,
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
    jwtResetSecret: process.env.JWT_RESET_SECRET,
    jwtResetExpiration: process.env.JWT_RESET_EXPIRES_IN || '15m',
  },
  Google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackUrl: process.env.GOOGLE_CALLBACK_URL,
  },
  Facebook: {
    appId: process.env.FACEBOOK_APP_ID,
    appSecret: process.env.FACEBOOK_APP_SECRET,
    callbackUrl: process.env.FACEBOOK_CALLBACK_URL,
  },
  Mail: {
    host: process.env.MAIL_HOST,
    port: parseInt(process.env.MAIL_PORT, 10) || 587,
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
    from: process.env.MAIL_FROM,
  },
  OneSignal: {
    appId: process.env.ONESIGNAL_APP_ID,
    apiKey: process.env.ONESIGNAL_API_KEY,
  },
});
