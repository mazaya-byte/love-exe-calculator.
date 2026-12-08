
const display = document.getElementById("result");
const buttons = document.querySelectorAll(".buttons button");

let current = "0";
let previous = null;
let operator = null;
let resetNext = false;

function updateDisplay() {
    display.textContent = current;
}

function calculate() {
    const a = Number(previous);
    const b = Number(current);
    let answer;

    switch (operator) {
        case "+":
            answer = a + b;
            break;
        case "−":
            answer = a - b;
            break;
        case "×":
            answer = a * b;
            break;
        case "÷":
            answer = b === 0 ? "Error" : a / b;
            break;
    }

    current = answer === "Error"
        ? "Error"
        : String(Number(answer.toPrecision(10)));

current = answer === "Error"
    ? "Error"
    : String(Number(answer.toPrecision(10)));

// ADD HISTORY CODE HERE
const historyList = document.getElementById("history-list");

if (historyList) {
    const expression = `${previous} ${operator} ${b} = ${current}`;

    const emptyMessage = historyList.querySelector("li");

    if (emptyMessage && emptyMessage.textContent === "No calculations yet...") {
        historyList.innerHTML = "";
    }

    const item = document.createElement("li");
    item.textContent = expression;
    historyList.prepend(item);
}

previous = null;
operator = null;
resetNext = true;
updateDisplay();

    previous = null;
    operator = null;
    resetNext = true;
    updateDisplay();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (!isNaN(value) && value !== "") {
            if (current === "Error" || resetNext) {
                current = value;
                resetNext = false;
            } else {
                current = current === "0" ? value : current + value;
            }
        }

        else if (value === ".") {
            if (resetNext || current === "Error") {
                current = "0.";
                resetNext = false;
            } else if (!current.includes(".")) {
                current += ".";
            }
        }

        else if (value === "AC") {
            current = "0";
            previous = null;
            operator = null;
            resetNext = false;
        }

        else if (value === "⌫") {
            current = current.length > 1
                ? current.slice(0, -1)
                : "0";
        }

        else if (value === "±") {
            if (current !== "0" && current !== "Error") {
                current = String(-Number(current));
            }
        }

        else if (value === "%") {
            if (current !== "Error") {
                current = String(Number(current) / 100);
            }
        }

        else if (["+", "−", "×", "÷"].includes(value)) {
            if (operator && !resetNext) {
                calculate();
            }

            previous = current;
            operator = value;
            resetNext = true;
        }

        else if (value === "=") {
            if (operator && previous !== null && !resetNext) {
                calculate();
            }
        }

        updateDisplay();
    });
});


// KEYBOARD SUPPORT

document.addEventListener("keydown", (event) => {
    const key = event.key;

    const keyMap = {
        "*": "×",
        "/": "÷",
        "-": "−",
        "Enter": "=",
        "Escape": "AC",
        "Backspace": "⌫"
    };

    const target = keyMap[key] || key;

    const allowedKeys = [
        "0", "1", "2", "3", "4",
        "5", "6", "7", "8", "9",
        ".", "+", "−", "×", "÷",
        "=", "AC", "⌫", "%"
    ];

    if (allowedKeys.includes(target)) {
        event.preventDefault();

        const matchingButton = [...buttons].find(
            button => button.textContent.trim() === target
        );

        if (matchingButton) {
            matchingButton.click();
        }
    }
});

// HEART ANIMATION TRIGGER

const hearts = document.querySelector(".hearts");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        hearts.classList.remove("bounce");

        void hearts.offsetWidth;

        hearts.classList.add("bounce");
    });
});

/* FLOATING HEARTS GENERATOR */

const decorationBox = document.querySelector(".floating-decor");

const decorations = ["♥", "✦", "♡", "✧", "♥", "✦"];

decorations.forEach((symbol, index) => {
    const item = document.createElement("span");

    item.classList.add("float-item");
    item.textContent = symbol;

    item.style.left = `${8 + index * 16}%`;
    item.style.animationDelay = `${index * 1.2}s`;
    item.style.color = index % 2 === 0 ? "#F47BA6" : "#E6A04B";

    decorationBox.appendChild(item);
});

/* RETRO SOUND EFFECTS */

let audioContext;

function playSound(type) {
    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioContext) {
        audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    const sounds = {
        click: 600,
        calculate: 900,
        error: 180
    };

    oscillator.frequency.value = sounds[type] || 600;
    oscillator.type = "square";

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.12
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.12);
}

// Play a sound whenever a button is clicked
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent.trim();

        if (value === "=") {
            playSound("calculate");
        } else {
            playSound("click");
        }
    });
});

document.getElementById("clear-history").addEventListener("click", () => {
    document.getElementById("history-list").innerHTML =
        "<li>No calculations yet...</li>";
});
// LOVE.exe welcome screen

window.addEventListener("load", () => {
    setTimeout(() => {
        const loadingScreen = document.getElementById("loading-screen");

        loadingScreen.style.opacity = "0";

        setTimeout(() => {
            loadingScreen.style.display = "none";
        }, 500);

    }, 3000);
});


// LOVE.exe Theme Switcher

const themeButtons = document.querySelectorAll(".theme-btn");
const calculator = document.querySelector(".calculator");

function applyTheme(theme) {
    calculator.classList.remove("chocolate", "lavender");

    if (theme === "chocolate" || theme === "lavender") {
        calculator.classList.add(theme);
    }

    localStorage.setItem("loveTheme", theme);
   themeButtons.forEach(button => {
    button.classList.toggle(
        "active",
        button.dataset.theme === theme
    );
}); 
}

themeButtons.forEach(button => {
    button.addEventListener("click", () => {
        applyTheme(button.dataset.theme);
    });
});

// Load saved theme
const savedTheme = localStorage.getItem("loveTheme") || "pink";
applyTheme(savedTheme);
