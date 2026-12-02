import nodemailer from 'nodemailer';
import config from '../config';
import { logger } from '../utils/logger';

const createTransporter = () => {
  const hasAuth = Boolean(config.SMTP.USER && config.SMTP.PASS);
  return nodemailer.createTransport({
    host: config.SMTP.HOST,
    port: Number(config.SMTP.PORT),
    secure: Number(config.SMTP.PORT) === 465,
    ...(hasAuth
      ? {
          auth: {
            user: config.SMTP.USER,
            pass: config.SMTP.PASS,
          },
        }
      : {}),
    tls: {
      rejectUnauthorized: false,
    },
  });
};

export async function sandMail(payload: { to: string; subject: string; html: string }) {
  const transporter = createTransporter();
  const info = await transporter.sendMail({
    from: config.SMTP.FROM || config.SMTP.USER || 'no-reply@nexaforge.io',
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
  });

  logger.info(`Email dispatched to ${payload.to}: ${info.messageId}`);
}
