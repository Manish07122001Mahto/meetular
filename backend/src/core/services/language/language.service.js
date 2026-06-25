import {
  addLanguageRepo,
  deleteLanguageRepo,
  findLanguageByCode,
  getLanguageRepo,
  updateLanguageRepo,
} from '../../../common/repositories/language/language.repository.js';
import logger from '../../../config/logger/logger.config.js';

export const findLanguageByCodeService = async (code) => {
  try {
    const language = await findLanguageByCode(code);
    if (!language) {
      logger.error(`Language not found for code: ${code}`);
      return { success: false, statusCode: 404, message: 'Language not found' };
    }
    logger.info(`Language found for code: ${code}`);
    return { success: true, statusCode: 200, data: language };
  } catch (error) {
    logger.error(`Service error finding language by code: ${error.message}`);
    return { success: false, statusCode: 500, message: 'Failed to find language by code' };
  }
};

export const getLanguagesService = async () => {
  try {
    const languages = await getLanguageRepo();
    if (!languages || languages.length === 0) {
      logger.error(`No languages found.`);
      return { success: false, statusCode: 404, erroe: 'No languages found' };
    }
    logger.info(`Languages fetched successfully.`);
    return { success: true, statusCode: 200, data: languages };
  } catch (error) {
    logger.error(`Service error fetching languages: ${error.message}`);
    return { success: false, statusCode: 500, message: 'Failed to fetch languages' };
  }
};

export const addLanguageService = async (languageData) => {
  try {
    const language = await addLanguageRepo(languageData);
    logger.info(`'${languageData.name}' Language added successfully`);
    return { success: true, statusCode: 201, message: 'Language added successfully' };
  } catch (error) {
    logger.error(`Service error adding language: ${error.message}`);
    return { success: false, statusCode: 500, message: 'Failed to add language' };
  }
};

export const updateLanguageService = async (languageId, updateData) => {
  try {
    const updatedLanguage = await updateLanguageRepo(languageId, updateData);
    if (!updatedLanguage) {
      logger.error(`Language not found for ID: ${languageId}`);
      return { success: false, statusCode: 404, message: 'Language not found' };
    }
    logger.info(`Language with id: ${languageId} updated successfully.`);
    return { success: true, statusCode: 200, message: 'Language updated successfully' };
  } catch (error) {
    logger.error(`Service error updating language: ${error.message}`);
    return { success: false, statusCode: 500, message: 'Failed to update language' };
  }
};

export const deleteLanguageService = async (languageId) => {
  try {
    const deleted = await deleteLanguageRepo(languageId);
    if (!deleted) {
      logger.error(`Language not found for ID: ${languageId}`);
      return { success: false, statusCode: 404, message: 'Language not found' };
    }
    logger.info(`Language deleted successfully: ${deleted}`);
    return { success: true, statusCode: 200, message: 'Language deleted successfully' };
  } catch (error) {
    logger.error(`Service error deleting language: ${error.message}`);
    return { success: false, statusCode: 500, message: 'Failed to delete language' };
  }
};
