import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
  Req,
} from '@nestjs/common';
import { ClothingItemsService } from './clothing-items.service';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CreateImageFilesValidationPipe } from './pipes/create-image-files-validation.pipe';
import { successResponse } from '../helper/response';

@Controller('clothing-items')
export class ClothingItemsController {
  constructor(private readonly clothingItemsService: ClothingItemsService) {}

  @Post()
  @UseInterceptors(FilesInterceptor('image'))
  async create(
    @UploadedFiles(CreateImageFilesValidationPipe)
    image: Express.Multer.File[],
    @Req() req,
  ) {
    return successResponse(
      this.clothingItemsService.create(
        image,
        +req['userId'] ? +req['userId'] : 1,
      ),
      'Clothing item created successfully',
    );
  }

  @Get()
  findAll() {
    return successResponse(
      this.clothingItemsService.findAll(),
      'Clothing items retrieved successfully',
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return successResponse(
      this.clothingItemsService.findOne(+id),
      'Clothing item retrieved successfully',
    );
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateClothingItemDto: UpdateClothingItemDto,
  ) {
    return successResponse(
      this.clothingItemsService.update(+id, updateClothingItemDto),
      'Clothing item updated successfully',
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return successResponse(
      this.clothingItemsService.remove(+id),
      'Clothing item removed successfully',
    );
  }
}
