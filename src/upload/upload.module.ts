import { Module } from '@nestjs/common';
import { UploadService } from './upload.service';
import ImageKit from 'imagekit';
import { ConfigService } from '@nestjs/config';
import { UploadController } from './upload.controller';

@Module({
  controllers: [UploadController],
  providers: [
    {
      provide: 'IMAGEKIT',
      inject: [ConfigService],
      useFactory: (configService: ConfigService): any => {
        return new ImageKit({
          publicKey: configService.get<string>('ImageKit.publicKey')!,
          privateKey: configService.get<string>('ImageKit.apiSecret')!,
          urlEndpoint: configService.get<string>('ImageKit.endPoint')!,
        });
      },
    },
    UploadService,
  ],
  exports: [UploadService],
})
export class UploadModule {}
