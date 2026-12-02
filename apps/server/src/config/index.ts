import dotenv from 'dotenv';

dotenv.config();

const parseClientUrls = (): string[] => {
  const raw = process.env.CLIENT_URLS || process.env.CLINT_URLS || 'http://localhost:3000';
  return raw
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean);
};

const config = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || '5000',
  DATABASE_URL: process.env.DATABASE_URL || 'mongodb://localhost:27017/nexaforge?directConnection=true',
  CLIENT_URLS: parseClientUrls(),
  BCRYPT_SALT_ROUNDS: process.env.BCRYPT_SALT_ROUNDS || '10',
  DEFAULT_USER_PASS: process.env.DEFAULT_PASS || 'NexaForge@123',
  SUPER_ADMIN: {
    EMAIL: process.env.SUPER_ADMIN_EMAIL || 'superadmin@nexaforge.io',
    PASS: process.env.DEFAULT_PASS || 'NexaForge@123',
  },
  TOKEN: {
    ACCESS_TOKEN_SECRET:
      process.env.ACCESS_TOKEN_SECRET ||
      process.env.JWT_ACCESS_SECRET ||
      'nexaforge_access_secret_key_change_in_production_2026',
    ACCESS_TOKEN_EXPIRES_TIME:
      process.env.ACCESS_TOKEN_EXPIRES_TIME || process.env.JWT_ACCESS_EXPIRES_IN || '7d',
    REFRESH_TOKEN_SECRET:
      process.env.REFRESH_TOKEN_SECRET ||
      process.env.JWT_REFRESH_SECRET ||
      'nexaforge_refresh_secret_key_change_in_production_2026',
    REFRESH_TOKEN_EXPIRES_TIME:
      process.env.REFRESH_TOKEN_EXPIRES_TIME || process.env.JWT_REFRESH_EXPIRES_IN || '30d',
    FORGOT_TOKEN_SECRET:
      process.env.FORGOT_TOKEN_SECRET ||
      'nexaforge_forgot_secret_key_change_in_production_2026',
    FORGOT_TOKEN_EXPIRES_TIME: process.env.FORGOT_TOKEN_EXPIRES_TIME || '15m',
  },
  SMTP: {
    HOST: process.env.SMTP_HOST || 'localhost',
    PORT: process.env.SMTP_PORT || '1025',
    USER: process.env.SMTP_USER || '',
    PASS: process.env.SMTP_PASS || '',
    FROM: process.env.FROM_EMAIL || 'no-reply@nexaforge.io',
  },
  MINIO: {
    ENDPOINT: process.env.MINIO_ENDPOINT || 'http://localhost:9000',
    PUBLIC_URL: process.env.MINIO_PUBLIC_URL || 'http://localhost:9000',
    ACCESS_KEY: process.env.MINIO_ACCESS_KEY || 'nexaforge_admin',
    SECRET_KEY: process.env.MINIO_SECRET_KEY || 'nexaforge_minio_secret_2026',
    BUCKET: process.env.MINIO_BUCKET || 'nexaforge-uploads',
    REGION: process.env.MINIO_REGION || 'us-east-1',
  },
};

export default config;
