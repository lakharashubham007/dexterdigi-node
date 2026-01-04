const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  employees: [
   { 
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admins', // Reference to Employee collection
      required: true, // Ensure a value is provided
    },
  
  ],
  project: {    
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project', // Reference to Employee collection
      required: true, // Ensure a value is provided
    
    
  },
  team_lead: 
     {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admins', // Reference to Employee collection
      required: true, // Ensure a value is provided
    
  },
  start_date: {
    type: Date,
    required: true,
  },
  end_date: {
    type: Date,
    default:null
  },
  status: {
    type: String,
    enum: ['Working', 'On-Hold'],
    default:"On-Hold"
  },
  project_resources: [

      {type: String, // URLs or file paths
    }
  ],
  communication_channels: [
    {
      type: String, // URLs or platform identifiers
    },
   
  ],
  details:{
    type: String, // URLs or file paths
  },
  is_active: {
    type: Boolean,
   
    default:true
  },
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt fields
});
const Team=mongoose.model('Team', teamSchema);

module.exports.Team = Team
