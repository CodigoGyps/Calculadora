// Seleccionamos la pantalla y las teclas
const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let currentInput = "0";
let resetNext = false;

// Actualizar pantalla
function updateDisplay() {
  display.textContent = currentInput;
}

// Manejar clicks en las teclas
keys.addEventListener("click", (e) => {
  const key = e.target;
  if (!key.classList.contains("key")) return;

  const value = key.dataset.value;
  const action = key.dataset.action;

  handleInput(value, action);
  highlightKey(key); // iluminar si se hace click
});

// Manejar teclado físico
document.addEventListener("keydown", (e) => {
  let value = null;
  let action = null;
  let selector = null;

  if (e.key >= "0" && e.key <= "9") {
    value = e.key;
    selector = `[data-value="${e.key}"]`;
  } else if (e.key === ".") {
    value = ".";
    selector = `[data-value="."]`;
  } else if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/") {
    let actionMap = { "+": "add", "-": "subtract", "*": "multiply", "/": "divide" };
    action = actionMap[e.key];
    selector = `[data-action="${action}"]`;
  } else if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();
    action = "equals";
    selector = `[data-action="equals"]`;
  } else if (e.key === "Backspace") {
    action = "backspace";
    selector = `[data-action="backspace"]`;
  } else if (e.key.toLowerCase() === "c") {
    action = "clear";
    selector = `[data-action="clear"]`;
  } else if (e.key === "%") {
    action = "percent";
    selector = `[data-action="percent"]`;
  }

  if (value || action) {
    handleInput(value, action);

    // Buscar el botón y darle highlight
    const keyEl = document.querySelector(selector);
    if (keyEl) highlightKey(keyEl);
  }
});

// Procesar la entrada (click o teclado)
function handleInput(value, action) {
  if (value) {
    if (currentInput === "0" || resetNext) {
      currentInput = value;
      resetNext = false;
    } else {
      currentInput += value;
    }
  } else if (action) {
    handleAction(action);
  }
  updateDisplay();
}

function handleAction(action) {
  switch (action) {
    case "clear":
      currentInput = "0";
      break;
    case "backspace":
      currentInput = currentInput.slice(0, -1) || "0";
      break;
    case "percent":
      currentInput = (parseFloat(currentInput) / 100).toString();
      break;
    case "divide":
      currentInput += " / ";
      break;
    case "multiply":
      currentInput += " * ";
      break;
    case "subtract":
      currentInput += " - ";
      break;
    case "add":
      currentInput += " + ";
      break;
    case "equals":
      try {
        currentInput = eval(currentInput).toString(); // ⚠️ demo
      } catch {
        currentInput = "Error";
      }
      resetNext = true;
      break;
  }
}

// 🔥 Highlight visual
function highlightKey(keyEl) {
  keyEl.classList.add("active");
  setTimeout(() => keyEl.classList.remove("active"), 150);
}

