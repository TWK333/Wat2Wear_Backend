import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { OutfitsModule } from './outfits/outfits.module';
import { UserSettingsModule } from './user-settings/user-settings.module';
import { ClothingItemsModule } from './clothing-items/clothing-items.module';
import { OutfitSchedulesModule } from './outfit-schedules/outfit-schedules.module';
import { NotificationsModule } from './notifications/notifications.module';
import { WeatherForecastsModule } from './weather-forecasts/weather-forecasts.module';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // This makes the config available globally
      load: [configuration],
    }),
    TypeOrmModule.forRootAsync({
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT, 10) || 5432,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      type: 'postgres',
    })
    UsersModule,
    AuthModule,
    OutfitsModule,
    ClothingItemsModule,
    UserSettingsModule,
    OutfitSchedulesModule,
    NotificationsModule,
    WeatherForecastsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
