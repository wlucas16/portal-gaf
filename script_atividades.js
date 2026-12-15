/* =====================================================================
   CONFIGURAÇÃO DE ATIVIDADES (ATÉ 12 CARDS, 4 POR FILA)
   As fotos são inseridas diretamente via <img src="...">:
   - mainPhoto: URL/caminho da foto principal do card
   - miniPhotos: array de até 4 URLs/caminhos de fotos menores
   - date: data da atividade
   - location / team: local e equipe responsável
   - details: informações exibidas na janela e na impressão
   - externalNews: { title, sourceName, url }
   - accessUrl: link da atividade
===================================================================== */
const ACTIVITIES_CATALOG = [
  {
    id: 1,
    tag: "CAMPO",
    title: "Vistoria Técnica e Entrega de Insumos – Região Anhanduizinho",
    date: "04/12/2026",
    location: "Região do Anhanduizinho – Campo Grande/MS",
    team: "Equipe GAF / Patrulha Agrícola",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Acompanhamento de produtores familiares, verificação de áreas e alinhamento de serviços.",
    details: "Equipe técnica da Gerência de Agricultura Familiar realizou visitas em propriedades rurais da região do Anhanduizinho para levantamento de demandas de gradeação, acompanhamento de cadastros e orientação técnica aos agricultores familiares.",
    externalNews: {
      title: "Prefeitura amplia apoio técnico à agricultura familiar em Campo Grande",
      sourceName: "Portal Institucional / Imprensa Oficial",
      url: ""
    },
    accessUrl: ""
  },
  {
    id: 2,
    tag: "PAA",
    title: "Organização de Rotas e Conferência de Entregas – PAA",
    date: "02/12/2026",
    location: "Base Operacional GAF / SEMADES",
    team: "Logística e Gestão PAA",
    mainPhoto: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Assinatura-PAA-22-10-26-4.jpeg",
    miniPhotos: [
      "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Assinatura-PAA-22-10-26-2-1024x768.jpeg",
      "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Josefa-Pinto-1024x682.jpeg",
      "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Tatiane-Rodrigues-dos-Santos-1024x682.jpeg",
      ""
    ],
    summary: "Consolidação de planilhas, cronograma de entregas e acompanhamento de agricultores.",
    details: "Revisão do cronograma de entregas do Programa de Aquisição de Alimentos, conferência de quantidades por produtor e organização das rotas de abastecimento das unidades socioassistenciais.",
    externalNews: {
      title: "Prefeitura reúne agricultores e amplia oportunidades para produção familiar",
      sourceName: "producao familiar",
      url: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/prefeitura-reune-agricultores-e-amplia-oportunidades-para-producao-familiar/"
    },
    accessUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/prefeitura-reune-agricultores-e-amplia-oportunidades-para-producao-familiar/"
  },
  {
    id: 3,
    tag: "FEIRAS",
    title: "Acompanhamento de Feiras Livres – Mapeamento e Visitas",
    date: "28/11/2026",
    location: "Feiras Livres – Campo Grande/MS",
    team: "Equipe de Feiras e Mercados",
    mainPhoto: "https://lh3.googleusercontent.com/d/18LFdmU3iU2OT2CjKvvucr1YjRME8-OTo",
    miniPhotos: ["https://lh3.googleusercontent.com/d/18LFdmU3iU2OT2CjKvvucr1YjRME8-OTo", 
                 "https://lh3.googleusercontent.com/d/1YWrf1miz8py-iK-t6RVcUisG9O5zIvW0", 
                 "https://lh3.googleusercontent.com/d/1jmrK_E5UxAE49Ix0mLssY6ivEcJxFLU3", 
                 "https://lh3.googleusercontent.com/d/1pgHVVECPEG588yKLfiAuDRsJA-2pAjoG"],
    summary: "Registro de visitas, organização de espaços e apoio aos feirantes locais.",
    details: "Acompanhamento de campo nas feiras livres com atualização de registros, verificação da estrutura das barracas e coleta de informações para o painel integrado.",
    externalNews: {
      title: "Feiras livres fortalecem renda de produtores locais",
      sourceName: "Fonte Externa / Notícia",
      url: "https://drive.google.com/drive/folders/1EfjC3tsgkzRX1jGyfBFLlfQiCWcQvztgaXO7w6cOAzwD6CP4D0S5Tx531h_0GpQ8KhYpl_b7?usp=drive_link"
    },
    accessUrl: "./relatorio-feiras-livres.html"
  },
  {
    id: 4,
    tag: "PATRULHA",
    title: "Planejamento de Gradeação – Serviços de Trator",
    date: "24/11/2026",
    location: "Zonas Rurais – Campo Grande/MS",
    team: "Operadores e Coordenação GAF",
    mainPhoto: "https://lh3.googleusercontent.com/d/1Rb0KXETNRzQYSie9HhlqWdd5be-SWPTi",
    miniPhotos: [
      "https://lh3.googleusercontent.com/d/1Rb0KXETNRzQYSie9HhlqWdd5be-SWPTi",
      "https://lh3.googleusercontent.com/d/1Qqt177DuvdXs4hOFffhAT2O0Np1XY5y7",
      "https://lh3.googleusercontent.com/d/1-thm1vqnBloXOEyXzD0XWDEmyRQNinC_",
      "https://lh3.googleusercontent.com/d/1wrW1Iw5o1N8k2GyBtflK3CXOMxv9P_F_",
      "https://lh3.googleusercontent.com/d/12Sj0YXUCiAL-gpkGJeF7800He3tJ8com",
       "https://lh3.googleusercontent.com/d/1lUqZIXezXusTbd_LJK1rJZJki76pNgJl",
       "https://lh3.googleusercontent.com/d/10pUo7xxtAp_3JV9e6oFIOqnBtwjXVl6-",
       "https://lh3.googleusercontent.com/d/1uhwRh8ISXcfXeriMI1Kd1oZaPwdBCcWp"
       /*"https://lh3.googleusercontent.com/d/1uhwRh8ISXcfXeriMI1Kd1oZaPwdBCcWp" */
    ],
    summary: "Programação de horas-máquina, horímetro e atendimentos aos produtores.",
    details: "Alinhamento da escala de serviços de gradeação com operadores, validação de horímetros e priorização de atendimentos conforme ordem e viabilidade técnica.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "./relatorio-gradeacao-trator.html"
  },
   {
    id: 5,
    tag: "HORTAS URBANAS",
    title: "Entrega de Mudas – Programa Hortas Urbanas",
    date: "15/12/2026",
    location: "Campo Grande/MS",
    team: "Equipe GAF / Hortas Urbanas / SEMADES",
    mainPhoto: "https://lh3.googleusercontent.com/d/1KG1JDnMGxOu2rzBGuvDayQJvjukhO9rl",
    miniPhotos: [
      "https://lh3.googleusercontent.com/d/1VIpBGHfLOQpkZc25dl--YW4twGVLn4Oz",
     "https://lh3.googleusercontent.com/d/1wvV2SOIR_sZlZeaAok_UZpSWNETmdYfd",
      "https://lh3.googleusercontent.com/d/1lLih69Vc-EgxpMI0_GAmUMhpnfyYFwtS",
      "https://lh3.googleusercontent.com/d/1LJGykfCdHSKDRdO8IMjTn6d9PEZTXfkC",
       "https://lh3.googleusercontent.com/d/11UYB6hORigPc_gTp1U790n1LbMLL5Sdk",
       "https://lh3.googleusercontent.com/d/1KG1JDnMGxOu2rzBGuvDayQJvjukhO9rl"
    ],
    summary: "Distribuição de bandejas de mudas de hortaliças para produtores e hortas comunitárias.",
    details: "Ação de entrega de mudas realizada pela equipe da Gerência de Agricultura Familiar (GAF/SEMADES) no âmbito do programa Hortas Urbanas, fortalecendo o cultivo de hortaliças, a segurança alimentar e a geração de renda dos agricultores familiares e horticultores urbanos.",
    externalNews: {
      title: "",
      sourceName: "Portal Institucional / SEMADES",
      url: "https://drive.google.com/drive/folders/139QWLR9fqtsFSgQgTBkJv4dSg6FYLkuM?usp=drive_link"
    },
    accessUrl: "./hortas-urbanas.html"
  },
  ...Array.from({ length: 8 }, (_, i) => ({
    id: i + 5,
    tag: `ATIVIDADE ${String(i + 5).padStart(2, "0")}`,
    title: `Atividade ${String(i + 5).padStart(2, "0")} – Em branco / Editar`,
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: ""
  }))
];

