import { PartialType } from '@nestjs/mapped-types';
import { CreateOutfitScheduleDto } from './create-outfit-schedule.dto';

export class UpdateOutfitScheduleDto extends PartialType(CreateOutfitScheduleDto) {}
