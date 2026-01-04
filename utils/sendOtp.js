const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendOtp = async (to, otp) => {
  const mailOptions = {
    from: `"DexterDigi Support" <${process.env.EMAIL_USER}>`,
    to,
    subject: "🔐 Your One-Time Password (OTP) - DexterDigi",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="color: #2e86de;">DexterDigi Verification Code</h2>
        <p>Hello,</p>
        <p>Your one-time password (OTP) is:</p>
        <div style="font-size: 24px; font-weight: bold; margin: 10px 0; color: #d35400;">
          ${otp}
        </div>
        <p>This code is valid for <strong>5 minutes</strong>.</p>
        <br/>
        <p>Thank you,<br/>The DexterDigi Team</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendOtp;
