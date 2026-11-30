import express from 'express';
import authMiddleware from '../middlewares/auth.middleware.js';
import testController from '../controllers/test.controller.js';

const testRouter = express.Router();

/**
 * @route GET api/test/checkExpense
 */
testRouter.get("/category", authMiddleware.authUser, testController.checkCategory);

testRouter.get("/category/extra", authMiddleware.authUser, testController.checkExtra);


export default testRouter;