const GRID_ACTIVITIES = ACTIVITIES_CATALOG.slice(0, 12);

const cardsGridEl = document.getElementById("activitiesCardsGrid");
const titleListEl = document.getElementById("activitiesTitleList");
const searchInputEl = document.getElementById("titleSearchInput");

/* VISUALIZADOR MENOR SOBREPOSTO */
const viewerModalEl = document.getElementById("activityViewerModal");
const viewerTitleEl = document.getElementById("viewerActivityTitle");
const viewerSubtitleEl = document.getElementById("viewerActivitySubtitle");
const viewerDateEl = document.getElementById("viewerDate");
const viewerLocationEl = document.getElementById("viewerLocation");
const viewerTeamEl = document.getElementById("viewerTeam");
const viewerDetailsEl = document.getElementById("viewerDetails");
const viewerNewsBannerEl = document.getElementById("viewerNewsBanner");
const viewerNewsTextEl = document.getElementById("viewerNewsText");
const viewerNewsLinkEl = document.getElementById("viewerNewsLink");
const viewerTopNewsLinkEl = document.getElementById("viewerTopNewsLink");
const viewerGalleryGridEl = document.getElementById("viewerGalleryGrid");
const viewerPrintBtn = document.getElementById("viewerPrintBtn");
const viewerCloseBtn = document.getElementById("viewerCloseBtn");

