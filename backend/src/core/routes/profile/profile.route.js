import express from 'express';
import { getProfile, setOrUpdateProfile } from '../../controllers/profile/profile.controller.js';

const router = express.Router();
router.get('/', getProfile);
router.post('/', setOrUpdateProfile);

export default router;
