# Yamini — Developer Portfolio

A responsive, single-page personal portfolio built with **HTML, CSS and vanilla JavaScript**. The project uses separate files and includes dynamic content rendering, project filters, theme persistence, scroll effects, a typing animation and contact-form validation.

## Features

- Responsive layout for desktop, tablet and mobile
- Dark/light theme toggle saved in `localStorage`
- Mobile navigation with accessible expanded state
- Skills and project cards rendered from JavaScript data
- Project category filters
- Scroll progress indicator and active navigation state
- Scroll reveal animations using the Intersection Observer API
- Typing effect in the hero section
- Contact form validation and `mailto:` handoff
- Back-to-top button
- Reduced-motion preference support

## Project structure

```text
yamini-portfolio/
├── index.html
├── style.css
├── script.js
├── resume.pdf       # Add your own resume file
└── README.md
```

## Run locally

1. Download or clone this repository.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

No package installation or build step is required.

## Customize

### 1. Personal details
Edit the text in `index.html`, including the introduction, education, achievements, email and social links.

### 2. Skills and projects
Open `script.js`. Update the `skillGroups` and `projects` arrays. For a project repository, add its real URL to the `repo` property. Leave it as an empty string if there is no public repository.

### 3. Resume
Place your PDF in the project root and name it `resume.pdf`, or change the download link in `index.html`.

### 4. Theme colors
Edit the CSS custom properties at the top of `style.css`.

## Important notes

- The contact form does not use a backend. It validates the fields and opens the visitor's default email application with a prepared email.
- Replace the LinkedIn placeholder with your real profile URL.
- Only list skills and projects that you can confidently explain in an interview.
- Add working repository/demo URLs before publishing.

## Built with

- HTML5
- CSS3 (custom properties, Grid, Flexbox, media queries and animations)
- JavaScript (DOM APIs, arrays, event delegation, `localStorage`, Intersection Observer and form validation)

---

Designed and developed by **Yamini**.
