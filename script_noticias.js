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
    title: "Campo Grande fortalece produção rural e aumenta renda no campo",
    date: "16/04/2026",
    sourceName: "CGnoticias",
    topic: "Agricultura Familiar / Patrulha Agrícola / Ovinocultura",
    photo: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/04/agro.png",
    summary: "Prefeitura de Campo Grande realiza ações para fortalecer a produção rural, ampliar a renda dos produtores e incentivar a agricultura familiar. Entre as iniciativas estão a entrega de maquinários da Patrulha Agrícola, o avanço da cadeia produtiva da ovinocultura e a abertura de chamada pública para compra de alimentos destinados à Rede Municipal de Ensino.",
    details: "A Prefeitura de Campo Grande realizou ações voltadas ao fortalecimento da produção rural, com foco na agricultura familiar e na ovinocultura. As iniciativas incluem uma nova etapa de desenvolvimento da cadeia produtiva da ovinocultura, a entrega de maquinários da Patrulha Agrícola Mecanizada para associações e cooperativas e o lançamento de chamada pública para aquisição de alimentos da agricultura familiar destinados à Rede Municipal de Ensino. A atuação integrada busca aproximar os produtores dos mercados consumidores, ampliar as oportunidades de comercialização e fortalecer o abastecimento alimentar do município. Durante o evento, representantes da Associação de Moradores e Pequenos Agricultores da região do Aguão destacaram que os novos maquinários devem melhorar o suporte à produção local e beneficiar cerca de 120 famílias, especialmente aquelas ligadas à atividade leiteira.",
    sourceUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/campo-grande-fortalece-producao-rural-e-aumenta-renda-no-campo/"
},
  {
    id: 2,
    tag: "A Crítica",
    title: "Campo Grande cria plano para comprar alimentos da agricultura familiar e atender famílias vulneráveis",
    date: "14/07/2026",
    sourceName: "A Crítica",
    topic: "PAA Municipal / Agricultura Familiar / Segurança Alimentar",
    photo: "https://uploads.acritica.net/2026/07/WhatsApp-Image-2026-07-14-at-13.08.jpg",
    summary: "Campo Grande instituiu o Plano Municipal de Aquisição de Alimentos (PAA Municipal), iniciativa que prevê a compra de produtos da agricultura familiar para atender famílias em situação de vulnerabilidade social e fortalecer a comercialização da produção local.",
    details: "O município de Campo Grande oficializou a criação do Plano Municipal de Aquisição de Alimentos (PAA Municipal), voltado à compra de alimentos produzidos por agricultores familiares da Capital e região. O programa adota a modalidade de compra com doação simultânea, garantindo que os produtos adquiridos tenham destinação definida. Os alimentos serão distribuídos a famílias em situação de insegurança alimentar e nutricional, cozinhas solidárias, programas de segurança alimentar, entidades da rede socioassistencial e ações emergenciais. Além de ampliar o acesso à alimentação adequada, a iniciativa busca criar oportunidades de comercialização para pequenos produtores e cooperativas, estimular a produção local, gerar renda no meio rural e fortalecer a agricultura familiar.",
    sourceUrl: "https://acritica.net/agro/campo-grande-paa-municipal-agricultura-familiar-alimentos/"
},
  {
    id: 3,
    tag: "CGnoticias",
    title: "Prefeitura reúne agricultores e amplia oportunidades para produção familiar",
    date: "15/12/2026",
    sourceName: "CGnoticias",
    topic: "PAA / Agricultura Familiar / Segurança Alimentar",
    photo: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/Assinatura-PAA-22-10-26-4.jpeg",
    summary: "Prefeitura de Campo Grande reúne agricultores familiares selecionados para participar do Programa de Aquisição de Alimentos (PAA), ampliando as oportunidades de comercialização da produção local e fortalecendo a segurança alimentar no município.",
    details: "A Prefeitura de Campo Grande reuniu 74 agricultores familiares selecionados para participar do Programa de Aquisição de Alimentos (PAA), na modalidade Compra com Doação Simultânea. Durante o encontro, os produtores receberam orientações sobre o funcionamento do programa, procedimentos de entrega, documentação necessária, cuidados com a colheita, qualidade dos alimentos, embalagens e transporte. A iniciativa é realizada em parceria com o Governo Federal, por meio do Ministério do Desenvolvimento e Assistência Social, Família e Combate à Fome. A execução municipal é coordenada pela SEMADES, em articulação com a Secretaria Municipal de Assistência Social e Cidadania (SAS), por meio da Central de Segurança Alimentar e Nutricional (CESAN). Os alimentos adquiridos são destinados a instituições socioassistenciais e pessoas em situação de vulnerabilidade e insegurança alimentar. Dos 74 produtores selecionados, 19 participam pela primeira vez do programa. A iniciativa busca garantir mercado para a produção familiar, ampliar a renda dos agricultores e contribuir para o abastecimento de alimentos frescos e de qualidade.",
    sourceUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/prefeitura-reune-agricultores-e-amplia-oportunidades-para-producao-familiar/"
},
  {
    id: 3,
    tag: "CGnoticias",
    title: "Agricultura familiar fornece alimentos para 207 escolas",
    date: "18/10/2026",
    sourceName: "CGnoticias",
    topic: "Agricultura Familiar / PNAE / Alimentação Escolar",
    photo: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/10/image1.jpeg",
    summary: "A agricultura familiar forneceu mais de 2,58 milhões de quilos de alimentos para 207 unidades educacionais de Campo Grande, beneficiando mais de 110 mil estudantes. As aquisições somaram mais de R$ 20,4 milhões desde 2024.",
    details: "A Secretaria Municipal de Educação (SEMED), por meio da Superintendência de Alimentação Escolar (SUALE), investiu mais de R$ 20,4 milhões na aquisição de 2.585.577,85 quilos de alimentos provenientes da agricultura familiar para atender à Rede Municipal de Ensino (REME). O abastecimento contempla 207 unidades educacionais, sendo 99 escolas de Ensino Fundamental e 108 Escolas Municipais de Educação Infantil (EMEIs), beneficiando mais de 110 mil estudantes. As compras são realizadas por meio de chamadas públicas e incluem frutas, legumes e verduras, seguindo as diretrizes do Programa Nacional de Alimentação Escolar (PNAE). Além de contribuir para a oferta de refeições com alimentos frescos e para a segurança alimentar dos estudantes, a iniciativa fortalece a produção regional, gera oportunidades de comercialização e amplia a circulação de renda entre os agricultores familiares de Campo Grande.",
    sourceUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/agricultura-familiar-fornece-alimentos-para-207-escolas/"
},
  {
    id: 5,
    tag: "CGnoticias",
    title: "Capital recebe maquinários para fortalecer a agricultura familiar",
    date: "29/09/2026",
    sourceName: "CGnoticias",
    topic: "Agricultura Familiar / Patrulha Agrícola Mecanizada / Agro Forte e Sustentável",
    photo: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/09/WhatsApp-Image-2026-09-28-at-09.09.57-1536x864.jpeg",
    summary: "Campo Grande recebeu 44 máquinas e implementos agrícolas, com investimento superior a R$ 4,7 milhões, para ampliar o apoio aos produtores da agricultura familiar urbana e rural, comunidades e assentamentos.",
    details: "A Prefeitura de Campo Grande recebeu um conjunto de 44 máquinas e implementos agrícolas adquiridos por meio de convênio com o Ministério da Agricultura e Pecuária (MAPA), viabilizado por emenda parlamentar da senadora Tereza Cristina, com investimento superior a R$ 4,7 milhões. Os equipamentos serão utilizados no atendimento aos produtores da agricultura familiar, comunidades rurais e assentamentos, ampliando a capacidade do município para realizar serviços de preparo e correção do solo, plantio, manejo e outras atividades produtivas. Inicialmente, os maquinários ficarão sob gestão da SEMADES e serão utilizados por meio da Patrulha Agrícola Mecanizada Volante, com atendimentos organizados a partir de avaliação técnica e programação das demandas das comunidades. A iniciativa integra o Programa Agro Forte e Sustentável e busca reduzir custos operacionais, melhorar as condições de trabalho dos pequenos produtores, ampliar a capacidade produtiva e fortalecer o abastecimento local. A Agrovila Campo Grande Orgânico, que reúne 237 famílias, também está entre as comunidades que poderão ser beneficiadas pela ampliação da estrutura de apoio.",
    sourceUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/capital-recebe-maquinarios-para-fortalecer-a-agricultura-familiar/"
},
   {
    id: 6,
    tag: "CGnoticias",
    title: "Prefeitura capacita produtores para melhorar o solo das hortas urbanas",
    date: "14/03/2026",
    sourceName: "CGnoticias",
    topic: "Agricultura Urbana / AgroIntegra CG / Capacitação",
    photo: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2026/03/SAVE_20260314_121807-1536x1152.jpg",
    summary: "Prefeitura de Campo Grande capacitou produtores da agricultura urbana para melhorar a qualidade do solo e aumentar a produção nas hortas. A ação beneficiou 20 produtores, com a distribuição de 200 toneladas de insumo mineral, por meio de parceria com a empresa InPlanet.",
    details: "Produtores da agricultura urbana de Campo Grande participaram de uma capacitação realizada na horta de José Carlos Dias Borges, no Jardim Morenão, voltada à melhoria da qualidade do solo e ao aumento da produtividade. A iniciativa faz parte de uma parceria entre a Prefeitura Municipal e a empresa InPlanet, responsável pela doação de 200 toneladas de insumo mineral. Ao todo, 20 produtores foram beneficiados, recebendo 10 toneladas cada para utilização nas áreas de cultivo. Durante a capacitação, os participantes receberam orientações sobre a aplicação correta do material, as quantidades recomendadas e seus benefícios para o solo e o desenvolvimento das plantas. A ação integra o programa AgroIntegra CG, que busca fortalecer a agricultura familiar e urbana, incentivar práticas sustentáveis e ampliar a produção de alimentos em Campo Grande.",
    sourceUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/prefeitura-capacita-produtores-para-melhorar-o-solo-das-hortas-urbanas/"
},
   {
    id: 7,
    tag: "CGnoticias",
    title: "Prefeitura entrega kits de irrigação e fortalece hortas urbanas da agricultura familiar na Capital",
    date: "09/12/2025",
    sourceName: "CGnoticias",
    topic: "Agricultura Familiar / Hortas Urbanas / Irriga Forte / AgroIntegra CG",
    photo: "https://cdn.campogrande.ms.gov.br/portal/prod/uploads/sites/3/2025/12/AGROINTEGRACG-4-1536x1153.jpg",
    summary: "Prefeitura de Campo Grande entrega 10 kits completos de irrigação a produtores da agricultura familiar, com o objetivo de melhorar a eficiência da produção, ampliar a capacidade de cultivo e fortalecer as hortas urbanas da Capital.",
    details: "A Prefeitura de Campo Grande realizou a entrega de 10 kits completos de irrigação a produtores da agricultura familiar, por meio do projeto Irriga Forte, vinculado ao programa AgroIntegra CG e desenvolvido pela Secretaria Municipal de Meio Ambiente, Gestão Urbana e Desenvolvimento Econômico, Turístico e Sustentável (SEMADES). A entrega ocorreu na Horta do Edivaldo, localizada no Jardim Monte Alegre. Cada kit é composto por tubos e conexões, mangueiras tradicionais e microperfuradas, registros, bomba, bitola, colas e reservatório de água, oferecendo estrutura para melhorar a irrigação e a qualidade das hortaliças. Entre os contemplados estão produtores de hortas urbanas e o CRAS Vida Nova, que também recebeu um kit para apoiar as atividades de sua horta. A iniciativa integra um conjunto de ações de assistência técnica, capacitação e apoio à agricultura familiar, buscando ampliar a produção, melhorar as condições de trabalho dos agricultores e fortalecer o fornecimento de alimentos frescos em Campo Grande.",
    sourceUrl: "https://www.campogrande.ms.gov.br/cgnoticias/noticia/prefeitura-entrega-kits-de-irrigacao-e-fortalece-hortas-urbanas-da-agricultura-familiar-na-capital/"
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
