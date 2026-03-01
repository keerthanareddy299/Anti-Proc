let tasks = [];

// ➕ ADD TASK
function addTask() {
  const text = taskInput.value;
  const timeValue = deadline.value;
  const priorityValue = priority.value;

  if (!text || !timeValue) {
    alert("Enter task and time");
    return;
  }

  tasks.push({
    id: Date.now(),
    text,
    deadline: timeValue,
    priority: priorityValue,
    completed: false,
    alerted: false,
    warned: false
  });

  renderTasks();
}

// 🖥️ RENDER TASKS
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span class="signal ${task.priority}"></span>
      <b>${task.text}</b><br>
      ⏰ ${new Date(task.deadline).toLocaleString()}
      <br>
      Priority: <b>${task.priority}</b>
      <br><br>
      <button onclick="startFiveMin(${task.id})">Start 5 Min</button>
      <button onclick="completeTask(${task.id})">Complete</button>
      <button onclick="deleteTask(${task.id})">Delete</button>
    `;

    taskList.appendChild(li);
  });

  updateProgress();
  updateScore();
}

// 🚀 5-MINUTE START RULE
function startFiveMin(id) {
  showMotivation();
  alert("Work for just 5 minutes. Just start!");

  let timeLeft = 300;

  const timer = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(timer);
      alarm.play();
      alert("Great job! Keep going 🔥");
    }
  }, 1000);
}

// ✅ COMPLETE
function completeTask(id) {
  tasks = tasks.map(t =>
    t.id === id
      ? { ...t, completed: true, completedTime: new Date() }
      : t
  );
  renderTasks();
}

// ❌ DELETE
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
}

// 📊 PROGRESS BAR
function updateProgress() {
  const completed = tasks.filter(t => t.completed).length;
  const percent = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  progress.innerText = percent + "%";
  progressBar.value = percent;
}

// 🏆 PRODUCTIVITY SCORE
function updateScore() {
  const onTime = tasks.filter(t =>
    t.completed &&
    new Date(t.completedTime) <= new Date(t.deadline)
  ).length;

  const late = tasks.filter(t =>
    t.completed &&
    new Date(t.completedTime) > new Date(t.deadline)
  ).length;

  const score = onTime * 10 - late * 5;
  document.getElementById("score").innerText = score < 0 ? 0 : score;
}

// ⏰ REMINDER + DELAY WARNING
setInterval(() => {
  const now = new Date();

  tasks.forEach(task => {
    const deadlineTime = new Date(task.deadline);
    const diff = deadlineTime - now;

    // warning 10 min before
    if (!task.completed && diff > 0 && diff <= 600000 && !task.warned) {
      alert("⚠️ Deadline approaching! Start now.");
      task.warned = true;
    }

    // reminder at deadline
    if (!task.completed && now >= deadlineTime && !task.alerted) {
      alarm.play();
      alert("⏰ Time to start: " + task.text);
      task.alerted = true;
    }
  });
}, 1000);

// 💬 MOTIVATION
function showMotivation() {
  const quotes = [
    "Start now, stress less later.",
    "Future you will thank you.",
    "Action beats overthinking.",
    "Small progress is still progress.",
    "Done is better than perfect."
  ];

  const random = quotes[Math.floor(Math.random() * quotes.length)];
  alert(random);
}

// 🔊 unlock sound (mobile browsers need click)
document.body.addEventListener("click", () => {
document.querySelector("audio").play();
  alarm.play().then(() => 
{
    alarm.pause();
    alarm.currentTime = 5;
  });
});
