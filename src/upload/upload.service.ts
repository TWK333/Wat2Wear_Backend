import { Inject, Injectable } from '@nestjs/common';
import ImageKit from 'imagekit';
import sharp from 'sharp';
import { BackgroundRemovalService } from 'src/background_removal/background_removal.service';
import { handleErrorResponse } from 'src/helper/errorResponse';

@Injectable()
export class UploadService {
  constructor(
    @Inject('IMAGEKIT') private readonly imageKit: ImageKit,
    private readonly backgroundRemovalService: BackgroundRemovalService,
  ) {}

  async uploadImage(
    images: Express.Multer.File[],
    folder?: string,
  ): Promise<any> {
    try {
      const files =
        (await this.backgroundRemovalService.removeImageBackground(images)) ??
        images;
      return await Promise.all(
        files.map(async (f) => {
          const webpImage = await this.convertAndCompressImageToWebp({
            buffer: f.buffer,
            mimeType: f.mimetype,
            originalName: f.originalname,
          });

          const result = await this.imageKit.upload({
            folder: folder,
            file: webpImage.buffer,
            fileName: webpImage.originalName,
          });

          return {
            fileId: result.fileId,
            filePath: result.filePath,
          };
        }),
      );
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  async replaceImage(
    fileId: string,
    newFile: Express.Multer.File,
    folder?: string,
  ): Promise<any> {
    try {
      await this.deleteImage(fileId);
      return await this.uploadImage([newFile], folder);
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  async deleteImage(fileId: string): Promise<any> {
    try {
      const fileDetails = await this.imageKit.getFileDetails(fileId);

      if (fileDetails) {
        return await this.imageKit.deleteFile(fileId);
      }
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  async convertAndCompressImageToWebp(image: {
    buffer: Buffer;
    mimeType: string;
    originalName: string;
  }) {
    try {
      const webpBuffer = await sharp(image.buffer)
        .resize(1000)
        .webp({ effort: 6 })
        .toBuffer();

      return {
        buffer: webpBuffer,
        mimeType: 'image/webp',
        originalName: image.originalName.replace(/\.[^/.]+$/, '.webp'),
      };
    } catch (error) {
      console.error('Error converting and compressing image:', error);
      return handleErrorResponse(error);
    }
  }
}
