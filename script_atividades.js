/* =====================================================================
   CONFIGURAÇÃO DE ATIVIDADES (ATÉ 12 CARDS, 4 POR FILA)
   As fotos são inseridas diretamente via <img src="...">:
   - mainPhoto: URL/caminho da foto principal do card
   - miniPhotos: array de até 4 URLs/caminhos de fotos menores
   - date: data da atividade (ex: "04/12/2026")
   - location / team: local e equipe responsável
   - details: informações relevantes exibidas na janela menor e no download
   - externalNews: { title, sourceName, url } quando publicada em outra fonte
   - accessUrl / downloadName: link de acesso e nome do arquivo ao baixar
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
    downloadName: "atividade-01-anhanduizinho.pdf"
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
    downloadName: "atividade-02-rotas-paa.pdf"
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
    downloadName: "atividade-03-feiras-livres.pdf"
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
    downloadName: "atividade-04-gradeacao-trator.pdf"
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
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    downloadName: "atividade-05.pdf"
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
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    downloadName: "atividade-06.pdf"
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
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    downloadName: "atividade-07.pdf"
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
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    downloadName: "atividade-08.pdf"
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
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    downloadName: "atividade-09.pdf"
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
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    downloadName: "atividade-10.pdf"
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
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    downloadName: "atividade-11.pdf"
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
    summary: "Espaço reservado para adicionar foto, data, fotos menores e detalhes.",
    details: "Atividade reservada para inclusão posterior de informações, fotos e link de notícia externa.",
    externalNews: { title: "", sourceName: "", url: "" },
    accessUrl: "",
    downloadName: "atividade-12.pdf"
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

let currentViewerActivity = null;

function escapeHtmlAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function slugifyFileName(text) {
  return String(text || "noticia-atividade")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "noticia-atividade";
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

/* Converte imagem por URL para DataURL (via fetch/blob ou canvas) para garantir que entre no PDF sem bloqueio CORS/canvas em branco */
function resolveImageToDataUrl(src) {
  return new Promise(resolve => {
    if (!src || !String(src).trim()) {
      resolve("");
      return;
    }
    const cleanSrc = String(src).trim();
    if (cleanSrc.startsWith("data:image/")) {
      resolve(cleanSrc);
      return;
    }

    const absUrl = new URL(cleanSrc, window.location.href).href;

    fetch(absUrl, { mode: "cors" })
      .then(res => {
        if (!res.ok) throw new Error("fetch failed");
        return res.blob();
      })
      .then(blob => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : absUrl);
        reader.onerror = () => resolve(absUrl);
        reader.readAsDataURL(blob);
      })
      .catch(() => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          try {
            const canvas = document.createElement("canvas");
            canvas.width = img.naturalWidth || img.width || 400;
            canvas.height = img.naturalHeight || img.height || 300;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0);
            resolve(canvas.toDataURL("image/jpeg", 0.92));
          } catch (e) {
            resolve(absUrl);
          }
        };
        img.onerror = () => resolve(absUrl);
        img.src = absUrl;
      });
  });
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
    photosToShow.push({ src: activity.mainPhoto.trim(), alt: `Foto principal - ${activity.title}` });
  }
  (activity.miniPhotos || []).forEach((p, idx) => {
    if (p && p.trim()) {
      photosToShow.push({ src: p.trim(), alt: `Foto ${idx + 1} - ${activity.title}` });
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

/* BAIXAR FICHA AJUSTADA À PÁGINA DO PDF ([nome-da-noticia].pdf) COM FOTOS */
async function triggerActivityDownload(activity) {
  if (!activity) return;

  const pdfFileName = `${slugifyFileName(activity.title)}.pdf`;
  const originalBtnText = viewerDownloadBtn.textContent;
  viewerDownloadBtn.disabled = true;
  viewerDownloadBtn.textContent = "⏳ Gerando PDF...";

  const newsUrl = activity.externalNews && activity.externalNews.url ? activity.externalNews.url.trim() : "";
  const newsTitle = activity.externalNews && activity.externalNews.title ? activity.externalNews.title.trim() : "";
  const newsSource = activity.externalNews && activity.externalNews.sourceName ? activity.externalNews.sourceName.trim() : "";

  const rawPhotos = [];
  if (activity.mainPhoto && activity.mainPhoto.trim()) {
    rawPhotos.push(activity.mainPhoto.trim());
  }
  (activity.miniPhotos || []).forEach(p => {
    if (p && p.trim()) rawPhotos.push(p.trim());
  });

  const resolvedPhotos = await Promise.all(rawPhotos.map(src => resolveImageToDataUrl(src)));

  const galleryHtml = resolvedPhotos.length > 0
    ? resolvedPhotos.map((dataSrc, i) => `
        <div style="border:1px solid #e3e5ed;border-radius:8px;overflow:hidden;height:112px;background:#f8fafc;break-inside:avoid;page-break-inside:avoid;">
          <img src="${escapeHtmlAttr(dataSrc)}" alt="Foto ${i + 1}" style="width:100%;height:100%;object-fit:cover;display:block;">
        </div>
      `).join("")
    : [1, 2, 3, 4].map(n => `
        <div style="border:1px solid #e3e5ed;border-radius:8px;height:96px;background:#f8fafc;display:flex;align-items:center;justify-content:center;color:#747b8c;font-size:11px;break-inside:avoid;page-break-inside:avoid;">
          Foto ${n}
        </div>
      `).join("");

  const newsSectionHtml = (newsUrl || newsTitle || newsSource)
    ? `
      <div style="background:#e9ecf9;border:1px solid #c7d2fe;border-radius:9px;padding:10px 12px;margin-bottom:12px;font-size:11.5px;color:#1c2869;break-inside:avoid;page-break-inside:avoid;">
        <strong>Publicada em outra fonte:</strong>
        ${newsSource ? `<span>${escapeHtmlAttr(newsSource)}</span>` : ""}
        ${newsTitle ? ` — "${escapeHtmlAttr(newsTitle)}"` : ""}
        ${newsUrl ? `<div style="margin-top:3px;word-break:break-all;color:#283587;">Link: ${escapeHtmlAttr(newsUrl)}</div>` : ""}
      </div>
    `
    : "";

  /* Largura dimensionada para caber exatamente na área útil A4 (210mm - margens) com ajuste de página */
  const pdfWrapper = document.createElement("div");
  pdfWrapper.style.cssText = "width:740px;padding:10px;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#252b40;box-sizing:border-box;";
  pdfWrapper.innerHTML = `
    <div style="background:#ffffff;border:1px solid #e3e5ed;border-top:4px solid #283587;border-radius:12px;padding:16px 18px;break-inside:avoid;page-break-inside:avoid;">
      <div style="border-bottom:1px solid #e3e5ed;padding-bottom:10px;margin-bottom:12px;break-inside:avoid;page-break-inside:avoid;">
        <div style="font-size:9.5px;font-weight:bold;color:#747b8c;letter-spacing:0.6px;margin-bottom:3px;">
          SEMADES • GERÊNCIA DE AGRICULTURA FAMILIAR (PORTAL GAF)
        </div>
        <h1 style="font-size:17px;color:#283587;margin:0 0 3px;line-height:1.25;">${escapeHtmlAttr(activity.title)}</h1>
        <div style="font-size:10.5px;color:#747b8c;">Data: ${escapeHtmlAttr(activity.date || "--/--/2026")} • ${escapeHtmlAttr(activity.tag || "ATIVIDADE")}</div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px;break-inside:avoid;page-break-inside:avoid;">
        <div style="background:#f8fafc;border:1px solid #e3e5ed;border-radius:8px;padding:8px 10px;">
          <div style="font-size:8.5px;font-weight:bold;color:#747b8c;text-transform:uppercase;margin-bottom:2px;">Data da Atividade</div>
          <div style="font-size:12px;font-weight:bold;color:#252b40;">${escapeHtmlAttr(activity.date || "--/--/2026")}</div>
        </div>
        <div style="background:#f8fafc;border:1px solid #e3e5ed;border-radius:8px;padding:8px 10px;">
          <div style="font-size:8.5px;font-weight:bold;color:#747b8c;text-transform:uppercase;margin-bottom:2px;">Local / Região</div>
          <div style="font-size:12px;font-weight:bold;color:#252b40;">${escapeHtmlAttr(activity.location || "Não informado")}</div>
        </div>
        <div style="background:#f8fafc;border:1px solid #e3e5ed;border-radius:8px;padding:8px 10px;">
          <div style="font-size:8.5px;font-weight:bold;color:#747b8c;text-transform:uppercase;margin-bottom:2px;">Equipe Responsável</div>
          <div style="font-size:12px;font-weight:bold;color:#252b40;">${escapeHtmlAttr(activity.team || "GAF / SEMADES")}</div>
        </div>
      </div>

      <div style="background:#ffffff;border:1px solid #e3e5ed;border-radius:9px;padding:11px 13px;margin-bottom:12px;break-inside:avoid;page-break-inside:avoid;">
        <div style="font-size:12px;font-weight:bold;color:#283587;margin-bottom:4px;">Informações Relevantes</div>
        <div style="font-size:11.5px;line-height:1.45;color:#252b40;white-space:pre-line;">${escapeHtmlAttr(activity.details || activity.summary || "")}</div>
      </div>

      ${newsSectionHtml}

      <div style="background:#ffffff;border:1px solid #e3e5ed;border-radius:9px;padding:11px 13px;break-inside:avoid;page-break-inside:avoid;">
        <div style="font-size:12px;font-weight:bold;color:#283587;margin-bottom:8px;">Fotos da Atividade</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">
          ${galleryHtml}
        </div>
      </div>
    </div>
  `;

  /* Posiciona fora da tela visível sem cortar o render do html2canvas */
  const offscreenHost = document.createElement("div");
  offscreenHost.style.cssText = "position:fixed;left:-10000px;top:0;width:760px;background:#ffffff;z-index:-1;";
  offscreenHost.appendChild(pdfWrapper);
  document.body.appendChild(offscreenHost);

  try {
    if (typeof window.html2pdf === "function") {
      await window.html2pdf()
        .set({
          margin: [10, 10, 10, 10],
          filename: pdfFileName,
          image: { type: "jpeg", quality: 0.96 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: "#ffffff",
            windowWidth: 760
          },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          pagebreak: { mode: ["css", "legacy"], avoid: [".viewer-info-card", "div"] }
        })
        .from(pdfWrapper)
        .save();
    } else {
      window.print();
    }
  } finally {
    offscreenHost.remove();
    viewerDownloadBtn.disabled = false;
    viewerDownloadBtn.textContent = originalBtnText;
  }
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
      ? `<a href="${item.accessUrl}" target="_blank" rel="noopener noreferrer" class="btn-action primary">Acessar</a>`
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
