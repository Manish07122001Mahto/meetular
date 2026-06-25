import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cookieParser from 'cookie-parser';
import logger from './src/config/logger/logger.config.js';
import { API_V1 } from './src/common/constant/routePath.js';
import authMiddleware from './src/middleware/auth.middleware.js';
import authRoute from './src/core/routes/auth/auth.route.js';
import profileRoute from './src/core/routes/profile/profile.route.js';
import languageRoute from './src/core/routes/language/language.route.js';
import roomRoute from './src/core/routes/room/room.route.js';
import CORS from './src/config/cors/cors.config.js';
import { FirebaseConnect } from './src/config/dbConfig/firebase.connect.js';
import { initializeRedis } from './src/config/clients/redis/redis.client.js';
const app = express();
app.use(CORS());
app.options(/(.*)/, CORS());
app.use(cookieParser());
app.use(express.json());
const PORT = process.env.PORT || 8000;
app.use((req, res, next) => {
  res.on('finish', () => {
    logger.info(
      JSON.stringify({
        route: req.originalUrl,
        method: req.method,
        status: res.statusCode,
        body: req.body || {},
      }),
    );
  });
  next();
});
app.get(`${API_V1}/`, (req, res) => {
  res.send('Hello there, How are you today?');
});
app.get(`${API_V1}/check-session`, (req, res) => {
  try {
    const token = req.cookies.MSID;
    if (!token) {
      return res.status(401).json({ loggedIn: false, message: 'Unauthorized: No token provided' });
    }
    res.status(200).json({ loggedIn: true, user: req.user });
  } catch (error) {
    return res.status(401).json({ loggedIn: false, message: 'Unauthorized: Invalid token' });
  }
});

//Routes
app.use(`${API_V1}/auth`, authRoute);
app.use(`${API_V1}/profile`, authMiddleware, profileRoute);
app.use(`${API_V1}/language`, authMiddleware, languageRoute);
app.use(`${API_V1}/room`, authMiddleware, roomRoute);

const startServer = async () => {
  try {
    app.listen(PORT, async () => {
      logger.info(`🚀 Server is running on port ${PORT}`);
      await initializeRedis();
      await FirebaseConnect();
    });
  } catch (error) {
    logger.error(`❌ Server failed to start: ${error.message}`);
    process.exit(1);
  }
};
startServer();
