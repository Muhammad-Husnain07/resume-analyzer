const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  resume: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resume',
    required: true
  },
  extractedSkills: [{
    type: String,
    trim: true
  }],
  suggestedJobRoles: [{
    type: String,
    trim: true
  }],
  resumeStrengths: [{
    type: String,
    trim: true
  }],
  missingSkills: [{
    type: String,
    trim: true
  }],
  improvementSuggestions: [{
    type: String,
    trim: true
  }],
  aiModel: {
    type: String,
    default: 'gpt-4'
  }
}, {
  timestamps: true
});

analysisSchema.index({ user: 1, createdAt: -1 });
analysisSchema.index({ user: 1, suggestedJobRoles: 1 });
analysisSchema.index({ user: 1, extractedSkills: 1 });

module.exports = mongoose.model('Analysis', analysisSchema);
