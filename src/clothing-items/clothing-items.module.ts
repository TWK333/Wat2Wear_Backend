import { Module } from '@nestjs/common';
import { ClothingItemsService } from './clothing-items.service';
import { ClothingItemsController } from './clothing-items.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClothingItem } from './entities/clothing-item.entity';
import { BackgroundRemovalModule } from '../background_removal/background_removal.module';
import { VisionModule } from '../vision/vision.module';
import { UploadModule } from '../upload/upload.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ClothingItem]),
    UploadModule,
    VisionModule,
    BackgroundRemovalModule,
  ],
  controllers: [ClothingItemsController],
  providers: [ClothingItemsService],
  exports: [ClothingItemsService],
})
export class ClothingItemsModule {}
