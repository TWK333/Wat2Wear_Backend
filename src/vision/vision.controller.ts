import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFiles,
} from '@nestjs/common';
import { VisionService } from './vision.service';
import { FilesInterceptor } from '@nestjs/platform-express';
import { successResponse } from 'src/helper/response';
import extractVisionData from './helper/extractVisionData';

@Controller('vision')
export class VisionController {
  constructor(private readonly visionService: VisionService) {}

  @Post('detect')
  @UseInterceptors(FilesInterceptor('image'))
  async detectImage(@UploadedFiles() image: Express.Multer.File[]) {
    const detectedObjects =
      await this.visionService.detectObjectsFromBuffer(image);
    const detectedLabels =
      await this.visionService.detectLabelsFromBuffer(image);
    const detectedColors =
      await this.visionService.detectColorsFromBuffer(image);

    return successResponse(
      extractVisionData(detectedObjects, detectedLabels, detectedColors),
      'Image analysis completed successfully',
    );
  }
}
