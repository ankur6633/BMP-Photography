import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;

// Helper function to upload images
export const uploadImage = async (file: Buffer, options?: Record<string, string | number | boolean>) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        resource_type: 'image',
        folder: 'bmp-photography/photos',
        transformation: [
          { quality: 'auto' },
          { fetch_format: 'auto' }
        ],
        ...options
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    ).end(file);
  });
};

// Helper function to upload videos
export const uploadVideo = async (file: Buffer, options?: Record<string, string | number | boolean>) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        resource_type: 'video',
        folder: 'bmp-photography/videos',
        transformation: [
          { quality: 'auto' },
          { fetch_format: 'auto' }
        ],
        ...options
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    ).end(file);
  });
};

// Helper function to delete media
export const deleteMedia = async (publicId: string, resourceType: 'image' | 'video' = 'image') => {
  return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};
