/* =========================================
   PERSONAL INFORMATION
========================================= */

const profile = {
  email: "anshikachourey.2006@gmail.com",
  github: "https://github.com/anshikachourey",
  linkedin: "https://www.linkedin.com/in/anshika-chourey-80825a326/",
  resume: ""
};


/* =========================================
   PROJECTS
========================================= */

const projects = [
  {
    number: "01",
    name: "ContextGraph",
    eyebrow: "PERSONAL PROJECT / FULL-STACK + AI",

    description:
      "Built an LLM memory system that turns conversations into persistent, searchable knowledge graphs. Implemented semantic matching, deterministic graph validation, and crash-safe commits, with 797 automated tests.",

    tags: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Supabase",
      "React Flow"
    ],

    keyStat: "797 automated tests",
    visual: "graph",

    detailTitle: "Graph-based conversational memory",

    challenge:
      "Long conversations contain evolving facts, ambiguous references, and relationships that conventional chat history makes difficult to retrieve.",

    engineering:
      "Built a full-stack system using Next.js, Python, FastAPI, and PostgreSQL through Supabase. Separated LLM-based semantic reasoning from deterministic TypeScript graph validation, implemented adaptive similarity thresholds for semantic matching, and designed crash-safe persistence to preserve graph consistency.",

    outcome:
      "Evaluated matching on 120 labeled cases and developed 797 automated tests to verify system behavior, graph integrity, and recovery under failure conditions.",

    link:
      "https://github.com/anshikachourey/contextgraph"
  },

  {
    number: "02",
    name: "SocialCirkle",
    eyebrow: "PERSONAL PROJECT / MOBILE + FULL-STACK",

    description:
      "Built a location-based social networking app for discovering nearby users and events, with real-time invitations and server-side group membership validation using Firebase and Cloud Functions.",

    tags: [
      "React Native",
      "Node.js",
      "Firebase",
      "Firestore",
      "Cloud Functions"
    ],

    keyStat: "Location-aware social app",
    visual: "social",

    detailTitle: "Location-based social networking",

    challenge:
      "Creating a mobile experience that connects nearby users while maintaining secure access to groups and location-based interactions.",

    engineering:
      "Built the mobile application using React Native with Firebase services. Implemented location-aware discovery and invitation workflows, Firebase Authentication, Firestore persistence, and server-side group membership validation using Cloud Functions.",

    outcome:
      "Developed the core mobile and backend functionality for proximity-based social interactions, supporting radius-based and venue-based invitations.",

    link:
      "https://github.com/anshikachourey/socialcirkle"
  },

  {
    number: "03",
    name: "TileForge",
    eyebrow: "PERSONAL PROJECT / GPU COMPUTING",

    description:
      "Developed FP16 matrix multiplication kernels in CUDA C++ and Triton. Achieved a 1.66× speedup over a naive CUDA WMMA baseline for 1024×1024 matrices through shared-memory tiling.",

    tags: [
      "CUDA C++",
      "Triton",
      "PyTorch",
      "WMMA",
      "GPU Optimization"
    ],

    keyStat: "1.66× speedup",
    visual: "tileforge",

    detailTitle: "GPU kernel optimization",

    challenge:
      "Understanding how low-level GPU instruction execution and memory access patterns affect matrix multiplication performance.",

    engineering:
      "Implemented and benchmarked FP16 matrix multiplication kernels on an NVIDIA Tesla T4 GPU using CUDA C++ and Triton. Analyzed generated SASS instructions to verify Tensor Core utilization, then optimized CUDA WMMA kernels through shared-memory tiling.",

    outcome:
      "Achieved a 1.66× speedup over a naive CUDA WMMA baseline for 1024×1024 matrices. Validated numerical correctness and investigated performance differences across matrix sizes.",

    link:
      "https://github.com/anshikachourey/triton-gpu-kernels"
  }
];


/* =========================================
   PROFESSIONAL EXPERIENCE
========================================= */

const experience = [
  {
    date: "AUG 2026 — PRESENT",
    role: "Undergraduate Researcher",
    company: "HCI Engineering & Design Lab · Texas A&M",
    detail:
      "Computer vision, indoor navigation, route modeling"
  },

  {
    date: "JUN — AUG 2025",
    role: "Product Engineering Intern",
    company: "First Contact",
    detail:
      "Real-time moderation, data workflows, automated testing"
  },

  {
    date: "MAY — AUG 2025",
    role: "AI Workflow Automation Extern",
    company: "Extern (Outamation)",
    detail:
      "Retrieval-augmented generation, document OCR, evaluation"
  },

  {
    date: "MAY — AUG 2024",
    role: "Software Engineering Intern",
    company: "Vedayan Wellness Clinic",
    detail:
      "Django, React, MySQL, scheduling services"
  }
];


