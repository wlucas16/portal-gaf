/* =========================================================
   0. CREDENCIAIS E CONTROLE DE ACESSO (BLOQUEIO ADMIN)
========================================================= */
const ADMIN_CREDENTIALS = {
  login: "admin",
  senha: "gaf@2026"
};

let isPageAuthenticated = false;

function notifyParentHeight() {
  const height = Math.max(
    document.documentElement.scrollHeight,
    document.body ? document.body.scrollHeight : 0
  );
  window.parent.postMessage({
    type: "gaf-embedded-report-height",
    height: height
  }, "*");
}

function applyAccessState() {
  const backdrop = document.getElementById("authModalBackdrop");
  const statusBadge = document.getElementById("adminStatusBadge");

  if (!isPageAuthenticated) {
    document.body.classList.add("auth-locked");
    backdrop.classList.remove("hidden");
    if (statusBadge) {
      statusBadge.textContent = "🔒 Bloqueado";
      statusBadge.classList.add("locked");
    }
  } else {
    document.body.classList.remove("auth-locked");
    backdrop.classList.add("hidden");
    if (statusBadge) {
      statusBadge.textContent = "🔓 Administrador";
      statusBadge.classList.remove("locked");
    }
  }

  notifyParentHeight();
}

document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const loginInput = document.getElementById("adminLogin").value.trim();
  const senhaInput = document.getElementById("adminPassword").value;
  const errorEl = document.getElementById("authErrorMsg");

  if (loginInput === ADMIN_CREDENTIALS.login && senhaInput === ADMIN_CREDENTIALS.senha) {
    isPageAuthenticated = true;
    errorEl.classList.remove("visible");
    applyAccessState();
  } else {
    errorEl.classList.add("visible");
  }
});

document.getElementById("btnLockAgain").addEventListener("click", () => {
  isPageAuthenticated = false;
  document.getElementById("adminPassword").value = "";
  document.getElementById("authErrorMsg").classList.remove("visible");
  const viewerBox = document.getElementById("viewerBox");
  const externalSheetFrame = document.getElementById("externalSheetFrame");
  if (viewerBox && !viewerBox.hidden) {
    viewerBox.hidden = true;
    externalSheetFrame.src = "about:blank";
  }
  applyAccessState();
});

/* =========================================================
   1. CADASTRO DAS PLANILHAS E PASTAS EXTERNAS
   Dica para Google Sheets:
   - accessUrl: Link normal de edição/visualização no Drive/Sheets
   - embedUrl: Link terminado em /preview ou /pubhtml?widget=true&headers=false
========================================================= */
const externalSheets = [
  {
    id: "paa-controle-entregas",
    name: "Controle de Entregas e Cronograma – PAA 2026",
    tag: "PAA",
    type: "Planilha Google Sheets",
    accessUrl: "https://docs.google.com/spreadsheets/d/16Pt-0w1GIjzuITOgL4zPIH3bWuKS2owwUlW8gvZ4SH0/edit?usp=sharing",
    embedUrl: "https://docs.google.com/spreadsheets/d/16Pt-0w1GIjzuITOgL4zPIH3bWuKS2owwUlW8gvZ4SH0/edit?usp=sharing"
  },
  {
    id: "patrulha-gradeacao",
    name: "Escala e Horímetro – Patrulha Agrícola Mecanizada",
    tag: "Patrulha Agrícola",
    type: "Planilha Google Sheets",
    accessUrl: "https://docs.google.com/spreadsheets/d/1K7PAwGpHWwb1ijZtmKEs-47tKe9wQxwiv7rPkD_usQE/edit?usp=sharing",
    embedUrl: "https://docs.google.com/spreadsheets/d/1K7PAwGpHWwb1ijZtmKEs-47tKe9wQxwiv7rPkD_usQE/edit?usp=sharing"
  },
  {
    id: "feiras-mapeamento",
    name: "Cadastro Geral de Feirantes e Barracas",
    tag: "Feiras e Hortas",
    type: "Planilha Google Sheets",
    accessUrl: "https://docs.google.com/spreadsheets/d/1esDtg92b_Dg0roK96dhf_utLJQ9D8K1DtH31VVOILyQ/edit?usp=sharing",
    embedUrl: "https://docs.google.com/spreadsheets/d/1esDtg92b_Dg0roK96dhf_utLJQ9D8K1DtH31VVOILyQ/edit?usp=sharing"
  },
  {
    id: "pasta-documentos-gaf",
    name: "Pasta Compartilhada – Planilhas Administrativas GAF",
    tag: "Pastas / Drive",
    type: "Pasta Google Drive",
    accessUrl: "https://drive.google.com/drive/folders/1wbhjasA6RmyjPscu_rEDdbGvNw5wNmfT?usp=sharing",
    embedUrl: "https://drive.google.com/drive/folders/1wbhjasA6RmyjPscu_rEDdbGvNw5wNmfT?usp=sharing"
  },
  {
    id: "comunidades",
    name: "Comunidades do Municipio de Campo Grande",
    tag: "Comunidades",
    type: "Planilha Google Sheets",
    accessUrl: "https://docs.google.com/spreadsheets/d/1EZjusqBgw5CfSDueNk7gWKA-K2t4m65tLzxlOs_elbw/edit?usp=sharing",
    embedUrl: "https://docs.google.com/spreadsheets/d/1EZjusqBgw5CfSDueNk7gWKA-K2t4m65tLzxlOs_elbw/edit?usp=sharing"
  },
  {
    id: "entregas-de-mudas",
    name: "Painel de Entrega de Mudas 2026",
    tag: "Relatorio Mudas",
    type: "Planilha Google Sheets",
    accessUrl: "https://docs.google.com/spreadsheets/d/1u-nbp0DMjL0y5a2A-klO4wXbzHVN5Mrylr_OM6z8Iy0/edit?usp=sharing",
    embedUrl: "https://docs.google.com/spreadsheets/d/1u-nbp0DMjL0y5a2A-klO4wXbzHVN5Mrylr_OM6z8Iy0/edit?usp=sharing"
  },
  {
    id: "cadastro-produtor",
    name: "Painel Cadastro Produtor",
    tag: "Cadastro Produtor",
    type: "Planilha Google Sheets",
    accessUrl: "https://docs.google.com/spreadsheets/d/17v33Trbqkd194TTBMtfBi-N6Pv0LURLFHddrw2Tm5d4/edit?usp=sharing",
    embedUrl: "https://docs.google.com/spreadsheets/d/17v33Trbqkd194TTBMtfBi-N6Pv0LURLFHddrw2Tm5d4/edit?usp=sharing"
  },
  {
    id: "cadastro-produtor-geral",
    name: "Painel Cadastro Geral Produtor",
    tag: "Cadastro Geral Produtor",
    type: "Planilha Google Sheets",
    accessUrl: "https://docs.google.com/spreadsheets/d/11zE0SFJ28HpWnmYNtNTFC0UL2SF2ycHR-LgW9MRtovk/edit?usp=sharing",
    embedUrl: "https://docs.google.com/spreadsheets/d/11zE0SFJ28HpWnmYNtNTFC0UL2SF2ycHR-LgW9MRtovk/edit?usp=sharing"
  }
];

