import logger from '../config/logger/logger.config.js';

const roleMiddleware = (role) => (req, res, next) => {
  if (!role.includes(req.user?.role)) {
    logger.warn(`Access denied for user ${req.user?.email} with role ${req.user?.role}`);
    return res.status(403).json({ message: 'Access denied' });
  }
  next();
};

export default roleMiddleware;
