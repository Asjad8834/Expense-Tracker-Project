
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

import config from "../config/config.js";

cloudinary.config({
    cloud_name: config.CLOUDINARY_CLOUD_NAME,
    api_key: config.CLOUDINARY_API_KEY,
    api_secret: config.CLOUDINARY_API_SECRET
});

async function uploadOnCloudinary(localFilePath) {

    if (!localFilePath) {
        throw new Error("No file path provided");
    }

    try {

        const response = await cloudinary.uploader.upload(
            localFilePath,
            {
                resource_type: "image",
                folder: "subscription-expense-tracker/profile-photos"
            }
        );

        console.log(
            "Image uploaded successfully:",
            response.secure_url
        );

        return response;

    }
    finally {

        // Remove the temporary file whether upload succeeds or fails
        await fs.promises.unlink(localFilePath).catch(() => {});

    }
}

async function deleteFromCloudinary(publicId) {

    if (!publicId) {
        return;
    }

    return await cloudinary.uploader.destroy(publicId, {
        resource_type: "image"
    });
}

export default {
    uploadOnCloudinary,
    deleteFromCloudinary
};


/*
import { v2 as cloudinary } from 'cloudinary';
import fs from "fs";
import config from "../config/config.js"



cloudinary.config({ 
        cloud_name: config.CLOUDINARY_CLOUD_NAME, 
        api_key: config.COUDINARY_API_KEY, 
        api_secret: config.CLOUDINARY_API_SECRET
    });




const uploadOnCloudinary = async (localFilePath) =>{ 

  try{

    if(!localFilePath){
      return res.status(400).json({
        success: false,
        message:"No file path found"
      })
    }

    // Upload the file on Cloudinary
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto" // here we can give things like image video what type of file is being uploaded, auto is for auto detection, we can also restrict the type of file the user can and cannot send
    });

    //File has been uploaded
    console.log("File has been uploaded on Cloudinary", response.url);

    return res.status(201).json({
      success: true,
      message:"Uploaded on Cloudinary",
      response,
    })

  }
  catch(error){

    fs.unlinkSync(localFilePath); // This removes the locally saved temporary file from our server if the operations fails

    return res.status(500).json({
      success: false,
      message:"Internal server error"
    })

  }

}

export default { uploadOnCloudinary };
*/