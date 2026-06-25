import bcrypt from 'bcryptjs';
import logger from '../../../config/logger/logger.config.js';
import {
  createUser,
  findByEmail,
  findByUserId,
  findByUsername,
  updateUser,
} from '../../../common/repositories/user/user.repository.js';
import {
  createProfileByUserId,
  findProfileByUserId,
} from '../../../common/repositories/profile/profile.repository.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../../../common/utilities/jwt.token.util.js';
import { generateUniqueUsername } from '../../../common/utilities/generateUniqueUsername.js';
import { sendWelcomeEmail } from '../../../common/utilities/sendEmail.utils.js';
import { createAndStoreOTP, verifyOTP } from '../../../common/service/redis.service.js';

const isEmailIdentifier = (identifier) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(identifier);
};

export const signupService = async (data) => {
  const existingUserByEmail = await findByEmail(data.email);
  if (existingUserByEmail) {
    logger.debug(`User already exists with email: ${data.email}`);
    return { success: false, statusCode: 400, error: 'User already exists! Try Login' };
  }
  const username = await generateUniqueUsername(data.fullName);
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(data.password, salt);
  const savedUser = await createUser({
    username,
    email: data.email,
    password: hashedPassword,
  });
  if (savedUser.id) {
    await createProfileByUserId({
      fullName: data.fullName,
      userId: savedUser.id,
    });
  }
  const accessToken = generateAccessToken({
    id: savedUser?.id,
    email: savedUser?.email,
    username: savedUser?.username,
  });
  const refreshToken = generateRefreshToken({ userId: savedUser?.id });
  await updateUser(savedUser.id, { refreshToken });
  await sendWelcomeEmail(data.email, data.fullName, username);
  return { success: true, statusCode: 201, data: { savedUser, accessToken, refreshToken } };
};

export const signinService = async ({ identifier, password }) => {
  const isEmail = isEmailIdentifier(identifier);
  const result = await findByIdentifierService(identifier);
  if (!result.success) {
    return { success: false, statusCode: result.statusCode, error: result.error };
  }
  const { userData: user } = result;
  const checkPassword = bcrypt.compareSync(password, user?.password);
  if (!checkPassword) {
    const field = isEmail ? 'Email' : 'Username';
    logger.debug(`${field} or Password wrong`);
    return { success: false, statusCode: 400, error: `${field} or Password wrong` };
  }
  const accessToken = generateAccessToken({
    id: user?.userId,
    email: user?.email,
    username: user?.username,
  });
  const refreshToken = generateRefreshToken({ userId: user?.userId });
  await updateUser(user.userId, { refreshToken });
  return { success: true, statusCode: 200, data: { accessToken, refreshToken } };
};

export const findByIdentifierService = async (identifier) => {
  try {
    const isEmail = isEmailIdentifier(identifier);
    let user;
    if (isEmail) {
      user = await findByEmail(identifier);
      if (!user) {
        logger.debug(`User not found with email: ${identifier}`);
        return { success: false, statusCode: 404, error: 'User not found' };
      }
    } else {
      user = await findByUsername(identifier);
      if (!user) {
        logger.debug(`User not found with username: ${identifier}`);
        return { success: false, statusCode: 404, error: 'User not found' };
      }
    }
    const userProfile = await findProfileByUserId(user?.id);
    const userData = { ...user, ...userProfile };
    return { success: true, statusCode: 200, userData };
  } catch (error) {
    logger.error(`Error in findByIdentifierService: ${error.message}`);
    return { success: false, statusCode: 500, error: 'Internal Server Error' };
  }
};

export const sendOTPService = async (data) => {
  try {
    const otp = await createAndStoreOTP(data.email, data.fullName);
    if (!otp) {
      return { success: false, statusCode: 500, error: 'Failed to generate OTP' };
    }
    return { success: true, statusCode: 200, data: { otp } };
  } catch (error) {
    logger.error('Error in sendOTPService:', error);
    return { success: false, statusCode: 500, error: 'Internal server error' };
  }
};

export const verifyOTPService = async (data) => {
  try {
    const result = await verifyOTP(data.email, data.otp);
    if (!result.success) {
      return { success: result.success, statusCode: 400, error: result.message };
    }
    return { success: result.success, statusCode: 200, message: result.message };
  } catch (error) {
    logger.error('Error in verifyOTPService:', error);
    return { success: false, statusCode: 500, error: 'Internal server error' };
  }
};

export const refreshTokenService = async (refreshToken) => {
  const result = verifyRefreshToken(refreshToken);
  if (!result.valid) {
    throw new Error(result.error || 'Invalid refresh token');
  }
  const userId = result.decoded?.userId;
  if (!userId) {
    logger.debug('Invalid refresh token');
    throw new Error('Invalid refresh token');
  }
  const user = await findByUserId(userId);
  if (!user || user.refreshToken !== refreshToken) {
    logger.debug(
      `Refresh token : ${refreshToken} does not match with our database refreshToken : ${user?.refreshToken}`,
    );
    throw new Error('Refresh token does not match our records');
  }
  const newAccessToken = generateAccessToken({
    id: user?.id,
    email: user?.email,
    username: user.username,
  });
  return { success: true, statusCode: 200, accessToken: newAccessToken };
};

export const googleAuthService = async (data) => {
  let user = await findByEmail(data.email);
  if (!user) {
    const username = await generateUniqueUsername(data.fullName);
    user = await createUser({
      email: data.email,
      username,
      googleUID: data.googleUID,
      password: null,
    });
    if (user.id) {
      await createProfileByUserId({
        fullName: data.fullName,
        profilePicURL: data.profilePicURL,
        userId: user.id,
      });
    }

    logger.info(`🆕 Google user created: ${user.id}`);
    // TODO: trigger welcome mail to the user
  } else {
    logger.info(`🔐 Google user found: ${user.id}`);
  }

  const accessToken = generateAccessToken({
    id: user?.id,
    email: user?.email,
    username: user?.username,
  });
  const refreshToken = generateRefreshToken({ userId: user?.id });
  await updateUser(user.id, { refreshToken });
  return { success: true, statusCode: 200, data: { user, accessToken, refreshToken } };
};
