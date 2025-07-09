import axios from 'axios';
import streamifier from 'streamifier';

export async function downloadImageAsBuffer(
  pictureUrl: string,
  name: string,
): Promise<Express.Multer.File> {
  const response = await axios.get(pictureUrl, {
    responseType: 'arraybuffer',
  });

  const buffer = Buffer.from(response.data, 'binary');

  // Mock a Multer-like file object
  return {
    fieldname: 'file',
    originalname: `google-profile-${name}.jpg`,
    encoding: '7bit',
    mimetype: response.headers['content-type'],
    size: buffer.length,
    buffer,
    stream: streamifier.createReadStream(buffer),
    destination: '',
    filename: '',
    path: '',
  } as Express.Multer.File;
}
