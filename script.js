// Fluentigo v2 (no backend) — change contacts here:
const CONTACTS = {
  telegramUsername: "your_telegram", // без @
  email: "your@email.com"
};

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Year
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

// Quick links
const tgLink = document.querySelector("#tgLink");
const mailLink = document.querySelector("#mailLink");

function setQuickLinks(message) {
  const tg = `https://t.me/${CONTACTS.telegramUsername}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${CONTACTS.email}?subject=${encodeURIComponent("Заявка — Fluentigo")}&body=${encodeURIComponent(message)}`;
  if (tgLink) tgLink.href = tg;
  if (mailLink) mailLink.href = mail;
}
setQuickLinks("Привіт! Хочу записатися на пробний урок (Fluentigo).");

// Builder recommendation
const builderForm = document.querySelector("#builderForm");
const builderResult = document.querySelector("#builderResult");

function recommend({format, pace, goal}) {
  if (format === "club") return {name:"Клуб (абонемент)", why:"Фокус на speaking — піднімає розмову без стресу.", next:"#club"};
  if (goal === "exam" || pace === "int") return {name:"Intensive (12 уроків)", why:"Є дедлайн або потрібен швидкий ріст.", next:"#packages"};
  if (format === "group") return {name:"Standard (група)", why:"Стабільний темп + програма рівня.", next:"#groups"};
  return {name:"Standard (8 уроків)", why:"Найкращий баланс для більшості.", next:"#packages"};
}

if (builderForm && builderResult) {
  builderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(builderForm).entries());
    const r = recommend(data);

    const msg = [
      "Рекомендація (Fluentigo):",
      `Мова: ${data.language || "-"}`,
      `Ціль: ${data.goal || "-"}`,
      `Формат: ${data.format || "-"}`,
      `Темп: ${data.pace || "-"}`,
      `Рекомендовано: ${r.name}`,
      data.note ? `Коментар: ${data.note}` : ""
    ].filter(Boolean).join("\n");

    builderResult.innerHTML = `
      <h3>Рекомендація: <span style="font-weight:900">${r.name}</span></h3>
      <p class="muted">${r.why}</p>
      <a class="btn btn-primary btn-full" href="#trial">Записатися на пробний</a>
      <a class="btn btn-ghost btn-full" href="${r.next}">Подивитись деталі</a>
    `;

    setQuickLinks(msg);
  });
}

// Teacher pick -> prefill trial form
const teacherInput = document.querySelector("#teacherInput");
document.querySelectorAll(".pick").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.getAttribute("data-teacher") || "";
    if (teacherInput) teacherInput.value = name;
    location.hash = "#trial";
  });
});

// Trial form: open Telegram or Email
const trialForm = document.querySelector("#trialForm");
if (trialForm) {
  trialForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(trialForm).entries());
    const msg = [
      "Заявка на пробний урок (Fluentigo):",
      `Ім’я: ${data.name || "-"}`,
      `Месенджер: ${data.messenger || "-"}`,
      `Контакт: ${data.contact || "-"}`,
      `Інтерес: ${data.interest || "-"}`,
      data.teacher ? `Викладач: ${data.teacher}` : "",
      data.comment ? `Коментар: ${data.comment}` : ""
    ].filter(Boolean).join("\n");

    setQuickLinks(msg);

    const messenger = String(data.messenger || "").toLowerCase();
    const url = messenger.includes("email") ? mailLink?.href : tgLink?.href;
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  });
}
