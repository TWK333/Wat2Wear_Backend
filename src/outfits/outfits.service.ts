import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOutfitDto } from './dto/create-outfit.dto';
import { UpdateOutfitDto } from './dto/update-outfit.dto';
import { Equal, Repository } from 'typeorm';
import { Outfit } from './entities/outfit.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UploadService } from '../upload/upload.service';
import { ClothingItemsService } from '../clothing-items/clothing-items.service';
import { FindAllOutfitsDto } from './dto/find-all-outfits-dto';

@Injectable()
export class OutfitsService {
  constructor(
    @InjectRepository(Outfit)
    private readonly outfitsRepository: Repository<Outfit>,
    private readonly uploadService: UploadService,
    private readonly clothingItemService: ClothingItemsService,
  ) {}

  async create(
    userId: number,
    createOutfitDto: CreateOutfitDto,
    image: Express.Multer.File,
  ) {
    const uploadedImage = await this.uploadService.uploadImage(
      [image],
      Outfit.path_name,
    );

    const clothingItems = await this.clothingItemService.findByIdsOrFail(
      createOutfitDto.clothingItemIds,
    );

    const outfit = this.outfitsRepository.create({
      imageFileId: uploadedImage[0].imageFileId,
      imageUrl: uploadedImage[0].imageUrl,
      clothingItems: clothingItems,
      user: { id: userId },
    });
    return await this.outfitsRepository.save(outfit);
  }

  async findAll(id: number, query?: FindAllOutfitsDto) {
    const queries: any = {};
    const isFavourite = query?.isFavourite;

    if (isFavourite) {
      queries['isFavourite'] = Equal(isFavourite);
    }

    const queryBuilder = this.outfitsRepository
      .createQueryBuilder('outfit')
      .leftJoinAndSelect('outfit.user', 'user')
      .leftJoinAndSelect('outfit.clothingItems', 'clothingItems')
      .where('outfit.user_id = :userId', {
        userId: id,
      });

    // Apply additional queries if they exist
    if (Object.keys(queries).length > 0) {
      queryBuilder.andWhere(queries);
    }

    return queryBuilder.getMany();
  }

  findOne(id: number) {
    return this.outfitsRepository.findOne({
      where: {
        id: Equal(id),
      },
    });
  }

  async findOneOrFail(id: number) {
    return this.findOne(id).then((result) => {
      if (!result) {
        throw new NotFoundException('Outfit Not Found');
      }
      return result;
    });
  }

  async update(id: number, updateOutfitDto: UpdateOutfitDto) {
    const outfit = await this.findOneOrFail(id);

    return await this.outfitsRepository.update(id, {
      isFavourite: updateOutfitDto.isFavourite,
    });
  }

  async remove(id: number) {
    this.outfitsRepository.manager.transaction(async (entityManager) => {
      const outfit = await this.findOneOrFail(id);

      await this.uploadService.deleteImage(outfit.imageFileId);

      return await entityManager.softDelete(Outfit, id);
    });
  }

  async getTotals(userId: number) {
    const totalOutfits = await this.outfitsRepository.count({
      where: { user: { id: Equal(userId) } },
    });

    const totalFavouriteOutfits = await this.outfitsRepository.count({
      where: { user: { id: Equal(userId) }, isFavourite: Equal(true) },
    });

    return {
      totalOutfits,
      totalFavouriteOutfits,
    };
  }
}
