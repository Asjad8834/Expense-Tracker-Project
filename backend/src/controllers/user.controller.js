import userModel from "../models/user.model.js";
import cloudinaryUtils from "../utils/cloudinary.js";



/*
 * @routes POST /api/users/me/profile-photo
 * @description Upload or replace the user's profile photo
 * @access Private
 */
async function uploadProfilePhoto(req, res) {

    let uploadedImage;

    try {

        // 1. Check whether the user provided an image
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please provide a profile photo"
            });
        }

        // 2. Find the authenticated user
        const user = await userModel.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // 3. Upload the image to Cloudinary
        uploadedImage = await cloudinaryUtils.uploadOnCloudinary(
            req.file.path
        );

        // 4. Save the previous image's public ID
        const oldPublicId = user.profilePhoto?.publicId;

        // 5. Update the user's profile photo
        user.profilePhoto = {
            url: uploadedImage.secure_url,
            publicId: uploadedImage.public_id
        };

        await user.save();

        // 6. Delete the previous image after DB update succeeds
        if (oldPublicId) {
            try {
                await cloudinaryUtils.deleteFromCloudinary(oldPublicId);
            } catch (deleteError) {
                console.error(
                    "Failed to delete previous profile photo:",
                    deleteError
                );
            }
        }

        return res.status(200).json({
            success: true,
            message: "Profile photo updated successfully",
            data: {
                profilePhoto: user.profilePhoto
            }
        });

    } catch (error) {

        // If upload succeeded but saving to MongoDB failed,
        // delete the newly uploaded image.
        if (uploadedImage?.public_id) {
            try {
                await cloudinaryUtils.deleteFromCloudinary(
                    uploadedImage.public_id
                );
            } catch (deleteError) {
                console.error("Failed to clean up uploaded image:", deleteError);
            }
        }

        return res.status(500).json({
          success: false,
          message:"Internal Server Error",
          error: error.message
        })
    }
}



/*
 * @routes DELETE /api/users/me/profile-photo
 * @description Remove the user's profile photo
 * @access Private
 */
async function removeProfilePhoto(req, res) {

    try {

        // 1. Find the authenticated user
        const user = await userModel.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // 2. Check whether a profile photo exists
        if (!user.profilePhoto?.publicId) {
            return res.status(200).json({
                success: true,
                message: "No profile photo to remove"
            });
        }

        // 3. Store the Cloudinary public ID
        const oldPublicId = user.profilePhoto.publicId;

        // 4. Remove the profile photo reference from MongoDB
        user.profilePhoto = null;

        await user.save();

        // 5. Delete the image from Cloudinary
        await cloudinaryUtils.deleteFromCloudinary(oldPublicId);

        // 6. Send response
        return res.status(200).json({
            success: true,
            message: "Profile photo removed successfully",
            data: {
                profilePhoto: null
            }
        });

    }
    catch (error) {

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message
        });

    }
}


export default {
    uploadProfilePhoto,
    removeProfilePhoto
};