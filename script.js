const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const message = document.getElementById("message");
const resetBtn = document.getElementById("resetBtn");

// Submit Event
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (name === "") {
    showError("Name is required");
    return;
  }

  if (!email.includes("@")) {
    showError("Invalid Email");
    return;
  }

  if (password.length < 6) {
    showError("Password must be at least 6 characters");
    return;
  }

  showSuccess("Form Submitted Successfully");
});

function showError(msg) {
  message.textContent = msg;
  message.className = "message error";
}

function showSuccess(msg) {
  message.textContent = msg;
  message.className = "message success";
}

// Clear message when typing
[nameInput, emailInput, passwordInput].forEach((input) => {
  input.addEventListener("input", () => {
    message.textContent = "";
  });
});

// Reset
resetBtn.addEventListener("click", () => {
  form.reset();
  message.textContent = "";
});
