import { Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { NotificationsController } from './notifications.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Notification } from './entities/notification.entity';
import { ConfigService } from '@nestjs/config';
import { createConfiguration, DefaultApi } from '@onesignal/node-onesignal';
@Module({
  imports: [TypeOrmModule.forFeature([Notification])],
  controllers: [NotificationsController],
  providers: [
    {
      provide: 'ONESIGNAL',
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const configuration = createConfiguration({
          restApiKey: configService.get<string>('OneSignal.apiKey'),
        });
        return new DefaultApi(configuration);
      },
    },
    NotificationsService,
  ],
  exports: [NotificationsService],
})
export class NotificationsModule {}
