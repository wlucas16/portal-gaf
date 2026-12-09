
/* ============================================================
   GERAR PDF A4 — CONTEÚDO AJUSTADO À PÁGINA
   Margens de 6 mm, largura controlada e quebras seguras.
============================================================ */

async function triggerActivityDownload(activity) {
  if (!activity) return;

  const pdfFileName = `${slugifyFileName(activity.title)}.pdf`;
  const originalBtnText = viewerDownloadBtn.textContent;

  viewerDownloadBtn.disabled = true;
  viewerDownloadBtn.textContent = "⏳ Gerando PDF...";

  const newsUrl = activity.externalNews?.url?.trim() || "";
  const newsTitle = activity.externalNews?.title?.trim() || "";
  const newsSource = activity.externalNews?.sourceName?.trim() || "";

  try {
    // 1. Preparar fotografias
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

    // 2. Montar galeria
    const galleryHtml = resolvedPhotos.length
      ? resolvedPhotos.map((src, i) => `
          <div class="pdf-photo">
            <img src="${escapeHtmlAttr(src)}" alt="Foto ${i + 1}">
          </div>
        `).join("")
      : [1, 2, 3, 4].map(n => `
          <div class="pdf-photo pdf-photo-empty">
            Foto ${n}
          </div>
        `).join("");

    // 3. Informações de notícia externa
    const newsSectionHtml =
      (newsUrl || newsTitle || newsSource)
        ? `
          <section class="pdf-news">
            <strong>Publicada em outra fonte:</strong>
            ${newsSource ? `<span>${escapeHtmlAttr(newsSource)}</span>` : ""}
            ${newsTitle ? ` — "${escapeHtmlAttr(newsTitle)}"` : ""}
            ${newsUrl
              ? `<div class="pdf-url">Link: ${escapeHtmlAttr(newsUrl)}</div>`
              : ""}
          </section>
        `
        : "";

    // 4. Criar documento com largura física A4
    // A4 = 210 mm. Margens de 6 mm = 198 mm úteis.

    const pdfWrapper = document.createElement("div");
    pdfWrapper.className = "pdf-document";

    pdfWrapper.innerHTML = `
      <style>
        .pdf-document,
        .pdf-document * {
          box-sizing: border-box;
        }

        .pdf-document {
          width: 198mm;
          max-width: 198mm;
          margin: 0;
          padding: 0;
          background: #ffffff;
          color: #252b40;
          font-family: Arial, Helvetica, sans-serif;
          font-size: 10pt;
          line-height: 1.4;
          overflow-wrap: anywhere;
          word-break: normal;
        }

        .pdf-document img {
          max-width: 100%;
        }

        .pdf-header {
          border: 1px solid #e3e5ed;
          border-top: 4px solid #283587;
          border-radius: 8px;
          padding: 5mm;
          margin-bottom: 4mm;
          break-inside: avoid;
          page-break-inside: avoid;
        }

        .pdf-brand {
          font-size: 8pt;
          font-weight: bold;
          color: #747b8c;
          margin-bottom: 2mm;
        }

        .pdf-header h1 {
          font-size: 16pt;
          line-height: 1.2;
          color: #283587;
          margin: 0 0 2mm;
          overflow-wrap: anywhere;
        }

        .pdf-subtitle {
          font-size: 9pt;
          color: #747b8c;
        }

        .pdf-meta-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 3mm;
          margin-bottom: 4mm;
          break-inside: avoid;
          page-break-inside: avoid;
        }

        .pdf-meta-item {
          min-width: 0;
          padding: 3mm;
          border: 1px solid #e3e5ed;
          border-radius: 6px;
          background: #f8fafc;
          overflow-wrap: anywhere;
          break-inside: avoid;
          page-break-inside: avoid;
        }

        .pdf-meta-label {
          font-size: 7pt;
          font-weight: bold;
          color: #747b8c;
          text-transform: uppercase;
          margin-bottom: 1mm;
        }

        .pdf-meta-value {
          font-size: 9pt;
          font-weight: bold;
          overflow-wrap: anywhere;
        }

        .pdf-section {
          border: 1px solid #e3e5ed;
          border-radius: 6px;
          padding: 4mm;
          margin-bottom: 4mm;
          min-width: 0;
          max-width: 100%;
        }

        .pdf-section h2 {
          color: #283587;
          font-size: 10pt;
          margin: 0 0 2mm;
        }

        .pdf-details {
          font-size: 9pt;
          line-height: 1.5;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
          word-break: normal;
        }

        .pdf-news {
          background: #e9ecf9;
          border: 1px solid #c7d2fe;
          border-radius: 6px;
          padding: 3mm 4mm;
          margin-bottom: 4mm;
          color: #1c2869;
          font-size: 8.5pt;
          overflow-wrap: anywhere;
        }

        .pdf-url {
          margin-top: 1.5mm;
          overflow-wrap: anywhere;
          word-break: break-word;
        }

        .pdf-photo-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 3mm;
        }

        .pdf-photo {
          min-width: 0;
          height: 32mm;
          border: 1px solid #e3e5ed;
          border-radius: 5px;
          overflow: hidden;
          background: #f8fafc;
          break-inside: avoid;
          page-break-inside: avoid;
        }

        .pdf-photo img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pdf-photo-empty {
          display: flex;
          align-items: center;
          justify-content: center;
          color: #747b8c;
          font-size: 8pt;
        }

        @media print {
          .pdf-document {
            width: 198mm;
            max-width: 198mm;
          }
        }
      </style>

      <header class="pdf-header">
        <div class="pdf-brand">
          SEMADES • GERÊNCIA DE AGRICULTURA FAMILIAR (PORTAL GAF)
        </div>

        <h1>${escapeHtmlAttr(activity.title)}</h1>

        <div class="pdf-subtitle">
          Data: ${escapeHtmlAttr(activity.date || "--/--/2026")}
          • ${escapeHtmlAttr(activity.tag || "ATIVIDADE")}
        </div>
      </header>

      <section class="pdf-meta-grid">
        <div class="pdf-meta-item">
          <div class="pdf-meta-label">Data da Atividade</div>
          <div class="pdf-meta-value">
            ${escapeHtmlAttr(activity.date || "--/--/2026")}
          </div>
        </div>

        <div class="pdf-meta-item">
          <div class="pdf-meta-label">Local / Região</div>
          <div class="pdf-meta-value">
            ${escapeHtmlAttr(activity.location || "Não informado")}
          </div>
        </div>

        <div class="pdf-meta-item">
          <div class="pdf-meta-label">Equipe Responsável</div>
          <div class="pdf-meta-value">
            ${escapeHtmlAttr(activity.team || "GAF / SEMADES")}
          </div>
        </div>
      </section>

      <section class="pdf-section">
        <h2>Informações Relevantes</h2>
        <div class="pdf-details">${escapeHtmlAttr(
          activity.details ||
          activity.summary ||
          "Sem informações adicionais cadastradas."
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

    // 5. Hospedar temporariamente para renderização
    const offscreenHost = document.createElement("div");

    offscreenHost.style.cssText = [
      "position:fixed",
      "left:0",
      "top:0",
      "width:198mm",
      "padding:0",
      "margin:0",
      "background:#ffffff",
      "z-index:-1",
      "pointer-events:none",
      "opacity:1",
      "transform:translateX(-200vw)"
    ].join(";");

    offscreenHost.appendChild(pdfWrapper);
    document.body.appendChild(offscreenHost);

    try {
      // 6. Esperar fontes e fotografias carregarem
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const pdfImages = Array.from(
        pdfWrapper.querySelectorAll("img")
      );

      await Promise.all(
        pdfImages.map(img => {
          if (img.complete) return Promise.resolve();

          return new Promise(resolve => {
            img.onload = resolve;
            img.onerror = resolve;
          });
        })
      );

      // 7. Gerar PDF A4
      if (typeof window.html2pdf !== "function") {
        throw new Error("Biblioteca html2pdf não carregada.");
      }

      await window.html2pdf()
        .set({
          margin: [6, 6, 6, 6],

          filename: pdfFileName,

          image: {
            type: "jpeg",
            quality: 0.96
          },

          html2canvas: {
            scale: 2,
            useCORS: true,
            allowTaint: false,
            backgroundColor: "#ffffff",
            logging: false,
            scrollX: 0,
            scrollY: 0,
            windowWidth: Math.max(
              document.documentElement.clientWidth,
              900
            )
          },

          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait",
            compress: true
          },

          pagebreak: {
            mode: ["css", "legacy"],
            avoid: [
              ".pdf-header",
              ".pdf-meta-grid",
              ".pdf-meta-item",
              ".pdf-photo"
            ]
          }
        })
        .from(pdfWrapper)
        .save();

    } finally {
      offscreenHost.remove();
    }

  } catch (error) {
    console.error("Erro ao gerar PDF:", error);

    alert(
      "Não foi possível gerar o PDF. " +
      "Verifique se a biblioteca html2pdf está carregada."
    );

  } finally {
    viewerDownloadBtn.disabled = false;
    viewerDownloadBtn.textContent = originalBtnText;
  }
}
