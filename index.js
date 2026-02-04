const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");
const toggle = document.getElementById("toggle");
// Rule elements
const rules = {
  length: document.getElementById("length"),
  uppercase: document.getElementById("uppercase"),
  lowercase: document.getElementById("lowercase"),
  number: document.getElementById("number"),
  special: document.getElementById("special"),
};
// Regex patterns
const patterns = {
  length: /.{8,}/,
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  special: /[^A-Za-z0-9]/,
};

// Password input listener
passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;
  let strength = 0;

  for (let rule in patterns) {
    if (patterns[rule].test(value)) {
      rules[rule].classList.add("valid");
      rules[rule].textContent = "✔ " + rules[rule].textContent.slice(2);
      strength++;
    } else {
      rules[rule].classList.remove("valid");
      rules[rule].textContent = rules[rule].textContent.slice(2);
    }
  }

  updateStrength(strength);
});

// Strength logic
function updateStrength(strength) {
  const percent = (strength / 5) * 100;
  strengthBar.style.width = percent + "%";

  if (strength <= 2) {
    strengthBar.style.background = "red";
    strengthText.textContent = "Weak Password";
  } else if (strength <= 4) {
    strengthBar.style.background = "orange";
    strengthText.textContent = "Medium Password";
  } else {
    strengthBar.style.background = "green";
    strengthText.textContent = "Strong Password";
  }
}

// Show / Hide password
toggle.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggle.textContent = "Hide";
  } else {
    passwordInput.type = "password";
    toggle.textContent = "Show";
  }
});
