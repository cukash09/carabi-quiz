/*
  اختبار الوحدتين الأولى والثانية من كتاب الطالب الثاني.
  غيّر البريد أدناه إذا أردت إرسال النتائج إلى بريد مختلف.
  FormSubmit يطلب تأكيد البريد في أول إرسال.
*/
const RECEIVER_EMAIL = "sacidahmed987@gmail.com";
const TOTAL_QUESTIONS = 20;

const multipleChoiceQuestions = [
  {
    topic: "الوحدة الأولى · العناية بالصحة",
    text: "ما عنوان الوحدة الأولى؟",
    options: ["الترويح عن النفس", "العناية بالصحة", "في المدرسة", "الأسرة السعيدة"],
    answer: 1
  },
  {
    topic: "الوحدة الأولى · في العسل شفاء",
    text: "بماذا عالج الرسول ﷺ الصحابي الذي اشتكى من بطنه؟",
    options: ["بالماء", "بالعسل", "بالرياضة", "بالحليب"],
    answer: 1
  },
  {
    topic: "الوحدة الأولى · في العسل شفاء",
    text: "ماذا قال الله تعالى عن العسل؟",
    options: ["فيه قوة للناس", "فيه شفاء للناس", "فيه غذاء للناس", "فيه دواء للناس فقط"],
    answer: 1
  },
  {
    topic: "الوحدة الأولى · زينب ومريم",
    text: "ماذا تريد زينب؟",
    options: ["أن تكون سمينة", "أن تكون نحيفة", "أن تصبح طبيبة", "أن تسافر"],
    answer: 0
  },
  {
    topic: "الوحدة الأولى · زينب ومريم",
    text: "ماذا كانت زينب تفعل لكي يزيد وزنها؟",
    options: ["تأكل قليلًا وتمارس الرياضة", "تأكل كثيرًا ولا تمارس الرياضة", "تترك السكريات", "تنام طوال اليوم"],
    answer: 1
  },
  {
    topic: "الوحدة الأولى · العناية بالصحة",
    text: "ماذا فعلت مريم لكي ينقص وزنها؟",
    options: ["أكلت كثيرًا", "تركت السكريات ومارست الرياضة", "شربت الحليب فقط", "لم تغيّر شيئًا"],
    answer: 1
  },
  {
    topic: "الوحدة الأولى · لا النافية",
    text: "أي جملة صحيحة؟",
    options: ["زينب لا تحب الأكل", "زينب لا يحب الأكل", "زينب لا تحبين الأكل", "زينب لا أكل الأكل"],
    answer: 0
  },
  {
    topic: "الوحدة الأولى · أقسام الكلمة",
    text: "إلى كم قسم تنقسم الكلمة؟",
    options: ["قسمين", "ثلاثة أقسام", "أربعة أقسام", "خمسة أقسام"],
    answer: 1
  },
  {
    topic: "الوحدة الأولى · أقسام الكلمة",
    text: "ما أقسام الكلمة في اللغة العربية؟",
    options: ["اسم وفعل وحرف", "ماضٍ ومضارع وأمر", "فاعل ومفعول واسم", "مذكر ومؤنث ومثنى"],
    answer: 0
  },
  {
    topic: "الوحدة الأولى · العناية بالصحة",
    text: "أي شيء يساعد على العناية بالصحة؟",
    options: ["الإكثار من السكريات", "ممارسة الرياضة والغذاء الصحي", "ترك النوم", "الأكل الكثير دائمًا"],
    answer: 1
  },
  {
    topic: "الوحدة الثانية · الترويح عن النفس",
    text: "ما عنوان الوحدة الثانية؟",
    options: ["العناية بالصحة", "الترويح عن النفس", "في السوق", "الطبيب والمريض"],
    answer: 1
  },
  {
    topic: "الوحدة الثانية · الإنسان يحتاج إلى الترويح",
    text: "لماذا يحتاج الإنسان إلى الترويح؟",
    options: ["لقتل الوقت فقط", "للراحة بعد عناء العمل أو الدراسة", "لترك العمل نهائيًا", "للنوم طوال اليوم"],
    answer: 1
  },
  {
    topic: "الوحدة الثانية · أنواع الترويح",
    text: "ما الهدف من الترويح المفيد؟",
    options: ["قضاء الوقت في أنشطة مفيدة", "إضاعة الوقت", "ترك الدراسة", "الابتعاد عن الناس"],
    answer: 0
  },
  {
    topic: "الوحدة الثانية · أنواع الترويح",
    text: "أيٌّ مما يأتي من صور الترويح المفيد؟",
    options: ["القراءة وممارسة الرياضة", "الإفراط في الطعام", "ترك الواجبات دائمًا", "السهر بلا فائدة"],
    answer: 0
  },
  {
    topic: "الوحدة الثانية · الرياضة",
    text: "ماذا قال الرسول ﷺ عن المؤمن القوي؟",
    options: ["هو أضعف من المؤمن الضعيف", "هو خير وأحب إلى الله من المؤمن الضعيف", "لا يحتاج إلى الرياضة", "لا يحب العمل"],
    answer: 1
  }
];

