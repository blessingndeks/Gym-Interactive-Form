const form = document.getElementById("signupForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");

const successMessage = document.getElementById("successMessage");

function showError(input, message) {
  const error = input.parentElement.querySelector(".error");
  error.style.display = "block";
  error.innerText = message;
  input.style.borderColor = "#ff6b6b";
}

function hideError(input) {
  const error = input.parentElement.querySelector(".error");
  error.style.display = "none";
  input.style.borderColor = "#00ff88";
}

function validateName() {
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    return false;
  }

  if (nameInput.value.trim().length < 3) {
    showError(nameInput, "Name must be at least 3 characters");
    return false;
  }

  hideError(nameInput);
  return true;
}

function validateEmail() {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    return false;
  }

  if (!emailInput.value.match(emailPattern)) {
    showError(emailInput, "Enter a valid email address");
    return false;
  }

  hideError(emailInput);
  return true;
}

function validatePhone() {
  const phonePattern = /^[0-9]{10,15}$/;

  if (phoneInput.value.trim() === "") {
    showError(phoneInput, "Phone number is required");
    return false;
  }

  if (!phoneInput.value.match(phonePattern)) {
    showError(phoneInput, "Phone number should contain 10-15 digits");
    return false;
  }

  hideError(phoneInput);
  return true;
}

function validatePassword() {
  const password = passwordInput.value;
  const strengthMessage = document.getElementById("strengthMessage");

  if (password === "") {
    showError(passwordInput, "Password is required");
    strengthMessage.innerText = "";
    return false;
  }

  if (password.length < 8) {
    showError(passwordInput, "Password must be at least 8 characters");
    strengthMessage.innerText = "Weak Password";
    strengthMessage.style.color = "#ff6b6b";
    return false;
  }

  const strongPassword =
    /(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W])/;

  if (!password.match(strongPassword)) {
    showError(
      passwordInput,
      "Use uppercase, lowercase, number & symbol"
    );

    strengthMessage.innerText = "Medium Password";
    strengthMessage.style.color = "#ffd166";

    return false;
  }

  hideError(passwordInput);

  strengthMessage.innerText = "Strong Password";
  strengthMessage.style.color = "#00ff88";

  return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);
passwordInput.addEventListener("input", validatePassword);

const inputs = document.querySelectorAll("input");

inputs.forEach(input => {

  input.addEventListener("focus", () => {
    input.parentElement.classList.add("focused");
  });

  input.addEventListener("blur", () => {
    input.parentElement.classList.remove("focused");
  });

});

form.addEventListener("submit", function (e) {

  e.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isPasswordValid = validatePassword();

  if (
    isNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isPasswordValid
  ) {
    successMessage.style.display = "block";

    form.reset();

    document.getElementById("strengthMessage").innerText = "";

    inputs.forEach(input => {
      input.style.borderColor = "transparent";
    });

  } else {
    successMessage.style.display = "none";
  }

});
