// ===== Maayan Askapa – site script =====
(() => {
  // Set this when Maayan's LinkedIn URL is known, e.g. "https://www.linkedin.com/in/maayan-askapa/"
  const LINKEDIN_URL = "https://www.linkedin.com/in/maayan-askapa-15287a454/";

  const root = document.documentElement;
  const reduceMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches || root.classList.contains("no-motion");

  /* ---------- language ---------- */
  const RESUME = { en: "resume/Maayan_Askapa_CV_General_EN.pdf", he: "resume/Maayan_Askapa_CV_General_HE.pdf" };
  const TITLE = {
    en: "Maayan Askapa | מעיין אסקפה – Zik (Hermes 450) Systems Technician",
    he: "מעיין אסקפה | טכנאית מערכות זיק (Hermes 450)",
  };
  function setLang(lang) {
    root.lang = lang;
    root.dir = lang === "he" ? "rtl" : "ltr";
    document.title = TITLE[lang];
    document.querySelectorAll(".resume-link").forEach(a => (a.href = RESUME[lang]));
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  setLang(saved === "he" ? "he" : "en");
  document.querySelector(".lang-btn").addEventListener("click", () => setLang(root.lang === "he" ? "en" : "he"));

  if (LINKEDIN_URL) {
    document.querySelectorAll(".linkedin-link").forEach(a => { a.href = LINKEDIN_URL; a.hidden = false; });
  }
  document.querySelector(".year").textContent = new Date().getFullYear();

  /* ---------- accessibility menu ---------- */
  const a11yBtn = document.querySelector(".a11y-btn");
  const a11yPanel = document.querySelector(".a11y-panel");
  a11yBtn.addEventListener("click", () => {
    a11yPanel.hidden = !a11yPanel.hidden;
    a11yBtn.setAttribute("aria-expanded", String(!a11yPanel.hidden));
  });
  a11yPanel.querySelectorAll("input").forEach(cb => {
    const key = cb.dataset.a11y;
    let on = false;
    try { on = localStorage.getItem("a11y-" + key) === "1"; } catch (e) {}
    cb.checked = on;
    root.classList.toggle(key, on);
    cb.addEventListener("change", () => {
      root.classList.toggle(key, cb.checked);
      try { localStorage.setItem("a11y-" + key, cb.checked ? "1" : "0"); } catch (e) {}
    });
  });

  /* ---------- the Zik flying across the hero ---------- */
  const hero = document.querySelector(".hero");
  const flyer = document.querySelector(".flyer");
  const trailLayer = document.querySelector(".contrail-layer");
  const W = 200, H = 70;
  let flying = false;

  function fly({ scale = 1, yFrac = 0.3, duration = 9000, amp = 22 } = {}) {
    if (flying || reduceMotion()) return;
    flying = true;
    const rtl = root.dir === "rtl";
    const dir = rtl ? -1 : 1;
    const width = hero.clientWidth;
    const baseY = hero.clientHeight * yFrac;
    const half = (W * scale) / 2 + 40;
    const startX = rtl ? width + half : -half;
    const endX = rtl ? -half : width + half;
    let lastPuff = 0;
    const t0 = performance.now();
    flyer.style.opacity = "1";

    function frame(now) {
      const p = Math.min((now - t0) / duration, 1);
      const x = startX + (endX - startX) * p;
      const wave = Math.sin(p * Math.PI * 2.2);
      const y = baseY + amp * wave - 30 * p;           // gentle climb + wavy path
      const slope = Math.cos(p * Math.PI * 2.2) * amp * 2.2 * Math.PI / Math.abs(endX - startX) - 30 / Math.abs(endX - startX);
      const ang = Math.atan(slope) * 180 / Math.PI * dir;
      flyer.style.transform =
        `translate(${x - W / 2}px, ${y - H / 2}px) rotate(${ang}deg) scale(${scale}) ${rtl ? "scaleX(-1)" : ""}`;

      if (now - lastPuff > 55 && p < 0.98) {             // dotted contrail from the tail
        lastPuff = now;
        const puff = document.createElement("span");
        puff.className = "puff";
        const size = 5 + 4 * scale;
        puff.style.width = puff.style.height = size + "px";
        puff.style.left = (x - dir * W * 0.45 * scale) + "px";
        puff.style.top = (y + 2) + "px";
        trailLayer.appendChild(puff);
        setTimeout(() => puff.remove(), 2500);
      }
      if (p < 1) requestAnimationFrame(frame);
      else { flying = false; flyer.style.opacity = "0"; }
    }
    requestAnimationFrame(frame);
  }

  flyer.addEventListener("click", () => {
    flyer.classList.remove("loop");
    void flyer.offsetWidth;
    flyer.classList.add("loop");
  });
  flyer.addEventListener("animationend", () => flyer.classList.remove("loop"));

  let heroVisible = true;
  new IntersectionObserver(([e]) => (heroVisible = e.isIntersecting), { threshold: 0.2 }).observe(hero);

  setTimeout(() => fly({ scale: window.innerWidth < 600 ? 0.75 : 1.15, yFrac: 0.24, duration: 8000 }), 700);
  setInterval(() => {
    if (!heroVisible || document.hidden) return;
    fly({ scale: 0.45 + Math.random() * 0.35, yFrac: 0.1 + Math.random() * 0.35, duration: 11000 + Math.random() * 4000, amp: 14 });
  }, 22000);

  /* ---------- scroll progress + route plane ---------- */
  const trail = document.querySelector(".progress-trail");
  const pPlane = document.querySelector(".progress-plane");
  const route = document.querySelector(".route");
  const routePlane = document.querySelector(".route-plane");

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    trail.style.width = (p * 100) + "%";
    const pos = p * window.innerWidth;
    if (root.dir === "rtl") { pPlane.style.left = "auto"; pPlane.style.right = pos + "px"; }
    else { pPlane.style.right = "auto"; pPlane.style.left = pos + "px"; }

    const r = route.getBoundingClientRect();
    const rp = Math.min(Math.max((window.innerHeight * 0.55 - r.top) / r.height, 0), 1);
    routePlane.style.top = (rp * (r.height - 30)) + "px";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- cockpit gauges ---------- */
  const ARC = 158;
  const gaugeIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      gaugeIO.unobserve(e.target);
      const g = e.target, val = +g.dataset.value, max = +g.dataset.max, suffix = g.dataset.suffix || "";
      g.querySelector(".fill").style.strokeDashoffset = ARC * (1 - val / max);
      const out = g.querySelector(".count");
      if (reduceMotion()) { out.textContent = val + suffix; return; }
      const t0 = performance.now(), dur = 1400;
      (function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        out.textContent = Math.round(val * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll(".gauge").forEach(g => gaugeIO.observe(g));

  /* ---------- pre-flight checklist ---------- */
  const items = [...document.querySelectorAll(".cl-item")];
  const doneN = document.querySelector(".done-n");
  const stamp = document.querySelector(".stamp");
  document.querySelector(".total-n").textContent = items.length;
  function updateChecklist() {
    const n = items.filter(i => i.classList.contains("checked")).length;
    doneN.textContent = n;
    stamp.classList.toggle("show", n === items.length);
  }
  items.forEach(i => i.addEventListener("click", () => { i.classList.toggle("checked"); updateChecklist(); }));
  const itemIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      itemIO.unobserve(e.target);
      const delay = reduceMotion() ? 0 : 180;
      setTimeout(() => { e.target.classList.add("checked"); updateChecklist(); }, delay);
    });
  }, { threshold: 1, rootMargin: "0px 0px -12% 0px" });
  items.forEach(i => itemIO.observe(i));

  /* ---------- landing at the bottom ---------- */
  const runway = document.querySelector(".runway");
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { runway.classList.add("landed"); obs.disconnect(); }
  }, { threshold: 0.6 }).observe(runway);
})();
