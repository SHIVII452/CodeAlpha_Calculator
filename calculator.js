const display      = document.getElementById("display");
const buttons      = document.querySelectorAll(".btn");
const themeToggle  = document.getElementById("themeToggle");
let expression     = "";

// ------------------ Button Input ------------------
buttons.forEach(button => {
  button.addEventListener("click", () => handleInput(button.getAttribute("data-key")));
});

// ------------------ Keyboard Input ------------------
document.addEventListener("keydown", (e) => {
  const key = e.key;
  const validKeys = "0123456789+-*/.=EnterBackspace";
  if (validKeys.includes(key)) {
    handleInput(key);
  }
});

// ------------------ Handle Input ------------------
function handleInput(key) {
  if (key === "C") {
    expression = "";
    display.value = "";
    return;
  }
  if (key === "Backspace") {
    expression = expression.slice(0, -1);
    display.value = expression;
    return;
  }
  if (key === "Enter" || key === "=") {
    calculateResult();
    return;
  }
  expression += key;
  display.value = expression;
}

function calculateResult() {
  try {
    expression = eval(expression).toString();
    display.value = expression;
  } catch {
    display.value = "Error";
    expression = "";
  }
}

// ------------------ Theme Toggle ------------------
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  document.body.classList.toggle("dark");

  // change icon
  if (document.body.classList.contains("light")) {
    themeToggle.textContent = "☀️";   // light mode icon
  } else {
    themeToggle.textContent = "🌙";   // dark mode icon
  }
});
