import axios from 'axios';
import streamifier from 'streamifier';

export async function downloadImageAsBuffer(
  payload: any,
): Promise<Express.Multer.File> {
  const response = await axios.get(payload.picture, {
    responseType: 'arraybuffer',
  });

  const buffer = Buffer.from(response.data, 'binary');

  // Mock a Multer-like file object
  return {
    fieldname: 'file',
    originalname: `google-profile-${payload.name}.jpg`,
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
