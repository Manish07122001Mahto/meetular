import { httpClient } from '../../config.js';
import { profileAPI } from './profile.route.js';

export const createProfile = async (data) => {
  try {
    const response = await httpClient.post(profileAPI.ADD_PROFILE, data);
    return response.data;
  } catch (error) {
    console.error('Error setting profile:', error);
    const message = error?.response?.data?.message || 'Setting profile failed.';
    throw new Error(message);
  }
};

export const getProfile = async () => {
  try {
    const response = await httpClient.get(profileAPI.GET_PROFILE);
    return response.data;
  } catch (error) {
    const status = error?.response?.status;
    const message = error?.response?.data?.message || 'Getting profile failed.';
    if (status === 404) {
      const notFoundError = new Error('PROFILE_NOT_FOUND');
      notFoundError.code = 404;
      throw notFoundError;
    }
    console.error('Error getting profile:', error);
    throw new Error(message);
  }
};
