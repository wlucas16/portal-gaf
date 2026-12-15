/* =====================================================================
   CONFIGURAÇÃO DO CALENDÁRIO – LISTA GERAL DE REUNIÕES E EVENTOS
   - Apenas compromissos do tipo "REUNIÃO" ou "EVENTO" são destacados
   - A exibição na Lista Geral é ordenada automaticamente por data
     (campo isoDate no formato "AAAA-MM-DD" + time "HH:MM")
===================================================================== */
const DRIVE_FOLDER_ID = "1EfjC3tsgkzRX1jGyfBFLlfQiCWcQvztgaXO7w6cOAzwD6CP4D0S5Tx531h_0GpQ8KhYpl_b7";

const CALENDAR_EVENTS_CATALOG = [
  {
    id: 1,
    type: "EVENTO",
    status: "Realizado",
    isoDate: "2026-04-11",
    date: "11/04/2026",
    time: "08:00",
    title: "Agro Social – Comunidade Três Corações",
    location: "Comunidade Três Corações – Campo Grande/MS",
    team: "Equipe GAF / SEMADES",
    details: "Atendimento itinerante do programa Agro Social na Comunidade Três Corações com escuta de demandas, assistência técnica, atualização de cadastros e fortalecimento da produção rural."
  },
  {
    id: 2,
    type: "EVENTO",
    status: "Realizado",
    isoDate: "2026-05-09",
    date: "09/05/2026",
    time: "08:00",
    title: "Agro Social – Comunidade Quilombola",
    location: "Comunidade Quilombola – Campo Grande/MS",
    team: "Equipe GAF / SEMADES e Parceiros",
    details: "Ação integrada do programa Agro Social levando serviços da Gerência de Agricultura Familiar diretamente aos produtores locais, com demandas da Patrulha Agrícola Mecanizada e orientações de políticas públicas."
  },
  {
    id: 3,
    type: "EVENTO",
    status: "Realizado",
    isoDate: "2026-08-29",
    date: "29/08/2026",
    time: "08:00",
    title: "Agro Social – Distrito de Rochedinho",
    location: "Distrito de Rochedinho – Campo Grande/MS",
    team: "Equipe GAF / Patrulha Agrícola / SEMADES",
    details: "Encontro com produtores rurais de Rochedinho para atendimento técnico, inscrição no PAA, emissão de documentos e planejamento de mecanização agrícola."
  },
  {
    id: 4,
    type: "REUNIÃO",
    status: "Realizada",
    isoDate: "2026-10-22",
    date: "22/10/2026",
    time: "09:00",
    title: "Reunião de Assinatura e Alinhamento – PAA",
    location: "SEMADES – Campo Grande/MS",
    team: "Gestão PAA / GAF / Agricultores Familiares",
    details: "Reunião institucional com agricultores familiares para assinatura de termos, conferência de cronograma de entregas e alinhamento operacional do Programa de Aquisição de Alimentos (PAA)."
  },
  {
    id: 5,
    type: "REUNIÃO",
    status: "Realizada",
    isoDate: "2026-11-10",
    date: "10/11/2026",
    time: "14:00",
    title: "Capacitação e Reunião Técnica – Negócio Certo Rural (NCR)",
    location: "Polo Rural / SEMADES – Campo Grande/MS",
    team: "GAF / SEMADES e Parceiros",
    details: "Encontro voltado ao planejamento, controle de custos, organização financeira e viabilidade de pequenos negócios rurais para agricultores familiares."
  },
  {
    id: 6,
    type: "REUNIÃO",
    status: "Agendada",
    isoDate: "2026-12-18",
    date: "18/12/2026",
    time: "09:00",
    title: "Reunião de Planejamento Anual e Balanço GAF 2026/2027",
    location: "Sala de Reuniões SEMADES – Campo Grande/MS",
    team: "Coordenação e Equipe Técnica GAF",
    details: "Fechamento dos indicadores de 2026 (PAA, Patrulha Agrícola, Hortas Urbanas, Feiras Livres e Agro Social) e definição do calendário de ações para o primeiro trimestre de 2027."
  }
];

const driveFrameEl = document.getElementById("calendarDriveFrame");
const viewModeBtns = document.querySelectorAll(".view-mode-btn");
const generalListEl = document.getElementById("calendarGeneralList");
const countBadgeEl = document.getElementById("calendarCountBadge");
const searchInputEl = document.getElementById("calendarSearchInput");
const filterPillBtns = document.querySelectorAll(".filter-pill");

/* MODAL */
const viewerModalEl = document.getElementById("calendarViewerModal");
const viewerTagEl = document.getElementById("viewerModalTag");
const viewerTitleEl = document.getElementById("viewerModalTitle");
const viewerSubtitleEl = document.getElementById("viewerModalSubtitle");
const viewerDateEl = document.getElementById("viewerModalDate");
const viewerLocationEl = document.getElementById("viewerModalLocation");
const viewerTeamEl = document.getElementById("viewerModalTeam");
const viewerDetailsEl = document.getElementById("viewerModalDetails");
const viewerPrintBtn = document.getElementById("viewerPrintBtn");
const viewerCloseBtn = document.getElementById("viewerCloseBtn");

