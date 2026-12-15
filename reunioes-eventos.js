/* =====================================================================
   CONFIGURAÇÃO DE REUNIÕES E EVENTOS (1 CARD LARGO POR LINHA)
   - mainPhoto: URL da foto principal (lado esquerdo do card)
   - galleryPhotos: array ilimitado de URLs de fotos (exibidas na galeria
     ao lado direito do card e completas no modal Visualizar)
   - date / tag / title / location / team / summary / details
   - externalNews: { title, sourceName, url }
   - accessUrl: link direto do botão "Acessar"
===================================================================== */
const EVENTS_CATALOG = [
  {
    id: 1,
    tag: "AGRO SOCIAL",
    title: "Agro Social – Comunidade Quilombola",
    date: "09/05/2026",
    location: "Comunidade Quilombola – Campo Grande/MS",
    team: "Equipe GAF / SEMADES e Parceiros",
    mainPhoto: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/05/WhatsApp-Image-2026-05-30-at-14.27.36-1024x682.jpeg",
    galleryPhotos: [
      "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/05/WhatsApp-Image-2026-05-30-at-14.14.08-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/05/WhatsApp-Image-2026-05-30-at-14.27.36-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/05/WhatsApp-Image-2026-05-30-at-14.14.08-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/05/WhatsApp-Image-2026-05-30-at-14.27.36-1-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/05/WhatsApp-Image-2026-05-30-at-14.15.44-1-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/05/WhatsApp-Image-2026-05-30-at-14.17.36-1024x682.jpeg"
    ],
    summary: "Atendimento itinerante na Comunidade Quilombola com orientações técnicas, cadastro da agricultura familiar, regularização e fomento produtivo.",
    details: "Ação integrada do programa Agro Social realizada na Comunidade Quilombola levando serviços da Gerência de Agricultura Familiar (GAF/SEMADES) diretamente aos produtores locais, com atualização de cadastros, levantamento de demandas da Patrulha Agrícola Mecanizada e orientações de acesso a políticas públicas.",
    externalNews: {
      title: "Agro Social leva atendimento técnico e cidadania à Comunidade Quilombola",
      sourceName: "Portal Institucional / SEMADES",
      url: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/agro-social-leva-servicos-gratuitos-a-comunidade-quilombola/"
    },
    accessUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/agro-social-leva-servicos-gratuitos-a-comunidade-quilombola/"
  },
  {
    id: 2,
    tag: "AGRO SOCIAL",
    title: "Agro Social – Distrito de Rochedinho",
    date: "29/08/2026",
    location: "Distrito de Rochedinho – Campo Grande/MS",
    team: "Equipe GAF / Patrulha Agrícola / SEMADES",
    mainPhoto: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/08/IMG_0148-1536x1021.jpeg",
    galleryPhotos: [
      "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/08/IMG_0148-1536x1021.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/08/image-19-1024x681.png", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/08/image-7-1024x681.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/08/image-8-1024x681.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/08/image-17-1024x768.png", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/08/image-18-1024x681.png"
    ],
    summary: "Encontro com produtores rurais de Rochedinho para atendimento técnico, inscrição no PAA, emissão de documentos e planejamento de mecanização.",
    details: "Edição do Agro Social no Distrito de Rochedinho reunindo agricultores familiares da região para atendimento presencial, triagem de pedidos de gradeação, orientações sobre o Programa de Aquisição de Alimentos (PAA) e comercialização em feiras.",
    externalNews: {
      title: "Produtores de Rochedinho recebem serviços do Agro Social",
      sourceName: "Portal Institucional / SEMADES",
      url: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/acao-agro-social-leva-servicos-e-apoio-ao-campo/"
    },
    accessUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/acao-agro-social-leva-servicos-e-apoio-ao-campo/"
  },
  {
    id: 3,
    tag: "AGRO SOCIAL",
    title: "Agro Social – Comunidade Três Corações",
    date: "11/04/2026",
    location: "Comunidade Três Corações – Campo Grande/MS",
    team: "Equipe GAF / SEMADES",
    mainPhoto: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/04/WhatsApp-Image-2026-04-11-at-13.34.34.jpeg",
    galleryPhotos: [
      "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/04/WhatsApp-Image-2026-04-11-at-13.34.35-2-1024x768.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/04/WhatsApp-Image-2026-04-11-at-13.34.34.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/04/WhatsApp-Image-2026-04-11-at-13.34.35-2-1024x768.jpeg", "", "", ""
    ],
    summary: "Mobilização comunitária na região Três Corações com escuta de demandas, assistência técnica e fortalecimento da produção rural.",
    details: "Reunião e atendimento itinerante do Agro Social na Comunidade Três Corações, promovendo aproximação entre a equipe técnica da SEMADES e os agricultores familiares para mapeamento produtivo, apoio à infraestrutura rural e inclusão em programas municipais.",
    externalNews: {
      title: "Agro Social fortalece agricultura familiar na região Três Corações",
      sourceName: "Portal Institucional / SEMADES",
      url: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/familias-do-tres-coracoes-recebem-atendimentos-sem-sair-da-comunidade/"
    },
    accessUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/familias-do-tres-coracoes-recebem-atendimentos-sem-sair-da-comunidade/"
  },
  {
    id: 4,
    tag: "AGRICULTURA FAMILIAR",
    title: "AgroIntegra CG conecta produtor à merenda escolar e movimenta economia",
    date: "24/10/2025",
    location: "Campo Grande/MS – Sede da FAMASUL",
    team: "GAF / SEMADES / SENAR-MS / FAMASUL / Sindicato Rural de Campo Grande",
    mainPhoto: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/10/WhatsApp-Image-2025-10-24-at-18.31.55.jpeg",
    galleryPhotos: ["https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/10/WhatsApp-Image-2025-10-24-at-18.31.55.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/10/WhatsApp-Image-2025-10-24-at-18.32.18-1-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/10/WhatsApp-Image-2025-10-24-at-18.32.08-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/10/WhatsApp-Image-2025-10-24-at-18.31.53-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/10/WhatsApp-Image-2025-10-24-at-19.20.37-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/10/WhatsApp-Image-2025-10-24-at-18.31.53-2-1-1024x682.jpeg"],
    summary: "Lançamento do programa AgroIntegra CG, iniciativa que busca fortalecer a agricultura familiar e conectar produtores rurais e hortas urbanas ao mercado institucional, especialmente ao fornecimento de alimentos para a merenda escolar da Rede Municipal de Ensino. A meta inicial é beneficiar 240 participantes, sendo 170 produtores rurais e 70 hortas urbanas.",
    details: "O programa AgroIntegra CG – Conectando o Campo à Alimentação Escolar foi lançado em Campo Grande por meio de uma parceria entre a Prefeitura Municipal, a Federação da Agricultura e Pecuária de Mato Grosso do Sul (FAMASUL), o Serviço Nacional de Aprendizagem Rural (SENAR-MS) e o Sindicato Rural de Campo Grande. A iniciativa tem como objetivo fortalecer a agricultura familiar por meio de assistência técnica, qualificação profissional, regularização documental e apoio à comercialização. O programa prepara os produtores para acessar o mercado formal e fornecer diretamente ao município por meio do Programa Nacional de Alimentação Escolar (PNAE), permitindo que alimentos frescos e produzidos localmente cheguem às escolas da Rede Municipal de Ensino. A meta inicial é atender 240 participantes, entre 170 produtores rurais e 70 hortas urbanas. Durante o lançamento, também foi destacado que a Prefeitura investe quase R$ 10 milhões por ano na compra direta da produção local e já havia iniciado a capacitação de 100 produtores, com a perspectiva de ampliar o número de fornecedores. A iniciativa busca gerar renda no campo, movimentar a economia local, ampliar as oportunidades de comercialização e contribuir para a qualidade da alimentação escolar.",
    externalNews: {
        title: "AgroIntegra CG conecta produtor à merenda escolar e movimenta economia",
        sourceName: "Prefeitura de Campo Grande – CGNotícias",
        url: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/agrointegra-cg-conecta-produtor-a-merenda-escolar-e-movimenta-economia/"
    },
    accessUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/agrointegra-cg-conecta-produtor-a-merenda-escolar-e-movimenta-economia/"
}
];

