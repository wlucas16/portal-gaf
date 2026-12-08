/* =====================================
   1. MÓDULOS DO PORTAL
===================================== */

const modules = [
  {
    icon: "👨‍🌾",
    title: "Produtores Rurais",
    description: "Cadastro e acompanhamento dos agricultores familiares.",
    category: "gestao",
    url: "#"
  },
  {
    icon: "🌿",
    title: "Hortas Urbanas",
    description: "Projetos, implantação e acompanhamento das hortas.",
    category: "gestao",
    url: "./hortas-urbanas.html"
  },
  {
    icon: "🛒",
    title: "Feiras",
    description: "Organização das feiras e produtores participantes.",
    category: "gestao",
    url: "#"
  },
  {
    icon: "🚜",
    title: "Logística do Agro",
    description: "Transporte, atendimentos e apoio ao produtor.",
    category: "gestao",
    url: "./relatorio-gradeacao-trator.html"
  },
 {
    icon: "📊",
    title: "Relatório Geral PAA – Total dos Produtos",
    description: "Perfil dos produtores, distribuição por comunidade e quantidades de produtos convencionais e orgânicos do PAA 2026-27.",
    category: "programas",
    url: "#relatorio-total-produtos-paa",
    internalReport: true,
    reportFile: "./relatorio-total-produtos-paa.html",
    reportTitle: "Relatório Geral PAA – Total dos Produtos",
    reportSlug: "relatorio-total-produtos-paa"
  },  
  {
    icon: "🚜",
    title: "Relatório de Gradeação – Serviços de Trator",
    description: "Acompanhamento de atendimentos, horímetro, produtores, serviços e operadores.",
    category: "gestao",
    url: "#relatorio-gradeacao-trator",
    internalReport: true
  },
  {
    icon: "📦",
    title: "PAA Municipal Anteriores 2024-26",
    description: "Relatorio Programa de Aquisição de Alimentos 2024-26",
    category: "programas",
    url: "#relatorio-paa-2024-26",
    internalReport: true,
    reportFile: "./relatorio-paa-2024-26.html",
    reportTitle: "Relatório Geral PAA Anteriores – Total dos Produtos",
    reportSlug: "relatorio-paa-2024-26"
  },
  {
    icon: "🏡",
    title: "PAA Quilombola",
    description: "Acompanhamento das ações e entregas do programa.",
    category: "programas",
    url: "#"
  },
  {
    icon: "📋",
    title: "PAA 2025/2026",
    description: "Documentação e acompanhamento do programa.",
    category: "programas",
    url: "https://docs.google.com/spreadsheets/d/16Pt-0w1GIjzuITOgL4zPIH3bWuKS2owwUlW8gvZ4SH0/edit?usp=sharing"
  },
  {
    icon: "📜",
    title: "Leis e Decretos",
    description: "Legislação e documentos institucionais.",
    category: "documentos",
    url: "#"
  },
  {
    icon: "📊",
    title: "Relatórios",
    description: "Indicadores, resultados e relatórios de atividades.",
    category: "documentos",
    url: "#"
  },
  {
    icon: "🤝",
    title: "Conselhos Municipais",
    description: "Informações e documentos dos conselhos.",
    category: "documentos",
    url: "#"
  },
  {
    icon: "📅",
    title: "Calendário de Plantio",
    description: "Orientações e planejamento agrícola.",
    category: "planejamento",
    url: "#"
  },
  {
    icon: "🎓",
    title: "Projetos e Cursos",
    description: "Capacitações, cursos e projetos institucionais.",
    category: "planejamento",
    url: "#"
  },
  {
    icon: "📰",
    title: "Notícias",
    description: "Publicações e comunicados da agricultura familiar.",
    category: "planejamento",
    url: "#"
  },
  {
    icon: "📝",
    title: "Atividades",
    description: "Registro e acompanhamento das atividades da equipe.",
    category: "gestao",
    url: "#"
  },
  {
    icon: "📆",
    title: "Reuniões e Eventos",
    description: "Agenda de reuniões e eventos institucionais.",
    category: "planejamento",
    url: "#"
  }
];

/* =====================================
   2. RENDERIZAR MÓDULOS
===================================== */

const moduleList = document.getElementById("moduleList");

function renderModules(list) {
  moduleList.replaceChildren();

  if (list.length === 0) {
    const message = document.createElement("div");
    message.className = "no-results";
    message.textContent = "Nenhum módulo encontrado.";
    moduleList.appendChild(message);
    return;
  }

  list.forEach(module => {
    const card = document.createElement("a");
    card.className = "module-card";
    card.href = module.url;

    if (module.internalReport) {
      card.addEventListener("click", event => {
        event.preventDefault();
        openTractorReport();
      });
    }

    const icon = document.createElement("div");
    icon.className = "module-icon";
    icon.textContent = module.icon;

    const title = document.createElement("h3");
    title.textContent = module.title;

    const description = document.createElement("p");
    description.textContent = module.description;

    const footer = document.createElement("div");
    footer.className = "module-footer";

    const label = document.createElement("span");
    label.textContent = "Acessar módulo";

    const arrow = document.createElement("span");
    arrow.textContent = "→";

    footer.append(label, arrow);
    card.append(icon, title, description, footer);
    moduleList.appendChild(card);
  });
}

