import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsObject, IsOptional, IsString } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';
import { Type } from 'class-transformer';

export class Details {
  @ApiProperty({ required: false })
  @IsString({ message: 'Size must be a string' })
  @IsOptional()
  size?: string;

  @ApiProperty({ required: false })
  @IsString({ message: 'Brand must be a string' })
  @IsOptional()
  brand?: string;
}

export class UpdateClothingItemDto {
  @ApiProperty({ required: false })
  @IsString({ message: 'Name must be a string' })
  @IsOptional()
  name?: string;

  @ApiProperty({ required: false })
  @IsObject({ message: 'Details must be a valid Details object' })
  @IsOptional()
  @Type(() => Details)
  details?: Details;

  @ApiProperty({ required: false })
  @IsBoolean({ message: 'isFavourite must be a boolean' })
  @IsOptional()
  @ParseBoolean()
  isFavourite?: boolean;
}
