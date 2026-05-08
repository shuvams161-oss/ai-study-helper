import { addXP } from "./dashboard.js";
import { calculateReward } from "./analytics.js";

const quizContainer =
  document.getElementById("quizContainer");

document
  .getElementById("generateQuizBtn")
  .addEventListener("click", generateQuiz);

async function generateQuiz() {

  quizContainer.innerHTML = "Generating...";

  const subject =
    document.getElementById("subject").value;

  const chapter =
    document.getElementById("chapter").value;

  const difficulty =
    document.getElementById("difficulty").value;

  const response = await fetch("/api/generateQuiz", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      subject,
      chapter,
      difficulty,
      weakTopics: JSON.parse(
        localStorage.getItem("weakTopics")
      ) || []
    }),
  });

  const questions = await response.json();

  renderQuiz(questions);
}

function renderQuiz(questions) {

  quizContainer.innerHTML = "";

  questions.forEach((q, index) => {

    const div = document.createElement("div");

    div.className = "card";

    div.innerHTML = `
      <h3>${q.question}</h3>

      ${q.options.map(option => `
        <button class="option">
          ${option}
        </button>
      `).join("")}
    `;

    quizContainer.appendChild(div);
  });
}