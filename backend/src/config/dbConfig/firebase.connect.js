import logger from '../logger/logger.config.js';
import { admin } from './firebase.config.js';

export const FirebaseConnect = async () => {
  try {
    // Check if Admin SDK initialized
    if (!admin.apps.length) {
      throw new Error('Firebase Admin SDK is not initialized');
    }
    const projectId = admin.app().options.credential.projectId || 'unknown';
    logger.info(`🔥 Firebase Admin SDK initialized for project: ${projectId}`);
  } catch (error) {
    logger.error(`❌ Failed to initialize Firebase Admin SDK: ${error.message}`);
    process.exit(1);
  }
};
