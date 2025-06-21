import {
  Controller,
  Post,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { BackgroundRemovalService } from './background_removal.service';
import { FilesInterceptor } from '@nestjs/platform-express';

@Controller('background-removal')
export class BackgroundRemovalController {
  constructor(
    private readonly backgroundRemovalService: BackgroundRemovalService,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('image'))
  removeImageBackground(@UploadedFiles() images: Express.Multer.File[]) {
    return this.backgroundRemovalService.removeImageBackground(images);
  }
}
