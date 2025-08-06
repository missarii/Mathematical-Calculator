const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");
const themeToggleBtn = document.querySelector(".theme-toggler");
const calculator = document.querySelector(".calculator");
const toggleIcon = document.querySelector(".toggler-icon");

let isDark = true;

// ✅ Utility: Sanitize input
const sanitizeInput = (input) => {
  return input.replace(/[^0-9+\-*/().]/g, "");
};

// ✅ Utility: Evaluate expression safely
const safeEval = (expression) => {
  try {
    const sanitized = sanitizeInput(expression);
    return new Function(`return (${sanitized})`)();
  } catch {
    return "Error!";
  }
};

// ✅ Display result or errors
const showResult = () => {
  const expression = display.innerText.trim();
  if (expression === "") {
    display.innerText = "Empty!";
  } else {
    const result = safeEval(expression);
    display.innerText = result;
  }

  if (display.innerText === "Error!" || display.innerText === "Empty!") {
    setTimeout(() => (display.innerText = ""), 2000);
  }
};

// ✅ Button click handling
buttons.forEach((btn) => {
  btn.onclick = () => {
    const id = btn.id;

    switch (id) {
      case "clear":
        display.innerText = "";
        break;
      case "backspace":
        display.innerText = display.innerText.slice(0, -1);
        break;
      case "equal":
        showResult();
        break;
      default:
        display.innerText += id;
        break;
    }
  };
});

// ✅ Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (/^[0-9+\-*/().]$/.test(key)) {
    display.innerText += key;
  } else if (key === "Enter") {
    e.preventDefault();
    showResult();
  } else if (key === "Backspace") {
    display.innerText = display.innerText.slice(0, -1);
  } else if (key.toLowerCase() === "c") {
    display.innerText = "";
  }
});

// ✅ Theme toggle
themeToggleBtn.onclick = () => {
  calculator.classList.toggle("dark");
  themeToggleBtn.classList.toggle("active");
  isDark = !isDark;
};

// ✅ Auto set theme based on system preference
window.addEventListener("DOMContentLoaded", () => {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) {
    calculator.classList.add("dark");
    themeToggleBtn.classList.add("active");
    isDark = true;
  }
});

