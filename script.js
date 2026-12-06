/* =========================================
   YAMINI PORTFOLIO — INTERACTIVE JAVASCRIPT
   ========================================= */

/* 1. DATA: edit these arrays to update content */
const skillGroups = [
  { title: "Frontend Development", skills: ["HTML5", "CSS3", "JavaScript", "React.js"] },
  { title: "Programming", skills: ["Python", "Java", "OOP"] },
  { title: "Database & Backend", skills: ["MySQL", "SQL", "Flask", "REST APIs"] },
  { title: "AI & Emerging Tech", skills: ["GenAI", "RAG", "LLM Concepts", "AI Agents"] },
  { title: "Developer Tools", skills: ["Git", "GitHub", "Postman", "VS Code"] },
  { title: "Professional Skills", skills: ["Communication", "Teamwork", "Problem Solving", "Presentation"] }
];

const projects = [
  {
    number: "01", title: "Swaastha Shayak", category: "AI",
    description: "An AI-supported rural healthcare assistance platform concept for health workers, with patient information, vitals tracking, reminders and SOS features.",
    technologies: ["React.js", "Python", "Flask", "APIs"],
    status: "Project", repo: ""
  },
  {
    number: "02", title: "Habit Tracker", category: "Frontend",
    description: "A habit tracking application built to practise reusable components, daily habit management, streak calculations and browser storage.",
    technologies: ["React.js", "JavaScript", "CSS", "LocalStorage"],
    status: "Learning project", repo: ""
  },
  {
    number: "03", title: "AI Story Generator", category: "AI",
    description: "An AI story-generation project exploring text generation through Hugging Face APIs.",
    technologies: ["Python", "Hugging Face", "APIs"],
    status: "Project", repo: ""
  },
  {
    number: "04", title: "Arth Mitram", category: "AI",
    description: "An analytics-focused project exploring retrieval-augmented generation to retrieve and understand information from data.",
    technologies: ["Python", "RAG", "AI", "Analytics"],
    status: "Project", repo: ""
  }
];

/* 2. SMALL DOM HELPERS */
const select = (selector, scope = document) => scope.querySelector(selector);
const selectAll = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

/* 3. DYNAMIC SKILLS RENDERING */
function renderSkills() {
  const grid = select("#skillsGrid");
  if (!grid) return;

  const fragment = document.createDocumentFragment();

  skillGroups.forEach((group) => {
    const card = createElement("article", "skill-card");
    const heading = createElement("h3", "", group.title);
    const tags = createElement("div", "skill-tags");

    group.skills.forEach((skill) => {
      tags.append(createElement("span", "skill-tag", skill));
    });

    card.append(heading, tags);
    fragment.append(card);
  });

  grid.replaceChildren(fragment);
}

/* 4. PROJECT RENDERING + FILTERING */
function renderProjects(category = "All") {
  const grid = select("#projectsGrid");
  const count = select("#projectCount");
  if (!grid || !count) return;

  const visibleProjects = category === "All"
    ? projects
    : projects.filter((project) => project.category === category);

  const fragment = document.createDocumentFragment();

  if (visibleProjects.length === 0) {
    fragment.append(createElement("p", "empty-state", "No projects in this category yet."));
  }

  visibleProjects.forEach((project) => {
    const card = createElement("article", "project-card");
    const top = createElement("div", "project-top");
    const number = createElement("span", "project-index", `PROJECT ${project.number}`);
    const badge = createElement("span", "project-category", project.status);
    const title = createElement("h3", "", project.title);
    const description = createElement("p", "", project.description);
    const tech = createElement("div", "project-tech", project.technologies.join(" · "));

    top.append(number, badge);
    card.append(top, title, description, tech);

    // Add a repository link only when a real URL is supplied.
    if (project.repo) {
      const links = createElement("div", "project-links");
      const repoLink = createElement("a", "", "View repository ↗");
      repoLink.href = project.repo;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      links.append(repoLink);
      card.append(links);
    }

    fragment.append(card);
  });

  grid.replaceChildren(fragment);
  count.textContent = `${visibleProjects.length} project${visibleProjects.length === 1 ? "" : "s"}`;
}

function setupProjectFilters() {
  const filterContainer = select("#projectFilters");
  if (!filterContainer) return;

  const categories = ["All", ...new Set(projects.map((project) => project.category))];

  categories.forEach((category) => {
    const button = createElement("button", "filter-button", category);
    button.type = "button";
    button.dataset.category = category;
    button.setAttribute("aria-pressed", String(category === "All"));
    if (category === "All") button.classList.add("active");
    filterContainer.append(button);
  });

  // Event delegation: one listener handles all filter buttons.
  filterContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;

    selectAll(".filter-button", filterContainer).forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    renderProjects(button.dataset.category);
  });
}

