import dotenv from 'dotenv';
dotenv.config();

import { NexaServer } from './app';
import config from './config';
import { logger } from './utils/logger';

const server = new NexaServer();
server.load();
server.initiate();
server.launch(config.PORT);

process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Rejection', err);
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception', err);
  process.exit(1);
});