renderModules(modules);

/* =====================================
   3. FILTROS E PESQUISA
===================================== */

let currentFilter = "todos";
const searchInput = document.getElementById("search");

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn")
      .forEach(item => item.classList.remove("active"));

    button.classList.add("active");
    currentFilter = button.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

function applyFilters() {
  const query = searchInput.value
    .toLocaleLowerCase("pt-BR")
    .trim();

  const filtered = modules.filter(module => {
    const categoryMatch =
      currentFilter === "todos" ||
      module.category === currentFilter;

    const searchMatch =
      module.title.toLocaleLowerCase("pt-BR").includes(query) ||
      module.description.toLocaleLowerCase("pt-BR").includes(query);

    return categoryMatch && searchMatch;
  });

  renderModules(filtered);
}

/* =====================================
   4. TEMA CLARO E ESCURO
===================================== */

const themeToggle = document.getElementById("themeToggle");

function updateThemeButton() {
  const dark = document.body.classList.contains("dark");
  themeToggle.textContent = dark ? "☀️" : "🌙";
}

try {
  if (localStorage.getItem("gaf-theme") === "dark") {
    document.body.classList.add("dark");
  }
} catch (error) {
  // O portal continua funcionando sem armazenamento local.
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const theme = document.body.classList.contains("dark")
    ? "dark"
    : "light";

  try {
    localStorage.setItem("gaf-theme", theme);
  } catch (error) {
    // Preferência mantida apenas durante esta sessão.
  }

  updateThemeButton();
});

/* =====================================
   5. MENU MOBILE E TABLET
===================================== */

const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const menuToggle = document.getElementById("menuToggle");

function openMenu() {
  sidebar.classList.add("open");
  overlay.classList.add("show");
  menuToggle.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  if (sidebar.classList.contains("open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link")
      .forEach(item => item.classList.remove("active"));

    link.classList.add("active");
    closeMenu();
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    closeMenu();
  }
});

/* =====================================
   6. DATA E RELÓGIO
===================================== */

function updateClock() {
  const now = new Date();

  document.getElementById("date").textContent =
    now.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric"
    });

  document.getElementById("time").textContent =
    now.toLocaleTimeString("pt-BR");
}

updateClock();
setInterval(updateClock, 1000);

/* =====================================
   7. NAVEGAÇÃO INTERNA DO RELATÓRIO
===================================== */

const homeView = document.getElementById("homeView");
const reportView = document.getElementById("reportView");
const reportFrame = document.getElementById("tractorReportFrame");
const backToHome = document.getElementById("backToHome");

function openTractorReport() {
  homeView.hidden = true;
  reportView.hidden = false;

  if (!reportFrame.getAttribute("src")) {
    reportFrame.src = "./relatorio-gradeacao-trator.html";
  }

  document.querySelectorAll(".nav-link")
    .forEach(item => item.classList.remove("active"));

  const reportNav = document.querySelector(
    '[data-open-report="true"]'
  );

  if (reportNav) reportNav.classList.add("active");

  history.replaceState(
    null,
    "",
    "#relatorio-gradeacao-trator"
  );

  closeMenu();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnToHome() {
  reportView.hidden = true;
  homeView.hidden = false;

  document.querySelectorAll(".nav-link")
    .forEach(item => item.classList.remove("active"));

  const homeNav = document.querySelector(
    '.nav-link[href="#inicio"]'
  );

  if (homeNav) homeNav.classList.add("active");

  history.replaceState(null, "", "#inicio");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

if (backToHome) {
  backToHome.addEventListener("click", returnToHome);
}

document.querySelectorAll('[data-open-report="true"]')
  .forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      openTractorReport();
    });
  });

if (location.hash === "#relatorio-gradeacao-trator") {
  openTractorReport();
}

/* Ajuste automático da altura do relatório incorporado */

window.addEventListener("message", event => {
  if (!reportFrame ||
      event.source !== reportFrame.contentWindow) {
    return;
  }

  if (!event.data ||
      event.data.type !== "gaf-tractor-report-height") {
    return;
  }

  const height = Number(event.data.height);

  if (Number.isFinite(height) && height > 300) {
    reportFrame.style.height =
      `${Math.min(height + 24, 20000)}px`;
  }
});
