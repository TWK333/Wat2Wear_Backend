import { Module } from '@nestjs/common';
import { VisionService } from './vision.service';
import { VisionController } from './vision.controller';
import * as vision from '@google-cloud/vision';
import { googleCredentials } from '../config/google-credentials';

@Module({
  controllers: [VisionController],
  providers: [
    {
      provide: 'VISION',
      useFactory: () => {
        return new vision.ImageAnnotatorClient({
          credentials: googleCredentials,
        });
      },
    },
    VisionService,
  ],
  exports: [VisionService],
})
export class VisionModule {}
