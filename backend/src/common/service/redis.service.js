import { generateOTP } from '../utilities/generateOTP.utils.js';
import { getRedisClient } from '../../config/clients/redis/redis.client.js';
import { sendOTPEmail } from '../utilities/sendEmail.utils.js';
import logger from '../../config/logger/logger.config.js';

const OTP_EXPIRY_SECONDS = 2 * 60;

export const createAndStoreOTP = async (email, name) => {
  const redisClient = getRedisClient();
  const otp = generateOTP();
  logger.info(`OTP generated for ${email}: ${otp}`);
  await sendOTPEmail(email, name, otp);
  await redisClient.set(`otp:${email}`, otp, { EX: OTP_EXPIRY_SECONDS });
  logger.info(`✅ OTP stored into redis for ${email} & expires in 2 minutes`);
  return otp;
};

export const verifyOTP = async (email, enteredOTP) => {
  const redisClient = getRedisClient();
  const storedOTP = await redisClient.get(`otp:${email}`);
  if (!storedOTP) {
    return { success: false, message: 'OTP expired or not found' };
  }
  if (storedOTP !== enteredOTP) {
    return { success: false, message: 'Invalid OTP' };
  }
  await redisClient.del(`otp:${email}`);
  return { success: true, message: 'OTP verified successfully' };
};
