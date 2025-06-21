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
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { UploadModule } from './upload/upload.module';
import databaseConfig from './config/database.config';
import { VisionModule } from './vision/vision.module';
import { BackgroundRemovalModule } from './background_removal/background_removal.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // This makes the config available globally
      load: [configuration],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (): TypeOrmModuleOptions => ({
        ...databaseConfig,
        synchronize: false,
        autoLoadEntities: true,
      }),
    }),
    UsersModule,
    AuthModule,
    OutfitsModule,
    ClothingItemsModule,
    UserSettingsModule,
    OutfitSchedulesModule,
    NotificationsModule,
    WeatherForecastsModule,
    UploadModule,
    VisionModule,
    BackgroundRemovalModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
