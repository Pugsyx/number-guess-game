let attemptCount = 0;
const secretNumber = Math.floor(Math.random() * 100) + 1;
const button = document.getElementById('guessButton');
const input = document.getElementById('guessInput');
const result = document.getElementById('result');
const attempts = document.getElementById('attempts');
button.addEventListener('click', function() {
    result.textContent = "You guessed: " + input.value;
    attemptCount++;
    attempts.textContent = "Attempt: " + attemptCount;
    if(input.value == secretNumber) {
        result.textContent += " - Correct!";
        button.disabled = true;
    }
    else if(input.value < secretNumber) {
        result.textContent += " - Too low!";
    }
    else {
        result.textContent += " - Too high!";
    }
});



