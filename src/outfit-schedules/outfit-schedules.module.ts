import { Module } from '@nestjs/common';
import { OutfitSchedulesService } from './outfit-schedules.service';
import { OutfitSchedulesController } from './outfit-schedules.controller';
import { OutfitSchedule } from './entities/outfit-schedule.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([OutfitSchedule])],
  controllers: [OutfitSchedulesController],
  providers: [OutfitSchedulesService],
  exports: [OutfitSchedulesService],
})
export class OutfitSchedulesModule {}
