/* =====================================================================
   CONFIGURAÇÃO DE NOTÍCIAS DE OUTRAS FONTES / WEBSITES
   - tag: nome da fonte externa (ex: "CGnoticias", "Midiamax",
     "TopMidia", "CampoGrandeNews", "Acritica", etc.)
   - photo: imagem ilustrativa opcional da matéria (sem galeria)
   - sourceUrl: link da notícia no website original (botão "Acessar")
   - Ao clicar em "Imprimir" no modal, monta a ficha A4 com os mesmos
     parâmetros de impressão da página anterior.
===================================================================== */
const NEWS_CATALOG = [
  {
    id: 1,
    tag: "CGnoticias",
    title: "Agricultura familiar e ações da Patrulha Agrícola ganham destaque em Campo Grande",
    date: "12/11/2026",
    sourceName: "CGnoticias",
    topic: "Patrulha Agrícola / GAF",
    photo: "",
    summary: "Reportagem aborda o apoio técnico e a mecanização agrícola voltados aos pequenos produtores e comunidades rurais do município.",
    details: "Matéria publicada no portal CGnoticias destacando o suporte aos agricultores familiares de Campo Grande, com foco no preparo de solo, atendimento às comunidades rurais e fortalecimento da produção local em articulação com a SEMADES.",
    sourceUrl: ""
  },
  {
    id: 2,
    tag: "Midiamax",
    title: "Programa de Aquisição de Alimentos reforça abastecimento e renda no campo",
    date: "19/11/2026",
    sourceName: "Midiamax",
    topic: "PAA / Agricultura Familiar",
    photo: "",
    summary: "Cobertura sobre a entrega de alimentos da agricultura familiar e o impacto do PAA na segurança alimentar e geração de renda.",
    details: "Publicação do Midiamax sobre os avanços do Programa de Aquisição de Alimentos (PAA), conectando a produção das famílias rurais e associações ao atendimento de unidades socioassistenciais e instituições locais.",
    sourceUrl: ""
  },
  {
    id: 3,
    tag: "TopMidia",
    title: "Produtores rurais participam de capacitações e feiras da agricultura familiar",
    date: "26/11/2026",
    sourceName: "TopMidia",
    topic: "Feiras e Capacitação",
    photo: "",
    summary: "Notícia destaca iniciativas de comercialização direta, orientação técnica e organização dos produtores familiares na capital.",
    details: "Reportagem do TopMidia ressaltando o incentivo às feiras livres, o acompanhamento técnico às famílias produtoras e o estímulo à comercialização direta com o consumidor de Campo Grande.",
    sourceUrl: ""
  },
  {
    id: 4,
    tag: "CampoGrandeNews",
    title: "Ações itinerantes levam serviços e orientação técnica às comunidades rurais",
    date: "02/12/2026",
    sourceName: "CampoGrandeNews",
    topic: "Atendimento Rural / SEMADES",
    photo: "",
    summary: "Matéria sobre o atendimento descentralizado a assentamentos, distritos e comunidades rurais de Mato Grosso do Sul.",
    details: "Conteúdo veiculado no CampoGrandeNews abordando o esforço institucional para aproximar serviços, orientações cadastrais e políticas de fomento rural das comunidades mais afastadas do centro urbano.",
    sourceUrl: ""
  },
  {
    id: 5,
    tag: "Acritica",
    title: "Sustentabilidade e fomento produtivo marcam agenda da agricultura familiar",
    date: "07/12/2026",
    sourceName: "Acritica",
    topic: "Desenvolvimento Rural",
    photo: "",
    summary: "Publicação regional sobre boas práticas no campo, organização de associações e perspectivas para a safra.",
    details: "Notícia publicada no portal Acritica tratando de práticas sustentáveis, organização coletiva dos produtores rurais e políticas públicas voltadas ao fortalecimento da economia rural.",
    sourceUrl: ""
  }
];

