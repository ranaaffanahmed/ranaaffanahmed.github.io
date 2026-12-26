// A small demo of the Online Quiz System that runs only in the browser.
const QUESTIONS = [
  {
    text: "Which HTTP method is normally used to create something new?",
    options: ["GET", "POST", "DELETE", "HEAD"],
    answer: 1,
  },
  {
    text: "What does a password hash let a server do?",
    options: [
      "Email you your old password",
      "Check a password without storing it",
      "Make passwords shorter",
      "Skip the login page",
    ],
    answer: 1,
  },
  {
    text: "In Git, what does merging a branch do?",
    options: [
      "Deletes its commits",
      "Renames the branch",
      "Uploads it to GitHub",
      "Brings its changes into another branch",
    ],
    answer: 3,
  },
];
const SECONDS = 60;

const form = document.getElementById("quiz-form");
const startButton = document.getElementById("quiz-start");
const intro = document.getElementById("quiz-intro");
const result = document.getElementById("quiz-result");
let clock;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function start() {
  clearInterval(clock);
  form.replaceChildren();
  result.textContent = "";
  intro.hidden = true;
  startButton.hidden = true;

  const timer = element("p", `${SECONDS} seconds left`, "timer");
  form.append(timer);

  QUESTIONS.forEach((question, q) => {
    const group = element("fieldset");
    group.append(element("legend", question.text));
    question.options.forEach((option, o) => {
      const label = element("label");
      const input = element("input");
      input.type = "radio";
      input.name = `q${q}`;
      input.value = o;
      label.append(input, element("span", option));
      group.append(label);
    });
    form.append(group);
  });

  const submit = element("button", "Submit answers", "button");
  submit.type = "submit";
  form.append(submit);
  form.hidden = false;
  form.querySelector("input").focus({ preventScroll: true });

  const end = Date.now() + SECONDS * 1000;
  clock = setInterval(() => {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    timer.textContent = `${left} ${left === 1 ? "second" : "seconds"} left`;
    if (left === 0) finish(true);
  }, 250);
}

function finish(timeUp) {
  clearInterval(clock);
  let score = 0;
  form.querySelectorAll("fieldset").forEach((group, q) => {
    group.disabled = true;
    group.querySelectorAll("label").forEach((label, o) => {
      const chosen = label.querySelector("input").checked;
      if (o === QUESTIONS[q].answer) {
        label.className = "right";
        label.append(element("strong", chosen ? "Your answer, correct" : "Correct answer"));
        if (chosen) score += 1;
      } else if (chosen) {
        label.className = "wrong";
        label.append(element("strong", "Your answer"));
      }
    });
  });
  form.querySelector(".timer").remove();
  form.querySelector("button").remove();

  const percent = Math.round((score / QUESTIONS.length) * 100);
  result.textContent = `${timeUp ? "Time is up. " : ""}You scored ${score} out of ${QUESTIONS.length} (${percent}%).`;
  startButton.textContent = "Start again";
  startButton.hidden = false;
  form.after(result, startButton);
  result.focus();
}

startButton.addEventListener("click", start);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  finish(false);
});
