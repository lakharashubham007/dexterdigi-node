const jwt = require("jsonwebtoken");
const config = require("../config/config");
const { tokenTypes } = require("../config/tokens");
// const { Admins } = require("../models/user.model");
const { Admins } = require("../models/admins.model");
const { Vendors, Clients } = require("../models");



const generateToken = (userId, expires, type, secret = config.jwt.secret) => {
  const basePayload = {
    sub: userId,
    iat: Math.floor(Date.now() / 1000),
    exp: expires,
    type: type,
  };

  if (type === tokenTypes.ACCESS) {
    basePayload.scope = 'access';
  } else if (type === tokenTypes.REFRESH) {
    basePayload.scope = 'refresh';
  }

  return jwt.sign(basePayload, secret);
};


// const generateAuthTokens = async (user) => {
  
//   const accessTokenExpires = Math.floor(Date.now() / 1000) + 15 * 24 * 60 * 60; // 15 days in seconds

//   const accessToken = generateToken(
//     user._id,
//     accessTokenExpires,
//     tokenTypes.ACCESS
//   );

//   await Admins.updateOne(
//     { _id: user._id },
//     { $set: { remembertoken: accessToken } }
//   );


//   // Retrieve the updated user document
//   const updatedUser = await Admins.findById(user._id);


//   return {
//     token: accessToken,
//     expires: new Date(accessTokenExpires * 1000),
//     user: updatedUser
// };
// }

const generateAuthTokens = async (user) => {
  // Access token: short-lived (e.g., 15 minutes)
  const accessTokenExpires = Math.floor(Date.now() / 1000) + 45 * 60; // 15 minutes in seconds
 const accessToken = generateToken(
    user._id,
    accessTokenExpires,
    tokenTypes.ACCESS,
    config.jwt.accessSecret
  );
  // Remember token: long-lived (e.g., 7 days)
  const rememberTokenExpires = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60; // 7 days in seconds
  const rememberToken = generateToken(
    user._id,
    rememberTokenExpires,
    tokenTypes.REFRESH,
    config.jwt.refreshSecret
  );
  

  // Save remember token and expiry to DB
  await Admins.updateOne(
    { _id: user._id },
    {
      $set: {
        remember_token: rememberToken,
        remember_token_expires: new Date(rememberTokenExpires * 1000),
      },
    }
  );

  // Reload user from DB
  const updatedUser = await Admins.findById(user._id);

  return {
    access: {
      token: accessToken,
      expires: new Date(accessTokenExpires * 1000),
    },
    remember: {
      token: rememberToken,
      expires: new Date(rememberTokenExpires * 1000),
    },
    user: updatedUser,
  };
};

// const generateAuthTokens = async (user) => {
//   // Access token: valid for 1 day
//   const accessTokenExpires = Math.floor(Date.now() / 1000) + 0 * 3 * 60 * 60;
//   const accessToken = generateToken(
//     user._id,
//     accessTokenExpires,
//     tokenTypes.ACCESS
//   );

//   // Remember token: valid for 7 days
//   const rememberTokenExpires = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60;
//   const rememberToken = generateToken(
//     user._id,
//     rememberTokenExpires,
//     tokenTypes.ACCESS
//   );

//   // Save remember token + expiry to database
//   await Admins.updateOne(
//     { _id: user._id },
//     {
//       $set: {
//         remember_token: rememberToken,
//         remember_token_expires: new Date(rememberTokenExpires * 1000),
//       },
//     }
//   );

//   // Reload updated user
//   const updatedUser = await Admins.findById(user._id);

//   return {
//     access: {
//       token: accessToken,
//       expires: new Date(accessTokenExpires * 1000),
//     },
//     remember: {
//       token: rememberToken,
//       expires: new Date(rememberTokenExpires * 1000),
//     },
//     user: updatedUser,
//   };
// };



const generateVendorAuthTokens = async (user) => {
  
  const accessTokenExpires = Math.floor(Date.now() / 1000) + config.jwt.accessExpirationMinutes * 60;

  const accessToken = generateToken(
    user._id,
    accessTokenExpires,
    tokenTypes.ACCESS
  );

  await Vendors.updateOne(
    { _id: user._id },
    { $set: { remembertoken: accessToken } }
  );


  // Retrieve the updated user document
  const updatedUser = await Vendors.findById(user._id);


  return {
    token: accessToken,
    expires: new Date(accessTokenExpires * 1000),
    vendor: updatedUser
};
}


const generateClientAuthTokens = async (user) => {
  
  const accessTokenExpires = Math.floor(Date.now() / 1000) + config.jwt.accessExpirationMinutes * 60;

  const accessToken = generateToken(
    user._id,
    accessTokenExpires,
    tokenTypes.ACCESS
  );

  await Clients.updateOne(
    { _id: user._id },
    { $set: { remembertoken: accessToken } }
  );


  // Retrieve the updated user document
  const updatedUser = await Clients.findById(user._id);


  return {
    token: accessToken,
    expires: new Date(accessTokenExpires * 1000),
    client: updatedUser
};
}

/**
 
  const accessTokenExpires = Math.floor(Date.now() / 1000) + config.jwt.accessExpirationMinutes * 60;
  const accessToken = generateToken(
    user._id,
    accessTokenExpires,
    tokenTypes.ACCESS
  );
  return {
    access: {
      token: accessToken,
      expires: new Date(accessTokenExpires * 1000),
    }
  }



 */

module.exports = {
  generateToken,
  generateAuthTokens,
  generateVendorAuthTokens,
  generateClientAuthTokens
};