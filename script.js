// Cache DOM elements
const questionText = document.getElementById("question-text");
const answerButtons = document.querySelectorAll(".answer-button");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");

// Array of question objects
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "HyperText Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks Text Making Language",
            "High Tech Modern Language"
        ],
        correctAnswer: 0
    },
    {
        question: "Which language is used to style a webpage?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "Git"
        ],
        correctAnswer: 1
    },
    {
        question: "Which method selects an element by id?",
        answers: [
            "document.querySelectorAll()",
            "document.createElement()",
            "document.getElementById()",
            "appendChild()"
        ],
        correctAnswer: 2
    },
    {
        question: "What does JavaScript help make a webpage do?",
        answers: [
            "Only store images",
            "Become interactive",
            "Only change file names",
            "Delete the internet"
        ],
        correctAnswer: 1
    }
];

let currentQuestionIndex = 0;

// Add click events to answer buttons one time
answerButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
        checkAnswer(index);
    });
});

// Next button event listener
nextButton.addEventListener("click", function () {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        questionText.textContent = "Quiz Complete!";
        feedback.textContent = "Great job finishing the quiz.";

        answerButtons.forEach(function (button) {
            button.textContent = "";
            button.disabled = true;
        });

        nextButton.disabled = true;
    }
});

// Display the current question
function displayQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    questionText.textContent = currentQuestion.question;
    feedback.textContent = "";

    answerButtons.forEach(function (button, index) {
        button.textContent = currentQuestion.answers[index];
        button.disabled = false;
    });
}

// Check the selected answer
function checkAnswer(selectedIndex) {
    const currentQuestion = questions[currentQuestionIndex];

    if (selectedIndex === currentQuestion.correctAnswer) {
        feedback.textContent = "Correct!";
    } else {
        feedback.textContent = "Incorrect. Try the next question.";
    }

    answerButtons.forEach(function (button) {
        button.disabled = true;
    });
}

// Load the first question
displayQuestion();