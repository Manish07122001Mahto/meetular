import {
  findProfileByUserId,
  createProfileByUserId,
  updateProfileByProfileId,
} from '../../../common/repositories/profile/profile.repository.js';
import { findLanguageByCodeService } from '../language/language.service.js';
import logger from '../../../config/logger/logger.config.js';

export const getProfileService = async (userId) => {
  try {
    const profile = await findProfileByUserId(userId);
    if (!profile) {
      logger.info(`Profile not found for user ID: ${userId}`);
      return { success: false, statusCode: 404, error: 'Profile not found' };
    }
    logger.debug(`Profile found for user ID: ${userId}`);
    const summarizerLangName = await findLanguageByCodeService(profile?.summarizerLanguage);
    if (!summarizerLangName?.success) {
      logger.error(`Error fetching summarizer language name: ${summarizerLangName?.message}`);
      return { success: false, statusCode: 500, error: 'Error fetching summarizer language name' };
    }
    const translatorLangName = await findLanguageByCodeService(profile?.translatorLanguage);
    if (!translatorLangName?.success) {
      logger.error(`Error fetching translator language name: ${translatorLangName?.message}`);
      return { success: false, statusCode: 500, error: 'Error fetching translator language name' };
    }
    const profileWithLangNames = {
      ...profile,
      summarizerLanguageName: summarizerLangName?.data?.name,
      translatorLanguageName: translatorLangName?.data?.name,
    };
    return { success: true, statusCode: 200, data: profileWithLangNames };
  } catch (error) {
    logger.error(`Error fetching profile: ${error.message}`);
    return { message: 'Internal Server Error', error: error.message };
  }
};

// TODO: response message should be valid
export const setProfileService = async (userId, data) => {
  try {
    const existingProfile = await findProfileByUserId(userId);
    if (!existingProfile) {
      logger.info(`Existing Profile not-found for ${userId}. Creating new Profile`);
      await createProfileByUserId({ ...data, userId });
      return { success: true, statusCode: 201, message: 'Profile created successfully' };
    }
    logger.debug(
      `Existing Profile found for ${userId}. Updating it's Profile with id: ${existingProfile?.id}`,
    );
    await updateProfileByProfileId(existingProfile.id, data);
    return { success: true, statusCode: 200, message: 'Profile updated successfully' };
  } catch (error) {
    logger.error(`Error updating profile: ${error.message}`);
    return { message: 'Internal Server Error', error: error.message };
  }
};
