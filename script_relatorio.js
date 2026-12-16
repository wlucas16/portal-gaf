/* =====================================================================
   CONFIGURAÇÃO DOS RELATÓRIOS (MÁXIMO 12 CARDS NA GRADE)
   - bgImage: opcional. Coloque o caminho da imagem (ex: "./img/paa.jpg")
     para aparecer atrás do ícone no plano de fundo do card.
===================================================================== */
const REPORTS_CATALOG = [
  {
    id: 1,
    icon: "📊",
    bgImage: "https://lh3.googleusercontent.com/d/1FssezB26OjSrtYzKnPr0xJmSypFNbj_F",
    tag: "PAA",
    title: "Relatório Geral PAA – Total dos Produtos",
    description: "Consolidado de produtos convencionais e orgânicos do PAA.",
    accessUrl: "./relatorio-total-produtos-paa.html",
    fileUrl: "./relatorio-total-produtos-paa.html",
    downloadName: "relatorio-total-produtos-paa.html"
  },
  {
    id: 2,
    icon: "🚜",
    bgImage: "https://lh3.googleusercontent.com/d/1Qqt177DuvdXs4hOFffhAT2O0Np1XY5y7",
    tag: "PATRULHA",
    title: "Relatório de Gradeação – Serviços de Trator",
    description: "Controle de atendimentos, horímetro e produtores atendidos.",
    accessUrl: "./relatorio-gradeacao-trator.html",
    fileUrl: "./relatorio-gradeacao-trator.html",
    downloadName: "relatorio-gradeacao-trator.html"
  },
  {
    id: 3,
    icon: "🛒",
    bgImage: "https://media.istockphoto.com/id/1320264311/pt/vetorial/illustration-set-of-various-graphs.jpg?s=612x612&w=0&k=20&c=BL0NJaX-h1kJHzb-nPAOorGa2kd9V5TJr29_LCorpjc=",
    tag: "FEIRAS",
    title: "Painel Integrado – Feiras Livres",
    description: "Mapeamento de feiras, regiões, visitas e registros.",
    accessUrl: "./relatorio-feiras-livres.html",
    fileUrl: "./relatorio-feiras-livres.html",
    downloadName: "relatorio-feiras-livres.html"
  },
  {
    id: 4,
    icon: "📈",
    bgImage: "https://media.istockphoto.com/id/1320264311/pt/vetorial/illustration-set-of-various-graphs.jpg?s=612x612&w=0&k=20&c=BL0NJaX-h1kJHzb-nPAOorGa2kd9V5TJr29_LCorpjc=",
    tag: "HISTÓRICO",
    title: "Evolução do PAA – 2024 a 2026",
    description: "Comparativo de ciclos, produtores, produção e valores.",
    accessUrl: "./relatorio-evolucao-paa-2024-2026.html",
    fileUrl: "./relatorio-evolucao-paa-2024-2026.html",
    downloadName: "relatorio-evolucao-paa-2024-2026.html"
  },
  {
    id: 5,
    icon: "📄",
    bgImage: "https://lh3.googleusercontent.com/d/1qPsbeLFdJFdk04nWLSoyKT0hNQORyV67",
    tag: "Relatorios",
    title: "Relatório Anual 2026 das atividades da GAF",
    description: "Documento geral das atividades realizada pela Gerência.",
    accessUrl: "https://drive.google.com/file/d/1o21W-un2G6IYVW1XQoFofD0KO50bG6Ws/view",
    fileUrl: "https://drive.google.com/file/d/1o21W-un2G6IYVW1XQoFofD0KO50bG6Ws/view",
    downloadName: "relatorio-05.html"
  },
  {
    id: 6,
    icon: "📄",
    bgImage: "https://lh3.googleusercontent.com/d/1u-huoBZNyuT_3KqZGo9heqpSLHdYP66q",
    tag: "Relatorios",
    title: "Relatório Anual 2025 das atividades da GAF",
    description: "Documento geral das atividades realizada pela Gerência.",
    accessUrl: "https://drive.google.com/file/d/1-A0exsk379-ztYo6lbsPv9bqqJNwgNEB/view",
    fileUrl: "https://drive.google.com/file/d/1-A0exsk379-ztYo6lbsPv9bqqJNwgNEB/view",
    downloadName: "relatorio-06.html"
  },
  {
    id: 7,
    icon: "📄",
    bgImage: "",
    tag: "CARD 07",
    title: "Relatório 07 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar relatório futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "relatorio-07.html"
  },
  {
    id: 8,
    icon: "📄",
    bgImage: "",
    tag: "CARD 08",
    title: "Relatório 08 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar relatório futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "relatorio-08.html"
  },
  {
    id: 9,
    icon: "📄",
    bgImage: "",
    tag: "CARD 09",
    title: "Relatório 09 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar relatório futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "relatorio-09.html"
  },
  {
    id: 10,
    icon: "📄",
    bgImage: "",
    tag: "CARD 10",
    title: "Relatório 10 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar relatório futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "relatorio-10.html"
  },
  {
    id: 11,
    icon: "📄",
    bgImage: "",
    tag: "CARD 11",
    title: "Relatório 11 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar relatório futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "relatorio-11.html"
  },
  {
    id: 12,
    icon: "📄",
    bgImage: "",
    tag: "CARD 12",
    title: "Relatório 12 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar relatório futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "relatorio-12.html"
  }
];

