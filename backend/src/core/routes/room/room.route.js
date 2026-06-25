import express from 'express';
import { createRoom, getRoom } from '../../controllers/room/room.controller.js';

const router = express.Router();
router.post('/', createRoom);
router.get('/', getRoom);

export default router;
