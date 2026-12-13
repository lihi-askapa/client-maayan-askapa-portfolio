# Client Project – Personal Portfolio Website

`Client project · Static site · EN/HE`

A personal portfolio website designed and built by **Lihi Askapa** for a client, a UAV (Zik / Hermes 450) systems technician.

**Client:** Maayan Askapa

**Live:** https://maayan-askapa.onrender.com (hosted on Render, auto-deploys from `main`)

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
- **SEO:** bilingual title and description, canonical URL, Open Graph tags, schema.org `Person` JSON-LD, `robots.txt`, `sitemap.xml`, verified in Google Search Console
- LinkedIn profile link
- Downloadable resume in English and Hebrew
- Footer credit linking to the developer

## Tech
- Plain HTML, CSS and JavaScript – no frameworks, no build step
- Hosting: Render Static Site

## Structure
```
index.html                     page content (EN + HE)
style.css                      theme, layout and animations
script.js                      plane flight, language toggle, gauges, checklist, accessibility
images/                        profile photo and Open Graph banner
resume/                        CV in English and Hebrew (PDF)
robots.txt                     crawler rules
sitemap.xml                    sitemap for search engines
googlece433a3157887756.html    Google Search Console verification – do not delete
```

## Deploy
Static site, no build step. On Render: **New → Static Site**, connect this repo, leave the build command empty and set the publish directory to `.`.

---
Designed and built by [Lihi Askapa](https://lihi-portfolio-site.onrender.com/) as a client project.

<!-- repo: client-maayan-askapa-portfolio -->
