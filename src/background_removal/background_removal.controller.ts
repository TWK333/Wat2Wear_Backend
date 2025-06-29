import {
  Controller,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { BackgroundRemovalService } from './background_removal.service';
import { FilesInterceptor } from '@nestjs/platform-express';
import { JWTAuthGuard } from '../auth/guard/jwt-auth.guard';

@Controller('background-removal')
@UseGuards(JWTAuthGuard)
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
