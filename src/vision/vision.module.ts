import { Module } from '@nestjs/common';
import { VisionService } from './vision.service';
import { VisionController } from './vision.controller';
import { googleCredentials } from 'src/config/google-credentials';
import * as vision from '@google-cloud/vision';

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
