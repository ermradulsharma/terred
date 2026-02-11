import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class CloudinaryService {
  constructor(private configService: ConfigService) {
    cloudinary.config({
      cloud_name: this.configService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configService.get<string>('CLOUDINARY_API_SECRET'),
    });
  }
  async uploadImage(
    file: Express.Multer.File,
  ): Promise<{ imageUrl: string; publicId: string }> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream((error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve({
              imageUrl: result.secure_url,
              publicId: result.public_id,
            });
          }
        })
        .end(file.buffer);
    });
  }

  async deleteImage(publicId: string): Promise<{ message: string }> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.destroy(publicId, (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve({
            message:
              result.result === 'ok'
                ? 'Image deleted successfully 🎉'
                : 'Image not found 😢',
          });
        }
      });
    });
  }

  async uploadVideo(
    file: Express.Multer.File,
  ): Promise<{ videoUrl: string; publicId: string }> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ resource_type: 'video' }, (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve({
              videoUrl: result.secure_url,
              publicId: result.public_id,
            });
          }
        })
        .end(file.buffer);
    });
  }

  async deleteVideo(publicId: string): Promise<{ message: string }> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.destroy(
        publicId,
        { resource_type: 'video' },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve({
              message:
                result.result === 'ok'
                  ? 'Video deleted successfully🎉'
                  : 'Video not found 😢',
            });
          }
        },
      );
    });
  }
}
