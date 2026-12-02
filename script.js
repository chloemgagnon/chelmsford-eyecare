/* =========================================================
   Chelmsford Eyecare Centre — shared header, footer, language
   switch & call-back form.
   Edit clinic details ONCE here and every page updates.

   HOW THE FRENCH WORKS: any element with a data-fr="..." attribute
   shows that French text when someone clicks "Français".
   To change French wording, edit the data-fr text in the page.
   ========================================================= */
const CLINIC = {
  phone: "(705) 855-4502",
  phoneLink: "+17058554502",
  fax: "(705) 855-8153",
  email: "info@chelmsfordeyecare.ca",
  address: "Place Bonaventure Mall, 4764-1/2A Regional Rd. 15",
  city: "Chelmsford, ON P0M 1L0",
  facebook: "https://www.facebook.com/ChelmsfordEyecare/",
  instagram: "https://www.instagram.com/chelmsfordeyecare/",
  google: "https://www.google.com/maps/search/?api=1&query=Chelmsford+Eyecare+Centre+Chelmsford+ON",

  // Where call-back requests are sent. FormSubmit forwards them to the
  // clinic's email inbox (the very first request triggers a one-time
  // "activate" email to that inbox; click it and you're done).
  formEndpoint: "https://formsubmit.co/ajax/info@chelmsfordeyecare.ca",

  hours: [
    ["Sunday", "Dimanche", null],
    ["Monday", "Lundi", "9:00am – 5:30pm"],
    ["Tuesday", "Mardi", "11:00am – 7:30pm"],
    ["Wednesday", "Mercredi", "9:00am – 5:30pm"],
    ["Thursday", "Jeudi", "9:00am – 5:00pm"],
    ["Friday", "Vendredi", "9:00am – 4:00pm"],
    ["Saturday", "Samedi", null],
  ],
};

/* helper: a bit of text that has an English and a French version */
const T = (en, fr) => `<span data-fr="${fr}">${en}</span>`;

const ICONS = {
  glasses: `<svg viewBox="0 0 64 32" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><circle cx="16" cy="18" r="11"/><circle cx="48" cy="18" r="11"/><path d="M27 16c3-3 7-3 10 0M5 16 2 8M59 16l3-8"/></svg>`,
  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`,
  google: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`,
};

const NAV = [
  ["index.html", "Home", "Accueil"],
  ["about.html", "About", "À propos"],
  ["services.html", "Services", "Services"],
  ["team.html", "Meet the Team", "Notre équipe"],
  ["contact.html", "Contact", "Nous joindre"],
];

function currentPage() {
  const p = location.pathname.split("/").pop();
  return p === "" ? "index.html" : p;
}

function renderHeader() {
  const here = currentPage();
  const links = NAV.map(
    ([href, en, fr]) =>
      `<li><a href="${href}"${href === here ? ' class="active" aria-current="page"' : ""}>${T(en, fr)}</a></li>`
  ).join("");

  const header = `
  <div class="topbar">
    <div class="container">
      <span>✦ ${T("New patients always welcome", "Nouveaux patients toujours bienvenus")} &nbsp;·&nbsp; ${T("Exams available next week", "Examens disponibles la semaine prochaine")}</span>
      <span class="hide-sm">${CLINIC.address}, Chelmsford</span>
      <span>${T("Call", "Appelez")} <a href="tel:${CLINIC.phoneLink}">${CLINIC.phone}</a></span>
    </div>
  </div>
  <header class="site-header">
    <nav class="container nav" aria-label="Main">
      <a href="index.html" class="logo" aria-label="Chelmsford Eyecare Centre">
        <span class="logo-mark">${ICONS.glasses}</span>
        <span class="logo-text">Chelmsford Eyecare<small>${T("Centre · Optometry", "Centre · Optométrie")}</small></span>
      </a>
      <div class="nav-right">
        <ul class="nav-links">
          ${links}
          <li><a href="book.html" class="btn btn-primary${here === "book.html" ? " active" : ""}">${T("Book an Appointment", "Prendre rendez-vous")}</a></li>
        </ul>
        <button class="lang-toggle" type="button" aria-label="Switch language / Changer de langue">
          <span class="lang-en">EN</span><span class="lang-fr">FR</span>
        </button>
        <button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </nav>
  </header>`;
  document.body.insertAdjacentHTML("afterbegin", header);

  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });

  document.querySelector(".lang-toggle").addEventListener("click", () => {
    setLang(getLang() === "fr" ? "en" : "fr");
  });
}

function hoursList() {
  const today = new Date().getDay();
  const order = [1, 2, 3, 4, 5, 6, 0]; // Monday first
  return order
    .map((i) => {
      const [en, fr, time] = CLINIC.hours[i];
      const cls = [time ? "" : "closed", i === today ? "today" : ""].join(" ").trim();
      const t = time ? time : T("Closed", "Fermé");
      return `<li${cls ? ` class="${cls}"` : ""}><span>${T(en, fr)}</span><span>${t}</span></li>`;
    })
    .join("");
}

