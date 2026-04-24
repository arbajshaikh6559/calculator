let display = document.getElementById("display");
let historyList = document.getElementById("historyList");

// Add value
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate
function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);

        addToHistory(expression + " = " + result);

        display.value = result;
    } catch {
        display.value = "Error";
    }
}

// Add to history
function addToHistory(entry) {
    let li = document.createElement("li");
    li.textContent = entry;
    historyList.prepend(li);

    if (historyList.children.length > 5) {
        historyList.removeChild(historyList.lastChild);
    }
}

// Clear history
function clearHistory() {
    historyList.innerHTML = "";
}

// Keyboard Support
document.addEventListener("keydown", function(e) {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        appendValue(e.key);
    }
    else if (e.key === "Enter") {
        calculate();
    }
    else if (e.key === "Backspace") {
        deleteLast();
    }
    else if (e.key === "Escape") {
        clearDisplay();
    }
});