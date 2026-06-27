// オリジナル一般常識クイズ（全5問・4択）— バージョン2
const quizData = [
  {
    question: "1週間は何日？",
    choices: ["5日", "6日", "7日", "10日"],
    answer: 2
  },
  {
    question: "虹は一般的に何色とされる？",
    choices: ["3色", "5色", "7色", "9色"],
    answer: 2
  },
  {
    question: "四角形の内角の合計は何度？",
    choices: ["180度", "270度", "360度", "540度"],
    answer: 2
  },
  {
    question: "1ダースは何個？",
    choices: ["6個", "10個", "12個", "24個"],
    answer: 2
  },
  {
    question: "方位磁石のN極が指す方角はどれ？",
    choices: ["北", "南", "東", "西"],
    answer: 0
  }
];

let current = 0;
let score = 0;
let answered = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const retryBtn = document.getElementById("retry-btn");

const counterEl = document.getElementById("q-counter");
const fillEl = document.getElementById("progress-fill");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");

const scoreEl = document.getElementById("score");
const resultMsgEl = document.getElementById("result-message");

function startQuiz() {
  current = 0;
  score = 0;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = quizData[current];

  counterEl.textContent = `${current + 1} / ${quizData.length}`;
  fillEl.style.width = `${(current / quizData.length) * 100}%`;

  questionEl.textContent = q.question;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.classList.add("hidden");

  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = choice;
    btn.addEventListener("click", () => selectAnswer(i));
    choicesEl.appendChild(btn);
  });
}

function selectAnswer(selected) {
  if (answered) return;
  answered = true;

  const q = quizData[current];
  const buttons = choicesEl.querySelectorAll(".choice");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    if (i === selected && selected !== q.answer) btn.classList.add("wrong");
  });

  if (selected === q.answer) {
    score++;
    feedbackEl.textContent = "正解！";
    feedbackEl.classList.add("correct");
  } else {
    feedbackEl.textContent = `不正解… 正解は「${q.choices[q.answer]}」です。`;
    feedbackEl.classList.add("wrong");
  }

  nextBtn.textContent = current === quizData.length - 1 ? "結果を見る" : "次へ";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  current++;
  if (current < quizData.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreEl.textContent = `${quizData.length}問中 ${score}問 正解`;

  let msg;
  if (score === quizData.length) {
    msg = "全問正解！素晴らしい知識です。";
  } else if (score >= quizData.length * 0.6) {
    msg = "good！あと少しで満点です。";
  } else {
    msg = "もう一度挑戦してみましょう。";
  }
  resultMsgEl.textContent = msg;
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
retryBtn.addEventListener("click", startQuiz);
