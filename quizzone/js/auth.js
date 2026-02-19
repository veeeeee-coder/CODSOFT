/* =============================================
   QuizZone – Authentication (auth.js)
   Handles user registration, login, and logout.
   Uses localStorage to remember who is logged in.
   ============================================= */

/* ---- Get currently logged-in user ---- */
function getCurrentUser() {
  const stored = localStorage.getItem("quizzone_user");
  return stored ? JSON.parse(stored) : null;
}

/* ---- Log in a user (save to localStorage) ---- */
function loginUser(user) {
  localStorage.setItem("quizzone_user", JSON.stringify(user));
}

/* ---- Log out the current user ---- */
function logoutUser() {
  localStorage.removeItem("quizzone_user");
  window.location.href = "../index.html";
}

/* ---- Register a new account ---- */
function registerUser(username, email, password) {
  const db = getDB();

  // Check if email already used
  const exists = db.users.find(u => u.email === email);
  if (exists) {
    return { success: false, message: "Email is already registered." };
  }

  // Check if username taken
  const usernameTaken = db.users.find(u => u.username === username);
  if (usernameTaken) {
    return { success: false, message: "Username is already taken." };
  }

  // Create new user object
  const newUser = {
    id: "u" + Date.now(),
    username: username,
    email: email,
    password: password   // Note: In a real app, never store plain passwords!
  };

  db.users.push(newUser);
  saveDB(db);

  return { success: true, user: newUser };
}

/* ---- Login with email + password ---- */
function attemptLogin(email, password) {
  const db = getDB();
  const user = db.users.find(u => u.email === email && u.password === password);

  if (!user) {
    return { success: false, message: "Invalid email or password." };
  }

  return { success: true, user: user };
}

/* ---- Update the navbar to show user info ---- */
function updateNavUser() {
  const user = getCurrentUser();
  const area = document.getElementById("nav-user-area");
  if (!area) return;

  if (user) {
    area.innerHTML = `
      <span class="nav-user-pill">👤 ${user.username}</span>
      <a href="pages/dashboard.html" class="nav-btn">Dashboard</a>
      <button class="nav-btn" onclick="logoutUser()">Logout</button>
    `;
  } else {
    area.innerHTML = `
      <a href="pages/auth.html" class="nav-btn">Login / Register</a>
    `;
  }
}
