import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadToCloudinary = async (filePath, folder = "glimmershop") => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder,
      resource_type: "auto",
    });
    return result.secure_url;
  } catch (error) {
    console.error("Cloudinary upload failed:", error);
    throw new Error("Image upload failed");
  }
};

export const deleteFromCloudinary = async (url) => {
  try {
    if (!url) return;
    const parts = url.split("/");
    const publicId = parts[parts.length - 1].split(".")[0]; // Extract file name
    await cloudinary.uploader.destroy(`products/${publicId}`);
  } catch (error) {
    console.error("Cloudinary delete failed:", error);
  }
};