let currentViewerActivity = null;

function escapeHtmlAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function positionViewerInViewport() {
  let offsetTop = 24;
  try {
    if (window.self !== window.top && window.frameElement) {
      const parentWin = window.parent;
      const frameRect = window.frameElement.getBoundingClientRect();
      const visibleTopInFrame = Math.max(0, -frameRect.top);
      const viewportHeight = parentWin.innerHeight || window.innerHeight || 700;
      offsetTop = Math.max(16, visibleTopInFrame + Math.min(40, viewportHeight * 0.06));
    }
  } catch (e) {
    offsetTop = 24;
  }
  viewerModalEl.style.setProperty("--viewer-offset-y", `${Math.round(offsetTop)}px`);
}

function openActivityViewer(activity) {
  if (!activity || !viewerModalEl) return;
  currentViewerActivity = activity;

  viewerTitleEl.textContent = activity.title;
  viewerSubtitleEl.textContent = `Data: ${activity.date || "--/--/2026"} • ${activity.tag || "Atividade"}`;
  viewerDateEl.textContent = activity.date || "--/--/2026";
  viewerLocationEl.textContent = activity.location || "Não informado";
  viewerTeamEl.textContent = activity.team || "GAF / SEMADES";
  viewerDetailsEl.textContent = activity.details || activity.summary || "Sem informações adicionais cadastradas.";

  const newsUrl = activity.externalNews && activity.externalNews.url ? activity.externalNews.url.trim() : "";
  const newsTitle = activity.externalNews && activity.externalNews.title ? activity.externalNews.title.trim() : "";
  const newsSource = activity.externalNews && activity.externalNews.sourceName ? activity.externalNews.sourceName.trim() : "Fonte externa";

  if (newsUrl) {
    viewerNewsBannerEl.hidden = false;
    viewerNewsTextEl.textContent = `${newsSource}${newsTitle ? ` — "${newsTitle}"` : ""}`;
    viewerNewsLinkEl.href = newsUrl;
    viewerNewsLinkEl.hidden = false;

    viewerTopNewsLinkEl.href = newsUrl;
    viewerTopNewsLinkEl.hidden = false;
  } else {
    viewerNewsBannerEl.hidden = true;
    viewerNewsLinkEl.hidden = true;
    viewerTopNewsLinkEl.hidden = true;
  }

  viewerGalleryGridEl.innerHTML = "";
  const photosToShow = [];

  if (activity.mainPhoto && activity.mainPhoto.trim()) {
    photosToShow.push({
      src: activity.mainPhoto.trim(),
      alt: `Foto principal - ${activity.title}`
    });
  }

  (activity.miniPhotos || []).forEach((p, idx) => {
    if (p && p.trim()) {
      photosToShow.push({
        src: p.trim(),
        alt: `Foto ${idx + 1} - ${activity.title}`
      });
    }
  });

  if (photosToShow.length === 0) {
    for (let i = 0; i < 4; i++) {
      const box = document.createElement("div");
      box.className = "viewer-gallery-thumb";
      box.textContent = `Foto ${i + 1}`;
      viewerGalleryGridEl.appendChild(box);
    }
  } else {
    photosToShow.forEach(ph => {
      const box = document.createElement("div");
      box.className = "viewer-gallery-thumb";
      box.innerHTML = `<img src="${escapeHtmlAttr(ph.src)}" alt="${escapeHtmlAttr(ph.alt)}" loading="lazy">`;
      viewerGalleryGridEl.appendChild(box);
    });
  }

  positionViewerInViewport();
  viewerModalEl.classList.add("open");
  viewerModalEl.scrollTop = 0;
}

function closeActivityViewer() {
  if (!viewerModalEl) return;
  viewerModalEl.classList.remove("open");
  currentViewerActivity = null;
}

function triggerActivityPrint(activity) {
  if (!activity) return;
  window.print();
}

viewerPrintBtn.addEventListener("click", () => {
  triggerActivityPrint(currentViewerActivity);
});

viewerCloseBtn.addEventListener("click", closeActivityViewer);

viewerModalEl.addEventListener("click", event => {
  if (event.target === viewerModalEl) {
    closeActivityViewer();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && viewerModalEl.classList.contains("open")) {
    closeActivityViewer();
  }
});

