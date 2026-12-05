import express from "express";

import userController from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import multerMiddleware from "../middlewares/multer.middleware.js";

const userRouter = express.Router();

/**
 * @routes POST /api/users/me/profile-photo
 * @description Upload or replace profile photo
 * @access Private
 */
userRouter.post(
    "/me/profile-photo",
    authMiddleware.authUser,
    multerMiddleware.upload.single("profilePhoto"),
    userController.uploadProfilePhoto
);

/**
 * @routes DELETE /api/users/me/profile-photo
 * @description Remove profile photo
 * @access Private
 */
userRouter.delete(
    "/me/profile-photo",
    authMiddleware.authUser,
    userController.removeProfilePhoto
);

export default userRouter;