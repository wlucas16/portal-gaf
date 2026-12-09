/* =====================================================================
   CONFIGURAÇÃO DE ATIVIDADES (ATÉ 12 CARDS, 4 POR FILA)
   Todas as fotos são inseridas por link / URL:
   - mainPhoto: link/URL da foto principal do card
   - miniPhotos: array de até 4 links/URLs de fotos menores
   - date: data da atividade (ex: "04/12/2026")
   - location / team: local e equipe responsável
   - details: informações relevantes exibidas na janela menor de visualização
   - externalNews: { title, sourceName, url } quando publicada em outra fonte
   - accessUrl / fileUrl / downloadName: para acessar ou baixar documento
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
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-01-anhanduizinho.txt"
  },
  {
    id: 2,
    tag: "PAA",
    title: "Organização de Rotas e Conferência de Entregas – PAA",
    date: "02/12/2026",
    location: "Base Operacional GAF / SEMADES",
    team: "Logística e Gestão PAA",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Consolidação de planilhas, cronograma de entregas e acompanhamento de agricultores.",
    details: "Revisão do cronograma de entregas do Programa de Aquisição de Alimentos, conferência de quantidades por produtor e organização das rotas de abastecimento das unidades socioassistenciais.",
    externalNews: {
      title: "",
      sourceName: "",
      url: ""
    },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-02-rotas-paa.txt"
  },
  {
    id: 3,
    tag: "FEIRAS",
    title: "Acompanhamento de Feiras Livres – Mapeamento e Visitas",
    date: "28/11/2026",
    location: "Feiras Livres – Campo Grande/MS",
    team: "Equipe de Feiras e Mercados",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Registro de visitas, organização de espaços e apoio aos feirantes locais.",
    details: "Acompanhamento de campo nas feiras livres com atualização de registros, verificação da estrutura das barracas e coleta de informações para o painel integrado.",
    externalNews: {
      title: "Feiras livres fortalecem renda de produtores locais",
      sourceName: "Fonte Externa / Notícia",
      url: ""
    },
    accessUrl: "./relatorio-feiras-livres.html",
    fileUrl: "./relatorio-feiras-livres.html",
    downloadName: "relatorio-feiras-livres.html"
  },
  {
    id: 4,
    tag: "PATRULHA",
    title: "Planejamento de Gradeação – Serviços de Trator",
    date: "24/11/2026",
    location: "Zonas Rurais – Campo Grande/MS",
    team: "Operadores e Coordenação GAF",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Programação de horas-máquina, horímetro e atendimentos aos produtores.",
    details: "Alinhamento da escala de serviços de gradeação com operadores, validação de horímetros e priorização de atendimentos conforme ordem e viabilidade técnica.",
    externalNews: {
      title: "",
      sourceName: "",
      url: ""
    },
    accessUrl: "./relatorio-gradeacao-trator.html",
    fileUrl: "./relatorio-gradeacao-trator.html",
    downloadName: "relatorio-gradeacao-trator.html"
  },
  {
    id: 5,
    tag: "ATIVIDADE 05",
    title: "Atividade 05 – Em branco / Editar",
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto por link, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, links de fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-05.txt"
  },
  {
    id: 6,
    tag: "ATIVIDADE 06",
    title: "Atividade 06 – Em branco / Editar",
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto por link, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, links de fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-06.txt"
  },
  {
    id: 7,
    tag: "ATIVIDADE 07",
    title: "Atividade 07 – Em branco / Editar",
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto por link, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, links de fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-07.txt"
  },
  {
    id: 8,
    tag: "ATIVIDADE 08",
    title: "Atividade 08 – Em branco / Editar",
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto por link, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, links de fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-08.txt"
  },
  {
    id: 9,
    tag: "ATIVIDADE 09",
    title: "Atividade 09 – Em branco / Editar",
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto por link, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, links de fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-09.txt"
  },
  {
    id: 10,
    tag: "ATIVIDADE 10",
    title: "Atividade 10 – Em branco / Editar",
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto por link, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, links de fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-10.txt"
  },
  {
    id: 11,
    tag: "ATIVIDADE 11",
    title: "Atividade 11 – Em branco / Editar",
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto por link, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, links de fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-11.txt"
  },
  {
    id: 12,
    tag: "ATIVIDADE 12",
    title: "Atividade 12 – Em branco / Editar",
    date: "--/--/2026",
    location: "A definir",
    team: "GAF / SEMADES",
    mainPhoto: "",
    miniPhotos: ["", "", "", ""],
    summary: "Espaço reservado para adicionar foto por link, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, links de fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    fileUrl: "",
    downloadName: "atividade-12.txt"
  }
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
const viewerDownloadBtn = document.getElementById("viewerDownloadBtn");
const viewerCloseBtn = document.getElementById("viewerCloseBtn");

/* MODAL MENOR PARA INSERIR / EDITAR URL DE FOTO */
const photoUrlModalEl = document.getElementById("photoUrlModal");
const photoUrlModalTitleEl = document.getElementById("photoUrlModalTitle");
const photoUrlModalSubtitleEl = document.getElementById("photoUrlModalSubtitle");
const photoUrlInputEl = document.getElementById("photoUrlInput");
const photoUrlSaveBtn = document.getElementById("photoUrlSaveBtn");
const photoUrlClearBtn = document.getElementById("photoUrlClearBtn");
const photoUrlCloseBtn = document.getElementById("photoUrlCloseBtn");

