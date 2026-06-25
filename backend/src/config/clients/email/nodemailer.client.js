import nodemailer from 'nodemailer';

export const createNodemailerClient = ({ host, port, user, pass }) => {
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const sendEmail = async (to, subject, html) => {
    const mailOptions = {
      from: `"Meetular" <${user}>`,
      to,
      subject,
      html,
    };
    return transporter.sendMail(mailOptions);
  };

  return { sendEmail };
};
