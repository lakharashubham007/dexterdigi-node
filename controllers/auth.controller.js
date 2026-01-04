const httpStatus = require("http-status");
const catchAsync = require("../utils/catchAsync");
const { authService, userService, tokenService } = require("../services");




const register = catchAsync(async (req, res) => {
  const user = await userService.createUser(req.body);
  const tokens = await tokenService.generateAuthTokens(user);
  res.status(httpStatus.CREATED).send({
    user,
    tokens,
    message: "User Created Successfully",
    success: true,
  });
});

const registerClient = catchAsync(async (req, res) => {
  const client = await userService.createClient(req.body);
  const tokens = await tokenService.generateClientAuthTokens(client);
  res.status(httpStatus.CREATED).send({
    client,
    tokens,
    message: "User Created Successfully",
    success: false,
  });
});

const getAdmins = async (req, res) => {
  const { page = 1, limit = 10, sort = "", search = "" } = req.query;

  const options = {
    page: parseInt(page, 10),
    limit: parseInt(limit, 10),
    sort,
    search,
  };

  try {
    const admins = await userService.getAdmins(options);
    res.json({ success: true, admins: admins });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// Read user by ID
const getUserById = async (req, res) => {
  try {
    const user = await userService.findEmployeeById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    console.log(error, "---------------error---------------");
    res.status(500).json({ message: "Error fetching user", error });
  }
};

// Update
const updateUser = async (req, res) => {
  const image = req.files?.image
    ? req.files.image[0].filename
    : req?.body?.image;
  try {
    const updatedUser = await userService.updateEmployee(req.params.id, {
      ...req.body,
      image,
    });
    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });
    res.status(200).json({
      message: "User updated successfully",
      user: updatedUser,
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error });
  }
};

// Delete
const deleteUser = async (req, res) => {
  try {
    const deletedUser = await userService.deleteClient(req.params.id);
    if (!deletedUser)
      return res.status(404).json({ message: "User not found" });
    res
      .status(200)
      .json({ message: "User deleted successfully", success: true });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error });
  }
};

const requestOtp = async (req, res) => {
  const { email } = req.body; // User's email to send OTP

  if (!email) {
    return res.status(400).json({
      message: "Email is required",
      success: false,
    });
  }

  try {
    const result = await authService.sendOtp(email);
    return res.status(result.statusCode).send(result.response);
  } catch (error) {
    console.error("Error in requestOtp controller:", error); // Log the error for debugging
    return res.status(500).send({ message: "Server error", success: false });
  }
};

const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const result = await authService.verifyOtp(email, otp);
    return res.status(result.statusCode).send(result.response);
  } catch (error) {
    return res.status(500).send({ message: "Server error", success: false });
  }
};

const resetPassword = catchAsync(async (req, res) => {
  const { email, phone, otp, newPassword, confirmPassword } = req.body;
  const result = await authService.resetPassword({
    email,
    phone,
    otp,
    newPassword,
    confirmPassword,
  });

  res.status(result.statusCode).json(result.response);
});

// const login = catchAsync(async (req, res) => {
//   const { email, password } = req.body;
//   const user = await authService.loginUserWithEmailAndPassword(email, password);
//   const tokens = await tokenService.generateAuthTokens(user);
//   res.status(httpStatus.OK).send({ message: 'Login successfully', user, tokens });
// });

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await authService.loginUserWithEmailAndPassword(
      email,
      password
    );
    const tokens = await tokenService.generateAuthTokens(user);

    res.status(httpStatus.OK).json({
      message: "Login successful",
      user,
      tokens,
    });
  } catch (error) {
    console.error("Login error:", error.message);

    if (error.message === "Incorrect email or password") {
      return res.status(httpStatus.UNAUTHORIZED).json({
        message: "Email or password is incorrect",
      });
    }

    res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      message: "An unexpected error occurred",
    });
  }
});

//loginClient
const loginClient = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  console.log("email and pass", email, password);
  const client = await authService.loginClientWithEmailAndPassword(
    email,
    password
  );
  const tokens = await tokenService.generateClientAuthTokens(client);
  res
    .status(httpStatus.OK)
    .send({ message: "Login successfully", client, tokens });
});

const loginRestaurant = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const vendor = await authService.loginVendorWithEmailAndPassword(
    email,
    password
  );
  const tokens = await tokenService.generateVendorAuthTokens(vendor);
  res
    .status(httpStatus.OK)
    .send({ message: "Login successfully", vendor, tokens });
});

const loginEmployee = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const user = await authService.loginUserWithEmailAndPassword(email, password);
  const tokens = await tokenService.generateAuthTokens(user);
  res
    .status(httpStatus.OK)
    .send({ message: "Login successfully", user, tokens });
});

const logout = catchAsync(async (req, res) => {
  const { token } = req.body;
  await authService.logoutUser(token);
  res.status(httpStatus.OK).send({ message: "Logout successful" });
});




// const refreshAccessToken = async (req, res) => {
//   const { rememberToken } = req.body;
  
//   if (!rememberToken) {
//     return res
//       .status(httpStatus.BAD_REQUEST)
//       .json({ message: "Remember token required" });
//   }

//   try {
//     // Verify token signature & decode
//     const decoded = jwt.verify(rememberToken, config.jwt.secret);

//     // Check token type
//     if (decoded.type !== tokenTypes.REFRESH) {
//       return res
//         .status(httpStatus.UNAUTHORIZED)
//         .json({ message: "Invalid token type" });
//     }

//     // Find user by ID & verify token in DB & expiry
//     const user = await Admins.findById(decoded.sub);

//     if (!user) {
//       return res
//         .status(httpStatus.UNAUTHORIZED)
//         .json({ message: "User not found" });
//     }

//     if (user.remember_token !== rememberToken) {
//       return res
//         .status(httpStatus.UNAUTHORIZED)
//         .json({ message: "Token mismatch" });
//     }

//     if (user.remember_token_expires < new Date()) {
//       return res
//         .status(httpStatus.UNAUTHORIZED)
//         .json({ message: "Remember token expired" });
//     }

//     // Generate new access token
//     const accessTokenExpires = Math.floor(Date.now() / 1000) + 1 * 60; // 15 minutes
//     const newAccessToken = jwt.sign(
//       {
//         sub: user._id,
//         iat: Math.floor(Date.now() / 1000),
//         type: tokenTypes.ACCESS,
//         exp: accessTokenExpires,
//       },
//       config.jwt.secret
//     );

//     // Extend remember token expiry (e.g., +7 days from now)
//     const newRememberExpiry = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
//     user.remember_token_expires = newRememberExpiry;
//     await user.save();

//     res.status(httpStatus.OK).json({
//       accessToken: newAccessToken,
//       accessTokenExpires: new Date(accessTokenExpires * 1000),
//       rememberToken: rememberToken, // unchanged
//       rememberTokenExpires: newRememberExpiry,
//     });
//   } catch (err) {
//     console.error(err);
//     return res
//       .status(httpStatus.UNAUTHORIZED)
//       .json({ message: "Invalid or expired token" });
//   }
// };

const refreshAccessToken = catchAsync(async (req, res) => {
  const { rememberToken } = req.body;

  const data = await authService.refreshAccessToken(rememberToken);

  res.status(httpStatus.OK).json({
    ...data,
    message: "Access token refreshed successfully",
    success: true,
  });
});

module.exports = {
  getAdmins,
  register,
  getUserById,
  updateUser,
  deleteUser,
  requestOtp,
  resetPassword,
  verifyOtp,
  login,
  logout,
  loginRestaurant,
  loginEmployee,
  registerClient,
  loginClient,
  refreshAccessToken,
};
