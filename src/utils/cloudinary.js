const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Upload a file (buffer or base64) to Cloudinary
 * @param {Buffer|string} file - File buffer or base64 string
 * @param {object} options - { folder, resource_type }
 * @returns {Promise<{ url: string, public_id: string }>}
 */
const uploadToCloudinary = async (file, options = {}) => {
  const defaultOptions = {
    folder: 'employee_photos',
    resource_type: 'image',
    ...options,
  };

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      defaultOptions,
      (error, result) => {
        if (error) return reject(error);
        resolve({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }
    );
    uploadStream.end(file);
  });
};

/**
 * Upload from base64 (e.g. from GraphQL multipart or JSON)
 */
const uploadBase64ToCloudinary = async (base64String, options = {}) => {
  return cloudinary.uploader.upload(base64String, {
    folder: 'employee_photos',
    resource_type: 'image',
    ...options,
  });
};

module.exports = {
  cloudinary,
  uploadToCloudinary,
  uploadBase64ToCloudinary,
};
