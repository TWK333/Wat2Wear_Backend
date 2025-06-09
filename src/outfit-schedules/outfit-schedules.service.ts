import { Injectable } from '@nestjs/common';
import { CreateOutfitScheduleDto } from './dto/create-outfit-schedule.dto';
import { UpdateOutfitScheduleDto } from './dto/update-outfit-schedule.dto';

@Injectable()
export class OutfitSchedulesService {
  create(createOutfitScheduleDto: CreateOutfitScheduleDto) {
    return 'This action adds a new outfitSchedule';
  }

  findAll() {
    return `This action returns all outfitSchedules`;
  }

  findOne(id: number) {
    return `This action returns a #${id} outfitSchedule`;
  }

  update(id: number, updateOutfitScheduleDto: UpdateOutfitScheduleDto) {
    return `This action updates a #${id} outfitSchedule`;
  }

  remove(id: number) {
    return `This action removes a #${id} outfitSchedule`;
  }
}
