import express from 'express';
import { getcurrentUser, getotheruser, search, updateProfile } from '../controllers/userController.js';
import { isAuth } from '../middlewares/isAuth.js';
import { upload } from '../middlewares/multer.js';

export const userRouter = express.Router();

userRouter.get('/current',isAuth,getcurrentUser)
userRouter.put('/update',isAuth,upload.single('image'),updateProfile)
userRouter.get('/getotheruser',isAuth,getotheruser)
userRouter.get('/search',isAuth,search)