/* =========================================
   PROJECT ILLUSTRATIONS
========================================= */

const visuals = {};


/* =========================================
   CONTEXTGRAPH ILLUSTRATION
========================================= */

visuals.graph = `
  <svg
    class="art-svg"
    viewBox="0 0 420 240"
    role="img"
    aria-label="Conceptual interconnected knowledge graph"
  >

    <!-- Connections -->

    <g
      fill="none"
      stroke="currentColor"
      stroke-width="1.1"
      opacity=".38"
    >
      <path
        d="
          M110 55 207 98 306 48
          M207 98 331 168
          M207 98 112 187
          M112 187 260 198
          M260 198 331 168
          M110 55 112 187
          M306 48 331 168
          M207 98 260 198
        "
      />
    </g>

    <!-- Graph nodes -->

    <g
      fill="var(--art-fill)"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <rect
        x="75"
        y="30"
        width="70"
        height="44"
        rx="8"
      />

      <rect
        x="166"
        y="75"
        width="82"
        height="48"
        rx="8"
      />

      <rect
        x="274"
        y="24"
        width="64"
        height="48"
        rx="8"
      />

      <rect
        x="74"
        y="163"
        width="76"
        height="46"
        rx="8"
      />

      <rect
        x="226"
        y="177"
        width="68"
        height="43"
        rx="8"
      />

      <rect
        x="294"
        y="143"
        width="74"
        height="48"
        rx="8"
      />
    </g>

    <!-- Node labels -->

    <g
      fill="currentColor"
      font-size="10"
      font-family="monospace"
      text-anchor="middle"
    >
      <text x="110" y="56">person</text>
      <text x="207" y="101">concept</text>
      <text x="306" y="52">fact</text>
      <text x="112" y="190">source</text>
      <text x="260" y="201">memory</text>
      <text x="331" y="171">link</text>
    </g>

  </svg>
`;


/* =========================================
   SOCIALCIRKLE ILLUSTRATION
========================================= */

visuals.social = `
  <svg
    class="art-svg"
    viewBox="0 0 420 240"
    role="img"
    aria-label="Conceptual location-based social network"
  >

    <!-- Location connections -->

    <g
      stroke="var(--accent)"
      stroke-width="1.5"
      stroke-dasharray="5 6"
      opacity="0.65"
      fill="none"
    >
      <path d="M85 75 L210 125 L340 65" />
      <path d="M85 75 L125 190 L210 125" />
      <path d="M210 125 L315 190 L340 65" />
    </g>

    <!-- People and locations -->

    <g
      fill="var(--art-fill)"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <circle cx="85" cy="75" r="24" />
      <circle cx="340" cy="65" r="24" />
      <circle cx="125" cy="190" r="24" />
      <circle cx="315" cy="190" r="24" />

      <circle
        cx="210"
        cy="125"
        r="36"
        stroke="var(--accent)"
        stroke-width="2.5"
      />
    </g>

    <!-- Center location pin -->

    <path
      d="
        M210 106
        C199 106 193 114 193 124
        C193 136 210 151 210 151
        C210 151 227 136 227 124
        C227 114 221 106 210 106Z
      "
      fill="none"
      stroke="var(--accent)"
      stroke-width="2"
    />

    <circle
      cx="210"
      cy="123"
      r="5"
      fill="var(--accent)"
    />

    <!-- User symbols -->

    <g
      fill="currentColor"
      opacity="0.8"
    >
      <circle cx="85" cy="70" r="6" />
      <circle cx="340" cy="60" r="6" />
      <circle cx="125" cy="185" r="6" />
      <circle cx="315" cy="185" r="6" />
    </g>

  </svg>
`;


/* =========================================
   TILEFORGE ILLUSTRATION
========================================= */

function matrixTiles(x, label, selected) {
  const cells = Array.from(
    { length: 16 },
    (_, i) => {
      const row = Math.floor(i / 4);
      const col = i % 4;

      const fill = selected(row, col)
        ? "var(--accent, currentColor)"
        : "var(--art-fill, none)";

      return `
        <rect
          x="${col * 23}"
          y="${row * 23}"
          width="20"
          height="20"
          rx="3"
          fill="${fill}"
          stroke="currentColor"
          stroke-opacity=".55"
          stroke-width="1.2"
        />
      `;
    }
  );

  return `
    <g transform="translate(${x} 66)">
      ${cells.join("")}

      <text
        x="44.5"
        y="114"
        font-size="13"
      >
        ${label}
      </text>
    </g>
  `;
}

