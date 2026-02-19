# CODSOFT
💼 JobBoard – Full Stack Job Board Application
CodSoft Internship | Level 2 – Task 1

A beginner-friendly full-stack job board platform built using React.js, Node.js, Express, and MongoDB.

This project allows employers to post jobs and candidates to search and apply for jobs with resume upload and email notifications.

📌 Project Objective

To build a job board website where:

Employers can post and manage job openings

Job seekers can search and apply for jobs

Secure authentication is implemented

Email notifications are sent for applications

Website is fully responsive

✨ Features

🏠 Home Page with hero section, search bar, and featured jobs

📋 Job Listings Page with search & filter by type/location

📄 Job Detail Page with complete job description

🏢 Employer Dashboard

Post, edit, delete jobs

Review applications

👤 Candidate Dashboard

Browse jobs

Apply for jobs

Track application status

📎 Resume Upload (PDF/DOC support)

📧 Email Notifications (Application & status updates)

🔐 JWT Authentication (Secure login & registration)

📱 Mobile Responsive Design

🛠 Tech Stack
Layer	Technology
Frontend	React 18, React Router v6
Backend	Node.js, Express.js
Database	MongoDB + Mongoose
Authentication	JWT + bcryptjs
File Upload	Multer
Email Service	Nodemailer
Styling	Pure CSS
📁 Project Structure
jobboard/
├── backend/          # Node.js + Express API
│   ├── models/       # MongoDB models (User, Job, Application)
│   ├── routes/       # API routes (auth, jobs, applications, users)
│   ├── middleware/   # JWT authentication middleware
│   ├── uploads/      # Uploaded resumes
│   ├── server.js     # Entry point
│   └── .env.example  # Environment variables template
│
└── frontend/         # React application
    ├── public/
    └── src/
        ├── components/
        ├── context/
        └── pages/
