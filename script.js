const areaTabs = document.querySelectorAll("[data-area]");
const areaPanels = document.querySelectorAll("[data-area-panel]");
const conversationTabs = document.querySelectorAll("[data-conversation]");
const conversationPanels = document.querySelectorAll("[data-conversation-panel]");
const countryButtons = document.querySelectorAll("[data-country]");
const countryViewTabs = document.querySelectorAll("[data-country-view]");
const countryDashboard = document.querySelector("#countryDashboard");
const roleCards = document.querySelectorAll("[data-role]");
const topbar = document.querySelector(".topbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const accessGateForm = document.querySelector("#accessGateForm");
const accessNameInput = document.querySelector("#accessName");
const accessEmailInput = document.querySelector("#accessEmail");
const accessError = document.querySelector("#accessError");
const ACCESS_EMAIL_KEY = "gtm-insights-hubspot-email";
const ACCESS_NAME_KEY = "gtm-insights-user-name";
const HUBSPOT_EMAIL_DOMAIN = "@hubspot.com";
const knownHubSpotNames = {
  "lbarragan@hubspot.com": "Lourdes"
};

const roleData = {
  cmo: {
    title: "CMO / Marketing Leader",
    topic: "AEO, tráfico y visibilidad",
    questions: [
      "¿Dónde están empezando hoy sus compradores la búsqueda de proveedores: Google, comunidades o herramientas como ChatGPT?",
      "¿Tienen visibilidad real sobre si su marca aparece en respuestas de IA?",
      "¿Qué contenido genera demanda y qué contenido solo aumenta volumen sin intención?"
    ]
  },
  cro: {
    title: "CRO / Director Comercial",
    topic: "Pipeline y confiabilidad del CRM",
    questions: [
      "¿Cuánto momentum pierde su equipo entre investigación, seguimiento y actualización del CRM?",
      "¿Qué tan confiable es hoy el pipeline si parte del contexto vive fuera del sistema?",
      "¿Dónde se rompe la continuidad entre una señal de interés y el siguiente paso comercial?"
    ]
  },
  salesops: {
    title: "Head of Sales / RevOps",
    topic: "Productividad y costo de proceso",
    questions: [
      "Si una parte relevante del tiempo del equipo se va en tareas no comerciales, ¿qué impacto tiene eso sobre cobertura y forecast?",
      "¿Qué procesos siguen dependiendo de notas manuales, investigación dispersa o updates tardíos?",
      "¿Qué señales usa el equipo de forma sistemática para priorizar cuentas?"
    ]
  },
  support: {
    title: "Head of Support / CS",
    topic: "Handoff y automatización",
    questions: [
      "Cuando un cliente llega a soporte, ¿el equipo ya tiene el contexto completo o tiene que reconstruirlo?",
      "¿Qué porcentaje de tickets podría resolver IA si tuviera historial, reglas y fuentes correctas?",
      "¿Cómo escalarían atención sin perder tono, control y experiencia humana?"
    ]
  },
  finance: {
    title: "Finance / COO",
    topic: "Costo total de propiedad",
    questions: [
      "Más allá de la licencia, ¿cuál es el costo de ineficiencia, retraso y retrabajo entre equipos?",
      "¿Dónde se están yendo horas que no generan retorno directo?",
      "¿Qué impacto financiero tiene operar con datos incompletos o desconectados?"
    ]
  },
  cto: {
    title: "CTO / Director de TI",
    topic: "Integración, arquitectura y complejidad",
    questions: [
      "¿Cuántas integraciones personalizadas se eliminan o siguen siendo necesarias?",
      "¿Cuál es el alcance, el calendario y el costo si la implementación se retrasa?",
      "¿Cuánto cuesta mantener datos depurados, sistemas conectados y procesos confiables?"
    ]
  }
};

const countryLabels = {
  global: {
    title: "🌎 Global ES",
    subtitle: "Latam + España"
  },
  mx: {
    title: "🇲🇽 México",
    subtitle: "Corte local"
  },
  co: {
    title: "🇨🇴 Colombia",
    subtitle: "Corte local"
  },
  cl: {
    title: "🇨🇱 Chile",
    subtitle: "Corte local"
  },
  es: {
    title: "🇪🇸 España",
    subtitle: "Corte local"
  }
};

const countryInsights = {
  aiUse: { global: 86, mx: 83, co: 82, cl: 88, es: 92 },
  sharedInfoImpact: { global: 39, mx: 45, co: 34, cl: 34, es: 41 },
  barriers: [
    { label: "Seguridad y privacidad de datos", values: { global: 30, mx: 31, co: 28, cl: 24, es: 34 } },
    { label: "Resistencia al cambio", values: { global: 28, mx: 29, co: 29, cl: 30, es: 25 } },
    { label: "Incertidumbre por modelo de costos", values: { global: 22, mx: 20, co: 19, cl: 29, es: 22 } },
    { label: "Falta de claridad sobre capacidades incluidas", values: { global: 17, mx: 22, co: 19, cl: 11, es: 14 } },
    { label: "No hemos demostrado ROI", values: { global: 13, mx: 9, co: 12, cl: 16, es: 17 } },
    { label: "Falta de integración con sistemas", values: { global: 11, mx: 10, co: 6, cl: 13, es: 14 } }
  ],
  marketingRoi: [
    { label: "Personalización de contenido", values: { global: 36, mx: 44, co: 37, cl: 27, es: 30 } },
    { label: "Liderazgo de pensamiento", values: { global: 32, mx: 38, co: 27, cl: 30, es: 31 } },
    { label: "Conversación directa 1:1", values: { global: 29, mx: 35, co: 20, cl: 33, es: 30 } },
    { label: "Contenido educativo", values: { global: 29, mx: 26, co: 26, cl: 27, es: 35 } },
    { label: "Automatización de nurturing", values: { global: 28, mx: 18, co: 26, cl: 50, es: 32 } },
    { label: "Eventos presenciales / virtuales", values: { global: 13, mx: 15, co: 6, cl: 17, es: 15 } },
    { label: "Paid media", values: { global: 13, mx: 7, co: 10, cl: 10, es: 23 } },
    { label: "Co-creación con partners", values: { global: 10, mx: 12, co: 10, cl: 13, es: 7 } }
  ],
  activationChannels: [
    { label: "Redes sociales", emoji: "📱", values: { global: 71, mx: 81, co: 73, cl: 67, es: 62 } },
    { label: "Correo electrónico", emoji: "📧", values: { global: 48, mx: 39, co: 53, cl: 40, es: 55 } },
    { label: "WhatsApp", emoji: "💬", values: { global: 40, mx: 31, co: 54, cl: 37, es: 37 } },
    { label: "YouTube / Video", emoji: "🎬", values: { global: 36, mx: 38, co: 39, cl: 43, es: 30 } },
    { label: "Publicidad pagada", emoji: "📣", values: { global: 32, mx: 36, co: 24, cl: 37, es: 32 } },
    { label: "Creadores / Influenciadores", emoji: "🤝", values: { global: 21, mx: 21, co: 21, cl: 30, es: 15 } },
    { label: "Relaciones públicas", emoji: "📰", values: { global: 16, mx: 22, co: 9, cl: 30, es: 11 } },
    { label: "Webinars / eventos online", emoji: "🎙️", values: { global: 16, mx: 14, co: 10, cl: 20, es: 24 } },
    { label: "Co-marketing", emoji: "🤝", values: { global: 14, mx: 17, co: 13, cl: 7, es: 15 } },
    { label: "SEO / Contenido orgánico", emoji: "🔍", values: { global: 14, mx: 10, co: 14, cl: 10, es: 21 } },
    { label: "Newsletter / comunidades", emoji: "🗞️", values: { global: 12, mx: 6, co: 4, cl: 13, es: 24 } }
  ],
  salesTasks: [
    { label: "Preparar propuestas / materiales", values: { global: 42, mx: 45, co: 36, cl: 46, es: 43 } },
    { label: "Investigar cuentas y contactos", values: { global: 33, mx: 36, co: 33, cl: 37, es: 29 } },
    { label: "Redactar emails de seguimiento", values: { global: 30, mx: 25, co: 21, cl: 27, es: 42 } },
    { label: "Construir listas de prospectos", values: { global: 27, mx: 31, co: 29, cl: 32, es: 18 } },
    { label: "Actualizar el CRM", values: { global: 20, mx: 16, co: 21, cl: 20, es: 24 } },
    { label: "Transferir info entre herramientas", values: { global: 17, mx: 20, co: 11, cl: 10, es: 23 } },
    { label: "Generar reportes de pipeline", values: { global: 7, mx: 3, co: 9, cl: 7, es: 11 } }
  ],
  delayedDeals: { global: 67, mx: 57, co: 70, cl: 66, es: 76 },
  prospectingChannels: [
    { label: "Email", emoji: "📧", values: { global: 70, mx: 68, co: 61, cl: 76, es: 75 } },
    { label: "WhatsApp", emoji: "💬", values: { global: 68, mx: 81, co: 71, cl: 63, es: 55 } },
    { label: "Llamadas telefónicas", emoji: "☎️", values: { global: 64, mx: 70, co: 61, cl: 56, es: 62 } },
    { label: "Eventos presenciales / ferias", emoji: "🎟️", values: { global: 29, mx: 27, co: 31, cl: 34, es: 28 } },
    { label: "Referidos internos", emoji: "🤝", values: { global: 15, mx: 15, co: 17, cl: 17, es: 14 } },
    { label: "Secuencias automatizadas", emoji: "⚙️", values: { global: 14, mx: 10, co: 11, cl: 27, es: 14 } },
    { label: "LinkedIn", emoji: "💼", values: { global: 13, mx: 16, co: 9, cl: 15, es: 14 } }
  ],
  handoffIncomplete: { global: 64, mx: 46, co: 66, cl: 65, es: 76 },
  serviceConcerns: [
    { label: "Pérdida del toque humano", values: { global: 32, mx: 26, co: 36, cl: 23, es: 37 } },
    { label: "Respuestas incorrectas o sin contexto", values: { global: 29, mx: 37, co: 30, cl: 32, es: 20 } },
    { label: "Reacción negativa del cliente", values: { global: 27, mx: 31, co: 25, cl: 32, es: 22 } },
    { label: "Falta de integración", values: { global: 5, mx: 6, co: 3, cl: 3, es: 7 } },
    { label: "Sin preocupaciones", values: { global: 5, mx: 0, co: 3, cl: 10, es: 9 } },
    { label: "Incertidumbre de costos", values: { global: 3, mx: 0, co: 3, cl: 0, es: 7 } }
  ],
  noConsistentHistory: { global: 20, mx: 20, co: 13, cl: 25, es: 24 }
};

let selectedCountry = "global";
let selectedCountryView = "overview";

function activateTabs(buttons, panels, buttonAttribute, panelAttribute, value) {
  buttons.forEach((button) => {
    const isActive = button.dataset[buttonAttribute] === value;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset[panelAttribute] === value);
  });
}

