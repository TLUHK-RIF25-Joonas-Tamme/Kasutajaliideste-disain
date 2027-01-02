import "./style.css";
import { timetable } from "./data/lessons.js";

// Ikoonid on osa kujundusest. Tunni andmetes on ainult ikooni nimi.
const icons = {
  calendar: `
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M7 3v4M17 3v4M3 10h18" />
    <path d="M8 14h2m4 0h2m-8 4h2" />
  `,
  left: '<path d="m15 18-6-6 6-6" />',
  right: '<path d="m9 18 6-6-6-6" />',
  code: `
    <path d="m8 7-5 5 5 5" />
    <path d="m16 7 5 5-5 5" />
    <path d="m14 4-4 16" />
  `,
  monitor: `
    <rect x="3" y="4" width="18" height="14" rx="2" />
    <path d="M8 22h8M12 18v4" />
  `,
  server: `
    <rect x="4" y="3" width="16" height="8" rx="2" />
    <rect x="4" y="13" width="16" height="8" rx="2" />
    <path d="M8 7h.01M8 17h.01" />
  `,
  database: `
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5" />
    <path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3" />
  `,
  gamepad: `
    <path d="M6 8h12a4 4 0 0 1 4 4l1 6a2 2 0 0 1-3 2l-3-2H7l-3 2a2 2 0 0 1-3-2l1-6a4 4 0 0 1 4-4Z" />
    <path d="M7 12v5M4.5 14.5h5M17 12h.01M19 14h.01" />
  `,
};

