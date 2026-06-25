import { createClient } from 'redis';
import dotenv from 'dotenv';
import logger from '../../logger/logger.config.js';
dotenv.config();

const { REDIS_ENDPOINT, REDIS_PORT, REDIS_PASSWORD, NODE_SERVER_ENV } = process.env;

let redisClient;

export const initializeRedis = async () => {
  if (redisClient) return redisClient; // singleton

  const isProduction = NODE_SERVER_ENV === 'production';

  redisClient = createClient({
    password: REDIS_PASSWORD,
    socket: {
      host: REDIS_ENDPOINT,
      port: Number(REDIS_PORT),
      ...(isProduction && { tls: {} }), 
    },
  });

  redisClient.on('connect', () => logger.info('🟢 Redis db connected successfully'));

  redisClient.on('error', (err) => logger.error('🔴 Redis error:', err));

  await redisClient.connect();
  return redisClient;
};

export const getRedisClient = () => {
  if (!redisClient) throw new Error('Redis client not initialized');
  return redisClient;
};
