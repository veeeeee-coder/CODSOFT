/* =============================================
   QuizZone – Main Utilities (main.js)
   Shared helper functions used across all pages.
   ============================================= */

/* ---- Show a toast notification ---- */
/* Usage: showToast("Saved!", "success")  or  showToast("Error!", "error") */
function showToast(message, type = "") {
  // Create toast element if it doesn't exist yet
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.className = type;        // adds "success" or "error" class
  toast.classList.add("show");   // slide it up

  // Hide after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/* ---- Mobile hamburger menu toggle ---- */
function toggleMenu() {
  const navLinks = document.getElementById("nav-links");
  if (navLinks) {
    navLinks.classList.toggle("open");
  }
}

/* ---- Redirect if user is NOT logged in ---- */
function requireLogin(redirectPath = "../pages/auth.html") {
  const user = getCurrentUser();
  if (!user) {
    showToast("Please login first", "error");
    setTimeout(() => {
      window.location.href = redirectPath;
    }, 1000);
    return false;
  }
  return true;
}

/* ---- Get URL parameter by name ---- */
/* Example: ?id=qz123  →  getParam("id")  returns "qz123" */
function getParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/* ---- Format a timestamp to readable date ---- */
function formatDate(timestamp) {
  const d = new Date(timestamp);
  return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}
