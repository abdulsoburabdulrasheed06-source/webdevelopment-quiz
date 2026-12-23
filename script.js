
// 1. Select HTML elements
const questionElement = document.querySelector("#question");
const answersElement = document.querySelector("#answers");
const scoreElement = document.querySelector("#score");
const nextButton = document.querySelector("#next");
const questionNumberElement = document.querySelector(".question-number");

// 2. Store quiz questions
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used to style web pages?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "Python"
        ],
        correct: 1
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answers: [
            "style",
            "print",
            "let",
            "class"
        ],
        correct: 2
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answers: [
            "<!-- -->",
            "//",
            "**",
            "##"
        ],
        correct: 1
    },
    {
        question: "Which method selects an HTML element by its ID?",
        answers: [
            "getElementById()",
            "querySelectorAll()",
            "addEventListener()",
            "getElementsByClassName()"
        ],
        correct: 0
    }
];

// 3. Initialise quiz variables
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswerIndex = null;

// 4. Display a question and its answers
function displayQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    questionElement.textContent = currentQuestion.question;

    questionNumberElement.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    answersElement.innerHTML = "";

    currentQuestion.answers.forEach(function(answer, index) {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer");
        button.dataset.index = index;

        answersElement.appendChild(button);
    });

    selectedAnswerIndex = null;
    nextButton.disabled = true;
}

// 5. Select an answer
answersElement.addEventListener("click", function(event) {
    const clickedAnswer = event.target.closest(".answer");

    if (!clickedAnswer) {
        return;
    }

    const answerButtons = answersElement.querySelectorAll(".answer");

    answerButtons.forEach(function(button) {
        button.classList.remove("selected");
    });

    clickedAnswer.classList.add("selected");

    selectedAnswerIndex = Number(clickedAnswer.dataset.index);

    nextButton.disabled = false;
});

// 6. Check answer and move to next question
nextButton.addEventListener("click", function() {

    if (selectedAnswerIndex === null) {
        return;
    }

    const currentQuestion = questions[currentQuestionIndex];

    if (selectedAnswerIndex === currentQuestion.correct) {
        score++;
    }

    scoreElement.textContent = `Score: ${score}`;

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showFinalScore();
    }
});

// 7. Display final score
function showFinalScore() {
    questionNumberElement.textContent = "Quiz Completed";

    questionElement.textContent =
        "Congratulations! You have completed the quiz.";

    answersElement.innerHTML = `
        <h2>You scored ${score} out of ${questions.length}!</h2>
    `;

    scoreElement.textContent = `Final Score: ${score}/${questions.length}`;

    nextButton.style.display = "none";
}

// 8. Start the quiz
displayQuestion();
