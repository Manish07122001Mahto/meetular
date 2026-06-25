import { EmailTemplateType } from '../enum/email.templateType.enum.js';
import { otpTemplate } from './otp.template.js';
import { welcomeTemplate } from './welcome.template.js';

export const templates = {
  [EmailTemplateType.OTP]: otpTemplate,
  [EmailTemplateType.WELCOME]: welcomeTemplate,
};
