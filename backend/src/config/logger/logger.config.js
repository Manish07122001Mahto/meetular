import { createLogger, format, transports } from 'winston';
import winston from 'winston';
const logColors = {
  error: 'red',
  warn: 'yellow',
  info: 'green',
  debug: 'blue',
};
winston.addColors(logColors);
const logger = createLogger({
  level: 'debug',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    format.printf(({ timestamp, level, message }) => {
      const logObject = {
        Timestamp: Date.now(),
        Message: message,
      };
      const colorizer = format.colorize().colorize(level, `[${level.toUpperCase()}]`);
      return `${timestamp} ${colorizer}: ${JSON.stringify(logObject)}`;
    }),
  ),
  transports: [new transports.Console()],
});
export default logger;
