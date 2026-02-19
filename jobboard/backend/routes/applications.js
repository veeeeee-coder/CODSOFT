const express = require('express');
const multer = require('multer');
const path = require('path');
const nodemailer = require('nodemailer');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { protect, candidateOnly, employerOnly } = require('../middleware/auth');
const router = express.Router();

// Multer setup for resume uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `resume_${Date.now()}${path.extname(file.originalname)}`),
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx'];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) cb(null, true);
    else cb(new Error('Only PDF and Word documents allowed'));
  },
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

// Send email notification
const sendEmail = async (to, subject, text) => {
  try {
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });
    await transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text });
  } catch (err) {
    console.log('Email not sent (check .env config):', err.message);
  }
};

// @route POST /api/applications - Apply for a job
router.post('/', protect, candidateOnly, upload.single('resume'), async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    
    // Check if already applied
    const existing = await Application.findOne({ job: jobId, candidate: req.user._id });
    if (existing) return res.status(400).json({ message: 'You have already applied for this job' });

    const job = await Job.findById(jobId).populate('employer');
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const application = await Application.create({
      job: jobId,
      candidate: req.user._id,
      coverLetter,
      resume: req.file ? req.file.filename : req.user.resume,
    });

    // Increment application count
    await Job.findByIdAndUpdate(jobId, { $inc: { applicationsCount: 1 } });

    // Send email to candidate
    await sendEmail(
      req.user.email,
      `Application Submitted - ${job.title}`,
      `Hi ${req.user.name},\n\nYour application for "${job.title}" at ${job.company} has been submitted successfully!\n\nWe'll notify you about updates.\n\nGood luck!\nJobBoard Team`
    );

    // Send email to employer
    if (job.employer) {
      await sendEmail(
        job.employer.email,
        `New Application - ${job.title}`,
        `Hi ${job.employer.name},\n\nA new application has been received for "${job.title}" from ${req.user.name}.\n\nLogin to your dashboard to review it.\n\nJobBoard Team`
      );
    }

    res.status(201).json({ message: 'Application submitted successfully!', application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/applications/my - Candidate's applications
router.get('/my', protect, candidateOnly, async (req, res) => {
  try {
    const apps = await Application.find({ candidate: req.user._id })
      .populate('job', 'title company location type')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route GET /api/applications/job/:jobId - Employer sees applications for a job
router.get('/job/:jobId', protect, employerOnly, async (req, res) => {
  try {
    const apps = await Application.find({ job: req.params.jobId })
      .populate('candidate', 'name email skills bio')
      .sort({ createdAt: -1 });
    res.json(apps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route PUT /api/applications/:id/status - Update application status
router.put('/:id/status', protect, employerOnly, async (req, res) => {
  try {
    const app = await Application.findById(req.params.id)
      .populate('candidate', 'name email')
      .populate('job', 'title company');
    if (!app) return res.status(404).json({ message: 'Application not found' });

    app.status = req.body.status;
    await app.save();

    // Notify candidate of status update
    await sendEmail(
      app.candidate.email,
      `Application Update - ${app.job.title}`,
      `Hi ${app.candidate.name},\n\nYour application for "${app.job.title}" has been updated.\n\nNew Status: ${app.status}\n\nThank you!\nJobBoard Team`
    );

    res.json(app);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
