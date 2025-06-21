import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import FormData from 'form-data';
import { handleErrorResponse } from '../helper/errorResponse';
// import * as fs from 'fs';

@Injectable()
export class BackgroundRemovalService {
  private readonly pythonServiceUrl = 'http://localhost:5000/remove-bg';

  constructor(private readonly httpService: HttpService) {}

  async removeImageBackground(files: Express.Multer.File[]) {
    try {
      return await Promise.all(
        files.map(async (file, index) => {
          const form = new FormData();
          form.append('file', file.buffer, {
            filename: file.originalname, // FastAPI endpoint doesn't use the filename, but some services do.
            contentType: file.mimetype, // OPTIONAL: This is because FastAPI can usually detect image types from the buffer data itself
          });

          const response = await firstValueFrom(
            this.httpService.post(this.pythonServiceUrl, form, {
              headers: form.getHeaders(), // This sets the correct Content-Type header for multipart/form-data
              responseType: 'arraybuffer', // Axios treats response as text/JSON, so that need to specify response type for Buffer
            }),
          );

          // For Testing Purposes
          // fs.writeFileSync(
          //   `src/background_removal/image/${file.originalname}`, // Save the file locally if needed
          //   Buffer.from(response.data),
          // );

          return response.data
            ? {
                ...file,
                mimetype: 'image/png',
                buffer: Buffer.from(response.data),
              }
            : file;
        }),
      );
    } catch (error) {
      handleErrorResponse(error);
    }
  }
}
