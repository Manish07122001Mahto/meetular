import logger from '../../../config/logger/logger.config.js';
import { getProfileService, setProfileService } from '../../services/profile/profile.service.js';

export const getProfile = async (req, res) => {
  try {
    const userId = req?.user.id;
    if (!userId) {
      logger.error('User ID is missing in the request');
      return res.status(400).json({ message: 'User ID is required' });
    }
    const result = await getProfileService(userId);
    if (!result.success) {
      return res.status(result.statusCode).json({ message: result.error });
    }
    return res
      .status(result.statusCode)
      .json({ message: 'Profile fetched successfully', data: result.data });
  } catch (error) {
    logger.error('Error fetching profile:', error.message);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};

export const setOrUpdateProfile = async (req, res) => {
  try {
    const userId = req?.user?.id;
    if (!userId) {
      logger.error('User ID is missing in the request');
      return res.status(400).json({ message: 'User ID is required' });
    }
    const result = await setProfileService(userId, req.body);
    return res.status(result.statusCode).json({ message: result.message });
  } catch (error) {
    logger.error(`Error setting profile: ${error.message}`);
    return res.status(500).json({ message: 'Internal Server Error', error: error.message });
  }
};
