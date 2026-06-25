import logger from '../../../config/logger/logger.config.js';
import {
  addLanguageService,
  deleteLanguageService,
  getLanguagesService,
  updateLanguageService,
} from '../../services/language/language.service.js';

export const getLanguages = async (req, res) => {
  try {
    const result = await getLanguagesService();
    if (!result || result.length === 0) {
      return res.status(result.statusCode).json({ message: result.error });
    }
    return res.status(result.statusCode).json(result);
  } catch (error) {
    logger.error(`Error fetching languages: ${error.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const addLanguage = async (req, res) => {
  try {
    const { name, code } = req.body;
    if (!name || !code) {
      logger.error(`Language name or code is missing`);
      return res.status(400).json({ message: 'Language name and code are required' });
    }
    const result = await addLanguageService({ name, code });
    return res.status(result.statusCode).json({ message: result.message });
  } catch (error) {
    logger.error(`Error adding language: ${error.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateLanguage = async (req, res) => {
  try {
    const { languageId, updateData } = req.body;
    if (!languageId || !updateData) {
      logger.error(`Language ID or update data is missing`);
      return res.status(400).json({ message: 'LanguageId and updateData are required' });
    }
    const result = await updateLanguageService(languageId, updateData);
    return res.status(result.statusCode).json({ message: result.message });
  } catch (error) {
    logger.error(`Error updating language: ${error.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteLanguage = async (req, res) => {
  try {
    const { languageId } = req.query;
    if (!languageId) {
      logger.error(`Language ID is missing`);
      return res.status(400).json({ message: 'LanguageId is required' });
    }
    const result = await deleteLanguageService(languageId);
    return res.status(result.statusCode).json({ message: result.message });
  } catch (error) {
    logger.error(`Error deleting language: ${error.message}`);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