function updateRole(roleKey) {
  const data = roleData[roleKey];
  const roleTitle = document.querySelector("#roleTitle");
  const roleTopic = document.querySelector("#roleTopic");
  const roleQuestions = document.querySelector("#roleQuestions");

  roleCards.forEach((card) => {
    const isActive = card.dataset.role === roleKey;
    card.classList.toggle("is-active", isActive);
    card.setAttribute("aria-pressed", String(isActive));
  });

  roleTitle.textContent = data.title;
  roleTopic.textContent = data.topic;
  roleQuestions.innerHTML = data.questions.map((question) => `<li>${question}</li>`).join("");
}

areaTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activateTabs(areaTabs, areaPanels, "area", "areaPanel", tab.dataset.area);
  });
});

conversationTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activateTabs(conversationTabs, conversationPanels, "conversation", "conversationPanel", tab.dataset.conversation);
  });
});

roleCards.forEach((card) => {
  card.addEventListener("click", () => updateRole(card.dataset.role));
});

function formatMetric(value) {
  return Number.isFinite(value) ? `${value}%` : "-";
}

function getCountryValue(values, countryKey) {
  return values[countryKey];
}

function getTopItems(items, countryKey, limit = 3) {
  return [...items]
    .sort((first, second) => getCountryValue(second.values, countryKey) - getCountryValue(first.values, countryKey))
    .slice(0, limit);
}