let currentViewerActivity = null;
let urlEditTarget = null; // { activityId, slot } ("main" ou 0..3)

function escapeCssUrl(url) {
  return String(url || "").replace(/"/g, "%22");
}

function positionModalInViewport(modalElement) {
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
  modalElement.style.setProperty("--viewer-offset-y", `${Math.round(offsetTop)}px`);
}

function openPhotoUrlModal(activityId, slot) {
  const act = ACTIVITIES_CATALOG.find(item => item.id === activityId);
  if (!act) return;

  urlEditTarget = { activityId, slot };
  const currentUrl = slot === "main"
    ? (act.mainPhoto || "")
    : ((act.miniPhotos && act.miniPhotos[slot]) || "");

  photoUrlModalTitleEl.textContent = slot === "main"
    ? "Link da Foto Principal"
    : `Link da Foto Menor #${slot + 1}`;
  photoUrlModalSubtitleEl.textContent = act.title;
  photoUrlInputEl.value = currentUrl;

  positionModalInViewport(photoUrlModalEl);
  photoUrlModalEl.classList.add("open");
  photoUrlModalEl.scrollTop = 0;
  photoUrlInputEl.focus();
}

function closePhotoUrlModal() {
  photoUrlModalEl.classList.remove("open");
  photoUrlInputEl.value = "";
  urlEditTarget = null;
}

photoUrlSaveBtn.addEventListener("click", () => {
  if (!urlEditTarget) return;
  const act = ACTIVITIES_CATALOG.find(item => item.id === urlEditTarget.activityId);
  if (!act) return;

  const newUrl = photoUrlInputEl.value.trim();
  if (urlEditTarget.slot === "main") {
    act.mainPhoto = newUrl;
  } else {
    if (!Array.isArray(act.miniPhotos)) act.miniPhotos = ["", "", "", ""];
    act.miniPhotos[urlEditTarget.slot] = newUrl;
  }

  closePhotoUrlModal();
  renderCards();
  notifyParentHeight();
});

photoUrlClearBtn.addEventListener("click", () => {
  photoUrlInputEl.value = "";
  photoUrlInputEl.focus();
});

photoUrlCloseBtn.addEventListener("click", closePhotoUrlModal);
photoUrlModalEl.addEventListener("click", event => {
  if (event.target === photoUrlModalEl) closePhotoUrlModal();
});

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
    photosToShow.push({ url: activity.mainPhoto.trim(), label: "Foto principal" });
  }
  (activity.miniPhotos || []).forEach((p, idx) => {
    if (p && p.trim()) {
      photosToShow.push({ url: p.trim(), label: `Foto ${idx + 1}` });
    }
  });

  if (photosToShow.length === 0) {
    for (let i = 0; i < 4; i++) {
      const box = document.createElement("div");
      box.className = "viewer-gallery-thumb";
      box.textContent = `Link Foto ${i + 1}`;
      viewerGalleryGridEl.appendChild(box);
    }
  } else {
    photosToShow.forEach(ph => {
      const box = document.createElement("div");
      box.className = "viewer-gallery-thumb";
      box.style.backgroundImage = `url("${escapeCssUrl(ph.url)}")`;
      box.title = ph.label;
      viewerGalleryGridEl.appendChild(box);
    });
  }

  positionModalInViewport(viewerModalEl);
  viewerModalEl.classList.add("open");
  viewerModalEl.scrollTop = 0;
}

function closeActivityViewer() {
  if (!viewerModalEl) return;
  viewerModalEl.classList.remove("open");
  currentViewerActivity = null;
}

