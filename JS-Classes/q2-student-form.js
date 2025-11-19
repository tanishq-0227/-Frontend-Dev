const studentForm = document.getElementById("student-form");
const nameInput = document.getElementById("student-name");
const emailInput = document.getElementById("student-email");
const phoneInput = document.getElementById("student-phone");
const passwordInput = document.getElementById("student-password");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const phoneError = document.getElementById("phone-error");
const passwordError = document.getElementById("password-error");

const alphaRegex = /^[A-Za-z\s]+$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{10}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]).{8,}$/;

const setValidityState = (input, errorElement, isValid, message) => {
  if (isValid) {
    input.style.borderColor = "green";
    errorElement.textContent = "";
  } else {
    input.style.borderColor = "red";
    errorElement.textContent = message;
  }
};

if (studentForm) {
  studentForm.addEventListener("submit", event => {
    event.preventDefault();

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const phoneValue = phoneInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    const isNameValid = alphaRegex.test(nameValue);
    const isEmailValid = emailRegex.test(emailValue);
    const isPhoneValid = phoneRegex.test(phoneValue);
    const isPasswordValid = passwordRegex.test(passwordValue);

    setValidityState(nameInput, nameError, isNameValid, "Name must contain alphabets only.");
    setValidityState(emailInput, emailError, isEmailValid, "Enter a valid email address.");
    setValidityState(phoneInput, phoneError, isPhoneValid, "Phone must be exactly 10 digits.");
    setValidityState(passwordInput, passwordError, isPasswordValid, "Password must have 1 uppercase, 1 number, 1 special character and be at least 8 characters.");

    if (isNameValid && isEmailValid && isPhoneValid && isPasswordValid) {
      alert("Registration successful.");
    }
  });
}
