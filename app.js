const QUESTIONS = [
  {
    text: "日本の首都はどこ？",
    choices: ["大阪", "東京", "名古屋", "福岡"],
    correct: 1,
  },
  {
    text: "1 + 1 は？",
    choices: ["1", "2", "3", "4"],
    correct: 1,
  },
  {
    text: "地球の衛星は？",
    choices: ["火星", "金星", "月", "太陽"],
    correct: 2,
  },
  {
    text: "HTMLの正式名称に含まれる言語は？",
    choices: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink Text Mode Language"],
    correct: 0,
  },
  {
    text: "一年はだいたい何日？",
    choices: ["300日", "365日", "400日", "500日"],
    correct: 1,
  },
];

const TOTAL = QUESTIONS.length;

const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen"),
};

const scoreEl = document.getElementById("score");
const questionCounter = document.getElementById("question-counter");
const questionText = document.getElementById("question-text");
const choicesList = document.getElementById("choices");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const progressFill = document.getElementById("progress-fill");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");

let currentIndex = 0;
let score = 0;
let answered = false;

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
}

function setProgress() {
  const pct = ((currentIndex) / TOTAL) * 100;
  progressFill.style.width = `${pct}%`;
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  answered = false;
  questionCounter.textContent = `問題 ${currentIndex + 1} / ${TOTAL}`;
  questionText.textContent = q.text;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextBtn.classList.add("hidden");
  choicesList.innerHTML = "";

  q.choices.forEach((label, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = label;
    btn.addEventListener("click", () => selectAnswer(index));
    li.appendChild(btn);
    choicesList.appendChild(li);
  });

  setProgress();
}

function selectAnswer(choiceIndex) {
  if (answered) return;
  answered = true;

  const q = QUESTIONS[currentIndex];
  const buttons = choicesList.querySelectorAll(".choice-btn");
  const isCorrect = choiceIndex === q.correct;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
    else if (i === choiceIndex && !isCorrect) btn.classList.add("wrong");
  });

  if (isCorrect) {
    score += 1;
    scoreEl.textContent = String(score);
    feedback.textContent = "正解！ +1点";
    feedback.className = "feedback correct";
  } else {
    feedback.textContent = "不正解…";
    feedback.className = "feedback wrong";
  }

  nextBtn.classList.remove("hidden");
  nextBtn.textContent =
    currentIndex === TOTAL - 1 ? "結果を見る" : "次へ";
}

function showResult() {
  progressFill.style.width = "100%";
  finalScore.textContent = String(score);
  if (score === TOTAL) {
    resultMessage.textContent = "パーフェクト！すばらしい！";
  } else if (score >= 3) {
    resultMessage.textContent = "よくできました！";
  } else {
    resultMessage.textContent = "もう一度チャレンジしてみよう。";
  }
  showScreen("result");
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  scoreEl.textContent = "0";
  showScreen("quiz");
  renderQuestion();
}

document.getElementById("start-btn").addEventListener("click", startQuiz);

nextBtn.addEventListener("click", () => {
  if (currentIndex < TOTAL - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
});

document.getElementById("retry-btn").addEventListener("click", startQuiz);
