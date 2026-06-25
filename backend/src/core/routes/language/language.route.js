import express from 'express';
import {
  addLanguage,
  deleteLanguage,
  getLanguages,
  updateLanguage,
} from '../../controllers/language/language.controller.js';

const router = express.Router();
router.get('/', getLanguages);
// router.post('/', roleMiddleware([ROLES.SUPERADMIN, ROLES.ADMIN]), addLanguage);
// router.put('/', roleMiddleware([ROLES.SUPERADMIN, ROLES.ADMIN]), updateLanguage);
// router.delete('/', roleMiddleware([ROLES.SUPERADMIN, ROLES.ADMIN]), deleteLanguage);
router.post('/', addLanguage);
router.put('/', updateLanguage);
router.delete('/', deleteLanguage);

export default router;