const cardsListEl = document.getElementById("eventsCardsList");
const titleListEl = document.getElementById("eventsTitleList");
const countBadgeEl = document.getElementById("eventsCountBadge");
const searchInputEl = document.getElementById("eventSearchInput");

/* VISUALIZADOR MODAL */
const viewerModalEl = document.getElementById("eventViewerModal");
const viewerBadgeEl = document.getElementById("viewerEventBadge");
const viewerTitleEl = document.getElementById("viewerEventTitle");
const viewerSubtitleEl = document.getElementById("viewerEventSubtitle");
const viewerDateEl = document.getElementById("viewerDate");
const viewerLocationEl = document.getElementById("viewerLocation");
const viewerTeamEl = document.getElementById("viewerTeam");
const viewerDetailsEl = document.getElementById("viewerDetails");
const viewerNewsBannerEl = document.getElementById("viewerNewsBanner");
const viewerNewsTextEl = document.getElementById("viewerNewsText");
const viewerNewsLinkEl = document.getElementById("viewerNewsLink");
const viewerTopNewsLinkEl = document.getElementById("viewerTopNewsLink");
const viewerGalleryGridEl = document.getElementById("viewerGalleryGrid");
const viewerPhotoCountEl = document.getElementById("viewerPhotoCount");
const viewerDownloadBtn = document.getElementById("viewerDownloadBtn");
const viewerCloseBtn = document.getElementById("viewerCloseBtn");