visuals.tileforge = `
  <svg
    class="art-svg"
    viewBox="0 0 420 240"
    role="img"
    aria-label="Tiled matrix multiplication"
    fill="currentColor"
    font-family="monospace"
    text-anchor="middle"
  >

    <!-- Matrix A: highlighted row -->

    ${matrixTiles(
      22,
      "A",
      row => row === 1
    )}

    <!-- Multiplication symbol -->

    <text
      x="138"
      y="117"
      font-size="22"
    >
      ×
    </text>

    <!-- Matrix B: highlighted column -->

    ${matrixTiles(
      165,
      "B",
      (_, col) => col === 2
    )}

    <!-- Equals symbol -->

    <text
      x="281"
      y="117"
      font-size="22"
    >
      =
    </text>

    <!-- Matrix C: calculated output tile -->

    ${matrixTiles(
      308,
      "C",
      (row, col) => row === 1 && col === 2
    )}

  </svg>
`;


/* =========================================
   HTML ESCAPING
========================================= */

function escapeHtml(value) {
  const characters = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(value).replace(
    /[&<>"']/g,
    character => characters[character]
  );
}


/* =========================================
   RENDER PROJECT CARDS
========================================= */

function renderProjects() {
  const list = document.querySelector("#project-list");

  if (!list) return;

  list.innerHTML = projects.map((project, index) => `
    <article class="project-row">

      <div class="project-copy">

        <div class="project-meta">
          <span>
            ${escapeHtml(project.number)}
            /
            ${escapeHtml(project.eyebrow)}
          </span>
        </div>

        <h3>
          ${escapeHtml(project.name)}
        </h3>

        <p>
          ${escapeHtml(project.description)}
        </p>

        <div class="tag-list">
          ${project.tags.map(tag => `
            <span>${escapeHtml(tag)}</span>
          `).join("")}
        </div>

        <div class="project-actions">

          <a
            href="${escapeHtml(project.link)}"
            class="project-btn repository-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit repository
            <span aria-hidden="true"></span>
          </a>

          <button
            type="button"
            class="project-btn notes-btn"
            aria-haspopup="dialog"
            aria-label="Project notes for ${escapeHtml(project.name)}"
          >
            Project notes
            <span aria-hidden="true"></span>
          </button>

        </div>

      </div>

      <div
        class="project-art art-${escapeHtml(project.visual)}"
        aria-hidden="true"
      >

        <div class="art-top">
          <span>FIG. 0${index + 1}</span>
          <span>ENGINEERING / NOTES</span>
        </div>

        ${
          visuals[project.visual]
          ?? escapeHtml(project.name)
        }

        <div class="art-bottom">
          <span>CONCEPTUAL DIAGRAM</span>
          <span>${escapeHtml(project.keyStat)}</span>
        </div>

      </div>

    </article>
  `).join("");

  // Connect project notes buttons to their dialogs.

  list.querySelectorAll(".notes-btn").forEach(
    (button, index) => {
      button.addEventListener("click", () => {
        openProject(index);
      });
    }
  );
}


/* =========================================
   PROJECT NOTES DIALOG
========================================= */

function openProject(index) {
  const project = projects[index];

  const dialog = document.querySelector(
    "#project-dialog"
  );

  const content = document.querySelector(
    "#dialog-content"
  );

  if (!project || !dialog || !content) return;

  content.innerHTML = `

    <div class="dialog-eyebrow">
      ${escapeHtml(project.number)} / PROJECT NOTES
    </div>

    <h2>
      ${escapeHtml(project.name)}
    </h2>

    <p class="dialog-subtitle">
      ${escapeHtml(project.detailTitle)}
    </p>

    <div class="dialog-section">

      <h3>Problem</h3>

      <p>
        ${escapeHtml(project.challenge)}
      </p>

    </div>

    <div class="dialog-section">

      <h3>Engineering</h3>

      <p>
        ${escapeHtml(project.engineering)}
      </p>

    </div>

    <div class="dialog-section">

      <h3>Outcome</h3>

      <p>
        ${escapeHtml(project.outcome)}
      </p>

    </div>

    <div class="tag-list">
      ${project.tags.map(tag => `
        <span>${escapeHtml(tag)}</span>
      `).join("")}
    </div>

    ${
      project.link
        ? `
          <p class="dialog-visit">

            <a
              href="${escapeHtml(project.link)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              View repository ↗
            </a>

          </p>
        `
        : ""
    }
  `;

  dialog.showModal();

  dialog.scrollTop = 0;
}


/* =========================================
   RENDER PROFESSIONAL EXPERIENCE
========================================= */

function renderExperience() {
  const experienceList = document.querySelector(
    "#experience-list"
  );

  if (!experienceList) return;

  experienceList.innerHTML = experience.map(item => `
    <article class="experience-node">

      <div class="experience-date">
        ${escapeHtml(item.date)}
      </div>

      <div class="experience-circle">

        <h3>
          ${escapeHtml(item.role)}
        </h3>

        <p class="experience-company">
          ${escapeHtml(item.company)}
        </p>

        <p class="experience-summary">
          ${escapeHtml(item.detail)}
        </p>

      </div>

    </article>
  `).join("");
}


/* =========================================
   CONTACT LINKS
========================================= */

function renderContacts() {
  const contactLinks = document.querySelector(
    "#contact-links"
  );

  if (!contactLinks) return;

  const items = [
    [
      "Email",
      profile.email
        ? `mailto:${profile.email}`
        : ""
    ],
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["Résumé", profile.resume]
  ].filter(([, url]) => url);

  if (!items.length) return;

  contactLinks.innerHTML = items.map(
    ([label, url]) => `
      <a
        href="${escapeHtml(url)}"
        ${
          url.startsWith("http")
            ? 'target="_blank" rel="noopener noreferrer"'
            : ""
        }
      >
        ${escapeHtml(label)}
        <span aria-hidden="true">↗</span>
      </a>
    `
  ).join("");
}


/* =========================================
   LIGHT / DARK THEME
========================================= */

function initTheme() {
  const toggle = document.querySelector(
    "#theme-toggle"
  );

  if (!toggle) return;

  let saved = null;

  try {
    saved = localStorage.getItem(
      "portfolio-theme"
    );
  } catch (_) {
    // Storage may be unavailable.
  }

  const apply = theme => {
    document.documentElement.dataset.theme = theme;

    toggle.setAttribute(
      "aria-pressed",
      String(theme === "dark")
    );

    const themeColor = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeColor) {
      themeColor.content =
        theme === "dark"
          ? "#111016"
          : "#f7f5f0";
    }
  };

  apply(
    saved === "dark"
      ? "dark"
      : "light"
  );

  toggle.addEventListener("click", () => {
    const next =
      document.documentElement.dataset.theme === "dark"
        ? "light"
        : "dark";

    apply(next);

    try {
      localStorage.setItem(
        "portfolio-theme",
        next
      );
    } catch (_) {
      // Theme still works for the current visit.
    }
  });
}


