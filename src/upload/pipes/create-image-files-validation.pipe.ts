import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  UnprocessableEntityException,
} from '@nestjs/common';

@Injectable()
export class CreateImageFilesValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    // "value" is an object containing the file's attributes and metadata
    // Sample value object:
    // value {
    //     fieldname: 'image',
    //     originalname: 'SampleVideo_1280x720_2mb.mp4',
    //     encoding: '7bit',
    //     mimetype: 'video/mp4',
    //     buffer: <Buffer 00 00 00 20 66 74 79 70 69 73 6f 6d 00 00 02 00 69 73 6f 6d 69 73 6f 32 61 76 63 31 6d 70 34 31 00 00 00 08 66 72 65 65 00 20 07 01 6d 64 61 74 01 02 ... 2107792 more bytes>,
    //     size: 2107842
    // }

    console.log('value: ', value);
    const imageArray = Object.entries(value).map(([k, v]) => {
      const { fieldname, ...rest }: any = v;
      return {
        name: fieldname,
        value: rest,
      };
    });

    const isImageExist = imageArray.find((image) => image.name === 'image');

    if (!isImageExist) {
      throw new UnprocessableEntityException([
        {
          property: 'image',
          constraints: {
            fileRequired: 'Image is required',
          },
        },
      ]);
    }

    // Ignore if no file uploaded
    for (const image of imageArray) {
      if (!image.value) {
        if (image.name === 'image') {
          throw new UnprocessableEntityException([
            {
              property: 'image',
              constraints: {
                fileRequired: 'Image is required',
              },
            },
          ]);
        } else {
          return null;
        }
      }

      // Check if file is an image
      if (!image.value.mimetype.match(/^image\/[a-zA-Z0-9_]*$/)) {
        throw new UnprocessableEntityException([
          {
            property: 'image',
            constraints: {
              fileType: 'File type must be an image',
            },
          },
        ]);
      }

      // Check file size
      const imageMaxSize = 1024 * 1024 * 5; // 5MB in bytes
      if (image.value.size > imageMaxSize) {
        throw new UnprocessableEntityException([
          {
            property: 'image',
            constraints: {
              fileSize: 'Image file size too large',
            },
          },
        ]);
      }
    }

    return value;
  }
}
