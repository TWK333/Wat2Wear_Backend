import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsString } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';

export class Details {
  @ApiProperty({ required: false })
  @IsString()
  size?: string;

  @ApiProperty({ required: false })
  @IsString()
  brand?: string;
}

export class FindAllClothingItemDto {
  @ApiProperty({ required: false })
  @IsString()
  name?: string;

  @ApiProperty({ required: false })
  details?: Details;

  @ApiProperty({ required: false })
  @IsBoolean()
  @ParseBoolean()
  isFavorite?: boolean;
}
