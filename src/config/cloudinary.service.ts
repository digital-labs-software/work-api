import { Injectable, Inject } from '@nestjs/common';
import { v2 as Cloudinary } from 'cloudinary';

@Injectable()
export class CloudinaryService {
  constructor(
    @Inject('CLOUDINARY') private cloudinary: typeof Cloudinary,
  ) {}

  async uploadImage(file: Express.Multer.File): Promise<string> {
    const result = await this.cloudinary.uploader.upload(file.path, {
      folder: 'usuarios',
      transformation: [{ width: 400, height: 400, crop: 'limit' }],
    });
    return result.secure_url;
  }
}
