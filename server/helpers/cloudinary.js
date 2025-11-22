import { v2 as cloudinary } from "cloudinary";
import multer from "multer";

// Configure Cloudinary
cloudinary.config({
  cloud_name: "dl8lfi7fb",
  api_key: "555716851832521",
  api_secret: "JpgKuLXrimUNOPAt9VT_x60xoGQ",
  secure: true,
});

// Multer memory storage for file uploads
const storage = multer.memoryStorage();
export const upload = multer({ storage });

// Upload utility: accepts Base64 string
export const imageUploadUtil = async (fileBase64) => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload(
      fileBase64,
      { resource_type: "auto" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result); // returns full result including secure_url
      }
    );
  });
};
