import { Module } from '@nestjs/common';
import { OutfitSchedulesService } from './outfit-schedules.service';
import { OutfitSchedulesController } from './outfit-schedules.controller';
import { OutfitSchedule } from './entities/outfit-schedule.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [TypeOrmModule.forFeature([OutfitSchedule]), NotificationsModule],
  controllers: [OutfitSchedulesController],
  providers: [OutfitSchedulesService],
  exports: [OutfitSchedulesService],
})
export class OutfitSchedulesModule {}
