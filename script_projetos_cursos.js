/* =====================================================================
   CONFIGURAÇÃO DE PROJETOS E CURSOS (1 CARD LARGO POR LINHA)
   Idêntico ao modelo de Reuniões e Eventos:
   - Tags sugeridas: "NCR", "SENAR", "ASSOCIATIVISMO", "QUALIFICAÇÃO", etc.
   - mainPhoto: URL da foto principal (esquerda do card)
   - galleryPhotos: array com quantas URLs de fotos quiser (galeria ao lado)
   - Ao clicar em "Imprimir" no modal, monta a ficha A4 formatada com
     os mesmos parâmetros da ficha de download (cabeçalho institucional,
     metadados, descrição, link externo e fotos) e abre a impressão A4.
===================================================================== */
const COURSES_CATALOG = [
  {
    id: 1,
    tag: "NCR",
    title: "NCR – Negócio Certo Rural (Gestão da Propriedade Familiar)",
    date: "10/11/2026",
    location: "Polo Rural / SEMADES – Campo Grande/MS",
    team: "GAF / SEMADES e Parceiros",
    mainPhoto: "https://lh3.googleusercontent.com/d/1QLwy8xHyEe-6KdmcBPUO-JA86G-aVJcY",
    galleryPhotos: [
      "https://lh3.googleusercontent.com/d/1m5OBYsz9-EuQMDaWSP2SgoT5JxaA_bAW",
      "https://lh3.googleusercontent.com/d/1kqNgcLdo7EOdCKT2zBVBQXDeJUp7iFko",
      "https://lh3.googleusercontent.com/d/1PFmmZ9B6sPKS7D9RGvZdP3iEb8gt7r9W",
      "https://lh3.googleusercontent.com/d/1QLwy8xHyEe-6KdmcBPUO-JA86G-aVJcY",
      "https://lh3.googleusercontent.com/d/1m5OBYsz9-EuQMDaWSP2SgoT5JxaA_bAW",
      "https://lh3.googleusercontent.com/d/1PXXkCXBLzMGr1jRMJHBg2XAo2Kwoukfa"
    ],
    summary: "Capacitação voltada ao planejamento, controle de custos, organização financeira e viabilidade de pequenos negócios rurais para agricultores familiares.",
    details: "O programa Negócio Certo Rural (NCR) orienta produtores e produtoras da agricultura familiar na elaboração de planos de negócio, levantamento de receitas e despesas, precificação de produtos e tomada de decisão sustentável na propriedade.",
    externalNews: {
      title: "Agricultores familiares participam de capacitação do Negócio Certo Rural",
      sourceName: "Portal Institucional / SEMADES",
      url: ""
    },
    accessUrl: ""
  },
  {
    id: 2,
    tag: "SENAR",
    title: "Curso Técnico em Parceria com o SENAR-MS",
    date: "18/11/2026",
    location: "Comunidades Rurais – Campo Grande/MS",
    team: "GAF / SEMADES e SENAR-AR/MS",
    mainPhoto: "https://lh3.googleusercontent.com/d/19kvaVhwb3xH79V3AORoRborzLoIOoX1s",
    galleryPhotos: ["https://lh3.googleusercontent.com/d/1GEVMKWslGoKUu7yWbFB1LxemNCDNWtCV", 
                    "https://lh3.googleusercontent.com/d/1a0WW8soED-2Nh0uvMsl_4bMh6L346LmT", 
                    "https://lh3.googleusercontent.com/d/1iZyNLzkXjpiAhUJY_xINtPOSz85H0UuA", 
                    "https://lh3.googleusercontent.com/d/1tMbK9BC1JVDQDnWsVl2E1p7IkbaTAS1r", 
                    "https://lh3.googleusercontent.com/d/1qCaJfDsQuJKBOkU_Y-bqYBwOuTDOTMNs", 
                    "https://lh3.googleusercontent.com/d/1xVC8Lm7aYL7M3Nl3m-t6sERqFN023uxr"],
    summary: "Qualificação prática em manejo produtivo, boas práticas agropecuárias, horticultura e processamento artesanal em parceria com o SENAR.",
    details: "Ação conjunta entre a Gerência de Agricultura Familiar (GAF/SEMADES) e o SENAR-MS levando cursos práticos com certificação para produtores rurais, fortalecendo a produtividade, a segurança alimentar e a geração de renda no campo.",
    externalNews: {
      title: "Parceria entre Prefeitura e SENAR amplia cursos gratuitos no meio rural",
      sourceName: "Portal Institucional / SEMADES",
      url: "https://drive.google.com/drive/folders/16cTuQpdrcshzUnPbzZZ-zw5pnDAr7GWC?usp=drive_link"
    },
    accessUrl: "https://drive.google.com/drive/folders/16cTuQpdrcshzUnPbzZZ-zw5pnDAr7GWC?usp=drive_link"
  },
  {
    id: 3,
    tag: "AGRICULTURA FAMILIAR",
    title: "Semades apresenta soluções práticas para melhorar a produção no campo",
    date: "24/06/2025",
    location: "Campo Grande/MS – Comunidades e Associações Rurais",
    team: "GAF / SEMADES / SENAR-MS / Sindicato Rural de Campo Grande",
    mainPhoto: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/06/Reuniao-GAF-23-06-25-1-1536x866.jpeg",
    galleryPhotos: ["https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/06/Reuniao-GAF-23-06-25-3-1024x576.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/06/Reuniao-GAF-23-06-25-1-1536x866.jpeg", "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/06/Reuniao-GAF-23-06-25-3-1024x576.jpeg", "", "", ""],
    summary: "A Semades apresentou um plano de ação para fortalecer a agricultura familiar em Campo Grande, com participação de representantes de 25 comunidades e associações rurais. A iniciativa prevê assistência técnica, capacitação, organização documental e parcerias para melhorar a produção e a comercialização dos produtos.",
    details: "A Secretaria Municipal de Meio Ambiente, Gestão Urbana e Desenvolvimento Econômico, Turístico e Sustentável (Semades) apresentou um plano de ação voltado à organização da cadeia produtiva e ao escoamento da produção das propriedades rurais de Campo Grande. O encontro reuniu representantes de 25 comunidades e associações rurais, com o objetivo de tornar as organizações mais estruturadas, eficientes e rentáveis, fortalecendo a agricultura familiar. Entre as ações previstas estão orientação e assistência técnica, qualificações específicas, organização documental, apresentação de programas institucionais, estabelecimento de parcerias e implementação de novas tecnologias. A iniciativa conta com a colaboração do SENAR/MS e do Sindicato Rural de Campo Grande, buscando ampliar as oportunidades de capacitação e oferecer apoio aos produtores desde o planejamento da produção até a comercialização. Também foi anunciada uma nova edição da Ação Agro Social, prevista para 5 de julho, na Escola Municipal Agrícola Governador Arnaldo Estevão de Figueiredo, na região das Três Barras.",
    externalNews: {
        title: "Semades apresenta soluções práticas para melhorar a produção no campo",
        sourceName: "Prefeitura de Campo Grande – CGNotícias",
        url: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/semades-apresenta-solucoes-praticas-para-melhorar-a-producao-no-campo/"
    },
    accessUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/semades-apresenta-solucoes-praticas-para-melhorar-a-producao-no-campo/"
},
  {
    id: 4,
    tag: "AGRICULTURA FAMILIAR",
    title: "AgroIntegra CG – Conectando o Campo à Alimentação Escolar",
    date: "24/10/2025",
    location: "Campo Grande/MS – Comunidades Rurais e Hortas Urbanas",
    team: "GAF / SEMADES / SENAR-MS / FAMASUL",
    mainPhoto: "https://www.senarms.org.br/sites/default/files/blog/900%20600%20iagro%20integra_0.JPG",
    galleryPhotos: ["https://www.senarms.org.br/sites/default/files/blog/900%20600%20iagro%20integra_0.JPG", 
                    "https://lh3.googleusercontent.com/d/121XRuUW44MJ0wRM4gb9JJ1lqWGgPH4NB", 
                    "https://lh3.googleusercontent.com/d/1whiWPx91ecqufuBgeS9vmPi0lgD_NHjR", 
                    "https://lh3.googleusercontent.com/d/1OHoIPHE3qDKWBI8NdAxhDS04h0yAxQ67", 
                    "https://lh3.googleusercontent.com/d/1Lna55mX6dwmmemdy-VRKH_I8VRju-auw", 
                    "https://lh3.googleusercontent.com/d/1TbJor30xOVpbs4Kmli0IpTdzMfkU5tMn"],
    summary: "Parceria entre a Prefeitura de Campo Grande e o SENAR/MS para fortalecer a agricultura familiar, beneficiando inicialmente 240 participantes, entre produtores rurais e hortas urbanas, com assistência técnica, qualificação profissional e oportunidades de comercialização.",
    details: "O projeto AgroIntegra CG – Conectando o Campo à Alimentação Escolar surgiu a partir de um Termo de Cooperação firmado entre a Prefeitura Municipal de Campo Grande e o Serviço Nacional de Aprendizagem Rural (SENAR/MS), com apoio da FAMASUL e do Sindicato Rural de Campo Grande. A iniciativa tem como objetivo integrar a produção rural e urbana às políticas públicas de comercialização, especialmente ao Programa Nacional de Alimentação Escolar (PNAE). A parceria prevê ações de assistência técnica e gerencial, qualificação profissional, inovação tecnológica e sustentabilidade, com meta inicial de atender 240 participantes, sendo 170 produtores rurais e 70 hortas urbanas. O trabalho também busca superar dificuldades relacionadas à documentação, logística, organização associativa e acesso à assistência técnica, preparando os agricultores para ingressarem no mercado formal, diversificarem a produção, ampliarem a renda familiar e fornecerem alimentos para a alimentação escolar do município.",
    externalNews: {
        title: "Mais de 200 produtores de Campo Grande serão beneficiados com nova parceria firmada entre Senar/MS e Prefeitura",
        sourceName: "SENAR/MS – Sistema FAMASUL",
        url: "https://www.senarms.org.br/noticias/mais-de-200-produtores-de-campo-grande-ser%C3%A3o-beneficiados-com-nova-parceria-firmada-entre"
    },
    accessUrl: ""
},
   {
    id: 5,
    tag: "AGRICULTURA FAMILIAR",
    title: "Desenrola Rural fortalece a Agricultura Familiar em Campo Grande",
    date: "21/07/2025",
    location: "Assentamentos Rurais – Campo Grande/MS",
    team: "SEMADES / Banco do Brasil",
    mainPhoto: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/07/semades_-1536x1157.jpeg",
    galleryPhotos: ["https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/07/semades_-1536x1157.jpeg", 
                    "https://lh3.googleusercontent.com/d/13F2IMVoJxMv5FCYJJQy1hT88NluUWsRC", 
                    "https://lh3.googleusercontent.com/d/13F2IMVoJxMv5FCYJJQy1hT88NluUWsRC", 
                    "https://lh3.googleusercontent.com/d/12c2WzBuTcbby98pLIHD5Tu8A6V_V7inM", 
                    "https://lh3.googleusercontent.com/d/1249r5FJLd6IlYIw7dnVo5FUKJWh9xgG6", ""],
    summary: "Programa Desenrola Rural leva orientação aos agricultores familiares de Campo Grande sobre regularização de dívidas, renegociação de débitos e acesso a novas linhas de crédito rural.",
    details: "Por meio de uma parceria entre a Secretaria Municipal de Meio Ambiente, Gestão Urbana e Desenvolvimento Econômico, Turístico e Sustentável (SEMADES) e o Banco do Brasil, foram realizadas ações de orientação nos assentamentos rurais de Campo Grande. A iniciativa apresenta aos agricultores familiares as condições do Programa Desenrola Rural, instituído pelo Governo Federal, que busca facilitar a regularização de dívidas e ampliar o acesso ao crédito por meio do Pronaf, contemplando os grupos A, A/C e B. A ação contribui para fortalecer a agricultura familiar, recuperar a capacidade de investimento dos produtores, incentivar a retomada da produção de alimentos e promover o desenvolvimento econômico rural.",
    externalNews: {
        title: "Desenrola Rural transforma realidade de agricultores familiares em Campo Grande",
        sourceName: "Prefeitura Municipal de Campo Grande – CGNotícias",
        url: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/desenrola-rural-transforma-realidade-de-agricultores-familiares-em-campo-grande/"
    },
    accessUrl: ""
}
];