function renderMetricCard(title, value, description, tone = "orange") {
  return `
    <article class="dashboard-card metric-hero-card tone-${tone}">
      <span>${title}</span>
      <strong>${formatMetric(value)}</strong>
      <p>${description}</p>
    </article>
  `;
}

function renderRankingCard(title, items, countryKey, options = {}) {
  const rows = getTopItems(items, countryKey).map((item, index) => `
    <li class="ranking-item">
      <span class="rank-number">${index + 1}</span>
      <span class="ranking-label">${item.emoji ? `<span class="channel-emoji">${item.emoji}</span>` : ""}${item.label}</span>
      <strong>${formatMetric(getCountryValue(item.values, countryKey))}</strong>
    </li>
  `).join("");

  return `
    <article class="dashboard-card ${options.wide ? "dashboard-card-wide" : ""}">
      <span>${options.kicker || "Top 3"}</span>
      <h4>${title}</h4>
      <ol class="ranking-list">${rows}</ol>
    </article>
  `;
}

function renderDonutCard(title, value, label) {
  return `
    <article class="dashboard-card donut-card">
      <span>Visibilidad historial del cliente</span>
      <h4>${title}</h4>
      <div class="donut-wrap">
        <div class="donut" style="--value: ${value}" aria-label="${value}% ${label}">
          <strong>${formatMetric(value)}</strong>
        </div>
        <p>${label}</p>
      </div>
    </article>
  `;
}

