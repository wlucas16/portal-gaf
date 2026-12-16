/* =====================================
   1. MÓDULOS DO PORTAL
===================================== */

const modules = [
  {
    icon: "🏛️",
    title: "Sobre a Gerência",
    description: "Apresentação institucional da GAF/SEMADES, missão, competências, estrutura de gerências e localização.",
    category: "documentos",
    url: "#sobre-gerencia",
    internalReport: true,
    reportFile: "./sobre-gerencia.html",
    reportTitle: "Sobre a Gerência • GAF / SEMADES",
    reportSlug: "sobre-gerencia"
  },
  {
    icon: "👨‍🌾",
    title: "Produtores Rurais",
    description: "Cadastro, gráficos de perfil e edição dos agricultores familiares.",
    category: "gestao",
    url: "#produtores",
    internalReport: true,
    reportFile: "./produtores.html",
    reportTitle: "Cadastro de Produtores Rurais",
    reportSlug: "produtores"
  },

  {
    icon: "🌿",
    title: "Hortas Urbanas",
    description: "Projetos, implantação e acompanhamento das entregas de mudas e bandejas.",
    category: "gestao",
    url: "#hortas-urbanas",
    internalReport: true,
    reportFile: "./hortas-urbanas.html",
    reportTitle: "Hortas Urbanas – Acompanhamento de Mudas",
    reportSlug: "hortas-urbanas"
  },

  {
    icon: "🛒",
    title: "Feiras Livres – Painel Integrado",
    description: "Mapeamento das feiras, barracas, regiões, visitas e registros fotográficos.",
    category: "gestao",
    url: "#feiras-livres",
    internalReport: true,
    reportFile: "./relatorio-feiras-livres.html",
    reportTitle: "Painel Integrado de Controle – Feiras Livres",
    reportSlug: "feiras-livres"
  },

  {
    icon: "🚜",
    title: "Logística do Agro",
    description: "Transporte, atendimentos e apoio ao produtor.",
    category: "gestao",
    url: "#"
  },

  {
    icon: "🚜",
    title: "Relatório de Gradeação – Serviços de Trator",
    description: "Acompanhamento de atendimentos, horímetro, produtores, serviços e operadores.",
    category: "gestao",
    url: "#relatorio-gradeacao-trator",
    internalReport: true,
    reportFile: "./relatorio-gradeacao-trator.html",
    reportTitle: "Relatório de Gradeação – Serviços de Trator",
    reportSlug: "relatorio-gradeacao-trator"
  },
  {
    icon: "📸",
    title: "Histórico de Gradeações – Fotos e Mapas",
    description: "Registro fotográfico georreferenciado dos atendimentos da Patrulha Agrícola Mecanizada.",
    category: "gestao",
    url: "#historico-gradeacao",
    internalReport: true,
    reportFile: "./historico-gradeacao.html",
    reportTitle: "Histórico Fotográfico de Gradeações",
    reportSlug: "historico-gradeacao"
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
    icon: "📈",
    title: "Evolução do PAA – 2024 a 2026",
    description: "Comparativo de produtores, gênero, comunidades, produção física e valores por ciclo.",
    category: "programas",
    url: "#evolucao-paa-2024-2026",
    internalReport: true,
    reportFile: "./relatorio-evolucao-paa-2024-2026.html",
    reportTitle: "Evolução do PAA – 2024 a 2026",
    reportSlug: "evolucao-paa-2024-2026"
  },

  {
    icon: "📦",
    title: "PAA Municipal",
    description: "Programa de Aquisição de Alimentos.",
    category: "programas",
    url: "#"
  },

  {
    icon: "🏡",
    title: "PAA Quilombola 2025 – Total dos Produtos",
    description: "Painel de quantidades e produtos do PAA Quilombola.",
    category: "programas",
    url: "#paa-quilombola-2025",
    internalReport: true,
    reportFile: "./relatorio-paa-quilombola-2025.html",
    reportTitle: "PAA Quilombola 2025 – Total dos Produtos",
    reportSlug: "paa-quilombola-2025"
  },

  {
    icon: "📋",
    title: "PAA 2025 – Total dos Produtos",
    description: "Painel de quantidades e distribuição dos produtos do PAA 2025.",
    category: "programas",
    url: "#paa-total-produtos-2025",
    internalReport: true,
    reportFile: "./relatorio-total-produtos-paa-2025.html",
    reportTitle: "PAA 2025 – Total dos Produtos",
    reportSlug: "paa-total-produtos-2025"
  },

  {
    icon: "📜",
    title: "Leis e Decretos",
    description: "Legislação, decretos e normas institucionais em cards, visualização compacta e busca por título.",
    category: "documentos",
    url: "#leis-decretos",
    internalReport: true,
    reportFile: "./leis-decretos.html",
    reportTitle: "Leis e Decretos",
    reportSlug: "leis-decretos"
  },

  {
    icon: "📊",
    title: "Relatórios",
    description: "Central de relatórios em cards, visualização compacta com download e busca por título.",
    category: "documentos",
    url: "#relatorios",
    internalReport: true,
    reportFile: "./relatorios.html",
    reportTitle: "Central de Relatórios",
    reportSlug: "relatorios"
  },

  {
    icon: "🤝",
    title: "Conselhos Municipais",
    description: "Informações e documentos dos conselhos.",
    category: "documentos",
    url: "#"
  },
   {
    icon: "📑",
    title: "Planilhas",
    description: "Acesso e visualização integrada de planilhas externas de controle e acompanhamento (Google Sheets).",
    category: "documentos",
    url: "#planilhas",
    internalReport: true,
    reportFile: "./planilhas.html",
    reportTitle: "Central de Planilhas Externas",
    reportSlug: "planilhas"
  },
  {
    icon: "🏛️",
    title: "Organograma SEMADES",
    description: "Estrutura organizacional básica da SEMADES conforme Anexo Único do Decreto n.º 16.330/2025.",
    category: "documentos",
    url: "#organograma",
    internalReport: true,
    reportFile: "./organograma.html",
    reportTitle: "Organograma Institucional – SEMADES",
    reportSlug: "organograma"
  },
 {
  icon: "📅",
  title: "Calendário de Reuniões e Eventos",
  description: "Agenda oficial GAF / SEMADES e lista geral cronológica de reuniões e eventos.",
  category: "agenda",
  url: "#calendario",
  internalReport: true,
  reportFile: "./calendario.html",
  reportTitle: "Calendário de Reuniões e Eventos",
  reportSlug: "calendario"
},

 {
    icon: "🎓",
    title: "Projetos e Cursos",
    description: "Capacitações técnicas, Negócio Certo Rural (NCR), parcerias SENAR, associativismo e qualificação.",
    category: "gestao",
    url: "#projetos-cursos",
    internalReport: true,
    reportFile: "./projetos-cursos.html",
    reportTitle: "Projetos e Cursos",
    reportSlug: "projetos-cursos"
  },

  {
    icon: "📰",
    title: "Notícias",
    description: "Matérias e reportagens de outros websites sobre agricultura familiar, PAA, patrulha agrícola e imprensa.",
    category: "gestao",
    url: "#noticias",
    internalReport: true,
    reportFile: "./noticias.html",
    reportTitle: "Notícias",
    reportSlug: "noticias"
  },

  {
    icon: "📝",
    title: "Atividades",
    description: "Registro e acompanhamento das atividades da equipe com fotos, data, notícia externa e busca.",
    category: "gestao",
    url: "#atividades",
    internalReport: true,
    reportFile: "./atividades.html",
    reportTitle: "Registro de Atividades",
    reportSlug: "atividades"
  },

  {
    icon: "📆",
    title: "Reuniões e Eventos",
    description: "Registros institucionais, ações do Agro Social, encontros técnicos e galeria de fotos.",
    category: "gestao",
    url: "#reunioes-eventos",
    internalReport: true,
    reportFile: "./reunioes-eventos.html",
    reportTitle: "Reuniões e Eventos",
    reportSlug: "reunioes-eventos"
  },
{
    icon: "📋",
    title: "Cadastro Geral de Produtores (Consulta e CSV)",
    description: "Relação consolidada de 154 produtores rurais (Dez/2026) com filtros, impressão e exportação CSV.",
    category: "gestao",
    url: "#consulta-produtores",
    internalReport: true,
    reportFile: "./consulta-produtores.html",
    reportTitle: "Cadastro Geral de Produtores Rurais • Dez/2026",
    reportSlug: "consulta-produtores"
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
      card.dataset.reportSlug = module.reportSlug;

      card.addEventListener("click", event => {
        event.preventDefault();
        openEmbeddedReport(findReportBySlug(module.reportSlug));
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

document.querySelectorAll(".filter-btn")
.forEach(button => {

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

  link.addEventListener("click", event => {

    const reportSlug = link.dataset.openReport;

    if (reportSlug) {
      event.preventDefault();
      openEmbeddedReport(findReportBySlug(reportSlug));
      return;
    }

    if (link.getAttribute("href") === "#inicio" && !reportView.hidden) {
      event.preventDefault();
      returnToHome();
      closeMenu();
      return;
    }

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
   7. NAVEGAÇÃO INTERNA DOS RELATÓRIOS
===================================== */

const homeView = document.getElementById("homeView");
const reportView = document.getElementById("reportView");
const reportFrame = document.getElementById("tractorReportFrame");
const backToHome = document.getElementById("backToHome");
const embeddedReportTitle = document.getElementById("embeddedReportTitle");

function findReportBySlug(slug) {

  return modules.find(module =>
    module.internalReport && module.reportSlug === slug
  );

}

function openEmbeddedReport(report) {

  if (!report || !report.reportFile) return;

  homeView.hidden = true;
  reportView.hidden = false;

  embeddedReportTitle.textContent = report.reportTitle;

  if (reportFrame.dataset.reportFile !== report.reportFile) {
    reportFrame.src = report.reportFile;
    reportFrame.dataset.reportFile = report.reportFile;
  }

  document.querySelectorAll(".nav-link")
    .forEach(item => item.classList.remove("active"));

  const reportNav = document.querySelector(
    `[data-open-report="${report.reportSlug}"]`
  );

  if (reportNav) {
    reportNav.classList.add("active");
  }

  history.replaceState(null, "", `#${report.reportSlug}`);

  closeMenu();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

function returnToHome() {

  reportView.hidden = true;
  homeView.hidden = false;

  document.querySelectorAll(".nav-link")
    .forEach(item => item.classList.remove("active"));

  const homeNav = document.querySelector('.nav-link[href="#inicio"]');

  if (homeNav) {
    homeNav.classList.add("active");
  }

  history.replaceState(null, "", "#inicio");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

if (backToHome) {
  backToHome.addEventListener("click", returnToHome);
}


/* =====================================
   8. ABRIR RELATÓRIO PELO ENDEREÇO
===================================== */

const initialSlug = location.hash.replace(/^#/, "");

if (initialSlug && initialSlug !== "inicio") {

  const initialReport = findReportBySlug(initialSlug);

  if (initialReport) {
    openEmbeddedReport(initialReport);
  }

}


/* =====================================
   9. AJUSTE AUTOMÁTICO DA ALTURA E
      ATUALIZAÇÃO DE INDICADORES
===================================== */

// Chaves de cache local para exibição instantânea ao abrir o portal
const STATS_CACHE_KEY = "gaf_visao_geral_cache_v1";

function applyStatsToDOM(stats) {
  const map = {
    produtores: document.getElementById("statTotalProdutores"),
    mudas: document.getElementById("statEntregaMudas"),
    feiras: document.getElementById("statFeiras"),
    gradeacao: document.getElementById("statGradeacao")
  };

  if (map.produtores && stats.produtores !== undefined) {
    map.produtores.textContent = stats.produtores;
  }
  if (map.mudas && stats.mudas !== undefined) {
    map.mudas.textContent = stats.mudas;
  }
  if (map.feiras && stats.feiras !== undefined) {
    map.feiras.textContent = stats.feiras;
  }
  if (map.gradeacao && stats.gradeacao !== undefined) {
    map.gradeacao.textContent = stats.gradeacao;
  }
}

function loadCachedStats() {
  try {
    // 1. Mantém a sincronização existente de produtores
    const savedProducers = localStorage.getItem("gaf_produtores_rurais_v1");
    if (savedProducers) {
      const list = JSON.parse(savedProducers);
      if (Array.isArray(list)) {
        applyStatsToDOM({ produtores: list.length });
      }
    }

    // 2. Carrega último cache dos outros indicadores enquanto busca dados novos
    const cached = JSON.parse(localStorage.getItem(STATS_CACHE_KEY) || "{}");
    applyStatsToDOM(cached);
  } catch (e) {}
}

/**
 * Extrai o indicador numérico de uma página HTML interna do portal.
 * Procura primeiro por IDs específicos, depois por cards de KPI/totalizadores
 * e, por fim, por variáveis de dados embutidas no script da página.
 */
async function extractMetricFromPage(url, options) {
  try {
    const response = await fetch(url, { cache: "no-cache" });
    if (!response.ok) return null;

    const htmlText = await response.text();
    const doc = new DOMParser().parseFromString(htmlText, "text/html");

    // 1. Tenta localizar pelo ID direto (se existir na página de destino)
    for (const id of options.ids || []) {
      const el = doc.getElementById(id);
      if (el && el.textContent.trim() && el.textContent.trim() !== "--") {
        return el.textContent.trim();
      }
    }

    // 2. Procura em cards de resumo/KPI pelo texto do rótulo
    const candidates = doc.querySelectorAll(
      ".kpi-card, .stat-card, .card, .summary-card, .metric-card, [class*='kpi'], [class*='stat'], [class*='total']"
    );

    for (const card of candidates) {
      const text = card.textContent.toLocaleLowerCase("pt-BR");
      const matchesKeyword = options.keywords.some(kw => text.includes(kw));
      if (matchesKeyword) {
        const valueEl = card.querySelector("h1, h2, h3, strong, .value, .number, [class*='val'], [class*='num']");
        if (valueEl) {
          const val = valueEl.textContent.trim();
          if (/\d/.test(val)) return val;
        }
      }
    }

    // 3. Fallback: conta linhas de tabela (<tbody> tr) se a página listar registros direto no HTML
    const rows = doc.querySelectorAll("tbody tr");
    if (rows.length > 0) {
      return rows.length;
    }

    // 4. Fallback: procura arrays JSON no código <script> da página
    for (const arrayName of options.scriptArrays || []) {
      const regex = new RegExp(`(?:const|let|var)\\s+${arrayName}\\s*=\\s*(\\[[\\s\\S]*?\\]);`);
      const match = htmlText.match(regex);
      if (match && match[1]) {
        const parsed = Function(`"use strict"; return (${match[1]});`)();
        if (Array.isArray(parsed)) return parsed.length;
      }
    }
  } catch (err) {
    console.warn(`Não foi possível ler os dados de ${url}:`, err);
  }
  return null;
}

async function syncAllOverviewStats() {
  loadCachedStats();

  const [mudasVal, feirasVal, gradeacaoVal] = await Promise.all([
    // 1. Entrega de Mudas (hortas-urbanas.html)
    extractMetricFromPage("./hortas-urbanas.html", {
      ids: ["totalMudas", "totalProjetos", "totalHortas", "kpiTotalMudas"],
      keywords: ["mudas", "entregas", "hortas", "bandejas", "projetos"],
      scriptArrays: ["hortasData", "entregasData", "registros", "dados"]
    }),

    // 2. Feiras Livres (relatorio-feiras-livres.html)
    extractMetricFromPage("./relatorio-feiras-livres.html", {
      ids: ["totalFeiras", "kpiFeiras", "totalAcoes"],
      keywords: ["feiras", "barracas", "cadastradas"],
      scriptArrays: ["feirasData", "feiras", "dadosFeiras", "dados"]
    }),

    // 3. Serviços de Trator / Gradeação (relatorio-gradeacao-trator.html)
    extractMetricFromPage("./relatorio-gradeacao-trator.html", {
      ids: ["totalAtendimentos", "totalGradeacao", "kpiAtendimentos", "totalServicos"],
      keywords: ["atendimentos", "gradeação", "serviços", "produtores atendidos"],
      scriptArrays: ["atendimentos", "gradeacaoData", "servicos", "dados"]
    })
  ]);

  const updated = {};
  if (mudasVal !== null) updated.mudas = mudasVal;
  if (feirasVal !== null) updated.feiras = feirasVal;
  if (gradeacaoVal !== null) updated.gradeacao = gradeacaoVal;

  applyStatsToDOM(updated);

  // Salva no cache para a próxima abertura
  try {
    const prev = JSON.parse(localStorage.getItem(STATS_CACHE_KEY) || "{}");
    localStorage.setItem(STATS_CACHE_KEY, JSON.stringify({ ...prev, ...updated }));
  } catch (e) {}
}

// Executa ao carregar a página inicial
syncAllOverviewStats();

// Listener de mensagens dos iframes (altura e atualizações em tempo real)
window.addEventListener("message", event => {

  if (!reportFrame || event.source !== reportFrame.contentWindow) {
    return;
  }

  if (!event.data) return;

  if (event.data.type === "gaf-producers-count") {
    const statEl = document.getElementById("statTotalProdutores");
    if (statEl && Number.isFinite(Number(event.data.total))) {
      statEl.textContent = event.data.total;
    }
    return;
  }

  // Permite também que os relatórios enviem atualização direta ao serem abertos
  if (event.data.type === "gaf-overview-update" && event.data.stats) {
    applyStatsToDOM(event.data.stats);
    return;
  }

  if ([
    "gaf-tractor-report-height",
    "gaf-embedded-report-height"
  ].includes(event.data.type)) {

    const height = Number(event.data.height);

    if (Number.isFinite(height) && height > 300) {

      reportFrame.style.height =
        `${Math.min(height + 24, 24000)}px`;

    }

  }

});

syncProducersStatFromStorage();

window.addEventListener("message", event => {

  if (!reportFrame || event.source !== reportFrame.contentWindow) {
    return;
  }

  if (!event.data) return;

  if (event.data.type === "gaf-producers-count") {
    const statEl = document.getElementById("statTotalProdutores");
    if (statEl && Number.isFinite(Number(event.data.total))) {
      statEl.textContent = event.data.total;
    }
    return;
  }

  // A altura do iframe agora é fixa e limitada pelo CSS.
  // O conteúdo extenso rola dentro do próprio frame, sem esticar a página principal.

});
