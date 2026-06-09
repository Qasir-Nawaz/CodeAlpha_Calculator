const display = document.getElementById('display');

// Mouse Clicks ke liye functions
function appendValue(value) {
    if (display.value === '0' && value !== '.') {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value) {
            display.value = eval(display.value);
        }
    } catch (error) {
        display.value = 'Error';
    }
}

// 🔥 Keyboard Keys ko handle karne ke liye naya code
document.addEventListener('keydown', function(event) {
    const key = event.key;

    // Numbers aur Operators (+, -, *, /, .) ke liye
    if ((key >= '0' && key <= '9') || key === '+' || key === '-' || key === '*' || key === '/' || key === '.') {
        appendValue(key);
    }
    // Enter key dabane par calculate karega (= ka kaam karega)
    else if (key === 'Enter') {
        calculate();
    }
    // Backspace key dabane par ek number delete karega (DEL)
    else if (key === 'Backspace') {
        deleteLast();
    }
    // Escape (Esc) key dabane par screen clear karega (C)
    else if (key === 'Escape') {
        clearDisplay();
    }
});