const cardsGridEl = document.getElementById("newsCardsGrid");
const titleListEl = document.getElementById("newsTitleList");
const countBadgeEl = document.getElementById("newsCountBadge");
const searchInputEl = document.getElementById("newsSearchInput");

/* VISUALIZADOR SOBREPOSTO */
const viewerModalEl = document.getElementById("newsViewerModal");
const viewerBadgeEl = document.getElementById("viewerSourceBadge");
const viewerTitleEl = document.getElementById("viewerNewsTitle");
const viewerSubtitleEl = document.getElementById("viewerNewsSubtitle");
const viewerDateEl = document.getElementById("viewerDate");
const viewerSourceNameEl = document.getElementById("viewerSourceName");
const viewerTopicEl = document.getElementById("viewerTopic");
const viewerCoverBoxEl = document.getElementById("viewerCoverBox");
const viewerCoverImgEl = document.getElementById("viewerCoverImg");
const viewerSourceBannerEl = document.getElementById("viewerSourceBanner");
const viewerSourceBannerTextEl = document.getElementById("viewerSourceBannerText");
const viewerSourceBannerLinkEl = document.getElementById("viewerSourceBannerLink");
const viewerTopSourceLinkEl = document.getElementById("viewerTopSourceLink");
const viewerDetailsEl = document.getElementById("viewerDetails");
const viewerPrintBtn = document.getElementById("viewerPrintBtn");
const viewerCloseBtn = document.getElementById("viewerCloseBtn");

let currentViewerNews = null;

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

/* RENDERIZAR OS CARDS DE NOTÍCIAS (ESTILO REGISTRO DE ATIVIDADES, SEM GALERIA) */
function renderNewsCards(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("pt-BR");
  const filtered = NEWS_CATALOG.filter(item => {
    if (!query) return true;
    const haystack = `${item.title} ${item.tag} ${item.sourceName} ${item.topic} ${item.summary}`.toLocaleLowerCase("pt-BR");
    return haystack.includes(query);
  });

  cardsGridEl.innerHTML = "";

  if (filtered.length === 0) {
    cardsGridEl.innerHTML = `<div class="empty-list">Nenhuma notícia encontrada para "${escapeHtmlAttr(filterText)}".</div>`;
    notifyParentHeight();
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "news-card";

    const sourceLabel = (item.tag || item.sourceName || "FONTE EXTERNA").trim();
    const hasPhoto = Boolean(item.photo && item.photo.trim());
    const thumbHtml = hasPhoto
      ? `<img src="${escapeHtmlAttr(item.photo.trim())}" alt="${escapeHtmlAttr(item.title)}" class="news-thumb-img" referrerpolicy="no-referrer" loading="lazy">`
      : `<span class="news-thumb-placeholder">📰 ${escapeHtmlAttr(sourceLabel)}</span>`;

    const accessControl = item.sourceUrl && item.sourceUrl.trim()
      ? `<a href="${escapeHtmlAttr(item.sourceUrl.trim())}" target="_blank" rel="noopener noreferrer" class="btn-action primary">Acessar ↗</a>`
      : `<button type="button" class="btn-action primary" disabled title="Configure sourceUrl para habilitar">Acessar ↗</button>`;

    card.innerHTML = `
      <div>
        <div class="news-thumb-box">
          <span class="news-date-badge">📅 ${escapeHtmlAttr(item.date || "--/--/2026")}</span>
          <span class="news-source-tag">${escapeHtmlAttr(sourceLabel)}</span>
          ${thumbHtml}
        </div>
      </div>

      <div class="news-card-body">
        <div>
          <h2 class="news-title">${escapeHtmlAttr(item.title)}</h2>
          <div class="news-meta">
            <span>🌐 ${escapeHtmlAttr(item.sourceName || sourceLabel)}</span>
            <span>🏷️ ${escapeHtmlAttr(item.topic || "Notícia Externa")}</span>
          </div>
          <p class="news-summary">${escapeHtmlAttr(item.summary || item.details || "")}</p>
        </div>

        <div class="news-card-actions">
          ${accessControl}
          <button type="button" class="btn-action btn-open-viewer" data-id="${item.id}">Visualizar</button>
        </div>
      </div>
    `;

    cardsGridEl.appendChild(card);
  });

  cardsGridEl.querySelectorAll(".btn-open-viewer").forEach(btn => {
    btn.addEventListener("click", () => {
      const found = NEWS_CATALOG.find(n => n.id === Number(btn.dataset.id));
      if (found) openNewsViewer(found);
    });
  });

  notifyParentHeight();
}