let activeTypeFilter = "ALL";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseSortableTimestamp(item) {
  if (item.isoDate) {
    const timePart = item.time && /^\d{2}:\d{2}$/.test(item.time.trim()) ? item.time.trim() : "00:00";
    const parsed = Date.parse(`${item.isoDate}T${timePart}:00`);
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (item.date && /^\d{2}\/\d{2}\/\d{4}$/.test(item.date.trim())) {
    const [dd, mm, yyyy] = item.date.trim().split("/");
    const parsed = Date.parse(`${yyyy}-${mm}-${dd}T00:00:00`);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return Number.MAX_SAFE_INTEGER;
}

function renderGeneralList() {
  const query = (searchInputEl.value || "").trim().toLocaleLowerCase("pt-BR");

  // Filtra apenas REUNIÃO ou EVENTO, aplica filtro de tipo/busca e ordena por data
  const filteredSorted = CALENDAR_EVENTS_CATALOG
    .filter(item => {
      const normalizedType = String(item.type || "").toUpperCase();
      if (normalizedType !== "REUNIÃO" && normalizedType !== "EVENTO") return false;
      if (activeTypeFilter !== "ALL" && normalizedType !== activeTypeFilter) return false;
      if (!query) return true;

      const haystack = `${item.title} ${item.date} ${item.location} ${item.team} ${item.type} ${item.status || ""}`.toLocaleLowerCase("pt-BR");
      return haystack.includes(query);
    })
    .sort((a, b) => parseSortableTimestamp(a) - parseSortableTimestamp(b));

  countBadgeEl.textContent = `${filteredSorted.length} registro${filteredSorted.length === 1 ? "" : "s"}`;
  generalListEl.innerHTML = "";

  if (filteredSorted.length === 0) {
    generalListEl.innerHTML = `<li class="empty-list">Nenhuma reunião ou evento encontrado para os filtros selecionados.</li>`;
    notifyParentHeight();
    return;
  }

  filteredSorted.forEach(item => {
    const isReuniao = String(item.type).toUpperCase() === "REUNIÃO";
    const li = document.createElement("li");
    li.className = `calendar-list-item ${isReuniao ? "is-reuniao" : "is-evento"}`;

    li.innerHTML = `
      <div class="item-left">
        <div class="item-date-box">
          <span class="item-date-day">📅 ${escapeHtml(item.date || "--/--/2026")}</span>
          <span class="item-date-time">${item.time ? `🕒 ${escapeHtml(item.time)}` : "Dia todo"}</span>
        </div>

        <div class="item-content">
          <div class="item-badges">
            <span class="type-badge ${isReuniao ? "reuniao" : "evento"}">${escapeHtml(item.type)}</span>
            ${item.status ? `<span class="status-badge">${escapeHtml(item.status)}</span>` : ""}
          </div>
          <span class="item-title">${escapeHtml(item.title)}</span>
          <div class="item-meta">📍 ${escapeHtml(item.location || "Campo Grande/MS")} • 👥 ${escapeHtml(item.team || "GAF / SEMADES")}</div>
        </div>
      </div>

      <div class="item-actions">
        <button type="button" class="btn-item btn-view-details" data-id="${item.id}">Visualizar</button>
      </div>
    `;

    generalListEl.appendChild(li);
  });

  generalListEl.querySelectorAll(".btn-view-details").forEach(btn => {
    btn.addEventListener("click", () => {
      const found = CALENDAR_EVENTS_CATALOG.find(ev => ev.id === Number(btn.dataset.id));
      if (found) openViewerModal(found);
    });
  });

  notifyParentHeight();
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

function openViewerModal(item) {
  viewerTagEl.textContent = item.type || "COMPROMISSO";
  viewerTitleEl.textContent = item.title;
  viewerSubtitleEl.textContent = `📅 ${item.date || "--/--/2026"}${item.time ? ` às ${item.time}` : ""} • 📍 ${item.location || "Campo Grande/MS"}`;
  viewerDateEl.textContent = `${item.date || "--/--/2026"}${item.time ? ` • ${item.time}` : ""}`;
  viewerLocationEl.textContent = item.location || "Não informado";
  viewerTeamEl.textContent = `${item.status ? `[${item.status}] ` : ""}${item.team || "GAF / SEMADES"}`;
  viewerDetailsEl.textContent = item.details || "Sem descrição cadastrada.";

  positionViewerInViewport();
  viewerModalEl.classList.add("open");
}

function closeViewerModal() {
  viewerModalEl.classList.remove("open");
}

/* ALTERNAR VISUALIZAÇÃO LISTA / GRADE NO FRAME DO DRIVE */
viewModeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    viewModeBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const mode = btn.dataset.view === "grid" ? "grid" : "list";
    driveFrameEl.src = `https://drive.google.com/embeddedfolderview?id=${DRIVE_FOLDER_ID}#${mode}`;
  });
});

/* FILTROS POR TIPO E BUSCA */
filterPillBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterPillBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTypeFilter = btn.dataset.type || "ALL";
    renderGeneralList();
  });
});

searchInputEl.addEventListener("input", renderGeneralList);

viewerPrintBtn.addEventListener("click", () => window.print());
viewerCloseBtn.addEventListener("click", closeViewerModal);
viewerModalEl.addEventListener("click", e => {
  if (e.target === viewerModalEl) closeViewerModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && viewerModalEl.classList.contains("open")) closeViewerModal();
});

/* OCULTA BARRA SUPERIOR SE EMBUTIDA NO INDEX.HTML E AJUSTA ALTURA DO IFRAME */
function notifyParentHeight() {
  if (window.parent && window.parent !== window) {
    const navBar = document.querySelector(".gaf-subpage-bar");
    if (navBar) navBar.style.display = "none";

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

renderGeneralList();

window.addEventListener("load", () => {
  notifyParentHeight();
  setTimeout(notifyParentHeight, 300);
});
window.addEventListener("resize", notifyParentHeight);