import { db } from '../../../config/dbConfig/firebase.config.js';
import logger from '../../../config/logger/logger.config.js';

const ROOMS_COLLECTION = 'rooms';
const USERS_COLLECTION = 'users';

export const createRoomRepo = async (data) => {
  try {
    const roomRef = db.collection(ROOMS_COLLECTION).doc(data.roomId);
    await roomRef.set({
      hostId: data.hostId,
      expiryDate: data.expiryDate,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return { ...data };
  } catch (error) {
    logger.error(`Error saving room data: ${error.message}`);
    throw new Error('Internal server error');
  }
};

export const getRoomById = async (roomId) => {
  try {
    const roomRef = db.collection(ROOMS_COLLECTION).doc(roomId);
    const doc = await roomRef.get();

    if (!doc.exists) {
      return null;
    }

    const roomData = doc.data();

    const hostSnapshot = await db.collection(USERS_COLLECTION).doc(roomData.hostId).get();
    const hostData = hostSnapshot.exists ? hostSnapshot.data() : null;

    if (hostData) {
      delete hostData.refreshToken;
      delete hostData.password;
    }

    return {
      id: doc.id,
      ...roomData,
      hostId: hostData ? { id: roomData.hostId, ...hostData } : null,
    };
  } catch (error) {
    logger.error(`Error getting room by ID: ${error.message}`);
    throw new Error('Internal server error');
  }
};
