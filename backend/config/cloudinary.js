import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import dotenv from 'dotenv';
dotenv.config();



export const uploadOnCloudinary = async (filepath) => {
     cloudinary.config({ 
        cloud_name: process.env.CLOUD_NAME,
        api_key:process.env.API_KEY,
        api_secret:process.env.API_SECRET
    });

  try{
    console.log("Uploading to Cloudinary:", filepath);
   const uploadResult = await cloudinary.uploader.upload(filepath)
    fs.unlinkSync(filepath); 
   return uploadResult.secure_url; 
  }catch(error) {
    console.error('Cloudinary upload error:', error);
    return null;
 }
}