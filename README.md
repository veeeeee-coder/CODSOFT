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



# 📌 Task 2: Online Quiz Maker

## 📖 Project Overview

An interactive quiz platform that allows users to:

- ✅ Create quizzes  
- 📝 Attempt quizzes  
- 🎯 Get instant results and feedback  

This project provides a complete quiz management system with authentication, real-time scoring, and responsive UI.

---

## ✨ Features

### 🏠 Home Page
- Welcome message
- Option to create a quiz
- Option to take a quiz

---

### 📝 Quiz Creation
- Create new quizzes
- Add multiple-choice questions
- Set correct answers
- Save quizzes to database

---

### 🎯 Quiz Taking
- Questions displayed one at a time
- Multiple choice options
- User answer selection
- Navigation between questions

---

### 📊 Quiz Results
- Final score display
- Correct answers shown
- Immediate feedback after submission

---

### 📚 Quiz Listing
- Browse all available quizzes
- Select and attempt quizzes
- View quiz details

---

### 🔐 User Authentication
- User registration
- Secure login
- JWT-based authentication
- Personalized quiz experience

---

### 📱 Mobile Responsive
- Optimized for all screen sizes
- Works smoothly on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

### Frontend
- React.js
- HTML5
- CSS3

### Backend
- Node.js
- Express.js

### Database
- MongoDB / PostgreSQL

### Authentication
- JWT (JSON Web Token)

---

## 🚀 Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/online-quiz-maker.git
cd online-quiz-maker
