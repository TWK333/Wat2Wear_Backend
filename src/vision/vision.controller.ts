import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { VisionService } from './vision.service';
import { FilesInterceptor } from '@nestjs/platform-express';
import { successResponse } from '../helper/response';

@Controller('vision')
export class VisionController {
  constructor(private readonly visionService: VisionService) {}

  @Post('detect')
  @UseInterceptors(FilesInterceptor('image'))
  async detectImage(@UploadedFiles() image: Express.Multer.File[]) {
    return successResponse(
      await this.visionService.imageRecognition(image),
      'Image analysis completed successfully',
    );
  }
}
