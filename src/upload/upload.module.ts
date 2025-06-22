import { Module } from '@nestjs/common';
import { UploadService } from './upload.service';
// import ImageKit from 'imagekit';
import { ConfigService } from '@nestjs/config';
import { UploadController } from './upload.controller';
import { v2 as Cloudinary } from 'cloudinary';

@Module({
  controllers: [UploadController],
  providers: [
    // Change to use the Cloudinary
    // {
    //   provide: 'IMAGEKIT',
    //   inject: [ConfigService],
    //   useFactory: (configService: ConfigService): any => {
    //     return new ImageKit({
    //       publicKey: configService.get<string>('ImageKit.publicKey')!,
    //       privateKey: configService.get<string>('ImageKit.apiSecret')!,
    //       urlEndpoint: configService.get<string>('ImageKit.endPoint')!,
    //     });
    //   },
    // },
    {
      provide: 'CLOUDINARY',
      inject: [ConfigService],
      useFactory: (configService: ConfigService): any => {
        Cloudinary.config({
          cloud_name: configService.get<string>('Cloudinary.cloudName')!,
          api_key: configService.get<string>('Cloudinary.apiKey')!,
          api_secret: configService.get<string>('Cloudinary.apiSecret')!,
        });

        return Cloudinary;
      },
    },
    UploadService,
  ],
  exports: [UploadService],
})
export class UploadModule {}
