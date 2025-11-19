const user = { name: "John", email: "john@mail.com", age: 21 };

const userForm = document.getElementById("user-form");
const userNameInput = document.getElementById("user-name");
const userEmailInput = document.getElementById("user-email");
const userAgeInput = document.getElementById("user-age");
const userOutput = document.getElementById("user-output");

const renderUser = () => {
  if (!userOutput) return;
  userOutput.textContent = JSON.stringify(user, null, 2);
};

if (userNameInput) userNameInput.value = user.name;
if (userEmailInput) userEmailInput.value = user.email;
if (userAgeInput) userAgeInput.value = String(user.age);

if (userForm) {
  userForm.addEventListener("submit", event => {
    event.preventDefault();
    if (userNameInput) user.name = userNameInput.value.trim();
    if (userEmailInput) user.email = userEmailInput.value.trim();
    if (userAgeInput) user.age = Number(userAgeInput.value.trim());
    renderUser();
  });
}

renderUser();
