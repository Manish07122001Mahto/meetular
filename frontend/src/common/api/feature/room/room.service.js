import { httpClient } from '../../config';
import { roomAPI } from './room.route';

export const createRoom = async (data) => {
  try {
    const response = await httpClient.post(roomAPI.CREATE_ROOM, data);
    return response.data;
  } catch (error) {
    console.error('Error creating room:', error);
    const message = error?.response?.data?.message || 'Creating room failed.';
    throw new Error(message);
  }
};

export const getRoom = async (roomId) => {
  try {
    const response = await httpClient.get(roomAPI.GET_ROOM, {
      params: { roomId },
    });
    return response.data;
  } catch (error) {
    console.error('Error getting room:', error);
    const message = error?.response?.data?.message || 'Getting room failed.';
    throw new Error(message);
  }
};
