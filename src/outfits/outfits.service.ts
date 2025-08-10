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

  async create(createOutfitDto: CreateOutfitDto, image: Express.Multer.File) {
    const uploadedImage = await this.uploadService.uploadImage(
      [image],
      Outfit.path_name,
    );

    const clothingItems = await this.clothingItemService.findByIdsOrFail(
      createOutfitDto.clothingItemIds,
    );

    const outfit = this.outfitsRepository.create({
      imageFileId: uploadedImage.imageFileId,
      imageUrl: uploadedImage.imageUrl,
      clothingItems: clothingItems,
    });
    return await this.outfitsRepository.save(outfit);
  }

  async findAll(id: number, query?: FindAllOutfitsDto) {
    const queries: any = {};

    const searchIsFavourite = query.search?.isFavourite;

    if (searchIsFavourite !== undefined) {
      queries['isFavourite'] = Equal(searchIsFavourite);
    }

    return this.outfitsRepository
      .createQueryBuilder('outfit')
      .leftJoinAndSelect('outfit.user', 'user')
      .leftJoinAndSelect('outfit.clothingItems', 'clothingItems')
      .where('outfit.userId = :userId', {
        userId: id,
      })
      .andWhere(queries)
      .getMany();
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

  async update(
    id: number,
    updateOutfitDto: UpdateOutfitDto,
    image: Express.Multer.File,
  ) {
    const outfit = await this.findOneOrFail(id);

    if (image) {
      const uploadedImage = await this.uploadService.uploadImage(
        [image],
        Outfit.path_name,
      );

      outfit.clothingItems = await this.clothingItemService.findByIdsOrFail(
        updateOutfitDto.clothingItemIds,
      );

      return await this.outfitsRepository.update(id, {
        imageFileId: uploadedImage.imageFileId,
        imageUrl: uploadedImage.imageUrl,
        clothingItems: outfit.clothingItems,
      });
    }
  }

  async remove(id: number) {
    const outfit = await this.findOneOrFail(id);

    return await this.outfitsRepository.softDelete(outfit);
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
