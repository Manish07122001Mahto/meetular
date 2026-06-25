import { nanoid } from 'nanoid';
import { addMonths } from 'date-fns';
import { createRoomRepo, getRoomById } from '../../../common/repositories/room/room.repository.js';
import logger from '../../../config/logger/logger.config.js';

export const createRoomService = async (hostId) => {
  try {
    const roomId = nanoid(12);
    // TODO : remove the expired room from DB
    const expiryDate = addMonths(new Date(), 1);
    const result = await createRoomRepo({ hostId, roomId, expiryDate });
    if (!result) {
      logger.error(`Failed to create room by host ID: ${hostId}`);
      return { success: false, statusCode: 500, error: 'Failed to create room' };
    }
    return { success: true, statusCode: 201, message: 'Room created successfully', data: result };
  } catch (error) {
    logger.error(`Error creating room: ${error.message}`);
    throw new Error('Internal server error');
  }
};

export const getRoomService = async (roomId) => {
  try {
    const result = await getRoomById(roomId);
    if (!result) {
      logger.error(`Room not found with ID: ${roomId}`);
      return { success: false, statusCode: 404, message: 'Room not found with given RoomId' };
    }
    return { success: true, statusCode: 200, message: 'Room fetched successfully', data: result };
  } catch (error) {
    logger.error(`Error getting room: ${error.message}`);
    throw new Error('Internal server error');
  }
};
