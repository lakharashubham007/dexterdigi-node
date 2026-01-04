const httpStatus = require("http-status");
const userService = require("./user.service");
const ApiError = require("../utils/ApiError");
const bcrypt = require("bcryptjs");
const sendOtpUser = require("../utils/sendOtp"); 
const  {sendOtpPhone}  = require("../utils/otpSendPhone");
const { Admins } = require("../models");
const catchAsync = require("../utils/catchAsync");
const jwt = require("jsonwebtoken");
const config = require("../config/config");
const { tokenTypes } = require("../config/tokens");


const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOtp = async (email) => {

  const user = await Admins.findOne({ email });
  
  if (!user) {
    return {
      statusCode: httpStatus.NOT_FOUND,
      response: { message: "User not found", success: false },
    };
  }
 
  const personalEmail = user.personalEmail;
  const phone = user.phone;
  const otp = generateOtp(); 
  const otpExpires = new Date();
  otpExpires.setMinutes(otpExpires.getMinutes() + 5);

  
  user.otp = otp;
  user.otpExpires = otpExpires;

  await user.save();

  if (personalEmail) {
    await sendOtpUser(personalEmail, otp);
    return {
      statusCode: httpStatus.OK,
      response: {
        message: "OTP sent to your email",
        success: true,
      },
    };
  // } else if (phone) {
  //   await sendOtpPhone(phone, otp); // You must define this function (e.g., using Twilio)
  //   return {
  //     statusCode: httpStatus.OK,
  //     response: {
  //       message: "OTP sent to your phone",
  //       success: true,
  //       destination: maskPhone(phone), // Optional for frontend
  //     },
  //   };
  } else {
    return {
      statusCode: httpStatus.BAD_REQUEST,
      response: {
        message: "No personal email not found",
        success: false,
      },
    };
  }
};


// Function to verify OTP
const verifyOtp = async (email, otp) => {
  const user = await Admins.findOne({ email });
 
  

  if (!user) {
    return {
      statusCode: httpStatus.NOT_FOUND,
      response: { message: "User not found", success: false },
    };
  }
  
  if (user.otp !== otp) {
    return {
      statusCode: httpStatus.BAD_REQUEST,
      response: { message: "Invalid OTP", success: false },
    };
  }
  
  if (user.otpExpires < new Date()) {
    return {
      statusCode: httpStatus.BAD_REQUEST,
      response: { message: "OTP has expired", success: false },
    };
  }
  

  return {
    statusCode: httpStatus.OK,
    response: { message: "OTP verified successfully", success: true },
  };
};

const resetPassword = async ({
  email,
  phone,
  newPassword,
  otp,
  confirmPassword,
}) => {
  const identifier = email ? { email } : { phone };
  const user = await Admins.findOne(identifier);
  if (!user) {
    return {
      statusCode: httpStatus.NOT_FOUND,
      response: { message: "User not found", success: false },
    };
  }
  
  if (user.otp !== otp) {
    return {
      statusCode: httpStatus.BAD_REQUEST,
      response: { message: "Invalid OTP", success: false },
    };
  }
  

  if (newPassword !== confirmPassword) {
    return {
      statusCode: httpStatus.BAD_REQUEST,
      response: { message: "Passwords do not match", success: false },
    };
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  user.password = hashedPassword;
  user.otp = null;
  user.otpExpires = null;

  await user.save();

  return {
    statusCode: httpStatus.OK,
    response: { message: "Password reset successfully", success: true },
  };
};

const loginUserWithEmailAndPassword = async (email, password) => {
  const user = await userService.getUserByEmail(email);
  if (!user || !await user.isPasswordMatch(password)) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Incorrect email or password");
  }
  return user;
};

const loginClientWithEmailAndPassword = async (email, password) => {
  const user = await userService.getClientByEmail(email);
  if (!user || !await user.isPasswordMatch(password)) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Incorrect email or password");
  }
  return user;
};

const loginVendorWithEmailAndPassword = async (email, password) => {
  const vendor = await userService.getVendorByEmail(email);
  if (!vendor || !await vendor.isPasswordMatch(password)) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Incorrect email or password");
  }
  return vendor;
};

const logoutUser = catchAsync(async (req, res) => {
  const { rememberToken } = req.body;
  const user = await Admins.findOne({ remember_token: rememberToken });
  if (user) {
    user.remember_token = null;
    user.remember_token_expires = null;
    await user.save();
  }
  res.status(httpStatus.OK).send({ message: "Logout successful" });
});



const logoutVendor = async (token) => {
  const vendor = await userService.getVendorByToken(token);
  if (vendor) {
    vendor.remembertoken = '';
    await vendor.save();
  }
};

const refreshAccessToken = async (rememberToken) => {
  if (!rememberToken) {
    throw new ApiError(httpStatus.BAD_REQUEST, "Remember token required");
  }

  let decoded;

try {
  decoded = jwt.verify(rememberToken, config.jwt.secret);
} catch (err) {
  console.error("JWT verify failed:", err.message);
  throw new ApiError(httpStatus.UNAUTHORIZED, "Invalid or expired token");
}


  if (decoded.type !== tokenTypes.REFRESH) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Invalid token type");
  }

  const user = await Admins.findById(decoded.sub);
  if (!user) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "User not found");
  }

  if (user.remember_token !== rememberToken) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Token mismatch");
  }

  if (user.remember_token_expires < new Date()) {
    throw new ApiError(httpStatus.UNAUTHORIZED, "Remember token expired");
  }

  const accessTokenExpires = Math.floor(Date.now() / 1000) + 45 * 60; // 15 minutes
  const newAccessToken = jwt.sign(
    {
      sub: user._id,
      iat: Math.floor(Date.now() / 1000),
      type: tokenTypes.ACCESS,
      exp: accessTokenExpires,
    },
    config.jwt.secret
  );

  const newRememberExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  user.remember_token_expires = newRememberExpiry;
  await user.save();

  return {
    accessToken: newAccessToken,
    accessTokenExpires: new Date(accessTokenExpires * 1000),
    rememberToken: rememberToken,
    rememberTokenExpires: newRememberExpiry,
    user,
  };
};


module.exports = {
  loginClientWithEmailAndPassword,
  loginVendorWithEmailAndPassword,
  loginUserWithEmailAndPassword,
  logoutUser,
  logoutVendor,
  sendOtp,
  verifyOtp,
  resetPassword,
  refreshAccessToken,
};