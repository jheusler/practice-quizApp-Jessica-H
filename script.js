const questions = [
  {
    question: "Which method selects an element by its ID?",
    choices: ["queryAll()", "getElementById()", "findElement()", "selectId()"],
    correctAnswer: 1,
  },
  {
    question: "Which event occurs when a user presses a button?",
    choices: ["submit", "hover", "click", "load"],
    correctAnswer: 2,
  },
  {
    question: "What does DOM stand for?",
    choices: [
      "Document Object Model",
      "Data Output Method",
      "Digital Object Map",
      "Document Order Manager",
    ],
    correctAnswer: 0,
  },
  {
    question: "Which property changes the visible text inside an element?",
    choices: ["textContent", "classList", "styleSheet", "eventTarget"],
    correctAnswer: 0,
  },
];

const questionText = document.querySelector("#question-text");
const answerChoices = document.querySelector("#answer-choices");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const progress = document.querySelector("#progress");

let currentQuestionIndex = 0;
let score = 0;

function displayQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionText.textContent = currentQuestion.question;
  progress.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length} • Score: ${score}`;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.disabled = true;
  nextButton.textContent = currentQuestionIndex === questions.length - 1 ? "See Results" : "Next Question";
  answerChoices.replaceChildren();

  currentQuestion.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = choice;
    button.addEventListener("click", () => handleAnswerSelection(index));
    answerChoices.append(button);
  });
}

function handleAnswerSelection(selectedIndex) {
  const currentQuestion = questions[currentQuestionIndex];
  const answerButtons = [...answerChoices.querySelectorAll("button")];
  const isCorrect = selectedIndex === currentQuestion.correctAnswer;

  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === currentQuestion.correctAnswer) button.classList.add("correct");
  });

  if (isCorrect) {
    score += 1;
    feedback.textContent = "Correct! Nice work.";
    feedback.classList.add("correct");
  } else {
    answerButtons[selectedIndex].classList.add("incorrect");
    feedback.textContent = `Not quite. The correct answer is ${currentQuestion.choices[currentQuestion.correctAnswer]}.`;
    feedback.classList.add("incorrect");
  }

  progress.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length} • Score: ${score}`;
  nextButton.disabled = false;
}

function showResults() {
  const percentage = Math.round((score / questions.length) * 100);
  questionText.textContent = `You scored ${score} out of ${questions.length} (${percentage}%).`;
  answerChoices.replaceChildren();
  feedback.textContent = percentage === 100 ? "Perfect score!" : "Review the feedback and try again to improve your score.";
  feedback.className = "feedback correct";
  progress.textContent = "Quiz complete";
  nextButton.textContent = "Restart Quiz";
  nextButton.disabled = false;
}

function handleNextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex += 1;
    displayQuestion();
    return;
  }

  if (answerChoices.children.length > 0) {
    showResults();
    return;
  }

  currentQuestionIndex = 0;
  score = 0;
  displayQuestion();
}

nextButton.addEventListener("click", handleNextQuestion);
displayQuestion();
