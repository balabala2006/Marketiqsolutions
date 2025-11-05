const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  type: {
    type: String,
    required: true,
    enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'],
    default: 'Full-time'
  },
  location: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  requirements: [{
    type: String,
    trim: true,
    maxlength: 500
  }],
  responsibilities: [{
    type: String,
    trim: true,
    maxlength: 500
  }],
  benefits: [{
    type: String,
    trim: true,
    maxlength: 200
  }],
  salary: {
    min: Number,
    max: Number,
    currency: {
      type: String,
      default: 'INR'
    }
  },
  experience: {
    min: Number,
    max: Number
  },
  skills: [{
    type: String,
    trim: true,
    maxlength: 50
  }],
  department: {
    type: String,
    enum: ['marketing', 'development', 'design', 'content', 'sales', 'operations'],
    default: 'marketing'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isRemote: {
    type: Boolean,
    default: false
  },
  applicationEmail: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  applicationDeadline: Date,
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
careerSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for better search performance
careerSchema.index({ title: 'text', description: 'text', skills: 'text' });
careerSchema.index({ isActive: 1, createdAt: -1 });

module.exports = mongoose.model('Career', careerSchema);


