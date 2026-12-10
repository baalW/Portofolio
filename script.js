const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");
const colorSchemePreference = window.matchMedia("(prefers-color-scheme: dark)");

const getCurrentTheme = () =>
  document.documentElement.dataset.theme ||
  (colorSchemePreference.matches ? "dark" : "light");

const updateThemeToggle = () => {
  const currentTheme = getCurrentTheme();
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  themeToggle.classList.toggle("is-dark", currentTheme === "dark");
  themeToggle.classList.toggle("is-light", currentTheme === "light");
  themeIcon.textContent = currentTheme === "dark" ? "☾" : "☀";
  themeLabel.textContent = `Mode ${currentTheme === "dark" ? "gelap" : "terang"}`;
  themeToggle.setAttribute(
    "aria-label",
    `Aktifkan mode ${nextTheme === "dark" ? "gelap" : "terang"}`,
  );
};

themeToggle.addEventListener("click", () => {
  const iconStart = themeIcon.getBoundingClientRect().left;
  const labelStart = themeLabel.getBoundingClientRect().left;
  document.documentElement.dataset.theme =
    getCurrentTheme() === "dark" ? "light" : "dark";
  updateThemeToggle();

  const labelEnd = themeLabel.getBoundingClientRect().left;
  themeLabel.style.setProperty("--label-offset", `${labelStart - labelEnd}px`);
  themeLabel.classList.remove("is-changing");
  requestAnimationFrame(() => themeLabel.classList.add("is-changing"));

  const iconEnd = themeIcon.getBoundingClientRect().left;
  const slideOffset = iconStart - iconEnd;
  const spinDegrees = getCurrentTheme() === "dark" ? 720 : -720;

  themeIcon.style.setProperty("--slide-offset", `${slideOffset}px`);
  themeIcon.style.setProperty("--slide-start-point", `${slideOffset * 0.8}px`);
  themeIcon.style.setProperty("--slide-midpoint", `${slideOffset * 0.55}px`);
  themeIcon.style.setProperty("--slide-end-point", `${slideOffset * 0.3}px`);
  themeIcon.style.setProperty("--slide-near-end", `${slideOffset * 0.08}px`);
  [20, 40, 60, 80, 100].forEach((progress) => {
    themeIcon.style.setProperty(
      `--spin-${progress}`,
      `${(spinDegrees * progress) / 100}deg`,
    );
  });

  themeIcon.classList.remove("is-sliding");
  requestAnimationFrame(() => themeIcon.classList.add("is-sliding"));
});

colorSchemePreference.addEventListener("change", () => {
  if (!document.documentElement.dataset.theme) {
    updateThemeToggle();
  }
});

updateThemeToggle();

const hardSkills = [
  {
    category: "Manufacturing and Engineering",
    icon: "factory",
    skills: [
      "Press and Bending Machines",
      "Laser Cutting Machine",
      "Product Assembly",
      "Machine Maintenance",
      "Basic PLC Programming",
      "Mechanical Inspection",
      "Milling and Turning Machine",
      "Facility Layout Design",
      "Gas Metal Arc Welding (GMAW)",
      "Industrial Painting",
    ],
  },
  {
    category: "Computer-Aided Design (CAD)",
    icon: "cube",
    skills: ["Autodesk Inventor", "Solidworks"],
  },
  {
    category: "Industrial Management, Data Analytics and Database",
    icon: "chart",
    skills: ["Supply Chain Management (SCM)", "Microsoft Excel", "MySQL"],
  },
  {
    category: "Web Development Programming, Web Tools and Framework",
    icon: "code",
    skills: ["JavaScript", "React", "Node.js"],
  },
  {
    category: "Graphic Design and Multimedia Production",
    icon: "design",
    skills: [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "DaVinci Resolve",
      "OBS Studio",
      "Figma",
      "Canva",
      "Microsoft Office",
    ],
  },
];

const skillIconPaths = {
  factory: [
    "M3 21h18",
    "M5 21V7l7 4V7l7 4v10",
    "M19 13h1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1",
    "M9 21v-4h4v4",
  ],
  cube: [
    "M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z",
    "M3.5 7.5V17L12 21l8.5-4V7.5",
    "M12 12v9",
  ],
  chart: ["M3 21h18", "M5 21V10h5v11", "M14 21V3h5v18"],
  code: ["m8 8-4 4 4 4", "m16 8 4 4-4 4", "m14 4-4 16"],
  design: [
    "M4 20h4L19.5 8.5a2.12 2.12 0 0 0-3-3L5 17v3Z",
    "m14.5 6.5 3 3",
  ],
};

const hardSkillsList = document.getElementById("hard-skills");
const svgNamespace = "http://www.w3.org/2000/svg";

hardSkills.forEach(({ category, icon, skills }) => {
  const row = document.createElement("article");
  row.className = "skill-row";

  const categoryInfo = document.createElement("div");
  categoryInfo.className = "skill-category";

  const iconElement = document.createElementNS(svgNamespace, "svg");
  iconElement.setAttribute("viewBox", "0 0 24 24");
  iconElement.setAttribute("width", "32");
  iconElement.setAttribute("height", "32");
  iconElement.setAttribute("fill", "none");
  iconElement.setAttribute("stroke", "currentColor");
  iconElement.setAttribute("stroke-width", "1.8");
  iconElement.setAttribute("stroke-linecap", "round");
  iconElement.setAttribute("stroke-linejoin", "round");
  iconElement.setAttribute("aria-hidden", "true");

  skillIconPaths[icon].forEach((pathData) => {
    const path = document.createElementNS(svgNamespace, "path");
    path.setAttribute("d", pathData);
    iconElement.append(path);
  });

  const title = document.createElement("h3");
  title.className = "skill-category-title";
  title.textContent = category;

  const count = document.createElement("p");
  count.className = "skill-count";
  count.textContent = `${skills.length} skill`;

  categoryInfo.append(iconElement, title, count);

  const chips = document.createElement("div");
  chips.className = "skill-chips";

  skills.forEach((skill) => {
    const chip = document.createElement("span");
    chip.className = "skill-chip";
    chip.textContent = skill;
    chips.append(chip);
  });

  row.append(categoryInfo, chips);
  hardSkillsList.append(row);
});

document.querySelectorAll(".image-carousel").forEach((carousel) => {
  const track = carousel.querySelector(".carousel-track");
  const previous = carousel.querySelector(".carousel-button-prev");
  const next = carousel.querySelector(".carousel-button-next");

  const updateButtons = () => {
    const atStart = track.scrollLeft <= 1;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;

    previous.disabled = atStart;
    previous.classList.toggle("is-hidden", atStart);
    next.disabled = atEnd;
    next.classList.toggle("is-hidden", atEnd);
  };

  previous.addEventListener("click", () => {
    track.scrollBy({ left: -track.clientWidth, behavior: "smooth" });
  });

  next.addEventListener("click", () => {
    track.scrollBy({ left: track.clientWidth, behavior: "smooth" });
  });

  track.addEventListener("scroll", updateButtons);
  window.addEventListener("resize", updateButtons);
  updateButtons();
});