/* RENDERIZAR OS CARDS (ATÉ 12 CARDS, 4 POR FILA) */
function renderCards() {
  cardsGridEl.innerHTML = "";

  GRID_ACTIVITIES.forEach(item => {
    const card = document.createElement("article");
    card.className = "activity-card";

    const hasMainPhoto = Boolean(item.mainPhoto && item.mainPhoto.trim());
    const heroMediaHtml = hasMainPhoto
      ? `<img src="${escapeHtmlAttr(item.mainPhoto.trim())}" alt="${escapeHtmlAttr(item.title)}" class="card-hero-img" loading="lazy">`
      : `<span class="card-hero-placeholder">📷 Foto da Atividade</span>`;

    const miniSlots = Array.from({ length: 4 }, (_, idx) => {
      const photoUrl = (item.miniPhotos && item.miniPhotos[idx]) ? item.miniPhotos[idx].trim() : "";
      if (photoUrl) {
        return `<div class="mini-photo-slot has-img"><img src="${escapeHtmlAttr(photoUrl)}" alt="Foto ${idx + 1} - ${escapeHtmlAttr(item.title)}" loading="lazy"></div>`;
      }
      return `<div class="mini-photo-slot">Foto ${idx + 1}</div>`;
    }).join("");

    const accessControl = item.accessUrl
      ? `<a href="${escapeHtmlAttr(item.accessUrl)}" target="_blank" rel="noopener noreferrer" class="btn-action primary">Acessar</a>`
      : `<button type="button" class="btn-action primary" disabled title="Configure accessUrl para habilitar">Acessar</button>`;

    card.innerHTML = `
      <div class="card-hero-photo">
        <span class="card-date-badge">📅 ${item.date || "--/--/2026"}</span>
        <span class="card-tag-badge">${item.tag || "ATIVIDADE"}</span>
        ${heroMediaHtml}
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3>${item.title}</h3>
          <div class="card-meta-line">Data: ${item.date || "--/--/2026"}</div>
          <p class="card-summary">${item.summary || ""}</p>
        </div>

        <div class="mini-photos-section">
          <div class="mini-photos-header">GALERIA DE FOTOS</div>
          <div class="mini-photos-grid">
            ${miniSlots}
          </div>
        </div>

        <div class="card-actions">
          ${accessControl}
          <button type="button" class="btn-action btn-open-viewer" data-id="${item.id}">Visualizar</button>
        </div>
      </div>
    `;

    cardsGridEl.appendChild(card);
  });

  cardsGridEl.querySelectorAll(".btn-open-viewer").forEach(btn => {
    btn.addEventListener("click", () => {
      const found = GRID_ACTIVITIES.find(a => a.id === Number(btn.dataset.id));
      if (found) openActivityViewer(found);
    });
  });
}

/* RENDERIZAR LISTA DE TÍTULOS COM BUSCA */
function renderTitleList(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("pt-BR");
  const matches = ACTIVITIES_CATALOG.filter(item =>
    item.title.toLocaleLowerCase("pt-BR").includes(query)
  );

  titleListEl.innerHTML = "";

  if (matches.length === 0) {
    titleListEl.innerHTML = `<li class="empty-list">Nenhuma atividade encontrada para "${escapeHtmlAttr(filterText)}".</li>`;
    notifyParentHeight();
    return;
  }

  matches.forEach(item => {
    const li = document.createElement("li");
    li.className = "title-list-item";

    const accessBtn = item.accessUrl
      ? `<a href="${escapeHtmlAttr(item.accessUrl)}" target="_blank" rel="noopener noreferrer" class="mini-btn">Acessar</a>`
      : "";

    li.innerHTML = `
      <div class="item-info">
        <span class="item-title">${item.title}</span>
        <span class="item-sub">📅 ${item.date || "--/--/2026"} • ${item.tag || "Atividade"}</span>
      </div>
      <div class="item-btns">
        ${accessBtn}
        <button type="button" class="mini-btn list-view-btn" data-id="${item.id}">Visualizar</button>
      </div>
    `;

    titleListEl.appendChild(li);
  });

  titleListEl.querySelectorAll(".list-view-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const found = ACTIVITIES_CATALOG.find(a => a.id === Number(btn.dataset.id));
      if (found) openActivityViewer(found);
    });
  });

  notifyParentHeight();
}

searchInputEl.addEventListener("input", e => {
  renderTitleList(e.target.value);
});

/* COMUNICAÇÃO COM O INDEX.HTML PARA AJUSTAR ALTURA DO IFRAME */
function notifyParentHeight() {
  if (window.parent && window.parent !== window) {
    const height = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );
    window.parent.postMessage({
      type: "gaf-embedded-report-height",
      height: height
    }, "*");
  }
}

renderCards();
renderTitleList("");

window.addEventListener("load", () => {
  notifyParentHeight();
  setTimeout(notifyParentHeight, 300);
});
window.addEventListener("resize", notifyParentHeight);
