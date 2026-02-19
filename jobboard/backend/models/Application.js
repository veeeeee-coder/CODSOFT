const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  candidate: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  coverLetter: { type: String },
  resume: { type: String }, // file path
  status: { type: String, enum: ['Pending', 'Reviewed', 'Shortlisted', 'Rejected', 'Hired'], default: 'Pending' },
}, { timestamps: true });

module.exports = mongoose.model('Application', ApplicationSchema);
