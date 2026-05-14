const nodemailer = require("nodemailer");

const sendEmail = async ({ to, subject, text, html }) => {
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_API_KEY
    }
  });

  const message = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text,
    html
  };
  await transporter.sendMail(message);
};

module.exports = { sendEmail };
