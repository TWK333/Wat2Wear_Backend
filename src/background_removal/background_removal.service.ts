import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import FormData from 'form-data';
import { handleErrorResponse } from 'src/helper/errorResponse';
// import * as fs from 'fs';

@Injectable()
export class BackgroundRemovalService {
  private readonly pythonServiceUrl = 'http://localhost:5000/remove-bg';

  constructor(private readonly httpService: HttpService) {}

  async removeImageBackground(files: Express.Multer.File[]) {
    try {
      return await Promise.all(
        files.map(async (file) => {
          const form = new FormData();
          form.append('file', file.buffer, {
            filename: file.originalname,
            contentType: file.mimetype,
          });

          const response = await firstValueFrom(
            this.httpService.post(this.pythonServiceUrl, form, {
              headers: form.getHeaders(),
              responseType: 'arraybuffer', // for Buffer
            }),
          );

          // For Testing Purposes
          // fs.writeFileSync(
          //   `src/background_removal/image/${file.originalname}`, // Save the file locally if needed
          //   Buffer.from(response.data),
          // );

          return {
            ...file,
            buffer: Buffer.from(response.data),
            mimetype: 'image/png',
          };
        }),
      );
    } catch (error) {
      handleErrorResponse(error);
    }
  }
}
