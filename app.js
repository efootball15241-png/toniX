// ToniX app.js
// Public publishable key is intended for browser use.
// Never put a Supabase secret/service_role key in this file.

const SUPABASE_URL = "https://snqkwzkwpcdcqzealwnk.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_NF4uvRrU64L2Rdx8cbpbVQ_ROWlSDBF";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

const $ = id => document.getElementById(id);

let toastTimer;

function notify(message) {
  const el = $("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

function like(button) {
  const liked = button.classList.toggle("liked");
  button.firstChild.textContent = liked ? "♥" : "♡";
  notify(liked ? "Liked ❤️" : "Like removed");
}

function follow(button) {
  button.textContent = button.textContent.includes("Follow")
    ? "Following ✓"
    : "Follow +";
  notify("Follow status changed");
}

function comments() {
  $("comments").showModal();
}

function addComment() {
  const input = $("comment");
  if (!input.value.trim()) return;

  const paragraph = document.createElement("p");
  paragraph.textContent = "@you " + input.value.trim();
  $("comments").insertBefore(paragraph, input);
  input.value = "";
  notify("Comment added in preview");
}

async function share() {
  try {
    if (navigator.share) {
      await navigator.share({
        title: "ToniX",
        text: "Discover ToniX",
        url: location.href
      });
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(location.href);
      notify("Link copied");
    } else {
      notify("Sharing is not supported in this browser");
    }
  } catch (error) {
    // User cancelled the share sheet.
  }
}

function switchTab(button) {
  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
  button.classList.add("active");
  notify(button.textContent + " demo feed");
}

$("video").addEventListener("change", event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const video = $("preview");
  video.src = URL.createObjectURL(file);
  video.hidden = false;
  video.scrollIntoView({ behavior: "smooth", block: "center" });
  notify("Video preview ready");
});

// Authentication UI
function openAuth(mode = "login") {
  setAuthMode(mode);
  $("authDialog").showModal();
}

function closeAuth() {
  $("authDialog").close();
}

function setAuthMode(mode) {
  const signup = mode === "signup";
  $("signupFields").hidden = !signup;
  $("signupBtn").hidden = !signup;
  $("loginBtn").hidden = signup;
  $("authModeHint").textContent = signup
    ? "Create your ToniX account."
    : "Log in to your ToniX account.";
  $("authMessage").textContent = "";
}

async function signupUser() {
  const fullName = $("fullName").value.trim();
  const username = $("username").value.trim();
  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;

  if (!fullName || !username || !email || !password) {
    $("authMessage").textContent = "সব তথ্য পূরণ করো।";
    return;
  }
  if (password.length < 6) {
    $("authMessage").textContent = "Password কমপক্ষে ৬ অক্ষরের হতে হবে।";
    return;
  }

  $("signupBtn").disabled = true;
  $("authMessage").textContent = "Account তৈরি হচ্ছে...";

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        username: username
      }
    }
  });

  $("signupBtn").disabled = false;

  if (error) {
    $("authMessage").textContent = error.message;
    return;
  }

  if (data.session) {
    $("authMessage").textContent = "Signup successful! তুমি লগইন হয়েছো।";
    updateAuthButton(data.session);
  } else {
    $("authMessage").textContent =
      "Signup successful! Email inbox-এ verification link চেক করো।";
  }
}

async function loginUser() {
  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;

  if (!email || !password) {
    $("authMessage").textContent = "Email ও Password দাও।";
    return;
  }

  $("loginBtn").disabled = true;
  $("authMessage").textContent = "Logging in...";

  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  $("loginBtn").disabled = false;

  if (error) {
    $("authMessage").textContent = error.message;
    return;
  }

  updateAuthButton(data.session);
  closeAuth();
  notify("Welcome to ToniX!");
}

async function logoutUser() {
  const { error } = await supabaseClient.auth.signOut();
  if (error) {
    notify(error.message);
    return;
  }
  updateAuthButton(null);
  notify("Logged out successfully");
}

function updateAuthButton(session) {
  const button = $("authBtn");
  if (!button) return;

  if (session) {
    button.textContent = "Logout";
    button.onclick = logoutUser;
  } else {
    button.textContent = "Login";
    button.onclick = () => openAuth("login");
  }
}

function showSignup() {
  openAuth("signup");
}

// Header button starts as Login; switch to Logout if a session exists.
(async function initAuth() {
  const { data, error } = await supabaseClient.auth.getSession();
  if (!error) updateAuthButton(data.session);
})();

supabaseClient.auth.onAuthStateChange((_event, session) => {
  updateAuthButton(session);
});

// Make functions available to the HTML onclick handlers.
window.notify = notify;
window.like = like;
window.follow = follow;
window.comments = comments;
window.addComment = addComment;
window.share = share;
window.switchTab = switchTab;
window.openAuth = openAuth;
window.closeAuth = closeAuth;
window.signupUser = signupUser;
window.loginUser = loginUser;
window.logoutUser = logoutUser;
window.showSignup = showSignup;
