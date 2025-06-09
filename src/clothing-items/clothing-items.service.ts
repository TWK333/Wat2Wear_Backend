import { Injectable } from '@nestjs/common';
import { CreateClothingItemDto } from './dto/create-clothing-item.dto';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto';

@Injectable()
export class ClothingItemsService {
  create(createClothingItemDto: CreateClothingItemDto) {
    return 'This action adds a new clothingItem';
  }

  findAll() {
    return `This action returns all clothingItems`;
  }

  findOne(id: number) {
    return `This action returns a #${id} clothingItem`;
  }

  update(id: number, updateClothingItemDto: UpdateClothingItemDto) {
    return `This action updates a #${id} clothingItem`;
  }

  remove(id: number) {
    return `This action removes a #${id} clothingItem`;
  }
}
