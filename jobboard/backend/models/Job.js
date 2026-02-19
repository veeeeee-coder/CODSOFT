const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'], required: true },
  salary: { type: String },
  description: { type: String, required: true },
  requirements: [String],
  skills: [String],
  employer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isActive: { type: Boolean, default: true },
  applicationsCount: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Job', JobSchema);
