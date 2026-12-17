"use strict";

const developerUrl = "https://play.google.com/store/apps/developer?id=Hinz+Chan&hl=en";
const playApp = (packageName) => `https://play.google.com/store/apps/details?id=${encodeURIComponent(packageName)}`;

const apps = [
  {
    name: "TV Box Remote",
    subtitle: "用手機遙控 TV 盒子",
    category: "Remote · Kiosk",
    packageName: "com.hinzappz.tvboxremote",
    image: "https://play-lh.googleusercontent.com/pcsb/AEecphakut2SQN_mBAb8KSMw-cpvNP6Mj4_lK8Nz4A8ur70GwCutcIAs1apvu5e3bQUoM388-QtuXMUxrkN66F34OgmEMLmC8Tus=w416-h235-rw",
    accent: "#d8e9e2",
    mark: "TV",
    description: "A pocket-sized remote for a more convenient big-screen experience."
  },
  {
    name: "My QR",
    subtitle: "QR Code Scanner Reader",
    category: "Utility · Mobile",
    packageName: "com.hinzappz.myqr",
    image: "https://play-lh.googleusercontent.com/J-yxNVV6XY2rn-JadPnR4sXAM6Hy3P5z6oL_yYojeJdNYEEEDIOIs-xp-N2PKyPOZmgZfFtb-U-KMittjNz3Qg=w416-h235-rw",
    accent: "#dfeae1",
    mark: "QR",
    description: "Scan and read QR codes with a focused, easy-to-use tool."
  },
  {
    name: "相機册",
    subtitle: "Camera Album",
    category: "Photo · Mobile",
    packageName: "com.hinzappz.my_album",
    image: "https://play-lh.googleusercontent.com/E7Ib8jmsxfp0WMQwXD2NOi9GHCIa26xIXAiy1747RbdNXQtwe065ZytOfmtFP3qOMWYNnPgkLprl0AJq695o=w416-h235-rw",
    accent: "#eee0fa",
    mark: "相",
    description: "A simple home for capturing and revisiting the moments that matter."
  },
  {
    name: "原始點介紹2",
    subtitle: "A practical reference app",
    category: "Reference · Mobile",
    packageName: "com.share.cch3",
    image: "https://play-lh.googleusercontent.com/TRhtyEWg0p1aEKn74R1Sj_frs7O84aBEWggMQwxXlRat8agyxFd6cjPzs30a8lT-8GQhm5hvv2EIULDELX-0Sg=w416-h235-rw",
    accent: "#f3e8ce",
    mark: "原",
    description: "A compact mobile reference for exploring the 原始點 approach."
  }
];

const games = [
  {
    name: "Bingo Game",
    subtitle: "A little luck, a lot of fun",
    category: "Casual · Game",
    packageName: "com.hinzappz.bingogame",
    image: "https://play-lh.googleusercontent.com/VZFN8HH766_M9mwWvCexrXDi7oQc_aobR0syt-GfYe2asmcxRU1BU7LFqvDqa_RC0quyW41xi1KYVDtwWFusOw=w416-h235-rw",
    accent: "#f7e5d5",
    mark: "B!",
    description: "A colourful bingo game, made for an easygoing round whenever you have a moment."
  },
  {
    name: "笨蕉",
    subtitle: "Banana · Creative play",
    category: "Creative · Game",
    packageName: "com.hinzappz.nbanana",
    image: "https://play-lh.googleusercontent.com/uoDGmQV7CCJL45ndbkJL7ZfcxJR_EtDhRlhRNPZi-3TwWKG-VAcF1E4YzchDMtTGHmZZyR6TewCopY6PyT=w416-h235-rw",
    accent: "#f0e5f7",
    mark: "蕉",
    description: "A playful creative world where a curious banana gets the spotlight."
  }
];

function makeCard(project, index) {
  const card = document.createElement("a");
  card.className = "project-card";
  card.href = playApp(project.packageName);
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.setAttribute("aria-label", `Open ${project.name} on Google Play`);

  const visual = document.createElement("div");
  visual.className = "project-image";
  visual.style.backgroundColor = project.accent;
  const image = document.createElement("img");
  image.src = project.image;
  image.alt = `${project.name} on Google Play`;
  image.loading = "lazy";
  image.onerror = () => { image.remove(); visual.classList.add("image-fallback"); };
  const number = document.createElement("span");
  number.className = "project-index";
  number.textContent = `0${index + 1}`;
  const arrow = document.createElement("span");
  arrow.className = "image-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  visual.append(image, number, arrow);

  const details = document.createElement("div");
  details.className = "project-details";
  const icon = document.createElement("span");
  icon.className = "project-icon";
  icon.style.backgroundColor = project.accent;
  icon.textContent = project.mark;
  const copy = document.createElement("span");
  copy.className = "project-copy";
  const category = document.createElement("span");
  category.className = "project-category";
  category.textContent = project.category;
  const title = document.createElement("span");
  title.className = "project-title";
  title.textContent = project.name;
  const subtitle = document.createElement("span");
  subtitle.className = "project-subtitle";
  subtitle.textContent = project.subtitle;
  copy.append(category, title, subtitle);
  const cardArrow = document.createElement("span");
  cardArrow.className = "card-arrow";
  cardArrow.setAttribute("aria-hidden", "true");
  cardArrow.textContent = "↗";
  details.append(icon, copy, cardArrow);

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description;
  card.append(visual, details, description);
  return card;
}

function renderProjects(targetId, items) {
  const container = document.getElementById(targetId);
  if (!container) return;
  items.forEach((project, index) => container.appendChild(makeCard(project, index)));
}

renderProjects("apps-grid", apps);
renderProjects("games-grid", games);
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const menuButton = document.querySelector(".mobile-menu-button");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("nav-open", open);
  });
  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      nav.classList.remove("nav-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    }
  });
}