let currentViewerEvent = null;

function escapeHtmlAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function slugifyFileName(text) {
  return String(text || "reuniao-evento")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "reuniao-evento";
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

/* RENDERIZAR OS CARDS LARGOS (1 POR LINHA COM GALERIA LATERAL) */
function renderEventCards(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("pt-BR");
  const filtered = EVENTS_CATALOG.filter(item => {
    if (!query) return true;
    const haystack = `${item.title} ${item.tag} ${item.location} ${item.summary}`.toLocaleLowerCase("pt-BR");
    return haystack.includes(query);
  });

  cardsListEl.innerHTML = "";

  if (filtered.length === 0) {
    cardsListEl.innerHTML = `<div class="empty-list">Nenhuma reunião ou evento encontrado para "${escapeHtmlAttr(filterText)}".</div>`;
    notifyParentHeight();
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "event-wide-card";

    const hasMainPhoto = Boolean(item.mainPhoto && item.mainPhoto.trim());
    const heroMediaHtml = hasMainPhoto
      ? `<img src="${escapeHtmlAttr(item.mainPhoto.trim())}" alt="${escapeHtmlAttr(item.title)}" class="event-hero-img" referrerpolicy="no-referrer" loading="lazy">`
      : `<span class="event-hero-placeholder">📷 Foto do Evento</span>`;

    // Galeria lateral: exibe todas as fotos cadastradas (suporta mais de 4 fotos)
    const rawGallery = Array.isArray(item.galleryPhotos) ? item.galleryPhotos : [];
    const filledPhotos = rawGallery.map(p => (p || "").trim()).filter(Boolean);
    const totalCountLabel = filledPhotos.length > 0
      ? `${filledPhotos.length} foto${filledPhotos.length > 1 ? "s" : ""}`
      : `${Math.max(rawGallery.length, 6)} espaços`;

    let sideSlotsHtml = "";
    if (filledPhotos.length > 0) {
      sideSlotsHtml = filledPhotos.map((photoUrl, idx) => `
        <div class="side-photo-slot btn-open-viewer" data-id="${item.id}" title="Clique para ampliar foto ${idx + 1}">
          <img src="${escapeHtmlAttr(photoUrl)}" alt="Foto ${idx + 1} - ${escapeHtmlAttr(item.title)}" referrerpolicy="no-referrer" loading="lazy">
        </div>
      `).join("");
    } else {
      const slotCount = Math.max(rawGallery.length, 6);
      sideSlotsHtml = Array.from({ length: slotCount }, (_, idx) => `
        <div class="side-photo-slot btn-open-viewer" data-id="${item.id}">Foto ${idx + 1}</div>
      `).join("");
    }

    const accessControl = item.accessUrl && item.accessUrl.trim()
      ? `<a href="${escapeHtmlAttr(item.accessUrl.trim())}" target="_blank" rel="noopener noreferrer" class="btn-action primary">Acessar</a>`
      : `<button type="button" class="btn-action primary" disabled title="Configure accessUrl para habilitar">Acessar</button>`;

    card.innerHTML = `
      <!-- Coluna 1: Foto Principal + Data + Tag -->
      <div class="event-hero-col">
        <span class="event-date-badge">📅 ${escapeHtmlAttr(item.date || "--/--/2026")}</span>
        <span class="event-tag-badge">${escapeHtmlAttr(item.tag || "EVENTO")}</span>
        ${heroMediaHtml}
      </div>

      <!-- Coluna 2: Título, Texto e Botões -->
      <div class="event-content-col">
        <div>
          <h2 class="event-title">${escapeHtmlAttr(item.title)}</h2>
          <div class="event-meta-line">
            <span>📍 ${escapeHtmlAttr(item.location || "Campo Grande/MS")}</span>
            <span>👥 ${escapeHtmlAttr(item.team || "GAF / SEMADES")}</span>
          </div>
          <p class="event-description">${escapeHtmlAttr(item.summary || item.details || "")}</p>
        </div>

        <div class="event-actions">
          ${accessControl}
          <button type="button" class="btn-action btn-open-viewer" data-id="${item.id}">Visualizar</button>
        </div>
      </div>

      <!-- Coluna 3: Galeria de Fotos ao Lado -->
      <aside class="event-gallery-col" aria-label="Galeria de fotos do evento">
        <div class="gallery-col-header">
          <span>Galeria do Evento</span>
          <span class="gallery-count-badge">${totalCountLabel}</span>
        </div>
        <div class="side-photos-grid">
          ${sideSlotsHtml}
        </div>
      </aside>
    `;

    cardsListEl.appendChild(card);
  });

  cardsListEl.querySelectorAll(".btn-open-viewer").forEach(el => {
    el.addEventListener("click", () => {
      const found = EVENTS_CATALOG.find(ev => ev.id === Number(el.dataset.id));
      if (found) openEventViewer(found);
    });
  });

  notifyParentHeight();
}

