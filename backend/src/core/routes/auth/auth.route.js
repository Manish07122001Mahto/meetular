import express from 'express';
import {
  signinController,
  signoutController,
  signupController,
  refreshTokenController,
  googleAuthController,
  sendOTPController,
  verifyOTPController,
  findByIdentifierController,
} from '../../controllers/auth/auth.controller.js';

const router = express.Router();
router.post('/signup', signupController);
router.post('/signin', signinController);
router.post('/signout', signoutController);
router.post('/send/otp', sendOTPController);
router.post('/verify/otp', verifyOTPController);
router.post('/find-user', findByIdentifierController);
router.post('/refresh-access-token', refreshTokenController);
router.post('/google', googleAuthController);

export default router;
