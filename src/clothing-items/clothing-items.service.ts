import { Injectable } from '@nestjs/common';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto';

@Injectable()
export class ClothingItemsService {
  async create(image: Express.Multer.File[]) {
    
    // return 'This action adds a new clothingItem';
  }

  async findAll() {
    return `This action returns all clothingItems`;
  }

  async findOne(id: number) {
    return `This action returns a #${id} clothingItem`;
  }

  async update(id: number, updateClothingItemDto: UpdateClothingItemDto) {
    return `This action updates a #${id} clothingItem`;
  }

  async remove(id: number) {
    return `This action removes a #${id} clothingItem`;
  }
}