/* RENDERIZAR ÍNDICE RÁPIDO INFERIOR */
function renderTitleList(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("pt-BR");
  const matches = EVENTS_CATALOG.filter(item => {
    if (!query) return true;
    const haystack = `${item.title} ${item.tag} ${item.location}`.toLocaleLowerCase("pt-BR");
    return haystack.includes(query);
  });

  countBadgeEl.textContent = `${matches.length} registro${matches.length === 1 ? "" : "s"}`;
  titleListEl.innerHTML = "";

  if (matches.length === 0) {
    titleListEl.innerHTML = `<li class="empty-list">Nenhum registro encontrado.</li>`;
    return;
  }

  matches.forEach(item => {
    const li = document.createElement("li");
    li.className = "title-list-item";

    const accessBtn = item.accessUrl && item.accessUrl.trim()
      ? `<a href="${escapeHtmlAttr(item.accessUrl.trim())}" target="_blank" rel="noopener noreferrer" class="mini-btn">Acessar</a>`
      : "";

    li.innerHTML = `
      <div class="item-info">
        <span class="item-title">${escapeHtmlAttr(item.title)}</span>
        <span class="item-sub">📅 ${escapeHtmlAttr(item.date || "--/--/2026")} • ${escapeHtmlAttr(item.tag || "Evento")} • 📍 ${escapeHtmlAttr(item.location || "")}</span>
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
      const found = EVENTS_CATALOG.find(ev => ev.id === Number(btn.dataset.id));
      if (found) openEventViewer(found);
    });
  });
}

/* ABRIR MODAL VISUALIZADOR */
function openEventViewer(eventItem) {
  if (!eventItem || !viewerModalEl) return;
  currentViewerEvent = eventItem;

  viewerBadgeEl.textContent = eventItem.tag || "EVENTO";
  viewerTitleEl.textContent = eventItem.title;
  viewerSubtitleEl.textContent = `📅 ${eventItem.date || "--/--/2026"} • 📍 ${eventItem.location || "Campo Grande/MS"}`;
  viewerDateEl.textContent = eventItem.date || "--/--/2026";
  viewerLocationEl.textContent = eventItem.location || "Não informado";
  viewerTeamEl.textContent = eventItem.team || "GAF / SEMADES";
  viewerDetailsEl.textContent = eventItem.details || eventItem.summary || "Sem descrição detalhada cadastrada.";

  const newsUrl = eventItem.externalNews?.url?.trim() || "";
  const newsTitle = eventItem.externalNews?.title?.trim() || "";
  const newsSource = eventItem.externalNews?.sourceName?.trim() || "Portal Institucional";

  if (newsUrl) {
    viewerNewsBannerEl.hidden = false;
    viewerNewsTextEl.textContent = `${newsSource}${newsTitle ? ` — "${newsTitle}"` : ""}`;
    viewerNewsLinkEl.href = newsUrl;
    viewerTopNewsLinkEl.href = newsUrl;
    viewerTopNewsLinkEl.hidden = false;
  } else {
    viewerNewsBannerEl.hidden = true;
    viewerTopNewsLinkEl.hidden = true;
  }

  // Reunir foto principal + todas as fotos da galeria lateral
  const allPhotos = [];
  if (eventItem.mainPhoto && eventItem.mainPhoto.trim()) {
    allPhotos.push({ src: eventItem.mainPhoto.trim(), alt: `Foto principal - ${eventItem.title}` });
  }
  (eventItem.galleryPhotos || []).forEach((p, idx) => {
    if (p && p.trim()) {
      allPhotos.push({ src: p.trim(), alt: `Foto ${idx + 1} - ${eventItem.title}` });
    }
  });

  viewerPhotoCountEl.textContent = `${allPhotos.length} foto${allPhotos.length === 1 ? "" : "s"}`;
  viewerGalleryGridEl.innerHTML = "";

  if (allPhotos.length === 0) {
    for (let i = 0; i < 6; i++) {
      const box = document.createElement("div");
      box.className = "viewer-gallery-thumb";
      box.textContent = `Foto ${i + 1}`;
      viewerGalleryGridEl.appendChild(box);
    }
  } else {
    allPhotos.forEach(ph => {
      const box = document.createElement("div");
      box.className = "viewer-gallery-thumb";
      box.innerHTML = `<img src="${escapeHtmlAttr(ph.src)}" alt="${escapeHtmlAttr(ph.alt)}" referrerpolicy="no-referrer" loading="lazy">`;
      viewerGalleryGridEl.appendChild(box);
    });
  }

  positionViewerInViewport();
  viewerModalEl.classList.add("open");
  viewerModalEl.scrollTop = 0;
}

function closeEventViewer() {
  if (!viewerModalEl) return;
  viewerModalEl.classList.remove("open");
  currentViewerEvent = null;
}
/* IMPRIMIR EVENTO */
function triggerEventDownload(eventItem) {
  if (!eventItem) return;
  window.print();
}


viewerDownloadBtn.addEventListener("click", () => triggerEventDownload(currentViewerEvent));
viewerCloseBtn.addEventListener("click", closeEventViewer);
viewerModalEl.addEventListener("click", e => {
  if (e.target === viewerModalEl) closeEventViewer();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && viewerModalEl.classList.contains("open")) closeEventViewer();
});

searchInputEl.addEventListener("input", e => {
  renderEventCards(e.target.value);
  renderTitleList(e.target.value);
});

/* AJUSTE AUTOMÁTICO DE ALTURA QUANDO EMBUTIDO EM IFRAME NO INDEX */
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

renderEventCards("");
renderTitleList("");

window.addEventListener("load", () => {
  notifyParentHeight();
  setTimeout(notifyParentHeight, 300);
});
window.addEventListener("resize", notifyParentHeight);
