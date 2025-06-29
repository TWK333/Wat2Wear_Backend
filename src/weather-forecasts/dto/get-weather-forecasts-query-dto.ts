import { ApiProperty } from '@nestjs/swagger';
import { IsLatitude, IsLongitude } from 'class-validator';

export class GetWeatherForecastsQueryDto {
  @ApiProperty({ required: true, type: 'number' })
  @IsLatitude({ message: 'latitude must be a valid latitude' })
  latitude: number;

  @ApiProperty({ required: true, type: 'number' })
  @IsLongitude({ message: 'longitude must be a valid longitude' })
  longitude: number;
}
