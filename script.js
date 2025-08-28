// 👉 Definition of "this":
// "this" is a special keyword whose value changes depending on where it is used.

// Quiz Data
const quizData = {
  question: "Which language runs in a web browser?",
  options: ["Java", "C", "Python", "JavaScript"],
  correct: "JavaScript"
};

// Select DOM elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");

// Load Question
function loadQuiz() {
  questionEl.textContent = quizData.question;
  optionsEl.innerHTML = "";

  quizData.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;

    // 👉 Here we use "this":
    // when a user clicks a button, inside event listener
    // "this" refers to the button that was clicked.
    btn.addEventListener("click", function() {
      checkAnswer(this); // passing the clicked button
    });

    optionsEl.appendChild(btn);
  });
}

// Check Answer
function checkAnswer(button) {
  // 👉 Here button = this (the clicked option button)
  const selectedAnswer = button.textContent;

  if (selectedAnswer === quizData.correct) {
    resultEl.textContent = "✅ Correct Answer!";
    resultEl.style.color = "green";
  } else {
    resultEl.textContent = "❌ Wrong Answer!";
    resultEl.style.color = "red";
  }
}

// Load quiz initially
loadQuiz();