/* RENDERIZAR ÍNDICE RÁPIDO INFERIOR */
function renderTitleList(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("pt-BR");
  const matches = NEWS_CATALOG.filter(item => {
    if (!query) return true;
    const haystack = `${item.title} ${item.tag} ${item.sourceName} ${item.topic}`.toLocaleLowerCase("pt-BR");
    return haystack.includes(query);
  });

  countBadgeEl.textContent = `${matches.length} registro${matches.length === 1 ? "" : "s"}`;
  titleListEl.innerHTML = "";

  if (matches.length === 0) {
    titleListEl.innerHTML = `<li class="empty-list">Nenhuma notícia encontrada.</li>`;
    notifyParentHeight();
    return;
  }

  matches.forEach(item => {
    const li = document.createElement("li");
    li.className = "title-list-item";

    const sourceLabel = item.tag || item.sourceName || "Fonte Externa";
    const accessBtn = item.sourceUrl && item.sourceUrl.trim()
      ? `<a href="${escapeHtmlAttr(item.sourceUrl.trim())}" target="_blank" rel="noopener noreferrer" class="mini-btn">Acessar</a>`
      : "";

    li.innerHTML = `
      <div class="item-info">
        <span class="item-title">${escapeHtmlAttr(item.title)}</span>
        <span class="item-sub">📅 ${escapeHtmlAttr(item.date || "--/--/2026")} • 🌐 ${escapeHtmlAttr(sourceLabel)}${item.topic ? ` • ${escapeHtmlAttr(item.topic)}` : ""}</span>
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
      const found = NEWS_CATALOG.find(n => n.id === Number(btn.dataset.id));
      if (found) openNewsViewer(found);
    });
  });

  notifyParentHeight();
}

/* ABRIR MODAL VISUALIZADOR */
function openNewsViewer(newsItem) {
  if (!newsItem || !viewerModalEl) return;
  currentViewerNews = newsItem;

  const sourceLabel = newsItem.tag || newsItem.sourceName || "FONTE EXTERNA";
  viewerBadgeEl.textContent = sourceLabel;
  viewerTitleEl.textContent = newsItem.title;
  viewerSubtitleEl.textContent = `Data: ${newsItem.date || "--/--/2026"} • Fonte: ${newsItem.sourceName || sourceLabel}`;
  viewerDateEl.textContent = newsItem.date || "--/--/2026";
  viewerSourceNameEl.textContent = newsItem.sourceName || sourceLabel;
  viewerTopicEl.textContent = newsItem.topic || "GAF / SEMADES";
  viewerDetailsEl.textContent = newsItem.details || newsItem.summary || "Sem informações adicionais cadastradas.";

  if (newsItem.photo && newsItem.photo.trim()) {
    viewerCoverBoxEl.hidden = false;
    viewerCoverImgEl.src = newsItem.photo.trim();
    viewerCoverImgEl.alt = newsItem.title;
  } else {
    viewerCoverBoxEl.hidden = true;
    viewerCoverImgEl.src = "";
  }

  const url = newsItem.sourceUrl?.trim() || "";
  if (url) {
    viewerSourceBannerEl.hidden = false;
    viewerSourceBannerTextEl.textContent = `${newsItem.sourceName || sourceLabel} — Matéria de website externo`;
    viewerSourceBannerLinkEl.href = url;
    viewerTopSourceLinkEl.href = url;
    viewerTopSourceLinkEl.hidden = false;
  } else {
    viewerSourceBannerEl.hidden = true;
    viewerTopSourceLinkEl.hidden = true;
  }

  positionViewerInViewport();
  viewerModalEl.classList.add("open");
  viewerModalEl.scrollTop = 0;
}

function closeNewsViewer() {
  if (!viewerModalEl) return;
  viewerModalEl.classList.remove("open");
  currentViewerNews = null;
}

/* =====================================================================
   IMPRIMIR FICHA COM OS MESMOS PARÂMETROS DA PÁGINA ANTERIOR (A4)
===================================================================== */
function triggerNewsPrint(newsItem) {
  if (!newsItem) return;

  const sourceLabel = newsItem.tag || newsItem.sourceName || "FONTE EXTERNA";
  const url = newsItem.sourceUrl?.trim() || "";
  const hasPhoto = Boolean(newsItem.photo && newsItem.photo.trim());

  const photoSectionHtml = hasPhoto
    ? `
      <div class="print-section">
        <h2>Imagem da Matéria</h2>
        <div class="print-photo">
          <img src="${escapeHtmlAttr(newsItem.photo.trim())}" alt="${escapeHtmlAttr(newsItem.title)}" referrerpolicy="no-referrer">
        </div>
      </div>
    `
    : "";

  const sourceSectionHtml = url
    ? `
      <div class="print-news">
        <strong>Fonte / Website Externo:</strong>
        <span>${escapeHtmlAttr(newsItem.sourceName || sourceLabel)}</span>
        <div class="print-url">Link: ${escapeHtmlAttr(url)}</div>
      </div>
    `
    : "";

  const printDocHtml = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>${escapeHtmlAttr(newsItem.title)}</title>
      <style>
        @page {
          size: A4 portrait;
          margin: 10mm;
        }
        * {
          box-sizing: border-box;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        body {
          margin: 0;
          padding: 0;
          width: 100%;
          background: #ffffff;
          color: #252b40;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 13px;
          line-height: 1.45;
        }
        .print-header {
          border: 1px solid #e3e5ed;
          border-top: 4px solid #283587;
          border-radius: 10px;
          padding: 14px 16px;
          margin-bottom: 12px;
          break-inside: avoid;
          page-break-inside: avoid;
        }
        .print-brand {
          font-size: 10px;
          font-weight: bold;
          color: #747b8c;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
        }
        .print-header h1 {
          font-size: 18px;
          line-height: 1.25;
          color: #283587;
          margin: 0 0 4px;
        }
        .print-subtitle {
          font-size: 11px;
          color: #747b8c;
        }
        .print-meta-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 12px;
          break-inside: avoid;
          page-break-inside: avoid;
        }
        .print-meta-item {
          padding: 10px 12px;
          border: 1px solid #e3e5ed;
          border-radius: 8px;
          background: #f8fafc;
        }
        .print-meta-label {
          font-size: 9px;
          font-weight: bold;
          color: #747b8c;
          text-transform: uppercase;
          margin-bottom: 3px;
        }
        .print-meta-value {
          font-size: 12px;
          font-weight: bold;
          color: #252b40;
        }
        .print-section {
          border: 1px solid #e3e5ed;
          border-radius: 8px;
          padding: 12px 14px;
          margin-bottom: 12px;
          background: #ffffff;
          break-inside: avoid;
          page-break-inside: avoid;
        }
        .print-section h2 {
          color: #283587;
          font-size: 13px;
          margin: 0 0 6px;
        }
        .print-details {
          font-size: 12px;
          line-height: 1.5;
          white-space: pre-wrap;
        }
        .print-news {
          background: #e9ecf9;
          border: 1px solid #c7d2fe;
          border-radius: 8px;
          padding: 10px 12px;
          margin-bottom: 12px;
          color: #1c2869;
          font-size: 11.5px;
          break-inside: avoid;
          page-break-inside: avoid;
        }
        .print-url {
          margin-top: 4px;
          word-break: break-all;
          color: #283587;
        }
        .print-photo {
          max-height: 210px;
          border: 1px solid #e3e5ed;
          border-radius: 8px;
          overflow: hidden;
          background: #f8fafc;
          break-inside: avoid;
          page-break-inside: avoid;
        }
        .print-photo img {
          display: block;
          width: 100%;
          max-height: 210px;
          object-fit: cover;
        }
      </style>
    </head>
    <body>
      <header class="print-header">
        <div class="print-brand">SEMADES • GERÊNCIA DE AGRICULTURA FAMILIAR (PORTAL GAF)</div>
        <h1>${escapeHtmlAttr(newsItem.title)}</h1>
        <div class="print-subtitle">Data: ${escapeHtmlAttr(newsItem.date || "--/--/2026")} • Fonte: ${escapeHtmlAttr(sourceLabel)}</div>
      </header>

      <section class="print-meta-grid">
        <div class="print-meta-item">
          <div class="print-meta-label">Data da Publicação</div>
          <div class="print-meta-value">${escapeHtmlAttr(newsItem.date || "--/--/2026")}</div>
        </div>
        <div class="print-meta-item">
          <div class="print-meta-label">Fonte / Website</div>
          <div class="print-meta-value">${escapeHtmlAttr(newsItem.sourceName || sourceLabel)}</div>
        </div>
        <div class="print-meta-item">
          <div class="print-meta-label">Referência / Área</div>
          <div class="print-meta-value">${escapeHtmlAttr(newsItem.topic || "GAF / SEMADES")}</div>
        </div>
      </section>

      <section class="print-section">
        <h2>Resumo e Informações da Matéria</h2>
        <div class="print-details">${escapeHtmlAttr(newsItem.details || newsItem.summary || "")}</div>
      </section>

      ${sourceSectionHtml}
      ${photoSectionHtml}
    </body>
    </html>
  `;

  const printFrame = document.createElement("iframe");
  printFrame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;";
  document.body.appendChild(printFrame);

  const frameDoc = printFrame.contentWindow.document;
  frameDoc.open();
  frameDoc.write(printDocHtml);
  frameDoc.close();

  const imgs = Array.from(frameDoc.querySelectorAll("img"));
  Promise.all(
    imgs.map(img => {
      if (img.complete) return Promise.resolve();
      return new Promise(resolve => {
        img.onload = resolve;
        img.onerror = resolve;
      });
    })
  ).then(() => {
    setTimeout(() => {
      printFrame.contentWindow.focus();
      printFrame.contentWindow.print();
      setTimeout(() => printFrame.remove(), 1000);
    }, 150);
  });
}

viewerPrintBtn.addEventListener("click", () => triggerNewsPrint(currentViewerNews));
viewerCloseBtn.addEventListener("click", closeNewsViewer);
viewerModalEl.addEventListener("click", e => {
  if (e.target === viewerModalEl) closeNewsViewer();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && viewerModalEl.classList.contains("open")) closeNewsViewer();
});

searchInputEl.addEventListener("input", e => {
  renderNewsCards(e.target.value);
  renderTitleList(e.target.value);
});

/* COMUNICAÇÃO COM O INDEX.HTML PARA AJUSTAR ALTURA DO IFRAME DO MÓDULO */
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

renderNewsCards("");
renderTitleList("");

window.addEventListener("load", () => {
  notifyParentHeight();
  setTimeout(notifyParentHeight, 300);
});
window.addEventListener("resize", notifyParentHeight);
"""

with open("noticias.html", "w", encoding="utf-8") as f:
    f.write(html_content.strip() + "\n")

with open("script_noticias.js", "w", encoding="utf-8") as f:
    f.write(js_content.strip() + "\n")

print("Generated noticias.html and script_noticias.js")