const topics = [
  { id: "place", name: "Place value", icon: "🔢" },
  { id: "add", name: "Addition", icon: "＋" },
  { id: "subtract", name: "Subtraction", icon: "−" },
  { id: "multiply", name: "Multiplication", icon: "×" },
  { id: "divide", name: "Division", icon: "÷" },
  { id: "fractions", name: "Fractions", icon: "½" },
  { id: "measure", name: "Measures", icon: "📏" },
  { id: "time", name: "Time", icon: "◷" },
  { id: "geometry", name: "Geometry", icon: "◇" },
  { id: "statistics", name: "Statistics", icon: "▥" }
];

function makeBank() {
  const bank = [];
  const add = (topic, text, answer, choices, working) => bank.push({
    topic,
    text,
    answer: String(answer),
    choices: choices ? choices.map(String) : makeChoices(answer),
    working
  });
  const makeChoices = (answer) => {
    const n = Number(answer);
    if (!Number.isFinite(n)) {
      const textAnswer = String(answer);
      const fallback = ["½", "¼", "⅓", "⅝", "Triangle", "Square", "Cube", "Rain", "Red", "Impossible"];
      const unique = [textAnswer];
      for (const choice of fallback) {
        if (!unique.includes(choice) && unique.length < 4) unique.push(choice);
      }
      while (unique.length < 4) unique.push(`Option ${unique.length + 1}`);
      return unique.sort(() => 0.5 - Math.random()).slice(0, 4);
    }
    const nums = new Set([n, n + 1, Math.max(0, n - 1), n + 10]);
    while (nums.size < 4) nums.add(n + nums.size * 2);
    return [...nums].sort(() => 0.5 - Math.random()).map(String).slice(0, 4);
  };

  add("place", "What is 300 + 40 + 7?", 347);
  add("place", "Which number has 6 hundreds?", "607", ["607", "762", "872", "206"]);
  add("place", "What is the value of the 5 in 528?", "500");
  add("place", "What number is 10 more than 386?", 396);
  add("place", "What number is 100 less than 742?", 642);
  add("place", "Round 47 to the nearest 10.", "50");
  add("place", "Round 124 to the nearest 10.", "120");
  add("place", "Put these in order, smallest first: 309, 290, 320.", "290, 309, 320");
  add("place", "Which digit is in the tens place in 463?", "6");
  add("place", "Write the number eight hundred and nineteen.", "819");

  add("add", "45 + 28 = ?", 73);
  add("add", "137 + 42 = ?", 179);
  add("add", "250 + 360 = ?", 610);
  add("add", "68 + 34 = ?", 102, null, "Split 34 into 30 and 4. Add 68 + 30 = 98, then add 4: 98 + 4 = 102.");
  add("add", "225 + 175 = ?", 400);
  add("add", "3 + 40 + 200 = ?", 243);
  add("add", "A bag holds 185 sweets. 95 more are added. How many now?", 280);
  add("add", "What is 324 + 253?", 577);
  add("add", "Complete: 47 + ? = 100", 53);
  add("add", "A class has 28 children. 15 more join. How many children?", 43);

  add("subtract", "84 - 29 = ?", 55);
  add("subtract", "175 - 60 = ?", 115);
  add("subtract", "500 - 125 = ?", 375);
  add("subtract", "92 - 47 = ?", 45);
  add("subtract", "306 - 104 = ?", 202);
  add("subtract", "100 - 38 = ?", 62);
  add("subtract", "There are 240 pencils. 75 are used. How many remain?", 165);
  add("subtract", "Find the difference between 412 and 385.", 27);
  add("subtract", "Complete: 100 - ? = 64", 36);
  add("subtract", "£5 - £2.40 = ?", "£2.60");

  [2,3,4,5,8,10].forEach((table) => {
    const starts = [3,4,6,7,8,9];
    starts.forEach((n, i) => {
      if (bank.filter(q => q.topic === "multiply").length < 10) {
        add("multiply", `${n} × ${table} = ?`, n * table);
      }
    });
  });
  while (bank.filter(q => q.topic === "multiply").length < 10) {
    add("multiply", "Complete: 7 × ? = 56", 8);
  }

  add("divide", "24 ÷ 3 = ?", 8);
  add("divide", "36 ÷ 4 = ?", 9);
  add("divide", "40 ÷ 5 = ?", 8);
  add("divide", "18 ÷ 2 = ?", 9);
  add("divide", "32 ÷ 8 = ?", 4);
  add("divide", "70 ÷ 10 = ?", 7);
  add("divide", "Share 21 sweets equally between 3 children.", "7 sweets");
  add("divide", "What is half of 48?", 24);
  add("divide", "A pack of 30 buns is put in 5 boxes equally. How many in each?", 6);
  add("divide", "Complete: 45 ÷ ? = 9", 5);

  add("fractions", "What fraction is one of four equal parts?", "¼");
  add("fractions", "Shade one half of a shape.", "½");
  add("fractions", "What fraction is 3 of 5 equal parts?", "⅗");
  add("fractions", "Which is larger: ½ or ¼?", "½");
  add("fractions", "Find ½ of 18.", 9);
  add("fractions", "Find ¼ of 20.", 5);
  add("fractions", "Which fraction equals 4 of 8?", "½");
  add("fractions", "Write 0.5 as a fraction.", "½");
  add("fractions", "A pizza is cut into 8 pieces. Sam eats 3. What fraction remains?", "⅝");
  add("fractions", "Which fraction is smaller: ⅓ or ¾?", "⅓");

  add("measure", "How many millimetres are in 1 metre?", "1000 mm");
  add("measure", "How many centimetres are in 2 metres?", "200 cm");
  add("measure", "Convert 150 cm to metres.", "1.5 m");
  add("measure", "A ribbon is 75 cm. 25 cm is cut off. How much remains?", "50 cm");
  add("measure", "How many grams are in 1 kilogram?", "1000 g");
  add("measure", "How many millilitres are in 1 litre?", "1000 ml");
  add("measure", "A 2 litre bottle holds how many 250 ml cups?", "8 cups");
  add("measure", "What is the perimeter of a square with sides 6 cm?", "24 cm");
  add("measure", "Which is heavier: 1 kg or 850 g?", "1 kg");
  add("measure", "A pencil is 14 cm long. Is this closer to 10 cm or 20 cm?", "10 cm");

  add("time", "How many minutes are in 1 hour?", "60");
  add("time", "A film starts at 2:15 pm and ends at 3:05 pm. How long?", "50 minutes");
  add("time", "How many seconds are in 1 minute?", "60");
  add("time", "What time is 30 minutes after 10:40?", "11:10");
  add("time", "How many days are in one week?", "7");
  add("time", "How many months are in one year?", "12");
  add("time", "April has how many days?", "30");
  add("time", "A lesson lasts 45 minutes. It starts at 9:15. When does it finish?", "10:00");
  add("time", "What is 1 hour before 6:20 pm?", "5:20 pm");
  add("time", "How many hours in two and a half days?", "60");

  add("geometry", "How many sides does a hexagon have?", "6");
  add("geometry", "How many sides does a pentagon have?", "5");
  add("geometry", "How many right angles does a square have?", "4");
  add("geometry", "Which shape has 3 sides?", "Triangle");
  add("geometry", "How many lines of symmetry does a square have?", "4");
  add("geometry", "A quarter turn is how many degrees?", "90°");
  add("geometry", "Which is a 3D shape: triangle or cube?", "Cube");
  add("geometry", "How many faces does a cube have?", "6");
  add("geometry", "A straight angle is how many degrees?", "180°");
  add("geometry", "How many vertices does a triangle have?", "3");

  add("statistics", "If 8 children chose apples and 5 chose pears, how many more chose apples?", "3");
  add("statistics", "A bar chart shows 12 red cars and 7 blue cars. How many cars altogether?", "19");
  add("statistics", "The scores are 4, 6, 6, 8. What is the most common score?", "6");
  add("statistics", "A pictogram key shows each symbol = 2 children. Three symbols show how many?", "6");
  add("statistics", "In a tally, IIII IIII III is which number?", "13");
  add("statistics", "Find the mode: 3, 5, 3, 7, 3, 5.", "3");
  add("statistics", "A table shows 10 boys and 14 girls. How many children?", "24");
  add("statistics", "Which is more likely to happen: rain or snow in July in the UK?", "Rain");
  add("statistics", "A bag has 5 red counters and 1 blue counter. Which is more likely?", "Red");
  add("statistics", "On a scale of impossible to certain, what chance is there of rolling 7 on a regular die?", "Impossible");

  // Ensure exact 100 questions.
  return bank.slice(0, 100).map((q, i) => ({ ...q, id: i + 1 }));
}

