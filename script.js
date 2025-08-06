const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");
const themeToggleBtn = document.querySelector(".theme-toggler");
const calculator = document.querySelector(".calculator");
const toggleIcon = document.querySelector(".toggler-icon");

let isDark = true;

// Button logic
buttons.forEach((btn) => {
  btn.onclick = () => {
    const id = btn.id;

    if (id === "clear") {
      display.innerText = "";
    } else if (id === "backspace") {
      display.innerText = display.innerText.slice(0, -1);
    } else if (id === "equal") {
      if (display.innerText.trim() !== "") {
        try {
          display.innerText = eval(display.innerText);
        } catch (e) {
          display.innerText = "Error!";
          setTimeout(() => (display.innerText = ""), 2000);
        }
      } else {
        display.innerText = "Empty!";
        setTimeout(() => (display.innerText = ""), 2000);
      }
    } else {
      display.innerText += id;
    }
  };
});

// Theme toggle logic
themeToggleBtn.onclick = () => {
  calculator.classList.toggle("dark");
  themeToggleBtn.classList.toggle("active");
  isDark = !isDark;
};

