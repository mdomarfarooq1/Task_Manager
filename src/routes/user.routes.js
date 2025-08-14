import express from 'express';
import {signup, login, logout, verifyEmail, forgotPassword, resetPassword, checkAuth} from '../controllers/user.controller.js';
import { verifyToken } from '../middleware/auth.middleware.js';
const router = express.Router();

router.post( "/signup", signup);

router.post( "/login", login);


router.post( "/logout", logout);

router.post( "/verify_email", verifyEmail);

router.post("/forgot_password", forgotPassword);

router.post("/reset_password/:token", resetPassword);

router.get('/check_auth', verifyToken, checkAuth);
export default router;