/* 5. MOBILE NAVIGATION */
function setupMobileNavigation() {
  const toggle = select("#menuToggle");
  const menu = select("#navMenu");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
    select(".menu-icon", toggle).textContent = "☰";
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    select(".menu-icon", toggle).textContent = isOpen ? "✕" : "☰";
  });

  // Close when a navigation link is selected.
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  // Close the mobile menu when switching back to desktop width.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeMenu();
  });
}

/* 6. THEME SWITCHING WITH LOCAL STORAGE */
function setupTheme() {
  const root = document.documentElement;
  const button = select("#themeToggle");
  const icon = select("#themeIcon");
  const savedTheme = localStorage.getItem("portfolio-theme");
  const preferredTheme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const initialTheme = savedTheme || preferredTheme;

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const isDark = theme === "dark";
    icon.textContent = isDark ? "☼" : "☾";
    button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content", isDark ? "#080d12" : "#f4f7f2"
    );
  }

  applyTheme(initialTheme);

  button.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

/* 7. SCROLL REVEAL WITH INTERSECTION OBSERVER */
function setupRevealAnimation() {
  const elements = selectAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target); // Animate each item once.
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  elements.forEach((element) => observer.observe(element));
}

/* 8. SCROLL UI: PROGRESS, ACTIVE NAV, BACK TO TOP */
function setupScrollEffects() {
  const progress = select("#scrollProgress");
  const backToTop = select("#backToTop");
  const navLinks = selectAll(".nav-link");
  const sections = selectAll("main section[id]");

  let ticking = false;

  function updateOnScroll() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

    progress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
    backToTop.classList.toggle("visible", window.scrollY > 500);

    // Find the section currently closest to the top of the viewport.
    let activeId = "home";
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 150) activeId = section.id;
    });

    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", updateOnScroll);
  updateOnScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* 9. SIMPLE TYPING EFFECT */
function setupTypingEffect() {
  const target = select("#typingText");
  if (!target) return;

  const phrases = ["Frontend Development", "JavaScript", "Creative Problem Solving", "AI-powered Applications"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    target.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;

  function type() {
    const phrase = phrases[phraseIndex];

    if (deleting) {
      characterIndex--;
      target.textContent = phrase.slice(0, characterIndex);
      if (characterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(type, 350);
        return;
      }
    } else {
      const nextPhrase = phrases[phraseIndex];
      characterIndex++;
      target.textContent = nextPhrase.slice(0, characterIndex);
      if (characterIndex >= nextPhrase.length) {
        deleting = true;
        window.setTimeout(type, 1300);
        return;
      }
    }

    window.setTimeout(type, deleting ? 38 : 75);
  }

  window.setTimeout(type, 1600);
}

/* 10. CONTACT FORM VALIDATION + MAILTO */
function setupContactForm() {
  const form = select("#contactForm");
  const feedback = select("#formFeedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = select("#senderName").value.trim();
    const email = select("#senderEmail").value.trim();
    const message = select("#senderMessage").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    feedback.classList.remove("error");

    if (name.length < 2) {
      showFormMessage("Please enter a name with at least 2 characters.", true);
      select("#senderName").focus();
      return;
    }

    if (!emailPattern.test(email)) {
      showFormMessage("Please enter a valid email address.", true);
      select("#senderEmail").focus();
      return;
    }

    if (message.length < 10) {
      showFormMessage("Please write a message with at least 10 characters.", true);
      select("#senderMessage").focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    showFormMessage("Your email application should open with the message prepared.", false);
    window.location.href = `mailto:ykanojiya330@gmail.com?subject=${subject}&body=${body}`;
  });

  function showFormMessage(message, isError) {
    feedback.textContent = message;
    feedback.classList.toggle("error", isError);
  }
}

/* 11. FOOTER YEAR */
function setCurrentYear() {
  const year = select("#currentYear");
  if (year) year.textContent = new Date().getFullYear();
}

/* 12. INITIALIZE AFTER HTML IS READY */
function initializePortfolio() {
  renderSkills();
  setupProjectFilters();
  renderProjects();
  setupMobileNavigation();
  setupTheme();
  setupRevealAnimation();
  setupScrollEffects();
  setupTypingEffect();
  setupContactForm();
  setCurrentYear();
}

initializePortfolio();