/* =========================================================
   2. SINCRONIZAR TEMA CLARO / ESCURO COM O PORTAL PRINCIPAL
========================================================= */
function syncTheme() {
  try {
    const isDark = localStorage.getItem("gaf-theme") === "dark" ||
                   window.parent.document.body.classList.contains("dark");
    document.body.classList.toggle("dark", isDark);
  } catch (e) {}
}
syncTheme();
window.addEventListener("storage", syncTheme);

/* =========================================================
   3. RENDERIZAÇÃO DOS CARDS E CONTROLE DO QUADRO
========================================================= */
const grid = document.getElementById("sheetsGrid");
const viewerBox = document.getElementById("viewerBox");
const viewerTitle = document.getElementById("viewerTitle");
const viewerTag = document.getElementById("viewerTag");
const viewerExternalLink = document.getElementById("viewerExternalLink");
const externalSheetFrame = document.getElementById("externalSheetFrame");
const closeViewerBtn = document.getElementById("closeViewer");
const searchInput = document.getElementById("sheetSearch");

let activeTag = "todas";
let currentOpenedId = null;

function renderSheets() {
  const query = searchInput.value.toLocaleLowerCase("pt-BR").trim();
  grid.replaceChildren();

  const filtered = externalSheets.filter(item => {
    const matchTag = activeTag === "todas" || item.tag === activeTag;
    const matchText =
      item.name.toLocaleLowerCase("pt-BR").includes(query) ||
      item.tag.toLocaleLowerCase("pt-BR").includes(query) ||
      item.type.toLocaleLowerCase("pt-BR").includes(query);
    return matchTag && matchText;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "no-results";
    empty.textContent = "Nenhuma planilha ou pasta encontrada com esse filtro.";
    grid.appendChild(empty);
    notifyParentHeight();
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "sheet-card" + (currentOpenedId === item.id ? " active-sheet" : "");

    card.innerHTML = `
      <div class="sheet-header">
        <div class="module-icon">${item.tag === "Pastas / Drive" ? "📁" : "📊"}</div>
        <span class="sheet-tag">${item.tag}</span>
      </div>
      <div>
        <h3 style="font-size:15px; margin-bottom:4px;">${item.name}</h3>
        <p style="font-size:11px; color:var(--muted);">${item.type}</p>
      </div>
      <div class="sheet-actions">
        <button type="button" class="btn-sheet btn-view" data-view="${item.id}">
          👁️ Visualizar
        </button>
        <a href="${item.accessUrl}" target="_blank" rel="noopener noreferrer" class="btn-sheet btn-access">
          ↗ Acessar
        </a>
      </div>
    `;

    card.querySelector("[data-view]").addEventListener("click", () => openSheetViewer(item));
    grid.appendChild(card);
  });

  notifyParentHeight();
}

function openSheetViewer(item) {
  if (!isPageAuthenticated) {
    applyAccessState();
    return;
  }
  currentOpenedId = item.id;
  viewerTitle.textContent = item.name;
  viewerTag.textContent = item.tag;
  viewerExternalLink.href = item.accessUrl;
  externalSheetFrame.src = item.embedUrl;

  viewerBox.hidden = false;
  renderSheets();

  setTimeout(() => {
    notifyParentHeight();
    viewerBox.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}

closeViewerBtn.addEventListener("click", () => {
  viewerBox.hidden = true;
  externalSheetFrame.src = "about:blank";
  currentOpenedId = null;
  renderSheets();
});

document.querySelectorAll("#tagFilters .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tagFilters .filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTag = btn.dataset.tag;
    renderSheets();
  });
});

searchInput.addEventListener("input", renderSheets);
window.addEventListener("load", notifyParentHeight);
window.addEventListener("resize", notifyParentHeight);

renderSheets();
applyAccessState();
