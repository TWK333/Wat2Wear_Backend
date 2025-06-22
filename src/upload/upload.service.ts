import { Inject, Injectable } from '@nestjs/common';
// import ImageKit from 'imagekit';
import sharp from 'sharp';
import { handleErrorResponse } from '../helper/errorResponse';
import { v2 as Cloudinary, UploadApiResponse } from 'cloudinary';
import { Readable } from 'stream';
@Injectable()
export class UploadService {
  constructor(
    // @Inject('IMAGEKIT') private readonly imageKit: ImageKit,
    @Inject('CLOUDINARY') private readonly cloudinary: typeof Cloudinary,
  ) {}

  // async uploadImage(
  //   file: Express.Multer.File[],
  //   folder?: string,
  // ): Promise<any> {
  //   try {
  //     return await Promise.all(
  //       file.map(async (f) => {
  //         const webpImage = await this.convertAndCompressImageToWebp({
  //           buffer: f.buffer,
  //           mimeType: f.mimetype,
  //           originalName: f.originalname,
  //         });

  //         const result = await this.imageKit.upload({
  //           folder: folder,
  //           file: webpImage.buffer,
  //           fileName: webpImage.originalName,
  //         });

  //         return {
  //           fileId: result.fileId,
  //           filePath: result.filePath,
  //         };
  //       }),
  //     );
  //   } catch (error) {
  //     return handleErrorResponse(error);
  //   }
  // }

  // async replaceImage(
  //   fileId: string,
  //   newFile: Express.Multer.File,
  //   folder?: string,
  // ): Promise<any> {
  //   try {
  //     await this.deleteImage(fileId);
  //     return await this.uploadImage([newFile], folder);
  //   } catch (error) {
  //     return handleErrorResponse(error);
  //   }
  // }

  // async deleteImage(fileId: string): Promise<any> {
  //   try {
  //     const fileDetails = await this.imageKit.getFileDetails(fileId);

  //     if (fileDetails) {
  //       return await this.imageKit.deleteFile(fileId);
  //     }
  //   } catch (error) {
  //     return handleErrorResponse(error);
  //   }
  // }

  async uploadImage(
    file: Express.Multer.File[],
    folder?: string,
  ): Promise<any> {
    try {
      return await Promise.all(
        file.map(async (f) => {
          const webpImage = await this.convertAndCompressImageToWebp({
            buffer: f.buffer,
            mimeType: f.mimetype,
            originalName: f.originalname,
          });

          const result: UploadApiResponse = await new Promise(
            (resolve, reject) => {
              const uploadStream = this.cloudinary.uploader.upload_stream(
                {
                  folder: 'wat2wear/' + (folder ?? 'default'),
                  public_id: webpImage.originalName.replace('.webp', ''), // Remove file extension for the image name
                },
                (error, result) => {
                  if (error) return reject(error);
                  resolve(result);
                },
              );

              Readable.from(webpImage.buffer).pipe(uploadStream);
            },
          );

          return {
            public_id: result.public_id,
            secure_url: result.secure_url,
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
      const webpImage = await this.convertAndCompressImageToWebp({
        buffer: newFile.buffer,
        mimeType: newFile.mimetype,
        originalName: newFile.originalname,
      });

      const result: UploadApiResponse = await new Promise((resolve, reject) => {
        const uploadStream = this.cloudinary.uploader.upload_stream(
          {
            public_id: fileId,
            folder: 'wat2wear/' + (folder ?? 'default'),
            overwrite: true,
          },
          (error, result) => {
            if (error) reject(error);
            resolve(result);
          },
        );

        Readable.from(webpImage.buffer).pipe(uploadStream);
      });
      return result.public_id;
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  async deleteImage(fileId: string): Promise<any> {
    try {
      const result = await this.cloudinary.uploader.destroy(fileId);
      return result;
    } catch (error) {
      return handleErrorResponse(error);
    }
  }

  private async convertAndCompressImageToWebp(image: {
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
