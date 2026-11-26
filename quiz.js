
// Web Dev I - Lab Assignment 4
// Prompt Quizzer - A Quiz Game
// Student: Brijesh Chaurasiya

const quizQuestions = [
    {
        question: "Which language is used to add interactivity to web pages?",
        answer: "javascript"
    },
    {
        question: "Which keyword declares a block-scoped variable?",
        answer: "let"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "Which method removes extra spaces from a string?",
        answer: "trim"
    },
    {
        question: "Which loop is used when iterations are known?",
        answer: "for"
    },
    {
        question: "Which function displays a message in a dialog box?",
        answer: "alert"
    },
    {
        question: "Which function collects user input?",
        answer: "prompt"
    },
    {
        question: "Which data structure stores multiple values?",
        answer: "array"
    }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {

        const userInput = prompt(
            "Question " + (i + 1) + ":\n" +
            quizQuestions[i].question
        );

        const userAnswer = (userInput ?? "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct!");
        } else {
            alert("Incorrect! Correct answer: " +
                quizQuestions[i].answer);
        }
    }

    alert("Quiz Over!\nYour final score is " +
        score + " out of " + quizQuestions.length);
}

runQuiz();
