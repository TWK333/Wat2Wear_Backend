import { Module } from '@nestjs/common';
import { ClothingItemsService } from './clothing-items.service';
import { ClothingItemsController } from './clothing-items.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClothingItem } from './entities/clothing-item.entity';
import { UploadModule } from 'src/upload/upload.module';

@Module({
  imports: [TypeOrmModule.forFeature([ClothingItem]), UploadModule],
  controllers: [ClothingItemsController],
  providers: [ClothingItemsService],
  exports: [ClothingItemsService],
})
export class ClothingItemsModule {}
