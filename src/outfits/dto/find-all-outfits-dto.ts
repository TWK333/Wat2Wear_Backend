import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';
import { ParseBoolean } from '../../config/decorator/ParseBoolean';

export class OutfitsSearchQueryDto {
  @ApiProperty({ required: false, type: 'boolean' })
  @IsBoolean({ message: 'isFavourite must be a boolean' })
  @ParseBoolean()
  isFavourite: boolean;
}

export class FindAllOutfitsDto {
  @ApiProperty({ required: false, type: OutfitsSearchQueryDto })
  search?: OutfitsSearchQueryDto;
}
