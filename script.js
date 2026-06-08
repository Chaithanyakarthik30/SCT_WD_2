const display = document.getElementById('display');
let currentInput = '0';
let shouldResetScreen = false;

function appendNumber(number) {
    if (currentInput === '0' || shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else {
        // Prevent typing multiple decimals
        if (number === '.' && currentInput.includes('.')) return;
        currentInput += number;
    }
    updateScreen();
}

function appendOperator(operator) {
    if (shouldResetScreen) shouldResetScreen = false;
    const lastChar = currentInput.slice(-1);
    
    // Replace operator if user inputs two in a row
    if (['+', '-', '*', '/'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + operator;
    } else {
        currentInput += operator;
    }
    updateScreen();
}

function clearScreen() {
    currentInput = '0';
    updateScreen();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateScreen();
}

function calculateResult() {
    try {
        // Use eval safely on sanitized internal expressions
        let result = eval(currentInput);
        
        // Handle floating point precision anomalies (e.g., 0.1 + 0.2)
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(4));
        }
        
        currentInput = String(result);
        shouldResetScreen = true;
    } catch (error) {
        currentInput = 'Error';
        shouldResetScreen = true;
    }
    updateScreen();
}

function updateScreen() {
    display.innerText = currentInput;
}

// Keyboard input handling support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (key >= '0' && key <= '9' || key === '.') appendNumber(key);
    if (['+', '-', '*', '/'].includes(key)) appendOperator(key);
    if (key === 'Enter' || key === '=') calculateResult();
    if (key === 'Backspace') deleteLast();
    if (key === 'Escape') clearScreen();
});