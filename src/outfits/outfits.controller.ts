import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  Query,
  UploadedFile,
  Req,
} from '@nestjs/common';
import { OutfitsService } from './outfits.service';
import { CreateOutfitDto } from './dto/create-outfit.dto';
import { UpdateOutfitDto } from './dto/update-outfit.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { successResponse } from '../helper/response';
import { FindAllOutfitsDto } from './dto/find-all-outfits-dto';

@Controller('outfits')
export class OutfitsController {
  constructor(private readonly outfitsService: OutfitsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('image'))
  async create(
    @Query() createOutfitDto: CreateOutfitDto,
    @UploadedFile() image: Express.Multer.File,
  ) {
    return successResponse(
      await this.outfitsService.create(createOutfitDto, image),
      'Outfit created successfully',
    );
  }

  @Get()
  async findAll(@Req() req, @Query() query?: FindAllOutfitsDto) {
    return successResponse(
      await this.outfitsService.findAll(+req.user['userId'], query),
      'Outfits retrieved successfully',
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return successResponse(
      await this.outfitsService.findOne(+id),
      'Outfit retrieved successfully',
    );
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @UploadedFile() image: Express.Multer.File,
    @Body() updateOutfitDto: UpdateOutfitDto,
  ) {
    return successResponse(
      await this.outfitsService.update(+id, updateOutfitDto, image),
      'Outfit updated successfully',
    );
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return successResponse(
      await this.outfitsService.remove(+id),
      'Outfit removed successfully',
    );
  }
}
