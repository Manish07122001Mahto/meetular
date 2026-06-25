import logger from '../../../config/logger/logger.config.js';
import { db } from '../../../config/dbConfig/firebase.config.js';

// Helper to parse Firestore doc
const parseDoc = (doc) => ({ id: doc.id, ...doc.data() });

export const findByUserId = async (userId) => {
  try {
    const doc = await db.collection('users').doc(userId).get();
    if (!doc.exists) {
      logger.debug(`No user found with ID: ${userId}`);
      return null;
    }
    return parseDoc(doc);
  } catch (error) {
    logger.error(`Error finding user by userId ${userId} : ${error}`);
    throw new Error('Database query failed');
  }
};

export const findByEmail = async (email) => {
  try {
    const usersRef = db.collection('users');
    const querySnapshot = await usersRef.where('email', '==', email).limit(1).get();
    if (querySnapshot.empty) {
      logger.debug(`No user found with email: ${email}`);
      return null;
    }

    const userDoc = querySnapshot.docs[0];
    return { id: userDoc.id, ...userDoc.data() };
  } catch (error) {
    logger.error(`Unexpected Firestore error when finding email ${email} : ${error}`);
    throw new Error('Database query failed');
  }
};

export const findByUsername = async (username) => {
  try {
    const snapshot = await db.collection('users').where('username', '==', username).limit(1).get();
    if (snapshot.empty) {
      logger.debug(`No user found with username: ${username}`);
      return null;
    }
    return parseDoc(snapshot.docs[0]);
  } catch (error) {
    logger.error(`Error finding user by username ${username} : ${error}`);
    throw new Error('Database query failed');
  }
};

// export const findByPhone = async (phone) => {
//   try {
//     const snapshot = await db.collection('users').where('phone', '==', phone).limit(1).get();
//     if (snapshot.empty) {
//       logger.debug(`No user found with phone: ${phone}`);
//       return null;
//     }
//     return parseDoc(snapshot.docs[0]);
//   } catch (error) {
//     logger.error(`Error finding user by phone ${phone} : ${error}`);
//     throw new Error('Database query failed');
//   }
// };

export const createUser = async (userData) => {
  try {
    const docRef = db.collection('users').doc();
    const timestamp = new Date();
    await docRef.set({
      ...userData,
      createdAt: timestamp,
      updatedAt: timestamp,
    });
    const newDoc = await docRef.get();
    return parseDoc(newDoc);
  } catch (error) {
    logger.error(`Error creating user: ${error}`);
    throw new Error('User creation failed');
  }
};

export const updateUser = async (userId, updateData) => {
  try {
    const docRef = db.collection('users').doc(userId);
    const doc = await docRef.get();
    if (!doc.exists) {
      logger.debug(`User not found with ID: ${userId}`);
      throw new Error('User not found');
    }
    await docRef.update({
      ...updateData,
      updatedAt: new Date(),
    });
    const updatedDoc = await docRef.get();
    return parseDoc(updatedDoc);
  } catch (error) {
    logger.error(`Error updating user: ${error}`);
    throw new Error('User update failed');
  }
};
