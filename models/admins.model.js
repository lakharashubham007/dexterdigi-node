const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const adminSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },
    lastName: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 20,
      default: null,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      index: true,
    },
    personalEmail: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },
    joiningDate: {
      type: Date,
    },
    image: {
      type: String,
      trim: true,
      maxlength: 100,
      default: null,
    },
    password: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    remember_token: {
      type: String,
      trim: true,
      maxlength: 500,
      default: null,
    },
    remember_token_expires: {
      type: Date,
      default: null,
    },
    role_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "adminRoles",
    },
    department_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      default: null,
    },
    designation_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Designation",
      default: null,
    },
    shiftTime_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shift",
      default: null,
    },
    otp: {
      type: String,
      maxlength: 6,
      default: null,
    },
    otpExpires: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
  }
);

// Static & instance methods
adminSchema.statics.isEmailTaken = async function (email) {
  const user = await this.findOne({ email });
  return !!user;
};

adminSchema.methods.isPasswordMatch = async function (password) {
  const user = this;
  return await bcrypt.compare(password, user.password);
};

const Admins = mongoose.model("Admins", adminSchema);

module.exports.Admins = Admins;
