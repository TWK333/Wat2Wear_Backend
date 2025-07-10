import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNotEmpty } from 'class-validator';

export class CreateOutfitScheduleDto {
  @ApiProperty({ required: true, type: Date })
  @IsNotEmpty()
  @IsDate()
  scheduleDate: Date;
}
