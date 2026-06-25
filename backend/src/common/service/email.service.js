/**
 * Sends an email using the given client and template type.
 *
 * @param {Object} client - The email client instance.
 * @param {Object} templates - A collection of email templates keyed by type (e.g., { otp, welcome }).
 * @param {string} type - The type of email template to use (must match a key in templates).
 * @param {string} to - Recipient email address.
 * @param {Object} data - Data object to be passed into the chosen template (e.g., { name, otp }).
 * @param {string} subject - Subject line of the email.
 *
 * @example
 * await sendMail(
 *   client,
 *   templates,
 *   "otp",
 *   "user@example.com",
 *   { otp: "123456", name: "John" },
 *   "Your OTP Code"
 * );
 */

export const sendMail = async (client, templates, type, to, data, subject) => {
  const template = templates[type];
  if (!template) throw new Error(`Template "${type}" not found`);
  const html = template(data);
  return client.sendEmail(to, subject, html);
};
