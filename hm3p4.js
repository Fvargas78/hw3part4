
// Multiplication Quiz

let integer1;
let integer2;

let score = 0;
let attempts = 0;
let answered = false;

// Generate a random multiplication problem

function generateQuestion() {

    integer1 = Math.floor(Math.random() * 10);
    integer2 = Math.floor(Math.random() * 10);

    answered = false;

    document.getElementById("integer1").textContent = integer1;
    document.getElementById("integer2").textContent = integer2;

    document.getElementById("answer").value = "";
    document.getElementById("comment").textContent = "Enter your answer.";

    document.getElementById("check-button").disabled = false;
    document.getElementById("next-button").disabled = true;

    document.getElementById("answer").focus();
}

// Check the student's answer

function checkAnswer() {

    if (answered) {
        return;
    }

    const input = document.getElementById("answer").value;
    const comment = document.getElementById("comment");

    // Validate input

    if (input.trim() === "" ||
        !Number.isInteger(Number(input)) ||
        Number(input) < 0) {

        comment.textContent = "Please enter a valid whole number.";
        return;
    }

    const answer = Number(input);

    attempts++;

    if (isCorrect(answer, integer1, integer2)) {

        score++;
        answered = true;

        comment.textContent = "Excellent! Correct answer.";

        document.getElementById("check-button").disabled = true;
        document.getElementById("next-button").disabled = false;

    } else {

        comment.textContent = "Not quite. Try again!";
        document.getElementById("answer").value = "";
        document.getElementById("answer").focus();

    }

    updateScore();
}

// Verify multiplication

function isCorrect(answer, num1, num2) {

    return answer === num1 * num2;

}

// Update score and accuracy

function updateScore() {

    const accuracy = attempts === 0
        ? 0
        : Math.round((score / attempts) * 100);

    document.getElementById("score").textContent = score;
    document.getElementById("attempts").textContent = attempts;
    document.getElementById("accuracy").textContent = `${accuracy}%`;

}

// Restart the game

function restartQuiz() {

    score = 0;
    attempts = 0;

    updateScore();
    generateQuestion();

}

// Initialize the quiz

document.addEventListener("DOMContentLoaded", restartQuiz);