const fillBlankQuestions = [
  {
    topic: "الوحدة الأولى · في العسل شفاء",
    text: "العسل فيه ______ للناس.",
    accepted: ["شفاء"]
  },
  {
    topic: "الوحدة الأولى · أقسام الكلمة",
    text: "الكلمة ثلاثة أقسام: اسم وفعل و______.",
    accepted: ["حرف"]
  },
  {
    topic: "الوحدة الثانية · أدوات الاستفهام",
    text: "______ تسافر إلى مكة؟ أذهب في العطلة.",
    accepted: ["متى"]
  },
  {
    topic: "الوحدة الثانية · أنواع الترويح",
    text: "الهدف من الترويح هو قضاء الوقت في أنشطة ______.",
    accepted: ["مفيدة"]
  },
  {
    topic: "الوحدة الثانية · أنواع الترويح",
    text: "من صور الترويح المفيد: القراءة وممارسة ______.",
    accepted: ["الرياضة", "رياضة"]
  }
];

const form = document.getElementById("quizForm");
const multipleChoiceContainer = document.getElementById("multipleChoiceContainer");
const fillBlankContainer = document.getElementById("fillBlankContainer");
const resultsPanel = document.getElementById("resultsPanel");
const formMessage = document.getElementById("formMessage");

const easternDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
function toArabicDigits(value) {
  return String(value).replace(/\d/g, (digit) => easternDigits[Number(digit)]);
}

function renderQuestions() {
  multipleChoiceContainer.innerHTML = multipleChoiceQuestions.map((question, index) => `
    <fieldset class="question-card" data-type="choice" data-index="${index}">
      <legend>
        <span class="question-topic">${question.topic}</span><br />
        <span class="question-number">${toArabicDigits(index + 1)}</span>
        <span class="question-text">${question.text}</span>
      </legend>
      <div class="options-grid">
        ${question.options.map((option, optionIndex) => `
          <label class="option-label">
            <input type="radio" name="choice-${index}" value="${optionIndex}" />
            <span class="radio-circle" aria-hidden="true"></span>
            <span>${option}</span>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `).join("");

  fillBlankContainer.innerHTML = fillBlankQuestions.map((question, index) => `
    <div class="fill-card" data-type="blank" data-index="${index}">
      <span class="fill-number">${toArabicDigits(index + 16)}</span>
      <div>
        <p class="fill-text">${question.text}</p>
        <input class="fill-input" type="text" name="blank-${index}" placeholder="اكتب الإجابة هنا" autocomplete="off" />
      </div>
    </div>
  `).join("");
}

function normalizeArabic(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[ًٌٍَُِّْـ]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ");
}

function getAnswers() {
  const choices = multipleChoiceQuestions.map((_, index) => {
    const selected = form.querySelector(`input[name="choice-${index}"]:checked`);
    return selected ? Number(selected.value) : null;
  });
  const blanks = fillBlankQuestions.map((_, index) => form.querySelector(`input[name="blank-${index}"]`).value.trim());
  return { choices, blanks };
}

function answeredTotal(answers) {
  const choicesAnswered = answers.choices.filter((answer) => answer !== null).length;
  const blanksAnswered = answers.blanks.filter((answer) => answer.length > 0).length;
  return choicesAnswered + blanksAnswered;
}

function updateProgress() {
  const answers = getAnswers();
  const answered = answeredTotal(answers);
  const percent = Math.round((answered / TOTAL_QUESTIONS) * 100);
  document.getElementById("answeredCount").textContent = toArabicDigits(answered);
  document.getElementById("progressPercent").textContent = `${toArabicDigits(percent)}٪`;
  document.getElementById("progressFill").style.width = `${percent}%`;
}

function checkAnswers(answers) {
  const checked = [];
  multipleChoiceQuestions.forEach((question, index) => {
    const value = answers.choices[index];
    checked.push({
      number: index + 1,
      text: question.text,
      yourAnswer: value === null ? "لم تتم الإجابة" : question.options[value],
      correctAnswer: question.options[question.answer],
      correct: value === question.answer,
      unanswered: value === null,
      topic: question.topic
    });
  });
  fillBlankQuestions.forEach((question, index) => {
    const value = answers.blanks[index];
    const normalized = normalizeArabic(value);
    const correct = question.accepted.some((answer) => normalizeArabic(answer) === normalized);
    checked.push({
      number: index + 16,
      text: question.text,
      yourAnswer: value || "لم تتم الإجابة",
      correctAnswer: question.accepted[0],
      correct,
      unanswered: !value,
      topic: question.topic
    });
  });
  return checked;
}

function resultText(score) {
  if (score >= 18) return "ممتاز! لديك فهم قوي لمحتوى الوحدتين.";
  if (score >= 14) return "أحسنت! راجع الإجابات الخاطئة لتثبيت معلوماتك.";
  if (score >= 10) return "نتيجة جيدة، ومع مراجعة الدروس ستتحسن أكثر.";
  return "لا بأس، راجع الوحدتين ثم أعد الاختبار لتتقدم أكثر.";
}

function renderResults(checked) {
  const correct = checked.filter((item) => item.correct).length;
  const unanswered = checked.filter((item) => item.unanswered).length;
  const incorrect = TOTAL_QUESTIONS - correct - unanswered;
  const percentage = Math.round((correct / TOTAL_QUESTIONS) * 100);
  document.getElementById("scoreValue").textContent = toArabicDigits(correct);
  document.getElementById("correctCount").textContent = toArabicDigits(correct);
  document.getElementById("incorrectCount").textContent = toArabicDigits(incorrect);
  document.getElementById("unansweredCount").textContent = toArabicDigits(unanswered);
  document.getElementById("percentageValue").textContent = `${toArabicDigits(percentage)}٪`;
  document.getElementById("resultMessage").innerHTML = `<strong>${resultText(correct)}</strong>${unanswered ? ` بقيت ${toArabicDigits(unanswered)} أسئلة بلا إجابة.` : ""}`;
  document.getElementById("scoreRing").style.background = `conic-gradient(var(--olive) ${percentage}%, #e8ebe1 ${percentage}%)`;
  document.getElementById("reviewList").innerHTML = checked.map((item) => `
    <div class="review-item ${item.correct ? "correct" : "incorrect"}">
      <span class="review-icon">${item.correct ? "✓" : "!"}</span>
      <div>
        <p class="review-question">${toArabicDigits(item.number)}. ${item.text}</p>
        <p class="review-answer">إجابتك: <strong>${item.yourAnswer}</strong>${item.correct ? "" : ` · الإجابة الصحيحة: <strong>${item.correctAnswer}</strong>`}</p>
      </div>
      <span class="review-result ${item.correct ? "correct-text" : "incorrect-text"}">${item.correct ? "صحيحة" : "مراجعة"}</span>
    </div>
  `).join("");
  resultsPanel.hidden = false;
  resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  return { correct, incorrect, unanswered, percentage };
}

async function sendResults(result, checked) {
  const studentName = document.getElementById("studentName").value.trim();
  const studentEmail = document.getElementById("studentEmail").value.trim();
  const answerSummary = checked.map((item) => `${item.number}. ${item.yourAnswer}${item.correct ? " (صحيحة)" : ` (الصحيح: ${item.correctAnswer})`}`).join("\n");
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(RECEIVER_EMAIL)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: `نتيجة اختبار اللغة العربية · ${studentName}`,
      _template: "table",
      name: studentName,
      email: studentEmail,
      student_name: studentName,
      student_email: studentEmail,
      score: `${result.correct}/${TOTAL_QUESTIONS} (${result.percentage}%)`,
      correct: result.correct,
      incorrect: result.incorrect,
      unanswered: result.unanswered,
      answers: answerSummary
    })
  });
  const data = await response.json();
  if (!response.ok || (data.success !== true && data.success !== "true")) throw new Error(data.message || "Email error");
}

