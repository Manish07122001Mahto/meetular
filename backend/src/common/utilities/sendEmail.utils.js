import dotenv from 'dotenv';
dotenv.config();
import { templates } from '../templates/index.js';
import { sendMail } from '../service/email.service.js';
import { EmailTemplateType } from '../enum/email.templateType.enum.js';
import { createNodemailerClient } from '../../config/clients/email/nodemailer.client.js';

const client = createNodemailerClient({
  host: 'smtp.gmail.com',
  port: 465,
  user: process.env.NODE_MAILER_EMAIL_USER,
  pass: process.env.NODE_MAILER_EMAIL_PASS,
});

export const sendOTPEmail = async (to, name, otp) => {
  try {
    return await sendMail(
      client,
      templates,
      EmailTemplateType.OTP,
      to, //to address
      { otp, name }, // data
      'Your OTP Code', //subject
    );
  } catch (err) {
    console.error('Failed to send OTP email:', err);
    throw err;
  }
};

export const sendWelcomeEmail = async (to, name, uniqueUserName) => {
  try {
    return await sendMail(
      client,
      templates,
      EmailTemplateType.WELCOME,
      to, //to address
      { name, uniqueUserName }, //data
      'Welcome to Meetular', //subject
    );
  } catch (err) {
    console.error('Failed to send Welcome email:', err);
    throw err;
  }
};
