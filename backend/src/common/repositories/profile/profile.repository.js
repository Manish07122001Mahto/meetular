import { db } from '../../../config/dbConfig/firebase.config.js';
import logger from '../../../config/logger/logger.config.js';
import { GENDER } from '../../enum/gender.enum.js';

const PROFILE_COLLECTION = 'profiles';

// Helper to parse Firestore document
const parseDoc = (doc) => ({ id: doc.id, ...doc.data() });

export const findProfileByUserId = async (userId) => {
  try {
    const snapshot = await db
      .collection(PROFILE_COLLECTION)
      .where('userId', '==', userId)
      .limit(1)
      .get();
    if (snapshot.empty) return null;
    return parseDoc(snapshot.docs[0]);
  } catch (error) {
    logger.error(`Error finding profile by user ID: ${error.message}`);
    return { message: 'Internal Server Error', error: error.message };
  }
};

export const createProfileByUserId = async (data) => {
  try {
    // ✅ Validate gender enum
    if (data.gender && !Object.values(GENDER).includes(data.gender)) {
      throw new Error(`Invalid gender value: '${data.gender}'`);
    }
    const now = new Date();
    const profileRef = db.collection(PROFILE_COLLECTION).doc();
    await profileRef.set({
      ...data,
      createdAt: now,
      updatedAt: now,
    });
    const createdDoc = await profileRef.get();
    return parseDoc(createdDoc);
  } catch (error) {
    logger.error(`Error creating profile: ${error.message}`);
    return { message: 'Internal Server Error', error: error.message };
  }
};

export const updateProfileByProfileId = async (profileId, data) => {
  try {
    if (data.gender && !Object.values(GENDER).includes(data.gender)) {
      throw new Error(`Invalid gender value: '${data.gender}'`);
    }
    const profileRef = db.collection(PROFILE_COLLECTION).doc(profileId);
    await profileRef.update({
      ...data,
      updatedAt: new Date(),
    });
    const updatedDoc = await profileRef.get();
    return parseDoc(updatedDoc);
  } catch (error) {
    logger.error(`Error updating profile: ${error.message}`);
    return { message: 'Internal Server Error', error: error.message };
  }
};
