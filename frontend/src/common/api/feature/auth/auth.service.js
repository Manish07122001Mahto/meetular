import { httpClient } from '../../config.js';
import { authAPI } from './auth.route.js';

export const registerUser = async (data) => {
  try {
    const response = await httpClient.post(authAPI.REGISTER, data);
    return response.data;
  } catch (error) {
    console.error('Error registering user:', error.message);
    const message = error?.response?.data?.message || 'Registration failed.';
    throw new Error(message);
  }
};

export const loginUser = async (data) => {
  try {
    const response = await httpClient.post(authAPI.LOGIN, data);
    return response.data;
  } catch (error) {
    console.error('Error registering user:', error?.message);
    const message = error?.response?.data?.message || 'Registration failed.';
    throw new Error(message);
  }
};

export const logoutUser = async () => {
  try {
    const response = await httpClient.post(authAPI.LOGOUT);
    return response.data;
  } catch (error) {
    console.error('Error logging out user:', error.message);
    const message = error?.response?.data?.message || 'Logout failed.';
    throw new Error(message);
  }
};

// export const refreshAccessToken = async () => {
//   try {
//     const response = await httpClient.post(authAPI.SESSION.REFRESH_ACCESS_TOKEN);
//     return response.data;
//   } catch (error) {
//     console.error('Error refreshing access token:', error.message);
//     const message = error?.response?.data?.message || 'Refresh access token failed.';
//     throw new Error(message);
//   }
// };

export const checkSession = async () => {
  try {
    const response = await httpClient.get(authAPI.SESSION.CHECK_SESSION);
    return response.data;
  } catch (error) {
    console.error('Error checking session:', error.message);
  }
};

export const googleAuth = async (data) => {
  try {
    const response = await httpClient.post(authAPI.GOOGLE, data);
    return response.data;
  } catch (error) {
    const message =
      error?.response?.data?.message || error?.message || 'Google authentication failed.';
    console.error('Google Auth Error:', message);
    throw new Error(message);
  }
};
