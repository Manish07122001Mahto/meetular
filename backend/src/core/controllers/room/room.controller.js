import logger from '../../../config/logger/logger.config.js';
import { createRoomService, getRoomService } from '../../services/room/room.service.js';

export const createRoom = async (req, res) => {
  try {
    const hostId = req?.user?.id;
    if (!hostId) {
      logger.error('User ID is missing in the request');
      return res.status(400).json({ message: 'User ID is required' });
    }
    const result = await createRoomService(hostId);
    return res.status(result.statusCode).json({ message: result.message, data: result.data });
  } catch (error) {
    logger.error(`Error creating room: ${error.message}`);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getRoom = async (req, res) => {
  try {
    const { roomId } = req.query;
    if (!roomId) {
      logger.error('Room ID is missing in the request');
      return res.status(400).json({ message: 'Room ID is required' });
    }
    const result = await getRoomService(roomId);
    if (!result.success) {
      logger.error(`Room not found with ID: ${roomId}`);
      return res.status(result.statusCode).json({ message: result.message });
    }
    return res.status(result.statusCode).json({ data: result });
  } catch (error) {
    logger.error(`Error getting room: ${error.message}`);
    res.status(500).json({ message: 'Internal server error' });
  }
};