const questionBank = makeBank();
let currentIndex = 0;
let selectedAnswer = null;
let checked = false;
let score = 0;
let streak = 0;
const answered = new Set();

const topicList = document.getElementById("topicList");
const topicLabel = document.getElementById("topicLabel");
const questionTitle = document.getElementById("questionTitle");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerGrid = document.getElementById("answerGrid");
const feedback = document.getElementById("feedback");
const checkButton = document.getElementById("checkButton");
const skipButton = document.getElementById("skipButton");
const workingPanel = document.getElementById("workingPanel");
const workingText = document.getElementById("workingText");
const headerScore = document.getElementById("headerScore");
const streakCount = document.getElementById("streakCount");
const progressPercent = document.getElementById("progressPercent");
const progressText = document.getElementById("progressText");
const progressRing = document.getElementById("progressRing");
const questionProgress = document.getElementById("questionProgress");
const questionCounter = document.getElementById("questionCounter");
const answeredCounter = document.getElementById("answeredCounter");

function topicName(id) {
  return topics.find(topic => topic.id === id)?.name.toUpperCase() || "MATHS";
}

function renderTopics() {
  topicList.innerHTML = `
    <button class="topic-button active" type="button" data-topic="all">
      <span class="topic-icon">★</span><span>All topics</span>
    </button>
    ${topics.map(topic => `
      <button class="topic-button" type="button" data-topic="${topic.id}">
        <span class="topic-icon">${topic.icon}</span><span>${topic.name}</span>
      </button>
    `).join("")}
  `;
  topicList.querySelectorAll(".topic-button").forEach(button => {
    button.addEventListener("click", () => {
      topicList.querySelectorAll(".topic-button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const topic = button.dataset.topic;
      if (topic === "all") {
        currentIndex = 0;
      } else {
        currentIndex = questionBank.findIndex(question => question.topic === topic);
      }
      resetQuestionState();
      renderQuestion();
    });
  });
}

function resetQuestionState() {
  selectedAnswer = null;
  checked = false;
  feedback.textContent = "";
  feedback.className = "feedback";
  workingPanel.hidden = true;
  checkButton.disabled = true;
  checkButton.classList.remove("next");
  checkButton.innerHTML = 'Check answer <span>→</span>';
  skipButton.textContent = "Skip";
}

function renderQuestion() {
  const question = questionBank[currentIndex];
  const topic = topics.find(item => item.id === question.topic);
  topicLabel.textContent = topic.name.toUpperCase();
  questionTitle.textContent = `Question ${currentIndex + 1}`;
  questionNumber.textContent = currentIndex + 1;
  questionText.textContent = question.text;
  workingText.textContent = question.working || getDefaultWorking(question);
  answerGrid.innerHTML = question.choices.map(choice => `
    <button class="answer-option" type="button" data-answer="${choice.replace(/"/g, "&quot;")}">${choice}</button>
  `).join("");

  answerGrid.querySelectorAll(".answer-option").forEach(button => {
    button.addEventListener("click", () => {
      if (checked) return;
      answerGrid.querySelectorAll(".answer-option").forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
      selectedAnswer = button.dataset.answer;
      checkButton.disabled = false;
    });
  });

  updateProgress();
  resetQuestionState();
}

function getDefaultWorking(question) {
  const theory = {
    place: "Look at the place of each digit: hundreds, tens and ones. The digit tells you how many of that place are in the number.",
    add: "Add the ones first, then the tens and hundreds. You can split a number into parts to make the calculation easier.",
    subtract: "Subtract the ones, tens and hundreds in place-value columns. Counting back or finding the difference can also help.",
    multiply: "Use times-table knowledge or repeated addition. For example, 3 × 4 means three groups of four.",
    divide: "Division means sharing equally or making equal groups. It is the inverse of multiplication.",
    fractions: "A fraction describes equal parts of a whole. The bottom number tells you how many equal parts there are.",
    measure: "Make sure the units match. Convert between units when needed, then add or compare the measurements.",
    time: "Use a clock or number line to count forward or backward in hours and minutes.",
    geometry: "Look at the shape's properties: its sides, angles, vertices, faces or lines of symmetry.",
    statistics: "Read the chart or tally carefully. Count symbols, compare totals and find the most common result."
  };
  return `${theory[question.topic]} The answer to this question is ${question.answer}.`;
}

function normalizeAnswer(value) {
  return value.toLowerCase()
    .replace(/£/g, "")
    .replace(/degrees/g, "")
    .replace(/°/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function checkAnswer() {
  if (!checked) {
    const question = questionBank[currentIndex];
    checked = true;
    answered.add(question.id);
    const buttons = [...answerGrid.querySelectorAll(".answer-option")];
    const correct = normalizeAnswer(selectedAnswer) === normalizeAnswer(question.answer);

    buttons.forEach(button => {
      button.disabled = true;
      if (normalizeAnswer(button.dataset.answer) === normalizeAnswer(question.answer)) {
        button.classList.add("correct");
      }
      if (button.classList.contains("selected") && !correct) button.classList.add("wrong");
    });

    if (correct) {
      score += 10;
      streak += 1;
      feedback.textContent = "Brilliant — that’s correct!";
      feedback.className = "feedback correct";
    } else {
      streak = 0;
      feedback.textContent = `Good try — the answer is ${question.answer}.`;
      feedback.className = "feedback wrong";
      workingPanel.hidden = false;
    }
    headerScore.textContent = score;
    streakCount.textContent = streak;
    checkButton.textContent = "Next question";
    checkButton.classList.add("next");
    updateProgress();
  } else {
    goNext();
  }
}

function goNext() {
  currentIndex = (currentIndex + 1) % questionBank.length;
  resetQuestionState();
  renderQuestion();
}

function updateProgress() {
  const answeredCount = answered.size;
  const percent = Math.round((answeredCount / questionBank.length) * 100);
  progressPercent.textContent = `${percent}%`;
  progressText.textContent = `${answeredCount} of 100 answered`;
  progressRing.style.background = `conic-gradient(var(--yellow) ${percent}%, #dde5e7 ${percent}%)`;
  questionProgress.style.width = `${((currentIndex + 1) / questionBank.length) * 100}%`;
  questionCounter.textContent = `${currentIndex + 1} / 100`;
  answeredCounter.textContent = `${answeredCount} answered`;
}

checkButton.addEventListener("click", checkAnswer);
skipButton.addEventListener("click", () => {
  if (checked) {
    goNext();
  } else {
    streak = 0;
    streakCount.textContent = "0";
    goNext();
  }
});

renderTopics();
renderQuestion();

let deferredInstallPrompt = null;
const installButton = document.getElementById("installButton");

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}