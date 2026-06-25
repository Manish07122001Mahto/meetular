import { extractToken } from '../common/utilities/extractToken.js';
import { verifyAccessToken } from '../common/utilities/jwt.token.util.js';
import logger from '../config/logger/logger.config.js';

const authMiddleware = (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    logger.error('Unauthorized Access: No token provided');
    return res.status(401).json({ message: 'Unauthorized Access: No token provided' });
  }
  const result = verifyAccessToken(token);
  if (!result.valid) {
    logger.debug('Invalid or Expired Token');
    return res.status(403).json({ message: 'Invalid or Expired Token', error: result.error });
  }
  req.user = result.decoded;
  next();
};

export default authMiddleware;
