import { extractToken } from '../../../common/utilities/extractToken.js';
import logger from '../../../config/logger/logger.config.js';
import { setAuthCookie, clearAuthCookie } from '../../../middleware/cookie.middleware.js';
import {
  signupService,
  signinService,
  refreshTokenService,
  googleAuthService,
  sendOTPService,
  verifyOTPService,
  findByIdentifierService,
} from '../../services/auth/auth.service.js';

export const signupController = async (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'Email or Password is required' });
  }
  try {
    const result = await signupService(req.body);
    if (!result.success) {
      return res.status(result.statusCode).json({ message: result.error });
    }
    const { savedUser, accessToken, refreshToken } = result?.data;
    setAuthCookie(res, refreshToken);
    logger.info(`Signup successful for userId: ${savedUser.id}`);
    return res
      .status(result.statusCode)
      .json({ message: 'Signup successful', accessToken, refreshToken });
  } catch (error) {
    logger.error(`Error during Signup: ${error}`);
    return res.status(500).json({ message: 'Error signing up' });
  }
};

export const signinController = async (req, res) => {
  const { identifier, password } = req.body; // identifier can be email or username
  if (!identifier || !password) {
    return res.status(400).json({ message: 'Identifier and password are required' });
  }
  try {
    const result = await signinService({ identifier, password });
    if (!result.success) {
      return res.status(result.statusCode).json({ message: result.error });
    }
    const { accessToken, refreshToken } = result.data;
    setAuthCookie(res, refreshToken);
    logger.info(`Signin successful for: ${identifier}`);
    return res
      .status(result.statusCode)
      .json({ message: 'Signin successful', accessToken, refreshToken });
  } catch (error) {
    logger.error('Error during Signin:', error);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

export const signoutController = async (req, res) => {
  try {
    clearAuthCookie(res);
    return res.status(200).json({ message: 'Signout successful' });
  } catch (error) {
    logger.error('Error during Signout:', error);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

export const findByIdentifierController = async (req, res) => {
  const { identifier } = req.body;
  if (!identifier) {
    return res.status(400).json({ message: 'Email or Username is required' });
  }
  try {
    const result = await findByIdentifierService(identifier);
    if (!result.success) {
      return res.status(result.statusCode).json({ message: result.error });
    }
    const { userData } = result;
    const user = {
      userId: userData?.userId,
      profileId: userData?.id,
      email: userData.email,
      username: userData.username,
      fullName: userData?.fullName,
    };
    logger.info(`Identifier lookup successful for: ${identifier}`);
    return res.status(200).json({ message: 'User found successfully', user });
  } catch (error) {
    logger.error('Error during identifier lookup:', error);
    return res.status(500).json({
      message: 'Internal Server Error',
      error: error.message,
    });
  }
};

export const sendOTPController = async (req, res) => {
  if (!req.body.email || !req.body.fullName) {
    return res.status(400).json({ message: 'Email and FullName is required' });
  }
  try {
    const result = await sendOTPService(req.body);
    if (!result.success) {
      return res.status(result.statusCode).json({ message: result.error });
    }
    logger.info(`OTP: ${result.data.otp} sent successfully to: ${req.body.email}`);
    return res
      .status(result.statusCode)
      .json({ message: 'OTP Send successfully', otp: result.data.otp });
  } catch (error) {
    logger.error(`Error during sending OTP: ${error}`);
    return res.status(500).json({ message: 'Error sending OTP' });
  }
};

export const verifyOTPController = async (req, res) => {
  if (!req.body.email || !req.body.otp) {
    return res.status(400).json({ message: 'Email and OTP is required' });
  }
  try {
    const result = await verifyOTPService(req.body);
    if (!result.success) {
      return res.status(result.statusCode).json({ success: result.success, message: result.error });
    }
    logger.info(`OTP: ${req.body.otp} verified successfully for: ${req.body.email}`);
    return res.status(result.statusCode).json({ success: result.success, message: result.message });
  } catch (error) {
    logger.error(`Error during verifying OTP: ${error}`);
    return res.status(500).json({ message: 'Error verifying OTP' });
  }
};

export const refreshTokenController = async (req, res) => {
  try {
    const incomingRefreshToken = extractToken(req);
    if (!incomingRefreshToken) {
      logger.error('No refresh token provided');
      return res.status(401).json({ message: 'Unauthorized Access: No refresh token provided' });
    }
    const result = await refreshTokenService(incomingRefreshToken);
    return res
      .status(result.statusCode)
      .json({ message: 'Token refreshed successfully', accessToken: result.accessToken });
  } catch (error) {
    logger.error('Error during Refreshing Token:', error);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

export const googleAuthController = async (req, res) => {
  if (!req.body.email || !req.body.fullName) {
    return res.status(400).json({ message: 'Missing Google user data' });
  }
  try {
    const result = await googleAuthService(req.body);
    const { user, accessToken, refreshToken } = result.data;
    setAuthCookie(res, refreshToken);
    logger.info(`Google auth successful for userId: ${user?.id}`);
    return res
      .status(result.statusCode)
      .json({ message: `Google auth successful`, accessToken, refreshToken });
  } catch (error) {
    logger.error('❌ Google Auth Error:', error);
    return res.status(500).json({ message: 'Google authentication failed', error: error.message });
  }
};
