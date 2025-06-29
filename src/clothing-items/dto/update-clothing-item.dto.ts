import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsString } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';

export class Details {
  @ApiProperty({ required: false })
  @IsString({ message: 'Size must be a string' })
  size?: string;

  @ApiProperty({ required: false })
  @IsString({ message: 'Brand must be a string' })
  brand?: string;
}

export class UpdateClothingItemDto {
  @ApiProperty({ required: false })
  @IsString({ message: 'Name must be a string' })
  name?: string;

  @ApiProperty({ required: false })
  @IsEnum(Details, { message: 'Details must be a valid Details object' })
  details?: Details;

  @ApiProperty({ required: false })
  @IsBoolean({ message: 'isFavorite must be a boolean' })
  @ParseBoolean()
  isFavorite?: boolean;
}
