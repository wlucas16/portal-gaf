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
    mainPhoto: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Assinatura-PAA-22-10-26-4.jpeg",
    miniPhotos: ["https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Assinatura-PAA-22-10-26-2-1024x768.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Josefa-Pinto-1024x682.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Tatiane-Rodrigues-dos-Santos-1024x682.jpeg", ""],
    summary: "Consolidação de planilhas, cronograma de entregas e acompanhamento de agricultores.",
    details: "Revisão do cronograma de entregas do Programa de Aquisição de Alimentos, conferência de quantidades por produtor e organização das rotas de abastecimento das unidades socioassistenciais.",
    externalNews: {
      title: "Prefeitura reúne agricultores e amplia oportunidades para produção familiar",
      sourceName: "producao familiar",
      url: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/prefeitura-reune-agricultores-e-amplia-oportunidades-para-producao-familiar/"
    },
    accessUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/prefeitura-reune-agricultores-e-amplia-oportunidades-para-producao-familiar/",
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

/* =====================================================================
   CONVERSÃO DE IMAGEM PARA DATA URL (COM FALLBACK DE PROXY CORS)
   Quando o servidor da imagem externa (ex: cdn.campogrande.ms.gov.br)
   não envia Access-Control-Allow-Origin, o fetch/canvas direto falha
   e o html2canvas deixa a foto em branco no PDF.
   Esta função tenta:
   1) fetch direto (CORS)
   2) proxy público de leitura de imagem (weserv.nl / corsproxy)
   3) canvas com crossOrigin="anonymous"
   Retorna DataURL em base64 para embutir direto no PDF, ou null se falhar.
===================================================================== */
function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string" && reader.result.startsWith("data:image/")) {
        resolve(reader.result);
      } else {
        reject(new Error("Invalid DataURL"));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function fetchImageAsDataUrl(url) {
  const response = await fetch(url, { mode: "cors", cache: "force-cache" });
  if (!response.ok) throw new Error("HTTP " + response.status);
  const blob = await response.blob();
  if (!blob.type.startsWith("image/") && blob.size === 0) {
    throw new Error("Not an image");
  }
  return await blobToDataUrl(blob);
}

async function resolveImageToDataUrl(src) {
  if (!src || !String(src).trim()) return "";
  const cleanSrc = String(src).trim();
  if (cleanSrc.startsWith("data:image/")) return cleanSrc;

  let absUrl = cleanSrc;
  try {
    absUrl = new URL(cleanSrc, window.location.href).href;
  } catch (e) {
    absUrl = cleanSrc;
  }

  // Lista de tentativas (direto + proxies CORS seguros para imagens públicas)
  const encodedNoProtocol = absUrl.replace(/^https?:\/\//i, "");
  const candidates = [
    absUrl,
    `https://images.weserv.nl/?url=${encodeURIComponent(encodedNoProtocol)}&output=jpg&q=90`,
    `https://corsproxy.io/?${encodeURIComponent(absUrl)}`
  ];

  for (const candidateUrl of candidates) {
    try {
      const dataUrl = await fetchImageAsDataUrl(candidateUrl);
      if (dataUrl) return dataUrl;
    } catch (e) {
      // tenta o próximo candidato
    }
  }

  // Última tentativa via Image + Canvas
  return await new Promise(resolve => {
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
        resolve("");
      }
    };
    img.onerror = () => resolve("");
    img.src = absUrl;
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
      box.innerHTML = `<img src="${escapeHtmlAttr(ph.src)}" alt="${escapeHtmlAttr(ph.alt)}" referrerpolicy="no-referrer" loading="lazy">`;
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

/* ============================================================
   GERAR PDF A4 — COM FOTOS EMBUTIDAS EM BASE64 E AJUSTE DE PÁGINA
============================================================ */
async function triggerActivityDownload(activity) {
  if (!activity) return;

  const pdfFileName = `${slugifyFileName(activity.title)}.pdf`;
  const originalBtnText = viewerDownloadBtn.textContent;

  viewerDownloadBtn.disabled = true;
  viewerDownloadBtn.textContent = "⏳ Carregando fotos e PDF...";

  const newsUrl = activity.externalNews?.url?.trim() || "";
  const newsTitle = activity.externalNews?.title?.trim() || "";
  const newsSource = activity.externalNews?.sourceName?.trim() || "";

  try {
    // 1. Coletar URLs das fotos e converter todas para DataURL (Base64)
    const rawPhotos = [];
    if (activity.mainPhoto?.trim()) {
      rawPhotos.push(activity.mainPhoto.trim());
    }
    (activity.miniPhotos || []).forEach(photo => {
      if (photo?.trim()) rawPhotos.push(photo.trim());
    });

    const resolvedPhotos = await Promise.all(
      rawPhotos.map(src => resolveImageToDataUrl(src))
    );

    const validPhotos = resolvedPhotos.filter(Boolean);

    // 2. Montar galeria (2 colunas quando houver fotos, para ficarem nítidas no A4)
    const galleryHtml = validPhotos.length
      ? validPhotos.map((dataUrl, i) => `
          <div class="pdf-photo">
            <img src="${dataUrl}" alt="Foto ${i + 1}">
          </div>
        `).join("")
      : [1, 2, 3, 4].map(n => `
          <div class="pdf-photo pdf-photo-empty">
            Foto ${n}
          </div>
        `).join("");

    // 3. Notícia externa
    const newsSectionHtml = (newsUrl || newsTitle || newsSource)
      ? `
        <section class="pdf-news">
          <strong>Publicada em outra fonte:</strong>
          ${newsSource ? `<span>${escapeHtmlAttr(newsSource)}</span>` : ""}
          ${newsTitle ? ` — "${escapeHtmlAttr(newsTitle)}"` : ""}
          ${newsUrl ? `<div class="pdf-url">Link: ${escapeHtmlAttr(newsUrl)}</div>` : ""}
        </section>
      `
      : "";

    // 4. Criar documento dimensionado exatamente para A4 (190mm úteis com margens de 10mm)
    const pdfWrapper = document.createElement("div");
    pdfWrapper.className = "pdf-document";

    pdfWrapper.innerHTML = `
      <style>
        .pdf-document,
        .pdf-document * {
          box-sizing: border-box;
        }

        .pdf-document {
          width: 718px;
          max-width: 718px;
          margin: 0;
          padding: 0;
          background: #ffffff;
          color: #252b40;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.45;
        }

        .pdf-header {
          border: 1px solid #e3e5ed;
          border-top: 4px solid #283587;
          border-radius: 10px;
          padding: 14px 16px;
          margin-bottom: 12px;
        }

        .pdf-brand {
          font-size: 10px;
          font-weight: bold;
          color: #747b8c;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
        }

        .pdf-header h1 {
          font-size: 18px;
          line-height: 1.25;
          color: #283587;
          margin: 0 0 4px;
        }

        .pdf-subtitle {
          font-size: 11px;
          color: #747b8c;
        }

        .pdf-meta-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 12px;
        }

        .pdf-meta-item {
          padding: 10px 12px;
          border: 1px solid #e3e5ed;
          border-radius: 8px;
          background: #f8fafc;
        }

        .pdf-meta-label {
          font-size: 9px;
          font-weight: bold;
          color: #747b8c;
          text-transform: uppercase;
          margin-bottom: 3px;
        }

        .pdf-meta-value {
          font-size: 12px;
          font-weight: bold;
          color: #252b40;
        }

        .pdf-section {
          border: 1px solid #e3e5ed;
          border-radius: 8px;
          padding: 12px 14px;
          margin-bottom: 12px;
          background: #ffffff;
        }

        .pdf-section h2 {
          color: #283587;
          font-size: 13px;
          margin: 0 0 6px;
        }

        .pdf-details {
          font-size: 12px;
          line-height: 1.5;
          white-space: pre-wrap;
        }

        .pdf-news {
          background: #e9ecf9;
          border: 1px solid #c7d2fe;
          border-radius: 8px;
          padding: 10px 12px;
          margin-bottom: 12px;
          color: #1c2869;
          font-size: 11.5px;
        }

        .pdf-url {
          margin-top: 4px;
          word-break: break-all;
          color: #283587;
        }

        .pdf-photo-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }

        .pdf-photo {
          height: 165px;
          border: 1px solid #e3e5ed;
          border-radius: 8px;
          overflow: hidden;
          background: #f8fafc;
        }

        .pdf-photo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pdf-photo-empty {
          height: 90px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #747b8c;
          font-size: 11px;
        }
      </style>

      <header class="pdf-header">
        <div class="pdf-brand">
          SEMADES • GERÊNCIA DE AGRICULTURA FAMILIAR (PORTAL GAF)
        </div>
        <h1>${escapeHtmlAttr(activity.title)}</h1>
        <div class="pdf-subtitle">
          Data: ${escapeHtmlAttr(activity.date || "--/--/2026")} • ${escapeHtmlAttr(activity.tag || "ATIVIDADE")}
        </div>
      </header>

      <section class="pdf-meta-grid">
        <div class="pdf-meta-item">
          <div class="pdf-meta-label">Data da Atividade</div>
          <div class="pdf-meta-value">${escapeHtmlAttr(activity.date || "--/--/2026")}</div>
        </div>
        <div class="pdf-meta-item">
          <div class="pdf-meta-label">Local / Região</div>
          <div class="pdf-meta-value">${escapeHtmlAttr(activity.location || "Não informado")}</div>
        </div>
        <div class="pdf-meta-item">
          <div class="pdf-meta-label">Equipe Responsável</div>
          <div class="pdf-meta-value">${escapeHtmlAttr(activity.team || "GAF / SEMADES")}</div>
        </div>
      </section>

      <section class="pdf-section">
        <h2>Informações Relevantes</h2>
        <div class="pdf-details">${escapeHtmlAttr(
          activity.details || activity.summary || "Sem informações adicionais cadastradas."
        )}</div>
      </section>

      ${newsSectionHtml}

      <section class="pdf-section">
        <h2>Fotos da Atividade</h2>
        <div class="pdf-photo-grid">
          ${galleryHtml}
        </div>
      </section>
    `;

    // 5. Hospedar visível no viewport (atrás do modal) para o html2canvas capturar 100% sem corte
    const offscreenHost = document.createElement("div");
    offscreenHost.style.cssText = [
      "position:fixed",
      "left:0",
      "top:0",
      "width:718px",
      "padding:0",
      "margin:0",
      "background:#ffffff",
      "z-index:1",
      "pointer-events:none"
    ].join(";");

    offscreenHost.appendChild(pdfWrapper);
    document.body.appendChild(offscreenHost);

    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const pdfImages = Array.from(pdfWrapper.querySelectorAll("img"));
      await Promise.all(
        pdfImages.map(img => {
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise(resolve => {
            img.onload = resolve;
            img.onerror = resolve;
          });
        })
      );

      // Pequena pausa para garantir pintura do DOM antes da captura
      await new Promise(r => setTimeout(r, 120));

      if (typeof window.html2pdf !== "function") {
        throw new Error("Biblioteca html2pdf não carregada.");
      }

      await window.html2pdf()
        .set({
          margin: [10, 10, 10, 10],
          filename: pdfFileName,
          image: { type: "jpeg", quality: 0.95 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            allowTaint: false,
            backgroundColor: "#ffffff",
            scrollX: 0,
            scrollY: 0,
            width: 718,
            windowWidth: 718
          },
          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait",
            compress: true
          },
          pagebreak: {
            mode: ["css", "legacy"],
            avoid: [".pdf-header", ".pdf-meta-grid", ".pdf-section", ".pdf-news", ".pdf-photo"]
          }
        })
        .from(pdfWrapper)
        .save();
    } finally {
      offscreenHost.remove();
    }
  } catch (error) {
    console.error("Erro ao gerar PDF:", error);
    alert("Não foi possível gerar o PDF. Verifique se a biblioteca html2pdf está carregada.");
  } finally {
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
      ? `<img src="${escapeHtmlAttr(item.mainPhoto.trim())}" alt="${escapeHtmlAttr(item.title)}" class="card-hero-img" referrerpolicy="no-referrer" loading="lazy">`
      : `<span class="card-hero-placeholder">📷 Foto da Atividade</span>`;

    const miniSlots = Array.from({ length: 4 }, (_, idx) => {
      const photoUrl = (item.miniPhotos && item.miniPhotos[idx]) ? item.miniPhotos[idx].trim() : "";
      if (photoUrl) {
        return `<div class="mini-photo-slot has-img"><img src="${escapeHtmlAttr(photoUrl)}" alt="Foto ${idx + 1} - ${escapeHtmlAttr(item.title)}" referrerpolicy="no-referrer" loading="lazy"></div>`;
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