function triggerActivityDownload(activity) {
  if (!activity) return;

  if (activity.fileUrl) {
    const link = document.createElement("a");
    link.href = activity.fileUrl;
    link.download = activity.downloadName || activity.fileUrl.split("/").pop() || "atividade.html";
    document.body.appendChild(link);
    link.click();
    link.remove();
    return;
  }

  const newsInfo = activity.externalNews && activity.externalNews.url
    ? `\nNotícia em outra fonte: ${activity.externalNews.title || ""} (${activity.externalNews.url})\n`
    : "";

  const textContent = [
    `TÍTULO: ${activity.title}`,
    `DATA: ${activity.date || ""}`,
    `LOCAL: ${activity.location || ""}`,
    `EQUIPE: ${activity.team || ""}`,
    newsInfo,
    `DESCRIÇÃO / INFORMAÇÕES:\n${activity.details || activity.summary || ""}`
  ].join("\n");

  const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = activity.downloadName || "atividade.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

viewerDownloadBtn.addEventListener("click", () => {
  triggerActivityDownload(currentViewerActivity);
});

viewerCloseBtn.addEventListener("click", closeActivityViewer);

viewerModalEl.addEventListener("click", event => {
  if (event.target === viewerModalEl) {
    closeActivityViewer();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (photoUrlModalEl.classList.contains("open")) {
      closePhotoUrlModal();
    } else if (viewerModalEl.classList.contains("open")) {
      closeActivityViewer();
    }
  }
});

/* RENDERIZAR OS CARDS (ATÉ 12 CARDS, 4 POR FILA) */
function renderCards() {
  cardsGridEl.innerHTML = "";

  GRID_ACTIVITIES.forEach(item => {
    const card = document.createElement("article");
    card.className = "activity-card";

    const hasMainPhoto = Boolean(item.mainPhoto && item.mainPhoto.trim());
    const heroStyle = hasMainPhoto
      ? ` style="background-image: url(&quot;${escapeCssUrl(item.mainPhoto.trim())}&quot;); cursor: pointer;"`
      : ` style="cursor: pointer;"`;
    const heroClass = hasMainPhoto ? "card-hero-photo" : "card-hero-photo no-photo";

    const miniSlots = Array.from({ length: 4 }, (_, idx) => {
      const photoUrl = (item.miniPhotos && item.miniPhotos[idx]) ? item.miniPhotos[idx].trim() : "";
      if (photoUrl) {
        return `<button type="button" class="mini-photo-slot has-img" data-act-id="${item.id}" data-slot="${idx}" style="background-image: url(&quot;${escapeCssUrl(photoUrl)}&quot;);" title="Alterar link da foto ${idx + 1}"></button>`;
      }
      return `<button type="button" class="mini-photo-slot" data-act-id="${item.id}" data-slot="${idx}" title="Inserir link da foto ${idx + 1}">+ Link</button>`;
    }).join("");

    const accessControl = item.accessUrl
      ? `<a href="${item.accessUrl}" target="_blank" rel="noopener noreferrer" class="btn-action primary">Acessar</a>`
      : `<button type="button" class="btn-action primary" disabled title="Configure accessUrl para habilitar">Acessar</button>`;

    card.innerHTML = `
      <div class="${heroClass}"${heroStyle} data-main-url="${item.id}" title="Clique para inserir/alterar o link da foto principal">
        <span class="card-date-badge">📅 ${item.date || "--/--/2026"}</span>
        <span class="card-tag-badge">${item.tag || "ATIVIDADE"}</span>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3>${item.title}</h3>
          <div class="card-meta-line">Data: ${item.date || "--/--/2026"}</div>
          <p class="card-summary">${item.summary || ""}</p>
        </div>

        <div class="mini-photos-section">
          <div class="mini-photos-header">
            <span>GALERIA (POR LINK)</span>
            <button type="button" class="btn-link-mini" data-main-url="${item.id}">🔗 Link capa</button>
          </div>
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

  cardsGridEl.querySelectorAll("[data-main-url]").forEach(el => {
    el.addEventListener("click", event => {
      if (event.target.closest(".card-date-badge") || event.target.closest(".card-tag-badge")) {
        return;
      }
      openPhotoUrlModal(Number(el.dataset.mainUrl), "main");
    });
  });

  cardsGridEl.querySelectorAll(".mini-photo-slot").forEach(slotBtn => {
    slotBtn.addEventListener("click", () => {
      openPhotoUrlModal(Number(slotBtn.dataset.actId), Number(slotBtn.dataset.slot));
    });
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
    titleListEl.innerHTML = `<li class="empty-list">Nenhuma atividade encontrada para "${filterText}".</li>`;
    notifyParentHeight();
    return;
  }

  matches.forEach(item => {
    const li = document.createElement("li");
    li.className = "title-list-item";

    const accessBtn = item.accessUrl
      ? `<a href="${item.accessUrl}" target="_blank" rel="noopener noreferrer" class="mini-btn">Acessar</a>`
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
