const USERS_KEY = "accountPortalUsers";
const SESSION_KEY = "accountPortalCurrentUser";

const $ = (id) => document.getElementById(id);
const authView = $("authView");
const dashboardView = $("dashboardView");
const registerForm = $("registerForm");
const loginForm = $("loginForm");
const statusMessage = $("statusMessage");

$("year").textContent = new Date().getFullYear();

function getUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function setStatus(message, type = "") {
  statusMessage.textContent = message;
  statusMessage.className = "status-message" + (type ? " " + type : "");
}

function clearErrors(form) {
  form.querySelectorAll(".error").forEach((item) => item.textContent = "");
  form.querySelectorAll("input, textarea").forEach((item) => item.classList.remove("invalid"));
  setStatus("");
}

function showError(id, message) {
  const field = $(id);
  const error = $(id + "Error");
  if (field) field.classList.add("invalid");
  if (error) error.textContent = message;
}

function switchMode(mode) {
  const isRegister = mode === "register";
  registerForm.classList.toggle("hidden", !isRegister);
  loginForm.classList.toggle("hidden", isRegister);
  $("registerTab").classList.toggle("active", isRegister);
  $("loginTab").classList.toggle("active", !isRegister);
  $("registerTab").setAttribute("aria-selected", String(isRegister));
  $("loginTab").setAttribute("aria-selected", String(!isRegister));
  $("formEyebrow").textContent = isRegister ? "GET STARTED" : "WELCOME BACK";
  $("formTitle").textContent = isRegister ? "Create your account" : "Sign in to your account";
  $("formSubtitle").textContent = isRegister ? "Enter your details to get started." : "Use your email or phone number to continue.";
  clearErrors(registerForm);
  clearErrors(loginForm);
}

$("registerTab").addEventListener("click", () => switchMode("register"));
$("loginTab").addEventListener("click", () => switchMode("login"));
document.querySelectorAll("[data-switch]").forEach((button) => button.addEventListener("click", () => switchMode(button.dataset.switch)));

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors(registerForm);

  const user = {
    fullName: $("fullName").value.trim(),
    age: $("age").value.trim(),
    phone: $("phone").value.trim(),
    email: $("email").value.trim().toLowerCase(),
    address: $("address").value.trim(),
    pincode: $("pincode").value.trim(),
    password: $("registerPassword").value
  };
  let valid = true;

  if (user.fullName.length < 2) { showError("fullName", "Please enter your full name."); valid = false; }
  if (!/^\d{1,3}$/.test(user.age) || Number(user.age) < 1 || Number(user.age) > 120) { showError("age", "Enter a valid age (1–120)."); valid = false; }
  if (!/^\d{10}$/.test(user.phone)) { showError("phone", "Enter a 10-digit phone number."); valid = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.email)) { showError("email", "Enter a valid email address."); valid = false; }
  if (user.address.length < 5) { showError("address", "Please enter your address."); valid = false; }
  if (!/^\d{6}$/.test(user.pincode)) { showError("pincode", "Pincode must contain exactly 6 digits."); valid = false; }
  if (user.password.length < 6) { showError("registerPassword", "Password must be at least 6 characters."); valid = false; }
  if (!valid) return;

  const users = getUsers();
  const duplicate = users.some((saved) => saved.email === user.email || saved.phone === user.phone);
  if (duplicate) {
    setStatus("An account with this email or phone already exists.", "error-text");
    return;
  }

  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  $("loginIdentity").value = user.email;
  $("loginPassword").value = "";
  switchMode("login");
  setStatus("Account created successfully. Please sign in.", "success");
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors(loginForm);
  const identity = $("loginIdentity").value.trim().toLowerCase();
  const password = $("loginPassword").value;
  let valid = true;
  if (!identity) { showError("loginIdentity", "Enter your email or phone number."); valid = false; }
  if (!password) { showError("loginPassword", "Enter your password."); valid = false; }
  if (!valid) return;

  const user = getUsers().find((saved) =>
    (saved.email === identity || saved.phone === identity) && saved.password === password
  );
  if (!user) {
    setStatus("Invalid email/phone or password. Please try again.", "error-text");
    return;
  }
  localStorage.setItem(SESSION_KEY, user.email);
  showDashboard(user);
});

function showDashboard(user) {
  authView.classList.add("hidden");
  dashboardView.classList.remove("hidden");
  $("welcomeName").textContent = user.fullName.split(" ")[0];
  $("profileName").textContent = user.fullName;
  $("profileEmail").textContent = user.email;
  $("avatarInitials").textContent = user.fullName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const details = [
    ["Full name", user.fullName],
    ["Age", user.age],
    ["Phone number", user.phone],
    ["Email address", user.email],
    ["Address", user.address],
    ["Pincode", user.pincode]
  ];
  $("detailsGrid").replaceChildren();
  details.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "detail-item";
    const name = document.createElement("span");
    name.textContent = label;
    const content = document.createElement("strong");
    content.textContent = value;
    item.append(name, content);
    $("detailsGrid").append(item);
  });
}

$("logoutButton").addEventListener("click", () => {
  localStorage.removeItem(SESSION_KEY);
  dashboardView.classList.add("hidden");
  authView.classList.remove("hidden");
  switchMode("login");
  setStatus("You have been logged out.", "success");
});

const activeEmail = localStorage.getItem(SESSION_KEY);
if (activeEmail) {
  const activeUser = getUsers().find((user) => user.email === activeEmail);
  if (activeUser) showDashboard(activeUser);
  else localStorage.removeItem(SESSION_KEY);
}
