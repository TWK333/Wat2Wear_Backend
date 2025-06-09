import { Module } from '@nestjs/common';
import { OutfitSchedulesService } from './outfit-schedules.service';
import { OutfitSchedulesController } from './outfit-schedules.controller';

@Module({
  controllers: [OutfitSchedulesController],
  providers: [OutfitSchedulesService],
})
export class OutfitSchedulesModule {}