/* =========================================
   HOMEPAGE NAME TYPING ANIMATION
========================================= */

async function animateHeroName() {
  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const first = document.querySelector(
    ".typed-first"
  );

  const last = document.querySelector(
    ".typed-last"
  );

  const dot = document.querySelector(
    ".typed-dot"
  );

  if (!first || !last || !dot) return;

  first.textContent = "";
  last.textContent = "";
  dot.textContent = "";

  const pause = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

  const type = async (element, text, speed) => {
    element.classList.add("is-typing");

    for (const character of text) {
      element.textContent += character;
      await pause(speed);
    }

    element.classList.remove("is-typing");
  };

  await pause(350);

  await type(first, "Anshika", 125);

  await pause(240);

  await type(last, "Chourey", 130);

  dot.textContent = ".";
}


/* =========================================
   INITIALIZE WEBSITE
========================================= */

renderProjects();
renderExperience();
renderContacts();
initTheme();
animateHeroName();


/* =========================================
   CURRENT YEAR
========================================= */

const year = document.querySelector("#year");

if (year) {
  year.textContent = String(
    new Date().getFullYear()
  );
}


/* =========================================
   CLOSE PROJECT DIALOG ON OUTSIDE CLICK
========================================= */

const projectDialog = document.querySelector(
  "#project-dialog"
);

if (projectDialog) {
  projectDialog.addEventListener("click", event => {
    if (event.target !== projectDialog) return;

    const rect = projectDialog.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) {
      projectDialog.close();
    }
  });
}