const mongoose = require('mongoose');
const { teamOptions } = require('../utils/Options');

const taskSchema = new mongoose.Schema({
  category: {
    type: String,
    required: true, // Ensure the task has a category
  },
  name: {
    type: String,
    required: true, // Ensure the task has a name
  },
  details: {
    type: String, // Basic details and features of the task
  },
  resources: [
    {
      type: String, // URLs or file paths for resources such as images or files
    },
  ],
  estimate_time: {
    type: String, // Estimated time for the task, e.g., '2 Hours'
    required: true,
  },
  actual_time: {
    type: String, // Actual time taken to complete the task
  },
  status: {
    type: String,
    enum: ['Working', 'Completed', 'Pending', 'Due','Rework'], // Predefined status values
    default: 'Pending',
  },
  project_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project', // Reference to the person who created the task (e.g., Tech Lead)
    required: true, // Ensure a creator is recorded
  },
  priority: {
    type: String, // Priority level, e.g., High, Medium, Low
    enum: teamOptions.priorityOptions.map(item=>item.label),
    // default: 'Medium',
    required: true,
  },
  start_date: {
    type: Date, // Start date of the task
    required: true,
  },
  due_date: {
    type: Date, // Due date of the task
    required: true,
  },
  end_date: {
    type: Date, // Optional: End date when the task is completed
  },
  assigned_to:[ {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admins', // Reference to the employee assigned to the task
    required: true, // Ensure an employee is assigned
  }],
  created_by: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admins', // Reference to the person who created the task (e.g., Tech Lead)
    required: true, // Ensure a creator is recorded
  },
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt fields
});

const Task = mongoose.model('Task', taskSchema);

module.exports.Task = Task;