function renderFooter() {
  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="logo">
            <span class="logo-mark">${ICONS.glasses}</span>
            <span class="logo-text">Chelmsford Eyecare<small>Centre</small></span>
          </a>
          <p>${T(
            "Family eye care, rooted in our community. Proudly caring for the eyes of Chelmsford and Greater Sudbury.",
            "Des soins de la vue pour toute la famille, enracinés dans notre communauté. Fiers de prendre soin des yeux de Chelmsford et du Grand Sudbury."
          )}</p>
          <div class="footer-social">
            <a href="${CLINIC.facebook}" aria-label="Facebook" target="_blank" rel="noopener">${ICONS.facebook}</a>
            <a href="${CLINIC.instagram}" aria-label="Instagram" target="_blank" rel="noopener">${ICONS.instagram}</a>
            <a href="${CLINIC.google}" aria-label="Google Maps" target="_blank" rel="noopener">${ICONS.google}</a>
          </div>
        </div>
        <div>
          <h4>${T("Explore", "Explorer")}</h4>
          <ul>
            ${NAV.map(([h, en, fr]) => `<li><a href="${h}">${T(en, fr)}</a></li>`).join("")}
            <li><a href="book.html">${T("Book an Appointment", "Prendre rendez-vous")}</a></li>
          </ul>
        </div>
        <div>
          <h4>${T("Visit", "Adresse")}</h4>
          <ul>
            <li>${CLINIC.address}</li>
            <li>${CLINIC.city}</li>
            <li><a href="tel:${CLINIC.phoneLink}">${CLINIC.phone}</a></li>
            <li><a href="mailto:${CLINIC.email}">${CLINIC.email}</a></li>
          </ul>
        </div>
        <div>
          <h4>${T("Hours", "Heures")}</h4>
          <ul>
            <li>${T("Mon &amp; Wed", "Lun. et mer.")} · 9:00 – 5:30</li>
            <li>${T("Tuesday", "Mardi")} · 11:00 – 7:30</li>
            <li>${T("Thursday", "Jeudi")} · 9:00 – 5:00</li>
            <li>${T("Friday", "Vendredi")} · 9:00 – 4:00</li>
            <li>${T("Sat &amp; Sun · Closed", "Sam. et dim. · Fermé")}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Chelmsford Eyecare Centre. ${T("All rights reserved.", "Tous droits réservés.")}</span>
        <span>${T("Optometrists serving Chelmsford &amp; Greater Sudbury", "Optométristes au service de Chelmsford et du Grand Sudbury")}</span>
      </div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML("beforeend", footer);
}

function fillDynamic() {
  document.querySelectorAll("[data-hours]").forEach((el) => (el.innerHTML = hoursList()));
  document.querySelectorAll("[data-social]").forEach((el) => {
    const key = el.dataset.social;
    if (CLINIC[key]) {
      el.href = CLINIC[key];
      el.target = "_blank";
      el.rel = "noopener";
    }
  });
}

/* ---------------- Language switch ---------------- */
function getLang() {
  try {
    return localStorage.getItem("lang") || "en";
  } catch {
    return "en";
  }
}

function setLang(lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch {}
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  document.querySelectorAll("body [data-fr]").forEach((el) => {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    el.innerHTML = lang === "fr" ? el.dataset.fr : el.dataset.en;
  });
  document.querySelectorAll("[data-fr-placeholder]").forEach((el) => {
    if (el.dataset.enPlaceholder === undefined) el.dataset.enPlaceholder = el.placeholder;
    el.placeholder = lang === "fr" ? el.dataset.frPlaceholder : el.dataset.enPlaceholder;
  });

  const title = document.querySelector("title");
  if (title.dataset.en === undefined) title.dataset.en = document.title;
  document.title = lang === "fr" && title.dataset.fr ? title.dataset.fr : title.dataset.en;
}

/* ---------------- Scroll reveal ---------------- */
function revealOnScroll() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  els.forEach((e) => io.observe(e));
}

/* ---------------- Call-back form ---------------- */
function callbackForms() {
  document.querySelectorAll("form.callback").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const data = Object.fromEntries(new FormData(form));
      if (data._honey) return; // spam bot

      data._subject = `Call-back request: ${data.name || ""} ${data.phone}`;
      data.site_language = getLang() === "fr" ? "French" : "English";

      btn.disabled = true;
      btn.style.opacity = ".6";

      let ok = false;
      try {
        const res = await fetch(CLINIC.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        ok = res.ok;
      } catch {}

      form.querySelector(".form-fields").style.display = "none";
      form.querySelector(ok ? ".form-success" : ".form-error").classList.add("show");
    });
  });
}

renderHeader();
renderFooter();
fillDynamic();
setLang(getLang());
revealOnScroll();
callbackForms();
