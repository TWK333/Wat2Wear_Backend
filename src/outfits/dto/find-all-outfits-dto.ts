import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';

export class OutfitsSearchQueryDto {
  @ApiProperty({ required: false, type: 'boolean' })
  @IsBoolean({ message: 'isFavourite must be a boolean' })
  @ParseBoolean()
  isFavourite: boolean;
}

export class FindAllOutfitsDto {
  @ApiProperty({ required: false, type: OutfitsSearchQueryDto })
  @IsOptional()
  search?: OutfitsSearchQueryDto;
}
