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
  UploadedFile,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ClothingItemsService } from './clothing-items.service';
import { UpdateClothingItemDto } from './dto/update-clothing-item.dto';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { successResponse } from '../helper/response';
import { FindAllClothingItemDto } from './dto/find-all-clothing-item.dto';
import { JWTAuthGuard } from '../auth/guard/jwt-auth.guard';
import { CreateImageFilesValidationPipe } from '../pipes/create-image-files-validation.pipe';
import { UpdateImageFilesValidationPipe } from '../pipes/update-image-files-validation.pipe';

@Controller('clothing-items')
@UseGuards(JWTAuthGuard)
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
      await this.clothingItemsService.create(image, +req.user['userId']),
      'Clothing item created successfully',
    );
  }

  @Get()
  async findAll(@Req() req, @Query() query: FindAllClothingItemDto) {
    return successResponse(
      await this.clothingItemsService.findAll(+req.user['userId'], query),
      'Clothing items retrieved successfully',
    );
  }

  @Get('totals')
  async getTotals(@Req() req) {
    return successResponse(
      await this.clothingItemsService.getTotals(+req.user['userId']),
      'Clothing items totals retrieved successfully',
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return successResponse(
      await this.clothingItemsService.findOneOrFail(+id),
      'Clothing item retrieved successfully',
    );
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('image'))
  async update(
    @Param('id') id: string,
    @UploadedFile(UpdateImageFilesValidationPipe)
    image?: Express.Multer.File,
    @Body() updateClothingItemDto?: UpdateClothingItemDto,
  ) {
    return successResponse(
      await this.clothingItemsService.update(+id, image, updateClothingItemDto),
      'Clothing item updated successfully',
    );
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return successResponse(
      await this.clothingItemsService.remove(+id),
      'Clothing item removed successfully',
    );
  }
}