const cardsListEl = document.getElementById("coursesCardsList");
const titleListEl = document.getElementById("coursesTitleList");
const countBadgeEl = document.getElementById("coursesCountBadge");
const searchInputEl = document.getElementById("courseSearchInput");

/* VISUALIZADOR MENOR SOBREPOSTO */
const viewerModalEl = document.getElementById("courseViewerModal");
const viewerBadgeEl = document.getElementById("viewerCourseBadge");
const viewerTitleEl = document.getElementById("viewerCourseTitle");
const viewerSubtitleEl = document.getElementById("viewerCourseSubtitle");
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
const viewerPrintBtn = document.getElementById("viewerPrintBtn");
const viewerCloseBtn = document.getElementById("viewerCloseBtn");

let currentViewerCourse = null;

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

/* RENDERIZAR OS CARDS LARGOS (1 POR LINHA COM GALERIA LATERAL) */
function renderCourseCards(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("pt-BR");
  const filtered = COURSES_CATALOG.filter(item => {
    if (!query) return true;
    const haystack = `${item.title} ${item.tag} ${item.location} ${item.summary}`.toLocaleLowerCase("pt-BR");
    return haystack.includes(query);
  });

  cardsListEl.innerHTML = "";

  if (filtered.length === 0) {
    cardsListEl.innerHTML = `<div class="empty-list">Nenhum projeto ou curso encontrado para "${escapeHtmlAttr(filterText)}".</div>`;
    notifyParentHeight();
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "course-wide-card";

    const hasMainPhoto = Boolean(item.mainPhoto && item.mainPhoto.trim());
    const heroMediaHtml = hasMainPhoto
      ? `<img src="${escapeHtmlAttr(item.mainPhoto.trim())}" alt="${escapeHtmlAttr(item.title)}" class="course-hero-img" referrerpolicy="no-referrer" loading="lazy">`
      : `<span class="course-hero-placeholder">📷 Foto do Curso / Projeto</span>`;

    const rawGallery = Array.isArray(item.galleryPhotos) ? item.galleryPhotos : [];
    const filledPhotos = rawGallery.map(p => (p || "").trim()).filter(Boolean);
    const totalCountLabel = filledPhotos.length > 0
      ? `${filledPhotos.length} foto${filledPhotos.length > 1 ? "s" : ""}`
      : `${Math.max(rawGallery.length, 6)} fotos`;

    let sideSlotsHtml = "";
    if (filledPhotos.length > 0) {
      sideSlotsHtml = filledPhotos.map((photoUrl, idx) => `
        <div class="side-photo-slot btn-open-viewer" data-id="${item.id}" title="Clique para ampliar">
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
      <div class="course-hero-col">
        <span class="course-date-badge">📅 ${escapeHtmlAttr(item.date || "--/--/2026")}</span>
        <span class="course-tag-badge">${escapeHtmlAttr(item.tag || "CURSO")}</span>
        ${heroMediaHtml}
      </div>

      <div class="course-content-col">
        <div>
          <h2 class="course-title">${escapeHtmlAttr(item.title)}</h2>
          <div class="course-meta-line">
            <span>📍 ${escapeHtmlAttr(item.location || "Campo Grande/MS")}</span>
            <span>👥 ${escapeHtmlAttr(item.team || "GAF / SEMADES")}</span>
          </div>
          <p class="course-description">${escapeHtmlAttr(item.summary || item.details || "")}</p>
        </div>

        <div class="course-actions">
          ${accessControl}
          <button type="button" class="btn-action btn-open-viewer" data-id="${item.id}">Visualizar</button>
        </div>
      </div>

      <aside class="course-gallery-col" aria-label="Galeria de fotos ao lado">
        <div class="gallery-col-header">
          <span>Galeria de Fotos</span>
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
      const found = COURSES_CATALOG.find(c => c.id === Number(el.dataset.id));
      if (found) openCourseViewer(found);
    });
  });

  notifyParentHeight();
}

/* RENDERIZAR ÍNDICE RÁPIDO INFERIOR */
function renderTitleList(filterText = "") {
  const query = filterText.trim().toLocaleLowerCase("pt-BR");
  const matches = COURSES_CATALOG.filter(item => {
    if (!query) return true;
    const haystack = `${item.title} ${item.tag} ${item.location}`.toLocaleLowerCase("pt-BR");
    return haystack.includes(query);
  });

  countBadgeEl.textContent = `${matches.length} registro${matches.length === 1 ? "" : "s"}`;
  titleListEl.innerHTML = "";

  if (matches.length === 0) {
    titleListEl.innerHTML = `<li class="empty-list">Nenhum registro encontrado.</li>`;
    notifyParentHeight();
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
        <span class="item-sub">📅 ${escapeHtmlAttr(item.date || "--/--/2026")} • ${escapeHtmlAttr(item.tag || "Curso")} • 📍 ${escapeHtmlAttr(item.location || "")}</span>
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
      const found = COURSES_CATALOG.find(c => c.id === Number(btn.dataset.id));
      if (found) openCourseViewer(found);
    });
  });

  notifyParentHeight();
}

/* ABRIR MODAL VISUALIZADOR */
function openCourseViewer(courseItem) {
  if (!courseItem || !viewerModalEl) return;
  currentViewerCourse = courseItem;

  viewerBadgeEl.textContent = courseItem.tag || "PROJETO / CURSO";
  viewerTitleEl.textContent = courseItem.title;
  viewerSubtitleEl.textContent = `Data: ${courseItem.date || "--/--/2026"} • ${courseItem.location || "Campo Grande/MS"}`;
  viewerDateEl.textContent = courseItem.date || "--/--/2026";
  viewerLocationEl.textContent = courseItem.location || "Não informado";
  viewerTeamEl.textContent = courseItem.team || "GAF / SEMADES";
  viewerDetailsEl.textContent = courseItem.details || courseItem.summary || "Sem informações adicionais cadastradas.";

  const newsUrl = courseItem.externalNews?.url?.trim() || "";
  const newsTitle = courseItem.externalNews?.title?.trim() || "";
  const newsSource = courseItem.externalNews?.sourceName?.trim() || "Portal Institucional";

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

  const allPhotos = [];
  if (courseItem.mainPhoto && courseItem.mainPhoto.trim()) {
    allPhotos.push({ src: courseItem.mainPhoto.trim(), alt: `Foto principal - ${courseItem.title}` });
  }
  (courseItem.galleryPhotos || []).forEach((p, idx) => {
    if (p && p.trim()) {
      allPhotos.push({ src: p.trim(), alt: `Foto ${idx + 1} - ${courseItem.title}` });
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

function closeCourseViewer() {
  if (!viewerModalEl) return;
  viewerModalEl.classList.remove("open");
  currentViewerCourse = null;
}

/* =====================================================================
   IMPRIMIR FICHA COM OS MESMOS PARÂMETROS DO BOTÃO "BAIXAR" (A4)
   Gera uma janela/iframe de impressão limpa em formato A4 (margem 10mm,
   largura 190mm/718px, cabeçalho institucional SEMADES/GAF, grade de
   metadados, informações relevantes, notícia externa e galeria de fotos)
   com quebra de página controlada.
===================================================================== */
function triggerCoursePrint(courseItem) {
  if (!courseItem) return;

  const newsUrl = courseItem.externalNews?.url?.trim() || "";
  const newsTitle = courseItem.externalNews?.title?.trim() || "";
  const newsSource = courseItem.externalNews?.sourceName?.trim() || "";

  const rawPhotos = [];
  if (courseItem.mainPhoto?.trim()) rawPhotos.push(courseItem.mainPhoto.trim());
  (courseItem.galleryPhotos || []).forEach(p => {
    if (p?.trim()) rawPhotos.push(p.trim());
  });

  const galleryHtml = rawPhotos.length
    ? rawPhotos.map((src, i) => `
        <div class="print-photo">
          <img src="${escapeHtmlAttr(src)}" alt="Foto ${i + 1}" referrerpolicy="no-referrer">
        </div>
      `).join("")
    : [1, 2, 3, 4, 5, 6].map(n => `
        <div class="print-photo print-photo-empty">Foto ${n}</div>
      `).join("");

  const newsSectionHtml = (newsUrl || newsTitle || newsSource)
    ? `
      <div class="print-news">
        <strong>Publicada em outra fonte:</strong>
        ${newsSource ? `<span>${escapeHtmlAttr(newsSource)}</span>` : ""}
        ${newsTitle ? ` — "${escapeHtmlAttr(newsTitle)}"` : ""}
        ${newsUrl ? `<div class="print-url">Link: ${escapeHtmlAttr(newsUrl)}</div>` : ""}
      </div>
    `
    : "";

  const printDocHtml = `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>${escapeHtmlAttr(courseItem.title)}</title>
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
        .print-photo-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .print-photo {
          height: 155px;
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
          height: 100%;
          object-fit: cover;
        }
        .print-photo-empty {
          height: 85px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #747b8c;
          font-size: 11px;
        }
      </style>
    </head>
    <body>
      <header class="print-header">
        <div class="print-brand">SEMADES • GERÊNCIA DE AGRICULTURA FAMILIAR (PORTAL GAF)</div>
        <h1>${escapeHtmlAttr(courseItem.title)}</h1>
        <div class="print-subtitle">Data: ${escapeHtmlAttr(courseItem.date || "--/--/2026")} • ${escapeHtmlAttr(courseItem.tag || "PROJETO / CURSO")}</div>
      </header>

      <section class="print-meta-grid">
        <div class="print-meta-item">
          <div class="print-meta-label">Data / Período</div>
          <div class="print-meta-value">${escapeHtmlAttr(courseItem.date || "--/--/2026")}</div>
        </div>
        <div class="print-meta-item">
          <div class="print-meta-label">Local / Polo</div>
          <div class="print-meta-value">${escapeHtmlAttr(courseItem.location || "Não informado")}</div>
        </div>
        <div class="print-meta-item">
          <div class="print-meta-label">Parceria / Equipe</div>
          <div class="print-meta-value">${escapeHtmlAttr(courseItem.team || "GAF / SEMADES")}</div>
        </div>
      </section>

      <section class="print-section">
        <h2>Informações Relevantes</h2>
        <div class="print-details">${escapeHtmlAttr(courseItem.details || courseItem.summary || "")}</div>
      </section>

      ${newsSectionHtml}

      <section class="print-section">
        <h2>Galeria de Fotos</h2>
        <div class="print-photo-grid">
          ${galleryHtml}
        </div>
      </section>
    </body>
    </html>
  `;

  // Usa iframe oculto dedicado para imprimir somente a ficha A4 (sem cortar o iframe pai)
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

viewerPrintBtn.addEventListener("click", () => triggerCoursePrint(currentViewerCourse));
viewerCloseBtn.addEventListener("click", closeCourseViewer);
viewerModalEl.addEventListener("click", e => {
  if (e.target === viewerModalEl) closeCourseViewer();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && viewerModalEl.classList.contains("open")) closeCourseViewer();
});

searchInputEl.addEventListener("input", e => {
  renderCourseCards(e.target.value);
  renderTitleList(e.target.value);
});
/* CONVERTER LINKS DE FOTOS DO GOOGLE DRIVE */
function normalizePhotoUrl(url) {
  const clean = String(url || "").trim();
  if (!clean) return "";

  if (clean.startsWith("data:image/")) return clean;

  // Extrai o ID mesmo se for lh3.googleusercontent.com/d/ID/view ou drive.google.com/file/d/ID/view
  const match = clean.match(
    /(?:lh3\.googleusercontent\.com\/d\/|(?:drive|docs)\.google\.com\/(?:file\/d\/|d\/|open\?id=|uc\?.*id=))([a-zA-Z0-9_-]{10,})/
  );
  if (match && match[1]) {
    return `https://lh3.googleusercontent.com/d/${match[1]}`;
  }

  return clean;
}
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

renderCourseCards("");
renderTitleList("");

window.addEventListener("load", () => {
  notifyParentHeight();
  setTimeout(notifyParentHeight, 300);
});
window.addEventListener("resize", notifyParentHeight);
