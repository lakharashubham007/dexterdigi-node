// utils/otpSender.js
// const twilio = require("twilio");
// require("dotenv").config();
// // Replace with your actual Twilio credentials (store in env for security)
// const accountSid = process.env.TWILIO_ACCOUNT_SID;
// const authToken = process.env.TWILIO_AUTH_TOKEN;
// const fromPhone = process.env.TWILIO_PHONE_NUMBER;

// const client = twilio(accountSid, authToken);

// const sendOtpPhone = async (phone, otp) => {
//   try {
//     const message = await client.messages.create({
//       body: `Your OTP code is: ${otp}`,
//       from: fromPhone,
//       to: phone,
//     });

//     console.log("OTP sent via SMS:", message.sid);
//     return { success: true };
//   } catch (error) {
//     console.error("Failed to send OTP via SMS:", error);
//     return { success: false, error };
//   }
// };

// module.exports = { sendOtpPhone };
