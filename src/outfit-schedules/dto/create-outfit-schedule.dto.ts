import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, Matches } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateOutfitScheduleDto {
  @ApiProperty({
    required: true,
    type: String,
    example: '2025-06-29',
    description: 'Date in YYYY-MM-DD format',
  })
  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'scheduleDate must be in YYYY-MM-DD format',
  }) // To validate the date format
  @Transform(({ value }) => {
    const date = new Date(value + 'T00:00:00.000Z'); // Convert to UTC time zone since the Date type always includes time
    return date;
  })
  scheduleDate: Date;
}
