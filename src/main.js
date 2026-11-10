import "./style.css";

// ==========================================
// COMMIT 2 – TUNNIPLAANI ANDMED
// ==========================================

// RIF 2 tunniplaan, 46. nädal
const timetable = [
  {
    day: "Neljapäev",
    date: "12.",
    month: "november 2026",

    lessons: [
      {
        time: "10:00–13:15",
        subject: "Veebiraamistike rakendamine",
        code: "HKI5122.HK",
        teacher: "Juho Kalberg",
        amount: 4,
        color: "green",
        icon: "code"
      },
      {
        time: "14:15–17:30",
        subject: "Kasutajaliidese disain",
        code: "HKI5120.HK",
        teacher: "Juho Kalberg",
        amount: 4,
        color: "blue",
        icon: "monitor"
      }
    ]
  },

  {
    day: "Reede",
    date: "13.",
    month: "november 2026",

    lessons: [
      {
        time: "10:00–13:15",
        subject: "Tagarakenduste arendamine",
        code: "HKI5123.HK",
        teacher: "Martti Raavel",
        amount: 4,
        color: "orange",
        icon: "server"
      },
      {
        time: "14:15–17:30",
        subject: "Andmebaasid",
        code: "HKI5121.HK",
        teacher: "Priidu Paomets",
        amount: 4,
        color: "pink",
        icon: "database"
      },
      {
        time: "17:30–20:00",
        subject: "Videomängude disain",
        code: "HKI5060.HK",
        teacher: "Argo Ilves",
        amount: 3,
        color: "purple",
        icon: "gamepad"
      }
    ]
  }
];


// ==========================================
// COMMIT 2 – IKOONID
// ==========================================

// Kasutame SVG-ikoone.
// Need ei vaja eraldi teegi paigaldamist.

const icons = {
  calendar: `
    <rect x="3" y="5" width="18" height="16" rx="2"/>
    <path d="M7 3v4M17 3v4M3 10h18"/>
    <path d="M8 14h2m4 0h2m-8 4h2"/>
  `,

  left: `
    <path d="m15 18-6-6 6-6"/>
  `,

  right: `
    <path d="m9 18 6-6-6-6"/>
  `,

  code: `
    <path d="m8 7-5 5 5 5"/>
    <path d="m16 7 5 5-5-5"/>
    <path d="m14 4-4 16"/>
  `,

  monitor: `
    <rect x="3" y="4" width="18" height="14" rx="2"/>
    <path d="M8 22h8M12 18v4"/>
  `,

  server: `
    <rect x="4" y="3" width="16" height="8" rx="2"/>
    <rect x="4" y="13" width="16" height="8" rx="2"/>
    <path d="M8 7h.01M8 17h.01"/>
  `,

  database: `
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/>
    <path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>
  `,

  gamepad: `
    <path d="M6 8h12a4 4 0 0 1 4 4l1 6a2 2 0 0 1-3 2l-3-2H7l-3 2a2 2 0 0 1-3-2l1-6a4 4 0 0 1 4-4Z"/>
    <path d="M7 12v5M4.5 14.5h5M17 12h.01M19 14h.01"/>
  `
};


// Funktsioon, mis loob SVG-ikooni
function getIcon(name) {
  return `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class="icon"
    >
      ${icons[name]}
    </svg>
  `;
}


// ==========================================
// COMMIT 2 – ÜHE TUNNI KUVAMINE
// ==========================================

function renderLesson(lesson) {
  return `
    <li class="lesson-row">

      <div class="lesson-time">
        ${lesson.time}
      </div>

      <div class="lesson-card ${lesson.color}">

        <div class="lesson-icon">
          ${getIcon(lesson.icon)}
        </div>

        <div class="lesson-info">

          <h3>
            ${lesson.subject}
            <span class="subject-code">
              (${lesson.code})
            </span>
          </h3>

          <p>${lesson.teacher}</p>

        </div>

        <span
          class="lesson-amount"
          aria-label="Õppetunni maht: ${lesson.amount}"
          title="Õppetunni maht: ${lesson.amount}"
        >
          ${lesson.amount}
        </span>

      </div>

    </li>
  `;
}


// ==========================================
// COMMIT 2 – ÜHE PÄEVA KUVAMINE
// ==========================================

function renderDay(day) {
  return `
    <section class="day-section">

      <div class="day-date">

        <h2>${day.day}</h2>

        <span class="date-number">
          ${day.date}
        </span>

        <span class="date-month">
          ${day.month}
        </span>

      </div>

      <ol class="lesson-list">
        ${day.lessons.map(renderLesson).join("")}
      </ol>

    </section>
  `;
}


// ==========================================
// COMMIT 2 – KOGU VEEBILEHE KUVAMINE
// ==========================================

document.querySelector("#app").innerHTML = `

  <main class="page">

    <!-- Päis -->
    <header class="header">

      <div class="brand">
        ${getIcon("calendar")}
        <h1>Tunniplaan</h1>
      </div>

      <div class="group">
        <span>Kursus:</span>
        <strong>RIF 2</strong>
      </div>

      <!-- Vaatevaliku nupud -->
      <nav class="view-buttons" aria-label="Tunniplaani vaade">

        <button type="button" disabled>
          ${getIcon("calendar")}
          Täna
        </button>

        <button type="button" disabled>
          ${getIcon("calendar")}
          Homme
        </button>

        <button
          type="button"
          class="active"
          aria-current="page"
          disabled
        >
          ${getIcon("calendar")}
          Nädal
        </button>

        <button type="button" disabled>
          ${getIcon("calendar")}
          Kuu
        </button>

      </nav>

    </header>


    <!-- Nädala valik -->
    <div class="week-navigation">

      <button
        class="arrow-button"
        type="button"
        aria-label="Eelmine nädal"
        disabled
      >
        ${getIcon("left")}
      </button>

      <div class="week-info">

        <strong>9.11.2026 – 15.11.2026</strong>

        <span>46. nädal</span>

      </div>

      <button
        class="arrow-button"
        type="button"
        aria-label="Järgmine nädal"
        disabled
      >
        ${getIcon("right")}
      </button>

    </div>


    <!-- Tunniplaani päevad -->
    <div class="timetable">

      ${timetable.map(renderDay).join("")}

    </div>

  </main>
`;