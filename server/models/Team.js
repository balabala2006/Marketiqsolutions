const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  role: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  bio: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    trim: true,
    maxlength: 20
  },
  social: {
    linkedin: {
      type: String,
      trim: true
    },
    twitter: {
      type: String,
      trim: true
    },
    instagram: {
      type: String,
      trim: true
    },
    github: {
      type: String,
      trim: true
    }
  },
  image: {
    type: String,
    trim: true
  },
  department: {
    type: String,
    enum: ['leadership', 'marketing', 'development', 'design', 'content', 'sales', 'operations'],
    default: 'marketing'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFounder: {
    type: Boolean,
    default: false
  },
  joinDate: {
    type: Date,
    default: Date.now
  },
  skills: [{
    type: String,
    trim: true,
    maxlength: 50
  }],
  achievements: [{
    type: String,
    trim: true,
    maxlength: 500
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
teamSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for better search performance
teamSchema.index({ name: 'text', role: 'text', bio: 'text' });
teamSchema.index({ isActive: 1, isFounder: -1, joinDate: -1 });

module.exports = mongoose.model('Team', teamSchema);