function getIcon(name) {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
         aria-hidden="true" class="icon">
      ${icons[name]}
    </svg>
  `;
}

function renderLesson(lesson) {
  return `
    <li class="lesson-row">
      <div class="lesson-time">${lesson.time}</div>
      <div class="lesson-card ${lesson.color}">
        <div class="lesson-icon">${getIcon(lesson.icon)}</div>
        <div class="lesson-info">
          <h3>${lesson.subject} <span class="subject-code">(${lesson.code})</span></h3>
          <p>${lesson.teacher}</p>
        </div>
        <span class="lesson-amount" aria-label="Õppetunni maht: ${lesson.amount}"
              title="Õppetunni maht: ${lesson.amount}">${lesson.amount}</span>
      </div>
    </li>
  `;
}

// Prototüübis on "Täna" alati 12. november 2026.
const demoToday = new Date("2026-11-12T00:00:00");

function addDays(date, count) {
  const result = new Date(date);
  result.setDate(result.getDate() + count);
  return result;
}

function formatDate(date) {
  return date.toLocaleDateString("et-EE", {
    day: "numeric",
    month: "2-digit",
    year: "numeric",
  });
}

function weekday(date) {
  const name = date.toLocaleDateString("et-EE", { weekday: "long" });
  return name[0].toUpperCase() + name.slice(1);
}

function monthYear(date) {
  return date.toLocaleDateString("et-EE", {
    month: "long",
    year: "numeric",
  });
}

// ISO nädala aasta määrab selle nädala neljapäev.
function weekNumber(monday) {
  const thursday = addDays(monday, 3);
  const firstDay = new Date(thursday.getFullYear(), 0, 1);
  const days = Math.round((thursday - firstDay) / 86400000);

  return Math.floor(days / 7) + 1;
}

function getPeriod(view, selectedDate) {
  if (view === "today" || view === "tomorrow") {
    const date =
      view === "today"
        ? demoToday
        : addDays(demoToday, 1);

    return {
      start: date,
      end: date,
      label: weekday(date),
    };
  }

  if (view === "month") {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();

    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0);

    return {
      start,
      end,
      label: monthYear(start),
    };
  }

  // Nädal algab esmaspäeval ja lõpeb pühapäeval.
  const daysSinceMonday = (selectedDate.getDay() + 6) % 7;
  const start = addDays(selectedDate, -daysSinceMonday);
  const end = addDays(start, 6);

  return {
    start,
    end,
    label: `${weekNumber(start)}. nädal`,
  };
}

function renderDay(day) {
  const date = new Date(`${day.date}T00:00:00`);

  return `
    <section class="day-section">
      <div class="day-date">
        <h2>${weekday(date)}</h2>
        <span class="date-number">${date.getDate()}.</span>
        <span class="date-month">${monthYear(date)}</span>
      </div>
      <ol class="lesson-list">
        ${day.lessons.map(renderLesson).join("")}
      </ol>
    </section>
  `;
}

// Loome päise ja nupud ainult ühe korra, et fookus jääks valitud nupule.
document.querySelector("#app").innerHTML = `
  <main class="page">
    <header class="header">
      <div class="brand">
        ${getIcon("calendar")}
        <h1>Tunniplaan</h1>
      </div>

      <div class="group">
        <span>Kursus:</span>
        <strong>RIF 2</strong>
      </div>

      <nav class="view-buttons" aria-label="Tunniplaani vaade">
        <button type="button" data-view="today">
          ${getIcon("calendar")} Täna
        </button>
        <button type="button" data-view="tomorrow">
          ${getIcon("calendar")} Homme
        </button>
        <button type="button" data-view="week">
          ${getIcon("calendar")} Nädal
        </button>
        <button type="button" data-view="month">
          ${getIcon("calendar")} Kuu
        </button>
      </nav>
    </header>

    <div class="week-navigation">
      <button
        class="arrow-button"
        type="button"
        aria-label="Eelmine periood"
      >
        ${getIcon("left")}
      </button>

      <div class="week-info" aria-live="polite" aria-atomic="true">
        <strong></strong>
        <span></span>
      </div>

      <button
        class="arrow-button"
        type="button"
        aria-label="Järgmine periood"
      >
        ${getIcon("right")}
      </button>
    </div>

    <div class="timetable"></div>
  </main>
`;

const viewButtons = document.querySelectorAll(".view-buttons button");
const periodDates = document.querySelector(".week-info strong");
const periodLabel = document.querySelector(".week-info span");
const timetableContainer = document.querySelector(".timetable");

const previousButton = document.querySelector(
  ".week-navigation button:first-child"
);

const nextButton = document.querySelector(
  ".week-navigation button:last-child"
);

let currentView = "week";
let selectedDate = new Date(demoToday);

function showView(view) {
  currentView = view;

  const canNavigate = view === "week" || view === "month";

  previousButton.disabled = !canNavigate;
  nextButton.disabled = !canNavigate;

  const periodName =
    view === "week"
      ? "nädal"
      : view === "month"
        ? "kuu"
        : "periood";

  previousButton.setAttribute("aria-label", `Eelmine ${periodName}`);
  nextButton.setAttribute("aria-label", `Järgmine ${periodName}`);

  const { start, end, label } = getPeriod(view, selectedDate);

  const visibleDays = timetable.filter((day) => {
    const date = new Date(`${day.date}T00:00:00`);

    return (
      date >= start &&
      date <= end &&
      day.lessons.length > 0
    );
  });

  viewButtons.forEach((button) => {
    const isActive = button.dataset.view === view;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  periodDates.textContent =
    start.getTime() === end.getTime()
      ? formatDate(start)
      : `${formatDate(start)} – ${formatDate(end)}`;

  periodLabel.textContent = label;

  timetableContainer.innerHTML = visibleDays.length
    ? visibleDays.map(renderDay).join("")
    : "<p>Sellel ajavahemikul tunde ei ole.</p>";
}

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Vaate vahetamisel alustame näidiskuupäeva nädalast või kuust.
    selectedDate = new Date(demoToday);
    showView(button.dataset.view);
  });
});

function movePeriod(direction) {
  if (currentView === "week") {
    selectedDate = addDays(selectedDate, direction * 7);
  } else if (currentView === "month") {
    // Alustame kuu esimesest päevast, et kuu lõpu kuupäev ei hüppaks üle.
    selectedDate = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth() + direction,
      1
    );
  }

  showView(currentView);
}

previousButton.addEventListener("click", () => movePeriod(-1));
nextButton.addEventListener("click", () => movePeriod(1));

showView("week");