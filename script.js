const counterValue = document.getElementById('counter-value');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');

let count = 0;

function updateDisplay() {
    counterValue.textContent = count;
    
    // Disable buttons at boundaries
    decrementBtn.disabled = (count <= 0);
    incrementBtn.disabled = (count >= 10);
}

incrementBtn.addEventListener('click', () => {
    if (count < 10) {
        count++;
        updateDisplay();
    }
});

decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        updateDisplay();
    }
});

// Initialize
updateDisplay();