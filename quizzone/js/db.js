/* =============================================
   QuizZone – Database Layer (db.js)
   All data is stored in the browser's localStorage.
   Think of this as your "fake database" for the project.
   ============================================= */

// Default data that loads the first time the app runs
const DEFAULT_DB = {
  users: [
    {
      id: "u1",
      username: "demo",
      email: "demo@quizzone.io",
      password: "demo123"
    }
  ],
  quizzes: [
    {
      id: "qz1",
      title: "Web Development Basics",
      description: "Test your knowledge of HTML, CSS, and JavaScript!",
      category: "Technology",
      author: "demo",
      authorId: "u1",
      createdAt: Date.now() - 86400000 * 2,
      questions: [
        {
          text: "What does HTML stand for?",
          options: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "Hyperlink and Text Markup Language",
            "None of these"
          ],
          correct: 0
        },
        {
          text: "Which CSS property is used to change the text color?",
          options: ["font-color", "color", "text-color", "foreground"],
          correct: 1
        },
        {
          text: "What does JS stand for?",
          options: ["Java Styles", "JavaScript", "Just Script", "JavaSource"],
          correct: 1
        },
        {
          text: "Which HTML tag is used for the largest heading?",
          options: ["<h6>", "<head>", "<h1>", "<title>"],
          correct: 2
        }
      ]
    },
    {
      id: "qz2",
      title: "Fun Science Quiz",
      description: "How well do you know basic science concepts?",
      category: "Science",
      author: "demo",
      authorId: "u1",
      createdAt: Date.now() - 86400000 * 4,
      questions: [
        {
          text: "What is the chemical symbol for water?",
          options: ["O2", "H2O", "CO2", "HO"],
          correct: 1
        },
        {
          text: "How many planets are in our Solar System?",
          options: ["7", "8", "9", "10"],
          correct: 1
        },
        {
          text: "What gas do plants absorb from the atmosphere?",
          options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
          correct: 2
        }
      ]
    },
    {
      id: "qz3",
      title: "General Knowledge Challenge",
      description: "A mix of trivia from history, geography, and culture.",
      category: "General",
      author: "demo",
      authorId: "u1",
      createdAt: Date.now() - 86400000 * 1,
      questions: [
        {
          text: "Which country has the largest population in the world?",
          options: ["USA", "Russia", "India", "China"],
          correct: 3
        },
        {
          text: "What is the capital city of Japan?",
          options: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
          correct: 2
        },
        {
          text: "Who painted the Mona Lisa?",
          options: ["Vincent Van Gogh", "Michelangelo", "Pablo Picasso", "Leonardo da Vinci"],
          correct: 3
        },
        {
          text: "In which year did World War II end?",
          options: ["1942", "1944", "1945", "1950"],
          correct: 2
        }
      ]
    }
  ],
  attempts: []
};

/* ---- Read from localStorage ---- */
function getDB() {
  const stored = localStorage.getItem("quizzone_db");
  if (stored) {
    return JSON.parse(stored);
  }
  // First time: save default data and return it
  saveDB(DEFAULT_DB);
  return DEFAULT_DB;
}

/* ---- Write to localStorage ---- */
function saveDB(data) {
  localStorage.setItem("quizzone_db", JSON.stringify(data));
}

/* ---- Helper: get all quizzes ---- */
function getAllQuizzes() {
  return getDB().quizzes;
}

/* ---- Helper: get one quiz by ID ---- */
function getQuizById(id) {
  return getDB().quizzes.find(q => q.id === id) || null;
}

/* ---- Helper: save a new quiz ---- */
function saveQuiz(quiz) {
  const db = getDB();
  quiz.id = "qz" + Date.now();
  quiz.createdAt = Date.now();
  db.quizzes.unshift(quiz);  // add to the beginning of the list
  saveDB(db);
  return quiz.id;
}

/* ---- Helper: delete a quiz ---- */
function deleteQuiz(id) {
  const db = getDB();
  db.quizzes = db.quizzes.filter(q => q.id !== id);
  saveDB(db);
}

/* ---- Helper: save a quiz attempt (score) ---- */
function saveAttempt(attempt) {
  const db = getDB();
  if (!db.attempts) db.attempts = [];
  db.attempts.push({
    id: "att" + Date.now(),
    ...attempt,
    takenAt: Date.now()
  });
  saveDB(db);
}

/* ---- Helper: build quiz card HTML ---- */
/* This is shared between multiple pages */
function buildQuizCard(quiz) {
  const daysAgo = Math.floor((Date.now() - quiz.createdAt) / 86400000);
  const posted = daysAgo === 0 ? "Today" : daysAgo === 1 ? "Yesterday" : daysAgo + " days ago";

  return `
    <div class="quiz-card" onclick="window.location.href='pages/take.html?id=${quiz.id}'">
      <div class="quiz-card-top">
        <span class="badge">${quiz.category || "General"}</span>
      </div>
      <div class="quiz-card-title">${quiz.title}</div>
      <div class="quiz-card-meta">${quiz.questions.length} Questions</div>
      <div class="text-muted" style="font-size: .82rem; line-height: 1.5;">
        ${quiz.description || ""}
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
        <span class="quiz-card-author">by ${quiz.author}</span>
        <span class="text-muted" style="font-size: .75rem;">${posted}</span>
      </div>
      <a href="pages/take.html?id=${quiz.id}" class="btn btn-primary btn-sm" style="align-self: flex-start; margin-top: 4px;">
        Play Now →
      </a>
    </div>
  `;
}