const GRID_CARDS = REPORTS_CATALOG.slice(0, 12);

const cardsGridEl = document.getElementById("reportsCardsGrid");
const titleListEl = document.getElementById("reportsTitleList");
const searchInputEl = document.getElementById("titleSearchInput");

/* VISUALIZADOR MENOR SOBREPOSTO */
const viewerModalEl = document.getElementById("docViewerModal");
const viewerIframeEl = document.getElementById("viewerIframe");
const viewerTitleEl = document.getElementById("viewerDocTitle");
const viewerSubtitleEl = document.getElementById("viewerDocSubtitle");
const viewerDownloadBtn = document.getElementById("viewerDownloadBtn");
const viewerCloseBtn = document.getElementById("viewerCloseBtn");

let currentViewerItem = null;

function buildPlaceholderPreviewHtml(item) {
  const safeTitle = String(item.title || "Documento").replace(/</g, "&lt;");
  const safeDesc = String(item.description || "Conteúdo disponível para edição futura.").replace(/</g, "&lt;");
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><style>
    body{font-family:Arial,Helvetica,sans-serif;background:#f8fafc;color:#1e293b;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center;}
    .box{max-width:460px;background:#fff;border:1px solid #e2e8f0;border-top:4px solid #283587;border-radius:12px;padding:28px;}
    h2{color:#283587;font-size:18px;margin-bottom:8px;}
    p{color:#64748b;font-size:13px;line-height:1.5;}
  </style></head><body><div class="box"><h2>${safeTitle}</h2><p>${safeDesc}</p></div></body></html>`;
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

function loadFrameWithFallback(url, fallbackItem) {
  viewerIframeEl.removeAttribute("srcdoc");
  viewerIframeEl.src = url;

  if (window.location.protocol !== "file:") {
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(html => {
        if (currentViewerItem && currentViewerItem.fileUrl === url && html) {
          const baseTag = `<base href="${new URL(url, window.location.href).href}">`;
          const injectedHtml = html.includes("<head>")
            ? html.replace("<head>", `<head>${baseTag}`)
            : `${baseTag}${html}`;
          viewerIframeEl.removeAttribute("src");
          viewerIframeEl.srcdoc = injectedHtml;
        }
      })
      .catch(() => {
        // Mantém o src direto do iframe se o fetch não for necessário ou falhar
      });
  } else {
    viewerIframeEl.onerror = () => {
      viewerIframeEl.removeAttribute("src");
      viewerIframeEl.srcdoc = buildPlaceholderPreviewHtml(fallbackItem);
    };
  }
}

function openDocumentViewer(item) {
  if (!item || !viewerModalEl) return;

  currentViewerItem = item;
  viewerTitleEl.textContent = item.title || "Visualização do Documento";
  viewerSubtitleEl.textContent = item.fileUrl
    ? `Arquivo: ${item.fileUrl}`
    : "Pré-visualização reservada para edição";

  positionViewerInViewport();

  if (item.fileUrl) {
    loadFrameWithFallback(item.fileUrl, item);
  } else {
    viewerIframeEl.removeAttribute("src");
    viewerIframeEl.srcdoc = buildPlaceholderPreviewHtml(item);
  }

  viewerModalEl.classList.add("open");
  viewerModalEl.scrollTop = 0;
}

function closeDocumentViewer() {
  if (!viewerModalEl) return;
  viewerModalEl.classList.remove("open");
  viewerIframeEl.removeAttribute("srcdoc");
  viewerIframeEl.src = "about:blank";
  currentViewerItem = null;
}

function triggerDownload(item) {
  if (!item) return;

  if (item.fileUrl) {
    const link = document.createElement("a");
    link.href = item.fileUrl;
    link.download = item.downloadName || item.fileUrl.split("/").pop() || "relatorio.html";
    document.body.appendChild(link);
    link.click();
    link.remove();
    return;
  }

  const content = `${item.title}\n\n${item.description}\n`;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${item.downloadName || "relatorio"}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

viewerDownloadBtn.addEventListener("click", () => {
  triggerDownload(currentViewerItem);
});

viewerCloseBtn.addEventListener("click", closeDocumentViewer);

viewerModalEl.addEventListener("click", event => {
  if (event.target === viewerModalEl) {
    closeDocumentViewer();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && viewerModalEl.classList.contains("open")) {
    closeDocumentViewer();
  }
});

function escapeCssUrl(url) {
  return String(url).replace(/"/g, "%22");
}

/* RENDERIZAR OS 12 CARDS (4 POR FILA) */
function renderCards() {
  cardsGridEl.innerHTML = "";

  GRID_CARDS.forEach(item => {
    const isEmptySlot = !item.accessUrl && !item.fileUrl;
    const hasBg = Boolean(item.bgImage && item.bgImage.trim());
    const card = document.createElement("article");
    card.className = "report-card";

    const previewClasses = ["card-preview"];
    if (isEmptySlot && !hasBg) previewClasses.push("placeholder");
    if (hasBg) previewClasses.push("has-bg-image");

    const previewStyle = hasBg
      ? ` style="background-image: url(&quot;${escapeCssUrl(item.bgImage.trim())}&quot;);"`
      : "";

    const accessControl = item.accessUrl
      ? `<a href="${item.accessUrl}" target="_blank" rel="noopener noreferrer" class="btn-action primary">Acessar</a>`
      : `<button type="button" class="btn-action primary" disabled title="Configure accessUrl para habilitar">Acessar</button>`;

    card.innerHTML = `
      <div class="${previewClasses.join(" ")}"${previewStyle}>
        <span class="card-tag">${item.tag || "RELATÓRIO"}</span>
        <div class="card-icon" aria-hidden="true">${item.icon || "📄"}</div>
      </div>
      <div class="card-body">
        <div class="card-title-area">
          <h3>${item.title}</h3>
          <p>${item.description || ""}</p>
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
      const found = GRID_CARDS.find(r => r.id === Number(btn.dataset.id));
      if (found) openDocumentViewer(found);
    });
  });
}

/* RENDERIZAR LISTA DE TÍTULOS COM BUSCA */
function renderTitleList(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("pt-BR");
  const matches = REPORTS_CATALOG.filter(item =>
    item.title.toLocaleLowerCase("pt-BR").includes(query)
  );

  titleListEl.innerHTML = "";

  if (matches.length === 0) {
    titleListEl.innerHTML = `<li class="empty-list">Nenhum título encontrado para "${filterText}".</li>`;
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
        <span class="item-title">${item.icon || "📄"} ${item.title}</span>
        <span class="item-sub">${item.tag || "Documento"}</span>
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
      const found = REPORTS_CATALOG.find(r => r.id === Number(btn.dataset.id));
      if (found) openDocumentViewer(found);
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
