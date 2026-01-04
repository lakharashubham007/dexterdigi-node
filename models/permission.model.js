const mongoose = require('mongoose');

const PermissionSchema = new mongoose.Schema(
  {
    permission_name: {
      type: String,
      required: [true, 'Permission name is required.'],
      trim: true,
      maxlength: [255, 'Permission name must not exceed 255 characters.'],
    },
    route: {
      type: String,
      required: [true, 'Route is required.'],
      trim: true,
      maxlength: [255, 'Route must not exceed 255 characters.'],
    },
    module_name: {
      type: String,
      required: [true, 'Module name is required.'],
      trim: true,
      maxlength: [255, 'Module name must not exceed 255 characters.'],
    },
    type: {
      type: String,
      enum: {
        values: ['Create', 'View', 'Update', 'Delete',"Status"],
        message: 'Type must be one of Create, Read, Update, or Delete.',
      },
      required: [true, 'Type is required.'],
      trim: true,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }, // Timestamp fields
  }
);

const Permission = mongoose.model('Permission', PermissionSchema);

module.exports.Permission = Permission;