function markUnanswered(answers) {
  const unanswered = [];
  answers.choices.forEach((answer, index) => {
    const card = document.querySelector(`[data-type="choice"][data-index="${index}"]`);
    card.classList.toggle("is-unanswered", answer === null);
    if (answer === null) unanswered.push(index);
  });
  answers.blanks.forEach((answer, index) => {
    const card = document.querySelector(`[data-type="blank"][data-index="${index}"]`);
    card.classList.toggle("is-unanswered", !answer);
    if (!answer) unanswered.push(index + 15);
  });
  return unanswered;
}

form.addEventListener("change", updateProgress);
form.addEventListener("input", updateProgress);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const nameField = document.getElementById("studentName");
  const emailField = document.getElementById("studentEmail");
  if (!nameField.checkValidity() || !emailField.checkValidity()) {
    formMessage.className = "form-message error";
    formMessage.textContent = "اكتب اسم الطالب وبريدًا إلكترونيًا صحيحًا أولًا.";
    (nameField.checkValidity() ? emailField : nameField).focus();
    return;
  }
  const answers = getAnswers();
  const unanswered = markUnanswered(answers);
  if (unanswered.length) {
    formMessage.className = "form-message error";
    formMessage.textContent = `أكمل ${toArabicDigits(unanswered.length)} أسئلة متبقية قبل الإرسال.`;
    return;
  }
  const checked = checkAnswers(answers);
  const result = renderResults(checked);
  formMessage.className = "form-message";
  formMessage.textContent = "جارٍ إرسال النتيجة...";
  try {
    await sendResults(result, checked);
    formMessage.className = "form-message success";
    formMessage.textContent = "تم حساب النتيجة وإرسالها إلى البريد الإلكتروني.";
  } catch (error) {
    formMessage.className = "form-message error";
    formMessage.textContent = "ظهرت النتيجة، لكن تعذّر إرسال البريد. تحقق من تفعيل FormSubmit ومجلد الرسائل غير المرغوب فيها.";
  }
});

document.getElementById("retakeButton").addEventListener("click", () => {
  form.reset();
  resultsPanel.hidden = true;
  formMessage.className = "form-message";
  formMessage.textContent = "";
  document.querySelectorAll(".is-unanswered").forEach((item) => item.classList.remove("is-unanswered"));
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderQuestions();
updateProgress();
