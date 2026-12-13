# Maayan Askapa – Portfolio Site

A personal portfolio website for **Maayan Askapa**, Zik (Hermes 450) systems technician, built as a client project.

**Live:** _coming soon on Render_

## Features
- Sky-blue aviation theme with an animated Zik (Hermes 450) aircraft crossing the hero, leaving a dotted contrail (click it for a loop)
- Scroll-progress bar with a flying plane, and a landing animation at the bottom of the page
- Cockpit-style animated gauges for key numbers
- Interactive **pre-flight checklist** for skills
- Experience shown as a **flight path** timeline
- Certifications as **boarding passes**
- English / Hebrew toggle with full RTL support
- Accessibility menu (larger text, high contrast, stop animations) and `prefers-reduced-motion` support
- Fully responsive, no frameworks: plain HTML, CSS and JavaScript

## Structure
```
index.html      page content (EN + HE)
style.css       theme, layout and animations
script.js       plane flight, language toggle, gauges, checklist, accessibility
images/         profile photo and Open Graph banner
resume/         CV in English and Hebrew (PDF)
```

## Deploy
Static site, no build step. On Render: **New → Static Site**, connect this repo, leave the build command empty and set the publish directory to `.`.

---
Designed and built by [Lihi Askapa](https://lihi-portfolio-site.onrender.com/).
