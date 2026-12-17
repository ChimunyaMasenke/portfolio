# Nchimunya Masenke — Portfolio

A fast, static personal portfolio website showcasing my systems, cross-platform, and web projects, along with my technical capabilities and contact details.

**Live site:** https://chimunyamasenke.github.io/portfolio/  
**Repository:** https://github.com/ChimunyaMasenke/portfolio

## Overview

This portfolio is a single-page, responsive website built with semantic HTML, custom CSS, and vanilla JavaScript. It is designed to present engineering work clearly and professionally for recruiters, collaborators, and hackathon teams.

## Features

- **Hero / introduction** — concise profile, focus areas, and quick links to projects, GitHub, and contact.
- **Project showcase** — project cards with problem, architecture, tech stack, and source/live/doc links.
- **Category filtering** — filter projects by category (`All`, `Systems & OS`, `Cross-Platform`, `Web & Data`) using vanilla JavaScript.
- **Accessible tab controls** — filter buttons use ARIA tab attributes (`role="tablist"`, `role="tab"`, `aria-selected`) that update on interaction.
- **Technical capabilities** — grouped overview of systems, cross-platform/UI, web/scripting, and infrastructure/tooling skills.
- **Track record** — hackathon and academic highlights.
- **Contact section** — direct email with one-click copy-to-clipboard (uses `navigator.clipboard` with a fallback for restricted contexts) and social/profile links.
- **No build step** — plain static site; easy to run and deploy.

## Featured Projects

The site currently highlights:

- **Copper Stream** — Flutter movie streaming/download app with TMDB discovery and a Python/Flask scraper backend.
- **Video Player Engine** — cross-platform 4K video/audio streaming engine (Flutter/Dart + C++/media_kit/FFmpeg).
- **Emergency-OS (POSIX Mini-OS)** — multi-threaded C/C++ emergency dispatch simulation with POSIX IPC and FLTK dashboard (group project).
- **MiniOS — Emergency Response Centre** — solo C/C++ OS simulation with scheduler/memory/resource/file subsystems and FLTK dashboard.
- **myShell** — modular POSIX REPL shell written in C (`fork`/`execvp`/`wait`, builtin dispatch, parser/UI/utils).
- **Portfolio Website** — this site (static HTML/CSS/JS, deployed on GitHub Pages).

## Tech Stack

- **HTML5** — semantic page structure
- **CSS3** — custom styling, responsive layout, dark UI theme (`CSS/styles.css`)
- **JavaScript (ES6+)** — DOM interaction and UI behavior (`JS/main.js`)
- **GitHub Pages** — static hosting/deployment

## Project Structure

```text
.
├── index.html                      # Main single-page site
├── CSS/
│   └── styles.css                  # Site styles
├── JS/
│   └── main.js                     # Project filtering + email copy behavior
├── assets/
│   └── images/                     # Profile/image assets
├── google4d4acd716a2c9328.html     # Google site verification
└── README.md
```

## Getting Started (Local)

Because this is a static site, you can run it locally without installing dependencies.

### Option 1: Open directly
Open `index.html` in your browser.

### Option 2: Run a local static server (recommended)
From the project root:

```bash
# Python 3
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Customization

- **Content:** edit `index.html` to update profile text, projects, capabilities, track record, and contact links.
- **Styles:** edit `CSS/styles.css` to change colors, layout, typography, and responsive behavior.
- **Behavior:** edit `JS/main.js` to adjust project filtering or contact interactions.
- **Images:** place/replace assets in `assets/images/` and update image references in `index.html`.

### Adding a new project card

1. Add a new `<article class="project-card" ...>` inside the `.projects-grid` in `index.html`.
2. Set `data-category` to one or more categories used by the filter buttons (e.g. `systems-os`, `cross-platform`, `web-data`).
3. Include the project summary, problem/architecture details, tech stack, and links.

## Deployment

This site is deployed with **GitHub Pages** from the repository:

- Live URL: https://chimunyamasenke.github.io/portfolio/

To deploy your own fork/version:
1. Push the repository to GitHub.
2. In repository settings, enable **GitHub Pages**.
3. Select the branch/folder to publish (commonly `main` / root).
4. Wait for Pages to build and publish the site.

## Contact

- **Email:** nchimunya.dev@gmail.com
- **GitHub:** https://github.com/ChimunyaMasenke
- **GitLab:** https://gitlab.com/chimunyamasenke
- **LinkedIn:** https://www.linkedin.com/in/nchimunya-masenke-0857b8226

---

Built and maintained by Nchimunya Masenke.
