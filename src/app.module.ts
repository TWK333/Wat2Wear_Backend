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
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './config/configuration';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { UploadModule } from './upload/upload.module';
import databaseConfig from './config/database.config';
import productionDatabaseConfig from './config/production-database.config';
import { VisionModule } from './vision/vision.module';
import { BackgroundRemovalModule } from './background_removal/background_removal.module';
import { MailModule } from './mail/mail.module';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { MailerModule } from '@nestjs-modules/mailer';
import { SuccessResponseInterceptor } from './interceptors/success-response.interceptor';
import { ScheduleModule } from '@nestjs/schedule';
import { EnumsModule } from './enums/enums.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // This makes the config available globally
      load: [configuration],
    }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService): TypeOrmModuleOptions => {
        // const isProduction = configService.get('node_env') === 'production';
        // const baseConfig = isProduction
        //   ? productionDatabaseConfig
        //   : databaseConfig;

        return {
          // ...baseConfig,
          ...databaseConfig,
          synchronize: false,
          autoLoadEntities: true,
        };
      },
    }),
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        transport: {
          host: configService.get<string>('Mail.host'),
          port: configService.get<number>('Mail.port'),
          auth: {
            user: configService.get<string>('Mail.user'),
            pass: configService.get<string>('Mail.pass'),
          },
        },
        defaults: {
          from: configService.get<string>('Mail.from'),
        },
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
    MailModule,
    EnumsModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: SuccessResponseInterceptor,
    },
    AppService,
  ],
})
export class AppModule {}
