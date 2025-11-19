const loginForm = document.getElementById("login-form");
const loginUsernameInput = document.getElementById("login-username");
const loginPasswordInput = document.getElementById("login-password");
const loginUsernameError = document.getElementById("login-username-error");
const loginPasswordError = document.getElementById("login-password-error");
const loginResult = document.getElementById("login-result");

const usernameRegex = /^.{5,}$/;
const loginPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]).{8,}$/;

const setLoginValidity = (input, errorElement, isValid, message) => {
  if (isValid) {
    input.style.borderColor = "green";
    errorElement.textContent = "";
  } else {
    input.style.borderColor = "red";
    errorElement.textContent = message;
  }
};

if (loginForm) {
  loginForm.addEventListener("submit", event => {
    event.preventDefault();

    const usernameValue = loginUsernameInput.value.trim();
    const passwordValue = loginPasswordInput.value.trim();

    const isUsernameValid = usernameRegex.test(usernameValue);
    const isPasswordValid = loginPasswordRegex.test(passwordValue);

    setLoginValidity(loginUsernameInput, loginUsernameError, isUsernameValid, "Username must be at least 5 characters.");
    setLoginValidity(loginPasswordInput, loginPasswordError, isPasswordValid, "Password must have uppercase, lowercase, number, special character and be at least 8 characters.");

    if (loginResult) {
      if (isUsernameValid && isPasswordValid) {
        loginResult.textContent = "Login successful.";
        loginResult.style.color = "green";
      } else {
        loginResult.textContent = "Please fix the errors above.";
        loginResult.style.color = "red";
      }
    }
  });
}