function renderCountryDashboard() {
  const data = countryLabels[selectedCountry];
  const title = document.querySelector("#countryTitle");
  const subtitle = document.querySelector("#countrySubtitle");

  title.textContent = data.title;
  subtitle.textContent = data.subtitle;

  countryButtons.forEach((button) => {
    const isActive = button.dataset.country === selectedCountry;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  countryViewTabs.forEach((button) => {
    const isActive = button.dataset.countryView === selectedCountryView;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  const views = {
    overview: `
      <div class="dashboard-grid dashboard-grid-overview">
        ${renderMetricCard(
          "Nivel de integración de IA",
          countryInsights.aiUse[selectedCountry],
          "Total usa IA de alguna forma. Ideal para abrir con adopción alta y luego profundizar en calidad de uso.",
          "sage"
        )}
        ${renderMetricCard(
          "Impacto por falta de info compartida",
          countryInsights.sharedInfoImpact[selectedCountry],
          "Total de equipos con impacto moderado, significativo o crítico por falta de información compartida.",
          "lavender"
        )}
        ${renderRankingCard("Barreras de adopción", countryInsights.barriers, selectedCountry, { wide: true })}
      </div>
    `,
    marketing: `
      <div class="dashboard-grid">
        ${renderRankingCard("Tácticas con mayor ROI", countryInsights.marketingRoi, selectedCountry)}
        ${renderRankingCard("Canales de activación", countryInsights.activationChannels, selectedCountry, {
          kicker: "Top 3 canales",
          wide: true
        })}
      </div>
    `,
    sales: `
      <div class="dashboard-grid">
        ${renderRankingCard("Actividades que más tiempo consumen", countryInsights.salesTasks, selectedCountry)}
        ${renderMetricCard(
          "Deals perdidos / retrasados",
          countryInsights.delayedDeals[selectedCountry],
          "Total pierde o retrasa deals por información incompleta en el CRM.",
          "lavender"
        )}
        ${renderRankingCard("Canales de prospección", countryInsights.prospectingChannels, selectedCountry, { kicker: "Top 3 canales" })}
      </div>
    `,
    service: `
      <div class="dashboard-grid">
        ${renderMetricCard(
          "Traspasos incompletos desde ventas",
          countryInsights.handoffIncomplete[selectedCountry],
          "Total recibe contexto incompleto desde ventas antes de atender al cliente.",
          "orange"
        )}
        ${renderRankingCard("Preocupaciones ante IA en servicio", countryInsights.serviceConcerns, selectedCountry)}
        ${renderDonutCard(
          "Acceso al historial del cliente",
          countryInsights.noConsistentHistory[selectedCountry],
          "SIN acceso consistente"
        )}
      </div>
    `
  };

  countryDashboard.innerHTML = views[selectedCountryView];
}

countryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCountry = button.dataset.country;
    renderCountryDashboard();
  });
});

countryViewTabs.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCountryView = button.dataset.countryView;
    renderCountryDashboard();
  });
});

function updateNavShadow() {
  topbar.classList.toggle("has-shadow", window.scrollY > 8);
}

