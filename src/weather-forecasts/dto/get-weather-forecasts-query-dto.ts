import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class GetWeatherForecastsQueryDto {
  @ApiProperty({ required: true, type: 'number' })
  @IsNumber()
  @Type(() => Number)
  latitude: number;

  @ApiProperty({ required: true, type: 'number' })
  @IsNumber()
  @Type(() => Number)
  longitude: number;
}
