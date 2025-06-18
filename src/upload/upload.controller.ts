import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFiles,
  Param,
  UploadedFile,
  Put,
  Query,
  Delete,
} from '@nestjs/common';
import { UploadService } from './upload.service';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { CreateImageFilesValidationPipe } from './pipes/create-image-files-validation.pipe';
import { UpdateImageFilesValidationPipe } from './pipes/update-image-files-validation.pipe';
import { successResponse } from 'src/helper/response';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post()
  @UseInterceptors(FilesInterceptor('image'))
  async uploadImage(
    @UploadedFiles(CreateImageFilesValidationPipe)
    image: Express.Multer.File[],
  ) {
    return successResponse(
      await this.uploadService.uploadImage(image),
      'Image(s) uploaded successfully',
    );
  }

  @Put('replace/:fileId')
  @UseInterceptors(FileInterceptor('image'))
  async replaceImage(
    @UploadedFile(UpdateImageFilesValidationPipe)
    image: Express.Multer.File,
    @Param('fileId') fileId: string,
  ) {
    return successResponse(
      await this.uploadService.replaceImage(fileId, image),
      'Image replaced successfully',
    );
  }

  @Delete('delete/:fileId')
  async deleteImage(@Param('fileId') fileId: string) {
    return successResponse(
      await this.uploadService.deleteImage(fileId),
      'Image deleted successfully',
    );
  }
}