function toTitleCase(value) {
  return value
    .split(/[\s._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

function safeGetStoredEmail() {
  try {
    return localStorage.getItem(ACCESS_EMAIL_KEY);
  } catch (error) {
    return null;
  }
}

function safeGetStoredName() {
  try {
    return localStorage.getItem(ACCESS_NAME_KEY);
  } catch (error) {
    return null;
  }
}

function safeSetStoredEmail(email) {
  try {
    localStorage.setItem(ACCESS_EMAIL_KEY, email);
  } catch (error) {
    return;
  }
}

function safeSetStoredName(name) {
  try {
    localStorage.setItem(ACCESS_NAME_KEY, name);
  } catch (error) {
    return;
  }
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/i.test(value.trim());
}

function getEmailUser(value) {
  return value.trim().toLowerCase().replace(HUBSPOT_EMAIL_DOMAIN, "").replace(/@.*$/, "");
}

function buildHubSpotEmail(value) {
  const emailUser = getEmailUser(value);
  return emailUser ? `${emailUser}${HUBSPOT_EMAIL_DOMAIN}` : "";
}

function getFirstNameFromEmail(email) {
  const localPart = email.split("@")[0].split("+")[0];
  const firstPart = localPart.split(/[._\-\s]+/).filter(Boolean)[0] || "";
  return toTitleCase(firstPart);
}

function getGreetingName(rawValue) {
  if (!rawValue) {
    return "";
  }

  const cleanValue = decodeURIComponent(rawValue).trim();
  const knownName = knownHubSpotNames[cleanValue.toLowerCase()];

  if (knownName) {
    return knownName;
  }

  if (cleanValue.includes("@")) {
    return getFirstNameFromEmail(cleanValue);
  }

  return toTitleCase(cleanValue).split(" ")[0];
}

function updateGreeting(forcedName = "", forcedEmail = "") {
  const greeting = document.querySelector("#repGreeting");
  const params = new URLSearchParams(window.location.search);
  const rawName = params.get("name") || params.get("nombre") || params.get("rep") || forcedName || safeGetStoredName() || params.get("email") || forcedEmail || safeGetStoredEmail();

  if (!rawName) {
    greeting.textContent = "¡Hola!";
    return;
  }

  const displayName = getGreetingName(rawName);
  greeting.textContent = displayName ? `¡Hola, ${displayName}!` : "¡Hola!";
}

function unlockAccess(name = "", email = "") {
  document.body.classList.remove("access-locked");
  updateGreeting(name, email);
}

function initAccessGate() {
  if (!accessGateForm || !accessNameInput || !accessEmailInput) {
    document.body.classList.remove("access-locked");
    updateGreeting();
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const nameFromUrl = params.get("name") || params.get("nombre") || params.get("rep");
  const emailFromUrl = params.get("email");
  const storedName = safeGetStoredName();
  const storedEmail = safeGetStoredEmail();

  if (emailFromUrl && isValidEmail(emailFromUrl)) {
    if (nameFromUrl) {
      safeSetStoredName(getGreetingName(nameFromUrl));
    }
    safeSetStoredEmail(emailFromUrl.trim().toLowerCase());
    unlockAccess(nameFromUrl, emailFromUrl);
    return;
  }

  if (storedEmail && isValidEmail(storedEmail) && (storedName || knownHubSpotNames[storedEmail.toLowerCase()])) {
    unlockAccess(storedName, storedEmail);
    return;
  }

  document.body.classList.add("access-locked");
  accessNameInput.value = storedName || "";
  accessEmailInput.value = storedEmail ? getEmailUser(storedEmail) : "";
  accessNameInput.focus();

  accessEmailInput.addEventListener("input", () => {
    accessEmailInput.value = getEmailUser(accessEmailInput.value);
  });

  [accessNameInput, accessEmailInput].forEach((input) => input.addEventListener("input", () => {
    accessError.textContent = "";
  }));

  accessGateForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = accessNameInput.value.trim();
    const email = buildHubSpotEmail(accessEmailInput.value);

    if (!name) {
      accessError.textContent = "Ingresa tu nombre para personalizar el acceso.";
      accessNameInput.focus();
      return;
    }

    if (!isValidEmail(email)) {
      accessError.textContent = "Ingresa tu usuario de correo para acceder.";
      accessEmailInput.focus();
      return;
    }

    safeSetStoredName(getGreetingName(name));
    safeSetStoredEmail(email);
    unlockAccess(name, email);
  });
}

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

function animateCount(element) {
  if (element.dataset.counted === "true") {
    return;
  }

  element.dataset.counted = "true";
  const target = Number(element.dataset.count);
  const suffix = element.dataset.suffix || "";
  const duration = 900;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    element.textContent = `${value}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.45 });

document.querySelectorAll(".count-up").forEach((element) => countObserver.observe(element));
window.addEventListener("scroll", updateNavShadow, { passive: true });
updateNavShadow();
initAccessGate();
updateRole("cmo");
renderCountryDashboard();

if (window.AOS) {
  AOS.init({
    duration: 650,
    once: true,
    easing: "ease-out-cubic"
  });
}
