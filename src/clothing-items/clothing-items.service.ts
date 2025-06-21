import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto';
import { ClothingItem } from './entities/clothing-item.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UploadService } from '../upload/upload.service';
import { VisionService } from '../vision/vision.service';
import { BackgroundRemovalService } from '../background_removal/background_removal.service';

@Injectable()
export class ClothingItemsService {
  constructor(
    @InjectRepository(ClothingItem)
    private readonly clothingItemRepository: Repository<ClothingItem>,
    private readonly backgroundRemovalService: BackgroundRemovalService,
    private readonly visionService: VisionService,
    private readonly uploadService: UploadService,
  ) {}

  async create(image: Express.Multer.File[], userId: number) {
    const removedBackgroundImages =
      await this.backgroundRemovalService.removeImageBackground(image);

    if (!removedBackgroundImages || removedBackgroundImages.length === 0) {
      throw new UnprocessableEntityException('Background removal failed');
    }

    const uploadedImage = await this.uploadService.uploadImage(
      removedBackgroundImages ?? image,
      ClothingItem.path_name,
    );

    if (!uploadedImage || uploadedImage.length === 0) {
      throw new UnprocessableEntityException('Image upload failed');
    }

    const imageRecognition = await this.visionService.imageRecognition(
      removedBackgroundImages ?? image,
    );

    if (!imageRecognition || imageRecognition.length === 0) {
      throw new UnprocessableEntityException('Image recognition failed');
    }

    return await this.clothingItemRepository.manager.transaction(
      async (entityManager) => {
        const clothingItems: ClothingItem[] = [];

        for (let index = 0; index < imageRecognition.length; index++) {
          const clothingItem = entityManager.create(ClothingItem, {
            type: imageRecognition[index].object,
            details: { label: imageRecognition[index].label },
            color: imageRecognition[index].color,
            imagePath: uploadedImage[index].filePath,
            imageFileId: uploadedImage[index].fileId,
            user: { id: userId },
          });

          clothingItems.push(clothingItem);
        }

        return await entityManager.save(clothingItems);
      },
    );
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
