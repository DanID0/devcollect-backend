import { v2 as cloudinary } from 'cloudinary';

// Called inside each function: when this file loads, .env has not been read yet.
const configure = () =>
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

export const deleteUpload = async (publicId: string) => {
  configure();
  await cloudinary.uploader.destroy(publicId);
};

export const handleUpload = async (file: string) => {
  configure();
  const res = await cloudinary.uploader.upload(file, { resource_type: 'auto' });
  return res;
};
