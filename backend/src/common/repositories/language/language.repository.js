import { db } from '../../../config/dbConfig/firebase.config.js';
import logger from '../../../config/logger/logger.config.js';

// Helper to parse Firestore doc
const parseDoc = (doc) => ({ id: doc.id, ...doc.data() });

export const findLanguageByCode = async (code) => {
  try {
    const snapshot = await db.collection('languages').where('code', '==', code.toUpperCase()).limit(1).get();
    if (snapshot.empty) return null;
    return parseDoc(snapshot.docs[0]);
  } catch (error) {
    logger.error(`Error finding language by code (${code}): ${error.message}`);
    throw new Error('Database error while finding language by code');
  }
};

export const getLanguageRepo = async () => {
  try {
    const snapshot = await db.collection('languages').get();
    return snapshot.docs.map(parseDoc);
  } catch (error) {
    logger.error(`Error fetching languages: ${error.message}`);
    throw new Error('Database error while fetching languages');
  }
};

export const addLanguageRepo = async (languageData) => {
  try {
    const { code } = languageData;
    const existing = await findLanguageByCode(code);
    if (existing) throw new Error(`Language with code '${code}' already exists`);

    const docRef = db.collection('languages').doc();
    const timestamp = new Date();
    await docRef.set({
      ...languageData,
      code: code.toUpperCase(),
      createdAt: timestamp,
      updatedAt: timestamp,
    });
    return parseDoc(await docRef.get());
  } catch (error) {
    logger.error(`Error adding language: ${error.message}`);
    throw new Error('Database error while adding language');
  }
};

export const updateLanguageRepo = async (languageId, updateData) => {
  try {
    const docRef = db.collection('languages').doc(languageId);
    const doc = await docRef.get();
    if (!doc.exists) throw new Error('Language not found');

    await docRef.update({
      ...updateData,
      updatedAt: new Date(),
    });

    return parseDoc(await docRef.get());
  } catch (error) {
    logger.error(`Error updating language: ${error.message}`);
    throw new Error('Database error while updating language');
  }
};

export const deleteLanguageRepo = async (languageId) => {
  try {
    await db.collection('languages').doc(languageId).delete();
    return { success: true, message: 'Language deleted' };
  } catch (error) {
    logger.error(`Error deleting language: ${error.message}`);
    throw new Error('Database error while deleting language');
  }
};
