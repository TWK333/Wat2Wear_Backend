import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto';
import { ClothingItem } from './entities/clothing-item.entity';
import { Equal, ILike, In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UploadService } from '../upload/upload.service';
import { VisionService } from '../vision/vision.service';
import { BackgroundRemovalService } from '../background_removal/background_removal.service';
import { FindAllClothingItemDto } from './dto/find-all-clothing-item.dto';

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
    return await this.clothingItemRepository.manager.transaction(
      async (entityManager) => {
        const removedBackgroundImages =
          (await this.backgroundRemovalService.removeImageBackground(image)) ??
          image;

        const uploadedImage = await this.uploadService.uploadImage(
          removedBackgroundImages,
          ClothingItem.path_name,
        );

        const imageRecognition = await this.visionService.imageRecognition(
          removedBackgroundImages,
        );

        const clothingItems: ClothingItem[] = [];

        for (let index = 0; index < imageRecognition.length; index++) {
          const clothingItem = entityManager.create(ClothingItem, {
            type: imageRecognition[index].object,
            details: { label: imageRecognition[index].label },
            color: imageRecognition[index].color,
            imageUrl: uploadedImage[index].imageUrl,
            imageFileId: uploadedImage[index].imageFileId,
            user: { id: userId },
          });

          clothingItems.push(clothingItem);
        }

        return await entityManager.save(clothingItems);
      },
    );
  }

  async findAll(id: number, query?: FindAllClothingItemDto) {
    const queries: any = {};
    const searchName = query?.search?.name || '';
    const searchBrand = query?.search?.details?.brand || '';
    const searchSize = query?.search?.details?.size || '';

    if (searchName) {
      queries['name'] = ILike('%' + searchName + '%');
    }

    if (searchBrand) {
      queries['details']['brand'] = ILike('%' + searchBrand + '%');
    }

    if (searchSize) {
      queries['details']['brand'] = ILike('%' + searchSize + '%');
    }

    // OR operator queries
    const isolatedQueries = Object.keys(queries).map((key) => {
      return { key: queries[key] };
    });

    return this.clothingItemRepository
      .createQueryBuilder('clothing_item')
      .leftJoinAndSelect('clothing_item.outfits', 'outfits')
      .where('clothing_item.userId = :userId', {
        userId: id,
      })
      .andWhere(isolatedQueries)
      .getMany();
  }

  findOne(id: number) {
    return this.clothingItemRepository.findOne({
      where: { id: Equal(id) },
    });
  }

  findOneOrFail(id: number) {
    return this.findOne(id).then((result) => {
      if (!result) {
        throw new NotFoundException('Clothing Item Not Found');
      }
      return result;
    });
  }

  findByIds(id: number[]) {
    return this.clothingItemRepository.findBy({
      id: In(id),
    });
  }

  findByIdsOrFail(id: number[]) {
    const result = this.findByIds(id);
    if (!result) {
      throw new NotFoundException('Clothing Items Not Found');
    }
    return result;
  }

  async update(
    id: number,
    newImage?: Express.Multer.File,
    updateClothingItemDto?: UpdateClothingItemDto,
  ) {
    const clothingItem = await this.findOneOrFail(id);

    if (newImage) {
      const removedBackgroundImages =
        (
          await this.backgroundRemovalService.removeImageBackground([newImage])
        )[0] ?? newImage;

      const uploadedImage = await this.uploadService.replaceImage(
        clothingItem.imageFileId,
        removedBackgroundImages,
        ClothingItem.path_name,
      );

      const imageRecognition = await this.visionService.imageRecognition([
        removedBackgroundImages,
      ]);

      return await this.clothingItemRepository.update(id, {
        imageFileId: uploadedImage.ImageFileId,
        imageUrl: uploadedImage.imageUrl,
        type: imageRecognition[0].object,
        color: imageRecognition[0].color,
        details: {
          label: imageRecognition[0].label,
          ...clothingItem.details,
        },
      });
    }

    return await this.clothingItemRepository.update(id, {
      name: updateClothingItemDto.name ?? clothingItem.name,
      details: updateClothingItemDto?.details
        ? { ...clothingItem.details, ...updateClothingItemDto.details }
        : clothingItem.details,
      isFavorite: updateClothingItemDto.isFavorite ?? clothingItem.isFavorite,
    });
  }

  async remove(id: number) {
    this.clothingItemRepository.manager.transaction(async (entityManager) => {
      const clothingItem = await this.findOneOrFail(id);

      await this.uploadService.deleteImage(clothingItem.imageFileId);

      return await entityManager.softDelete(ClothingItem, id);
    });
  }
}
