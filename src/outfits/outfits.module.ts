import { Module } from '@nestjs/common';
import { OutfitsService } from './outfits.service';
import { OutfitsController } from './outfits.controller';
import { Outfit } from './entities/outfit.entity';
import { ClothingItem } from '../clothing-items/entities/clothing-item.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadModule } from '../upload/upload.module';
import { ClothingItemsModule } from '../clothing-items/clothing-items.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Outfit, ClothingItem]),
    UploadModule,
    ClothingItemsModule,
  ],
  controllers: [OutfitsController],
  providers: [OutfitsService],
  exports: [OutfitsService],
})
export class OutfitsModule {}
