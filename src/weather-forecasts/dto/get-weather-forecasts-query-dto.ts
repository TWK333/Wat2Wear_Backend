import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsLatitude, IsLongitude } from 'class-validator';

export class GetWeatherForecastsQueryDto {
  @ApiProperty({ required: true, type: 'number' })
  @Type(() => Number)
  @IsLatitude({ message: 'latitude must be a valid latitude' })
  latitude: number;

  @ApiProperty({ required: true, type: 'number' })
  @Type(() => Number)
  @IsLongitude({ message: 'longitude must be a valid longitude' })
  longitude: number;
}
