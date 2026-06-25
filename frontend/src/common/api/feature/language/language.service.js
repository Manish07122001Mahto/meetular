import { httpClient } from '../../config';
import { languageAPI } from './language.route';

export const addLangugage = async (data) => {
  try {
    const response = await httpClient.post(languageAPI.ADD_LANGUAGE, data);
    return response.data;
  } catch (error) {
    console.error('Error adding language:', error);
    const message = error?.response?.data?.message || 'Adding language failed.';
    throw new Error(message);
  }
};

export const getLanguages = async () => {
  try {
    const response = await httpClient.get(languageAPI.GET_LANGUAGE);
    return response.data;
  } catch (error) {
    console.error('Error getting language:', error);
    const message = error?.response?.data?.message || 'Getting language failed.';
    throw new Error(message);
  }
};

export const updateLanguage = async (data) => {
  try {
    const response = await httpClient.put(languageAPI.UPDATE_LANGUAGE, data);
    return response.data;
  } catch (error) {
    console.error('Error updating language:', error);
    const message = error?.response?.data?.message || 'Updating language failed.';
    throw new Error(message);
  }
};

export const deleteLanguage = async (languageId) => {
  try {
    const response = await httpClient.delete(languageAPI.DELETE_LANGUAGE, {
      params: { languageId },
    });
    return response.data;
  } catch (error) {
    console.error('Error deleting language:', error);
    const message = error?.response?.data?.message || 'Deleting language failed.';
    throw new Error(message);
  }
};
