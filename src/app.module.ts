import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { OutfitsModule } from './outfits/outfits.module';
import { ClothingItemsModule } from './clothing_items/clothing_items.module';
import { UserSettingsModule } from './user_settings/user_settings.module';
import { UserSettingsModule } from './user-settings/user-settings.module';
import { ClothingItemsModule } from './clothing-items/clothing-items.module';
import { OutfitSchedulesModule } from './outfit-schedules/outfit-schedules.module';
import { NotificationsModule } from './notifications/notifications.module';
import { WeatherForecastsModule } from './weather-forecasts/weather-forecasts.module';

@Module({
  imports: [UsersModule, AuthModule, OutfitsModule, ClothingItemsModule, UserSettingsModule, OutfitSchedulesModule, NotificationsModule, WeatherForecastsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
