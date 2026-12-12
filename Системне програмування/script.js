

const menu = document.getElementById("topics-menu");
const content = document.getElementById("topic-content");

const modes = [
  { id: "lecture", label: "📖 Лекційний матеріал" },
  { id: "quiz", label: "✅ Тести" },
  { id: "fill", label: "✍️ Доповнити слова" },
  { id: "essay", label: "📝 Написати визначення" }
];

topics.forEach((topic) => {
  const btn = document.createElement("button");
  btn.className = "tema";
  btn.textContent = topic.title;

  btn.addEventListener("click", () => {
    document.querySelectorAll(".tema").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    openTopic(topic);
  });

  menu.appendChild(btn);
});

function openTopic(topic) {
  content.innerHTML = `

    <h2>${topic.title}</h2>
    <div class="mode-tabs" id="mode-tabs"></div>
    <div id="mode-body" style="display: flex; flex-direction: column; gap: 15px;"></div>
  `;

  const tabsContainer = document.getElementById("mode-tabs");

  modes.forEach((mode, index) => {
    const tabBtn = document.createElement("button");
    tabBtn.className = "mode-btn";
    tabBtn.textContent = mode.label;

    if (index === 0) tabBtn.classList.add("active");

    tabBtn.onclick = () => {
      document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
      tabBtn.classList.add("active");
      renderMode(topic, mode.id);
    };

    tabsContainer.appendChild(tabBtn);
  });

  renderMode(topic, "lecture");
}

function renderMode(topic, modeId) {
  const body = document.getElementById("mode-body");
  body.innerHTML = "";

  // 1. Якщо обрано лекцію
  if (modeId === "lecture") {
    const box = document.createElement("div");
    box.className = "lecture-box";
    box.innerHTML = topic.lecture || "<p>Конспект для цієї теми ще не додано.</p>";
    body.appendChild(box);
    return;
  }

  const filteredTasks = topic.tasks.filter(task => task.type === modeId);

  if (filteredTasks.length === 0) {
    body.innerHTML = "<p>Завдань цього типу для даної теми поки немає.</p>";
    return;
  }

  filteredTasks.forEach((task) => {
    const card = document.createElement("div");
    card.className = "task-card";

    if (task.type === "quiz") {
      card.innerHTML = `
        <div class="task-question">${task.question}</div>
        <div class="options"></div>
        <div class="feedback"></div>
      `;
      const optionsBox = card.querySelector(".options");
      const feedback = card.querySelector(".feedback");

      task.options.forEach((opt, i) => {
        const optBtn = document.createElement("button");
        optBtn.className = "option-btn";
        optBtn.textContent = opt;
        optBtn.onclick = () => {
          if (i === task.correctIndex) {
            feedback.className = "feedback correct";
            feedback.textContent = "Правильно!";
          } else {
            feedback.className = "feedback wrong";
            feedback.textContent = `Неправильно. Правильна відповідь: ${task.options[task.correctIndex]}`;
          }
        };
        optionsBox.appendChild(optBtn);
      });
    }

    if (task.type === "fill") {
      card.innerHTML = `
        <div class="task-question">${task.question}</div>
        <input type="text" placeholder="Введіть пропущене слово...">
        <button class="check-btn">Перевірити</button>
        <div class="feedback"></div>
      `;
      const input = card.querySelector("input");
      const btn = card.querySelector(".check-btn");
      const feedback = card.querySelector(".feedback");

      btn.onclick = () => {
        const isCorrect = input.value.trim().toLowerCase() === task.answer.trim().toLowerCase();
        feedback.className = isCorrect ? "feedback correct" : "feedback wrong";
        feedback.textContent = isCorrect ? "Правильно!" : `Не зовсім. Правильне слово: ${task.answer}`;
      };
    }

    if (task.type === "essay") {
      card.innerHTML = `
        <div class="task-question">${task.question}</div>
        <textarea placeholder="Напишіть визначення або пояснення..."></textarea>
        <button class="check-btn">Звірити з еталоном</button>
        <div class="feedback"></div>
      `;
      const btn = card.querySelector(".check-btn");
      const feedback = card.querySelector(".feedback");

      btn.onclick = () => {
        feedback.className = "feedback info";
        feedback.innerHTML = `<b>Еталонне визначення:</b><br>${task.sampleAnswer}`;
      };
    }

    body.appendChild(card);
  });
}
