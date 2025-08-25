import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto';
import { ClothingItem } from './entities/clothing-item.entity';
import { Equal, ILike, In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UploadService } from '../upload/upload.service';
import { VisionService } from '../vision/vision.service';
import { BackgroundRemovalService } from '../background_removal/background_removal.service';
import { FindAllClothingItemDto } from './dto/find-all-clothing-item.dto';
import { handleErrorResponse } from '../helper/errorResponse';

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
    try {
      return await this.clothingItemRepository.manager.transaction(
        async (entityManager) => {
          const removedBackgroundImages =
            (await this.backgroundRemovalService.removeImageBackground(
              image,
            )) ?? image;

          const imageRecognition = await this.visionService.imageRecognition(
            removedBackgroundImages,
          );

          const uploadedImage = await this.uploadService.uploadImage(
            removedBackgroundImages,
            ClothingItem.path_name,
          );

          const clothingItems: ClothingItem[] = [];

          for (let index = 0; index < image.length; index++) {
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
    } catch (error) {
      handleErrorResponse(error);
    }
  }

  async findAll(id: number, query?: FindAllClothingItemDto) {
    const queries: any = {};
    const isFavourite = query?.isFavourite;
    const searchName = query?.search?.name || '';
    const searchBrand = query?.search?.details?.brand || '';
    const searchSize = query?.search?.details?.size || '';

    if (isFavourite) {
      queries['isFavourite'] = Equal(isFavourite);
    }

    if (searchName) {
      queries['name'] = ILike('%' + searchName + '%');
    }

    if (searchBrand) {
      queries['details']['brand'] = ILike('%' + searchBrand + '%');
    }

    if (searchSize) {
      queries['details']['brand'] = ILike('%' + searchSize + '%');
    }

    const queryBuilder = this.clothingItemRepository
      .createQueryBuilder('clothing_item')
      .leftJoinAndSelect('clothing_item.outfits', 'outfits')
      .where('clothing_item.user_id = :userId', {
        userId: id,
      });

    // Apply additional queries if they exist
    if (Object.keys(queries).length > 0) {
      queryBuilder.andWhere(queries);
    }

    return queryBuilder.getMany();
  }

  findOne(id: number) {
    return this.clothingItemRepository.findOne({
      where: { id: Equal(id) },
    });
  }

  async findOneOrFail(id: number) {
    return this.findOne(id).then((result) => {
      if (!result) {
        throw new NotFoundException(`Clothing Item with id ${id} Not Found`);
      }
      return result;
    });
  }

  findByIds(id: number[]) {
    return this.clothingItemRepository.findBy({
      id: In(id),
    });
  }

  async findByIdsOrFail(id: number[]) {
    return this.findByIds(id).then((result) => {
      if (!result || result.length === 0) {
        throw new NotFoundException('Clothing Items Not Found');
      }
      return result;
    });
  }

  async update(
    id: number,
    newImage?: Express.Multer.File,
    updateClothingItemDto?: UpdateClothingItemDto,
  ) {
    if (!newImage && !updateClothingItemDto) {
      throw new BadRequestException('No data provided for update');
    }

    const clothingItem = await this.findOneOrFail(id);

    if (newImage) {
      return await this.handleImageUpload(clothingItem, newImage);
    }

    const updatedClothingItemData: Partial<ClothingItem> = {
      name: updateClothingItemDto?.name ?? clothingItem.name,
      details: updateClothingItemDto?.details
        ? { ...clothingItem.details, ...updateClothingItemDto.details }
        : clothingItem.details,
      isFavourite:
        updateClothingItemDto?.isFavourite ?? clothingItem.isFavourite,
    };

    return await this.clothingItemRepository.update(
      id,
      updatedClothingItemData,
    );
  }

  async remove(id: number) {
    this.clothingItemRepository.manager.transaction(async (entityManager) => {
      const clothingItem = await this.findOneOrFail(id);

      await this.uploadService.deleteImage(clothingItem.imageFileId);

      return await entityManager.softDelete(ClothingItem, id);
    });
  }

  async handleImageUpload(
    clothingItem: ClothingItem,
    newImage: Express.Multer.File,
  ) {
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

    const updatedClothingItemData: Partial<ClothingItem> = {
      imageFileId: uploadedImage.ImageFileId,
      imageUrl: uploadedImage.imageUrl,
      type: imageRecognition[0].object,
      color: imageRecognition[0].color,
      details: {
        label: imageRecognition[0].label,
        ...clothingItem.details,
      },
    };

    return await this.clothingItemRepository.update(
      clothingItem.id,
      updatedClothingItemData,
    );
  }

  async getTotals(userId: number) {
    const totalClothingItems = await this.clothingItemRepository.count({
      where: { user: { id: Equal(userId) } },
    });

    const totalFavouriteItems = await this.clothingItemRepository.count({
      where: { user: { id: Equal(userId) }, isFavourite: Equal(true) },
    });

    return {
      totalClothingItems,
      totalFavouriteItems,
    };
  }
}
