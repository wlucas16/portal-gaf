/* =====================================================================
   CONFIGURAÇÃO DE LEIS E DECRETOS (MÁXIMO 12 CARDS NA GRADE)
   - bgImage: opcional. Coloque o caminho da imagem (ex: "./img/lei.jpg")
     para aparecer atrás do ícone no plano de fundo do card.
===================================================================== */
const LAWS_CATALOG = [
  {
    id: 1,
    icon: "📜",
    bgImage: "https://cdn1.msnoticias.com.br/Folder/2026/11/5b3912af-f949-4ff3-9114-42d2cb375729/conversions/diogrande2-large.webp",
    tag: "LEI MUNICIPAL",
    title: "LEI n. 7.716, DE 04 DE DEZEMBRO DE 2026",
    description: "Dispõe sobre a valorização, a autonomia e o empoderamento da mulher do campo ",
    accessUrl: "https://diogrande.campogrande.ms.gov.br/download_edicao/eyJjb2RpZ29kaWEiOiIxMDY3NiJ9.pdf",
    fileUrl: "https://diogrande.campogrande.ms.gov.br/download_edicao/eyJjb2RpZ29kaWEiOiIxMDY3NiJ9.pdf",
    downloadName: "lei-agricultura-familiar.pdf"
  },
  {
    id: 2,
    icon: "⚖️",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf_NXTxUkyjbNouIc32NTVkw_CLuZO1H7yznm4s4SHnOUQYE8IrQ7606MU&s=10",
    tag: "DECRETO",
    title: "Decreto – Programa de Aquisição de Alimentos (PAA)",
    description: "Regulamentação operacional e execução do PAA municipal.",
    accessUrl: "https://diogrande.campogrande.ms.gov.br/download_edicao/eyJjb2RpZ29kaWEiOiIxMDQ1NCJ9.pdf",
    fileUrl: "https://diogrande.campogrande.ms.gov.br/download_edicao/eyJjb2RpZ29kaWEiOiIxMDQ1NCJ9.pdf",
    downloadName: "decreto-paa.pdf"
  },
  {
    id: 3,
    icon: "🚜",
    bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmjJQaYpId9KW2vGPrxggwBHo-xmOqc-0-ea3C8jBHID2i8_q2UU624JoQ&s=10",
    tag: "DECRETO",
    title: "Portaria CESAN MDS",
    description: "Decreto publicado no Diário Oficial da União.",
    accessUrl: "https://drive.google.com/file/d/1inLhxF7AH2kipOvpaq7UaDhX-xSpXoLf/view",
    fileUrl: "https://drive.google.com/file/d/1inLhxF7AH2kipOvpaq7UaDhX-xSpXoLf/view",
    downloadName: "decreto-patrulha-agricola.pdf"
  },
  {
    id: 4,
    icon: "🛒",
    bgImage: "",
    tag: "LEGISLAÇÃO",
    title: "Legislação – Feiras Livres e Hortas Urbanas",
    description: "Regras de funcionamento, espaços públicos e comércio local.",
    accessUrl: "https://www.campogrande.ms.gov.br/aaoc/conselhos/cmfl-conselho-municipal-das-feiras-livres/",
    fileUrl: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/136/2024/06/L-7072-DE-2023.pdf?_gl=1*1382b0k*_ga*MTY3Njg0NDkxNy4xNzcwMTIxODU2*_ga_5GSFXRRENZ*czE3OTc0MjcxOTgkbzMyNCRnMSR0MTc5NzQyNzU3MiRqNjAkbDAkaDA.",
    downloadName: "legislacao-feiras-hortas.pdf"
  },
  {
    id: 5,
    icon: "📄",
    bgImage: "https://cdn1.msnoticias.com.br/Folder/2026/11/5b3912af-f949-4ff3-9114-42d2cb375729/conversions/diogrande2-large.webp",
    tag: "PUBLICAÇÃO",
    title: "Homologação resultados PAA",
    description: "Homologação Publicada dos classificados do PAA 2026",
    accessUrl: "https://diogrande.campogrande.ms.gov.br/download_edicao/eyJjb2RpZ29kaWEiOiIxMDU3MSJ9.pdf",
    fileUrl: "https://diogrande.campogrande.ms.gov.br/download_edicao/eyJjb2RpZ29kaWEiOiIxMDU3MSJ9.pdf",
    downloadName: "resultado-paa.pdf"
  },
  {
    id: 6,
    icon: "📄",
    bgImage: "https://cdn1.msnoticias.com.br/Folder/2026/11/5b3912af-f949-4ff3-9114-42d2cb375729/conversions/diogrande2-large.webp",
    tag: "Decreto",
    title: "Lei 6514 Plano dMunicipal de Agricultura Urbana",
    description: "institui o Plano Municipal de Agricultura Urbana de Campo Grande.",
    accessUrl: "https://drive.google.com/file/d/1gmMclvhvv3NZqpF6EcOGpD_N5vDvnEEc/view",
    fileUrl: "https://drive.google.com/file/d/1gmMclvhvv3NZqpF6EcOGpD_N5vDvnEEc/view",
    downloadName: "lei-6514-pmau.pdf"
  },
  {
    id: 7,
    icon: "📄",
    bgImage: "https://cdn1.msnoticias.com.br/Folder/2026/11/5b3912af-f949-4ff3-9114-42d2cb375729/conversions/diogrande2-large.webp",
    tag: "Decreto",
    title: "LEI n. 6.374 - Feiras Livres",
    description: "Institui o Conselho Municipal das Feiras Livres e dá outras providência.",
    accessUrl: "https://www.campogrande.ms.gov.br/aaoc/conselhos/cmfl-conselho-municipal-das-feiras-livres/",
    fileUrl: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/136/2024/06/L-6374-DE-2019.pdf?_gl=1*1yg9uqz*_ga*MTY3Njg0NDkxNy4xNzcwMTIxODU2*_ga_5GSFXRRENZ*czE3OTc0MjcxOTgkbzMyNCRnMSR0MTc5NzQyNzU3MiRqNjAkbDAkaDA.",
    downloadName: "lei-6374-feiras-livres.pdf"
  },
  {
    id: 8,
    icon: "📄",
    bgImage: "https://cdn1.msnoticias.com.br/Folder/2026/11/5b3912af-f949-4ff3-9114-42d2cb375729/conversions/diogrande2-large.webp",
    tag: "Conselho",
    title: "CMDRS",
    description: "Conselho Municipa Rural Sustentável",
    accessUrl: "https://www.campogrande.ms.gov.br/aaoc/conselhos/cmdrs-conselho-municipal-rural-sustentavel/",
    fileUrl: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/136/2024/06/L-4477-DE-2007.pdf?_gl=1*jr5m9x*_ga*MTY3Njg0NDkxNy4xNzcwMTIxODU2*_ga_5GSFXRRENZ*czE3OTc0MjcxOTgkbzMyNCRnMSR0MTc5NzQyNzY3NyRqNjAkbDAkaDA.",
    downloadName: "cmdrs.pdf"
  },
  {
    id: 9,
    icon: "📄",
    bgImage: "https://cdn1.msnoticias.com.br/Folder/2026/11/5b3912af-f949-4ff3-9114-42d2cb375729/conversions/diogrande2-large.webp",
    tag: "Conselho",
    title: "Conselho Municipa de Segurança Alimentar e Nutricional",
    description: "Decreto do COMSAN",
    accessUrl: "https://sites.google.com/view/portalgaf/atividades/conselhos#h.8pk6l6as2dcr",
    fileUrl: "https://sites.google.com/view/portalgaf/atividades/conselhos#h.8pk6l6as2dcr",
    downloadName: "norma-09.pdf"
  },
  {
    id: 10,
    icon: "📄",
    bgImage: "",
    tag: "",
    title: "Lei / Decreto 10 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar norma futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "norma-10.pdf"
  },
  {
    id: 11,
    icon: "📄",
    bgImage: "",
    tag: "CARD 11",
    title: "Lei / Decreto 11 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar norma futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "norma-11.pdf"
  },
  {
    id: 12,
    icon: "📄",
    bgImage: "",
    tag: "CARD 12",
    title: "Lei / Decreto 12 – Em branco / Editar",
    description: "Espaço reservado para adicionar ou alterar norma futuramente.",
    accessUrl: "",
    fileUrl: "",
    downloadName: "norma-12.pdf"
  }
];

const GRID_CARDS = LAWS_CATALOG.slice(0, 12);

const cardsGridEl = document.getElementById("lawsCardsGrid");
const titleListEl = document.getElementById("lawsTitleList");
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
      .catch(() => {});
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
    link.download = item.downloadName || item.fileUrl.split("/").pop() || "documento.pdf";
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
  link.download = `${item.downloadName || "documento"}.txt`;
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
    card.className = "law-card";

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
        <span class="card-tag">${item.tag || "NORMA"}</span>
        <div class="card-icon" aria-hidden="true">${item.icon || "📜"}</div>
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
  const matches = LAWS_CATALOG.filter(item =>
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
        <span class="item-title">${item.icon || "📜"} ${item.title}</span>
        <span class="item-sub">${item.tag || "Norma"}</span>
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
      const found = LAWS_CATALOG.find(r => r.id === Number(btn.dataset.id));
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
