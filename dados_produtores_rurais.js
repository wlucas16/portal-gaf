// Credenciais de administrador (altere conforme necessário)
const ADMIN_CREDENTIALS = {
  login: "admin",
  senha: "gaf@2026"
};

let isPageAuthenticated = false;
let isTableAuthenticated = false;

// Para adicionar o botão do Google Maps ao lado do endereço,
// basta colar o link dentro do campo "maps" de cada produtor.
const producers = [
  {"id":1,"nome":"ARNALDO ANTONIO MACEDO","cpf":"086.527.671-49","statusCaf":"Com CAF","endereco":"Rua dos Rezende, 155, Jardim Monte Alegre","maps":"","localidade":"Anhanduizinho","telefone":"(67)99837-5541","patrulha":"Não"},
  {"id":2,"nome":"BENÍCIA XIMENES","cpf":"237.893.441-68","statusCaf":"Com CAF","endereco":"Rua Taperoá, n° 418, Jardim Manaíra","maps":"","localidade":"Anhanduizinho","telefone":"(67)99185-2035","patrulha":"Sim"},
  {"id":3,"nome":"CLEMILTON NÓBREGA MARTINS","cpf":"004.510.561-83","statusCaf":"Com CAF","endereco":"Rua Alfredo Saiad, 30 - Pioneiros","maps":"","localidade":"Anhanduizinho","telefone":"(67)99613-3049","patrulha":"Sim"},
  {"id":4,"nome":"DIVINO DE JESUS RAMOS DE ALMEIDA","cpf":"022.108.201-89","statusCaf":"Com CAF","endereco":"Rua Codajás [fundos cachoeira Moreninhas]","maps":"","localidade":"Bandeira","telefone":"(67)999210-4578","patrulha":"Sim"},
  {"id":5,"nome":"EDIVALDO DIAS PAIÃO","cpf":"642.459.189-34","statusCaf":"Com CAF","endereco":"Rua Gaudencio Ajalla, 163, Tiradentes","maps":"","localidade":"Bandeira","telefone":"(67)99196-7648","patrulha":"Não"},
  {"id":6,"nome":"EDIVALDO FELIPE DE OLIVEIRA","cpf":"003.864.762-17","statusCaf":"Com CAF","endereco":"Rua dos Pereiras, 650, Jardim Monte Alegre","maps":"","localidade":"Anhanduizinho","telefone":"(67)99297-2865","patrulha":"Sim"},
  {"id":7,"nome":"FIRMO RANGEL NETO","cpf":"830.076.281-72","statusCaf":"Com CAF","endereco":"Rua Americo Azambuja parte da Fazenda Balsamo","maps":"","localidade":"Anhanduizinho","telefone":"(67)99180-7077","patrulha":"Sim"},
  {"id":8,"nome":"IGOR BARRETO BORGES","cpf":"110.351.521-77","statusCaf":"Com CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Sim"},
  {"id":9,"nome":"INDIRA LAIS MICK","cpf":"016.356.960-62","statusCaf":"Com CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":10,"nome":"JOSÉ CARLOS DIAS BORGES","cpf":"970.868.001-84","statusCaf":"Com CAF","endereco":"Rua Uchoa, 545, Jardim Morenão","maps":"","localidade":"Anhanduizinho","telefone":"(67) 98445-2347","patrulha":"Sim"},
  {"id":11,"nome":"JÚLIO GAMA FERNANDES","cpf":"041.044.421-94","statusCaf":"Com CAF","endereco":"Núcleo Industrial Oeste, Lote 8","maps":"","localidade":"Imbirussu","telefone":"(67) 99268-9723","patrulha":"Não"},
  {"id":12,"nome":"LINDOLFO AMANCIO DE FARIAS","cpf":"554.451.281-72","statusCaf":"Com CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":13,"nome":"MARLENE AZAMBUJA BARBOSA","cpf":"013.940.241-18","statusCaf":"Com CAF","endereco":"Núcleo Industrial Oeste, lote 1","maps":"","localidade":"Imbirussu","telefone":"(67)99175-3245","patrulha":"Não"},
  {"id":14,"nome":"RENI RAMOS DE MORAES","cpf":"157.138.491-04","statusCaf":"Com CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":15,"nome":"RORROZA ANTONIA FABRICIO","cpf":"003.805.881-29","statusCaf":"Com CAF","endereco":"Rua Manoel José Lopes, 150, Jardim Cerejeiras","maps":"","localidade":"Segredo","telefone":"(67)99688-7736","patrulha":"Não"},
  {"id":16,"nome":"VALDECI PEREIRA CABRAL","cpf":"543.637.051-91","statusCaf":"Com CAF","endereco":"Rua Benicio Pires de Freitas, s/n, Jardim Morenão","maps":"","localidade":"Anhanduizinho","telefone":"(67)99119-5596","patrulha":"Sim"},
  {"id":17,"nome":"VANDERLEI AZAMBUJA FERNANDES","cpf":"489.867.121-72","statusCaf":"Com CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"(67) 99872-3709","patrulha":"Não"},
  {"id":18,"nome":"VÂNIA SIMÕES DUARTE","cpf":"001.994.671-61","statusCaf":"Com CAF","endereco":"Núcleo Industrial Oeste, Lote 13","maps":"","localidade":"Imbirussu","telefone":"(67)99106-3623","patrulha":"Não"},
  {"id":19,"nome":"WILSON DE SOUZA FERREIRA","cpf":"241.880.001-63","statusCaf":"Com CAF","endereco":"Núcleo Industrial Oeste, Lote 18","maps":"","localidade":"Imbirussu","telefone":"(67) 99160-5303","patrulha":"Não"},
  {"id":20,"nome":"ZÉLIA BISPO ROCHA DE JESUS","cpf":"592.401.991-87","statusCaf":"Com CAF","endereco":"Núcleo Industrial Oeste, Lote 12","maps":"","localidade":"Imbirussu","telefone":"(67)99673-9413","patrulha":"Não"},
  {"id":21,"nome":"ABEL JOSÉ DA SILVA","cpf":"816.566.701-78","statusCaf":"Sem CAF","endereco":"Rua dos Caiuás, 250, B. Santo Antonio","maps":"","localidade":"Imbirussu","telefone":"(67)99997-9224","patrulha":"Sim"},
  {"id":22,"nome":"ANTURI MATOS DE OLIVEIRA","cpf":"705.011.653-04","statusCaf":"Sem CAF","endereco":"Rua dos Pereiras, 642, Bairro Monte Alegre","maps":"","localidade":"Anhanduizinho","telefone":"(67)99946-4558","patrulha":"Sim"},
  {"id":23,"nome":"APARECIDO LEAL","cpf":"983.973.038-04","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":24,"nome":"Ariovaldo Leite Ribeiro","cpf":"249.540.041-87","statusCaf":"Sem CAF","endereco":"Rua Brigadeiro Thiago, 687","maps":"","localidade":"Não informada","telefone":"(67) 98193-7150","patrulha":"Não"},
  {"id":25,"nome":"Aroldo Azambuja Fernandes","cpf":"Não informado","statusCaf":"Sem CAF","endereco":"Núcleo Industrial Oeste, Lote 4","maps":"","localidade":"Imbirussu","telefone":"(67) 99829-1759","patrulha":"Não"},
  {"id":26,"nome":"EDSON DE ARAUJO","cpf":"511.440.856-91","statusCaf":"Sem CAF","endereco":"Rua Nargen Saad, 841, Monte Alegre","maps":"","localidade":"Anhanduizinho","telefone":"(67)99949-7238","patrulha":"Sim"},
  {"id":27,"nome":"ELIANE DOS SANTOS","cpf":"884.248.801-10","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Sim"},
  {"id":28,"nome":"GERALDO REMOALDO DOS SANTOS","cpf":"465.949.901-44","statusCaf":"Sem CAF","endereco":"Rua José Domingos, 154, Santo Eugenio","maps":"","localidade":"Bandeira","telefone":"(67)99220-8257","patrulha":"Sim"},
  {"id":29,"nome":"GISELE GAMA FERNANDES","cpf":"072.468.371-24","statusCaf":"Sem CAF","endereco":"Núcleo industrial Oeste, lote 2","maps":"","localidade":"Imbirussu","telefone":"(67)99199-3118","patrulha":"Não"},
  {"id":30,"nome":"IRINEU SAGGIORATTO","cpf":"304.809.819-49","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":31,"nome":"IVANIR DA SILVA DIAS","cpf":"077.813.691-49","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":32,"nome":"JOELSON FELICIANO","cpf":"Não informado","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":33,"nome":"JOÃO ALEXANDRE DE JESUS","cpf":"199.911.261-04","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":34,"nome":"JOÃO LUIZ","cpf":"Não informado","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"Maria Cristina: (67) 99248-6276","patrulha":"Sim"},
  {"id":35,"nome":"JOÃO PAULO FERREIRA AMORIM DE JESUS","cpf":"068.643.671-77","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":36,"nome":"JOSÉ GALDINO DOS SANTOS","cpf":"337.307.331-68","statusCaf":"Sem CAF","endereco":"Rua Nilton Grande, 05, Bairro Pioneiros","maps":"","localidade":"Anhanduizinho","telefone":"(67) 99289-0784","patrulha":"Sim"},
  {"id":37,"nome":"LUIZ PINHEIRO DE OLIVEIRA","cpf":"500.633.671-49","statusCaf":"Sem CAF","endereco":"Av. Conde da boa vista, 2435","maps":"","localidade":"Lagoa","telefone":"(67)99982-8317","patrulha":"Não"},
  {"id":38,"nome":"LUIZ ANTONIO DE SOUZA","cpf":"855.869.948-87","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Não"},
  {"id":39,"nome":"MARCIO DE ASSUNÇÃO FERREIRA","cpf":"048.434.761-61","statusCaf":"Sem CAF","endereco":"Estrada NE 3 Quadra 05 Ch. Poderes","maps":"","localidade":"Prosa","telefone":"(67)99676-6833","patrulha":"Sim"},
  {"id":40,"nome":"MARIA BRITO","cpf":"Não informado","statusCaf":"Sem CAF","endereco":"Núcleo Industrial Oeste, Lote 6","maps":"","localidade":"Imbirussu","telefone":"(67) 99298-2205","patrulha":"Não"},
  {"id":41,"nome":"MAXELL THOMÉ GOMEZ","cpf":"202.720.901-82","statusCaf":"Sem CAF","endereco":"Rua Mucheque Chizarian, J. Inápolis","maps":"","localidade":"Imbirussu","telefone":"(67)99963-1401","patrulha":"Não"},
  {"id":42,"nome":"Nilson Lopes","cpf":"366.467.921-00","statusCaf":"Sem CAF","endereco":"Rua Clevelândia, n° 1552, Jardim Aero Rancho","maps":"","localidade":"Anhanduizinho","telefone":"(67) 99337-0019","patrulha":"Sim"},
  {"id":43,"nome":"PAULO HIGA","cpf":"831.602.808-53","statusCaf":"Sem CAF","endereco":"Estrada Saida p/ Rochdeo,[acesso a rua lateral da Leilão Corrêa da Costa]","maps":"","localidade":"Imbirussu","telefone":"-","patrulha":"Sim"},
  {"id":44,"nome":"Paulo Leandro Deusdará","cpf":"477.958.231-20","statusCaf":"Sem CAF","endereco":"Rua Abib Possim, n. 07, Loteamento Bethaville","maps":"","localidade":"Bandeira","telefone":"(67) 99114-4081","patrulha":"Sim"},
  {"id":45,"nome":"PAULO SÉRGIO AMÉRICO SILVA","cpf":"445.088.081-15","statusCaf":"Sem CAF","endereco":"RUA DOS PEREIRAS, 685, B. MONTE ALEGRE","maps":"","localidade":"Anhanduizinho","telefone":"(67)99917-2488","patrulha":"Não"},
  {"id":46,"nome":"Regina de Oliveira","cpf":"Não informado","statusCaf":"Sem CAF","endereco":"Núcleo Industrial Oeste, Lote 15","maps":"","localidade":"Imbirussu","telefone":"(67) 99228-3661","patrulha":"Não"},
  {"id":47,"nome":"SANDRA MARA DA SILVA GONÇALVES BARROS","cpf":"991.595.891-91","statusCaf":"Sem CAF","endereco":"-","maps":"","localidade":"Não informada","telefone":"-","patrulha":"Sim"}
];

let chartLocInstance = null;
let chartCafInstance = null;
let chartPatInstance = null;

function applyAccessState() {
  const backdrop = document.getElementById("authModalBackdrop");
  const statusBadge = document.getElementById("adminStatusBadge");
  const btnOpenUnlockTable = document.getElementById("btnOpenUnlockTable");
  const tableLockedBox = document.getElementById("tableLockedBox");
  const tableUnlockedContent = document.getElementById("tableUnlockedContent");

  if (!isPageAuthenticated) {
    document.body.classList.add("auth-locked");
    backdrop.classList.remove("hidden");
    statusBadge.textContent = "🔒 Bloqueado";
  } else {
    document.body.classList.remove("auth-locked");
    backdrop.classList.add("hidden");
  }

  if (isTableAuthenticated) {
    statusBadge.textContent = "🔓 Administrador (Tabela Liberada)";
    btnOpenUnlockTable.style.display = "none";
    tableLockedBox.classList.add("hidden");
    tableUnlockedContent.classList.remove("hidden");
    renderTable();
  } else {
    if (isPageAuthenticated) {
      statusBadge.textContent = "📊 Gráficos Liberados • Tabela Bloqueada";
    }
    btnOpenUnlockTable.style.display = "inline-flex";
    tableLockedBox.classList.remove("hidden");
    tableUnlockedContent.classList.add("hidden");
  }

  notifyParentHeight();
}

function openAuthModal(focusField = "adminLogin") {
  document.getElementById("authErrorMsg").classList.remove("visible");
  document.getElementById("adminPassword").value = "";
  document.getElementById("authModalBackdrop").classList.remove("hidden");
  document.body.classList.add("auth-locked");
  setTimeout(() => {
    const el = document.getElementById(focusField);
    if (el) el.focus();
  }, 50);
}

document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const loginInput = document.getElementById("adminLogin").value.trim();
  const senhaInput = document.getElementById("adminPassword").value;
  const errorEl = document.getElementById("authErrorMsg");

  if (loginInput === ADMIN_CREDENTIALS.login && senhaInput === ADMIN_CREDENTIALS.senha) {
    isPageAuthenticated = true;
    isTableAuthenticated = true;
    errorEl.classList.remove("visible");
    applyAccessState();
  } else {
    errorEl.classList.add("visible");
  }
});

document.getElementById("btnOpenUnlockTable").addEventListener("click", () => {
  openAuthModal("adminPassword");
});

document.getElementById("btnUnlockTableInline").addEventListener("click", () => {
  openAuthModal("adminPassword");
});

document.getElementById("btnLockAgain").addEventListener("click", () => {
  isPageAuthenticated = false;
  isTableAuthenticated = false;
  document.getElementById("adminPassword").value = "";
  document.getElementById("authErrorMsg").classList.remove("visible");
  applyAccessState();
});

function maskCpfDisplay(cpf) {
  if (!cpf || cpf.toLowerCase().includes("não informado") || cpf === "-") {
    return "Não informado";
  }
  return "•••.•••.•••-••";
}

function populateLocalidadeFilter() {
  const select = document.getElementById("filterLocalidade");
  const current = select.value;
  const localidades = [...new Set(producers.map(p => p.localidade || "Não informada"))].sort();

  select.innerHTML = '<option value="todas">Localidade: Todas</option>';
  localidades.forEach(loc => {
    const opt = document.createElement("option");
    opt.value = loc;
    opt.textContent = loc;
    select.appendChild(opt);
  });

  if (localidades.includes(current)) {
    select.value = current;
  }
}

function updateKPIs() {
  const total = producers.length;
  const comCaf = producers.filter(p => p.statusCaf === "Com CAF").length;
  const semCaf = producers.filter(p => p.statusCaf !== "Com CAF").length;
  const patrulha = producers.filter(p => p.patrulha === "Sim").length;

  document.getElementById("kpiTotal").textContent = total;
  document.getElementById("kpiComCaf").textContent = comCaf;
  document.getElementById("kpiSemCaf").textContent = semCaf;
  document.getElementById("kpiPatrulha").textContent = patrulha;
}

function renderCharts() {
  const locCounts = {};
  producers.forEach(p => {
    const loc = p.localidade || "Não informada";
    locCounts[loc] = (locCounts[loc] || 0) + 1;
  });

  const sortedLocs = Object.entries(locCounts).sort((a, b) => b[1] - a[1]);
  const locLabels = sortedLocs.map(item => item[0]);
  const locValues = sortedLocs.map(item => item[1]);

  const comCaf = producers.filter(p => p.statusCaf === "Com CAF").length;
  const semCaf = producers.length - comCaf;

  const patSim = producers.filter(p => p.patrulha === "Sim").length;
  const patNao = producers.length - patSim;

  if (chartLocInstance) chartLocInstance.destroy();
  if (chartCafInstance) chartCafInstance.destroy();
  if (chartPatInstance) chartPatInstance.destroy();

  chartLocInstance = new Chart(document.getElementById("chartLocalidade"), {
    type: "bar",
    data: {
      labels: locLabels,
      datasets: [{
        label: "Produtores",
        data: locValues,
        backgroundColor: "#283587",
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true, ticks: { precision: 0 } }
      }
    }
  });

  chartCafInstance = new Chart(document.getElementById("chartCaf"), {
    type: "doughnut",
    data: {
      labels: ["Com CAF", "Sem CAF"],
      datasets: [{
        data: [comCaf, semCaf],
        backgroundColor: ["#16a34a", "#f59e0b"],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });

  chartPatInstance = new Chart(document.getElementById("chartPatrulha"), {
    type: "doughnut",
    data: {
      labels: ["Atendido (Sim)", "Não atendido (Não)"],
      datasets: [{
        data: [patSim, patNao],
        backgroundColor: ["#283587", "#cbd5e1"],
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom" }
      }
    }
  });
}

function renderTable() {
  if (!isTableAuthenticated) {
    return;
  }

  const query = document.getElementById("filterSearch").value.toLowerCase().trim();
  const cafFilter = document.getElementById("filterCaf").value;
  const locFilter = document.getElementById("filterLocalidade").value;
  const patFilter = document.getElementById("filterPatrulha").value;

  const filtered = producers.filter(p => {
    const matchQuery =
      p.nome.toLowerCase().includes(query) ||
      (p.endereco && p.endereco.toLowerCase().includes(query)) ||
      (p.telefone && p.telefone.toLowerCase().includes(query));

    const matchCaf = cafFilter === "todos" || p.statusCaf === cafFilter;
    const matchLoc = locFilter === "todas" || (p.localidade || "Não informada") === locFilter;
    const matchPat = patFilter === "todos" || p.patrulha === patFilter;

    return matchQuery && matchCaf && matchLoc && matchPat;
  });

  const tbody = document.getElementById("producersTableBody");
  tbody.innerHTML = "";

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding:24px; color:#64748b;">Nenhum produtor encontrado com os filtros aplicados.</td></tr>`;
    notifyParentHeight();
    return;
  }

  filtered.forEach((p, index) => {
    const tr = document.createElement("tr");

    const cafClass = p.statusCaf === "Com CAF" ? "badge-caf-sim" : "badge-caf-nao";
    const patClass = p.patrulha === "Sim" ? "badge-patrulha-sim" : "badge-patrulha-nao";

    const mapsLinkHtml = p.maps && p.maps.trim() !== ""
      ? `<a href="${p.maps}" target="_blank" rel="noopener noreferrer" class="maps-link" title="Abrir localização no Google Maps">📍 Maps</a>`
      : "";

    tr.innerHTML = `
      <td><strong>${index + 1}</strong></td>
      <td><strong>${p.nome}</strong></td>
      <td><span class="cpf-masked" title="CPF oculto por segurança.">${maskCpfDisplay(p.cpf)}</span></td>
      <td><span class="badge ${cafClass}">${p.statusCaf}</span></td>
      <td>
        <div class="address-wrap">
          <span>${p.endereco || "-"}</span>
          ${mapsLinkHtml}
        </div>
      </td>
      <td>${p.localidade || "Não informada"}</td>
      <td>${p.telefone || "-"}</td>
      <td><span class="badge ${patClass}">${p.patrulha}</span></td>
    `;
    tbody.appendChild(tr);
  });

  notifyParentHeight();
}

/* EXPORTAR CSV */
document.getElementById("btnExportCsv").addEventListener("click", () => {
  if (!isTableAuthenticated) {
    openAuthModal("adminPassword");
    return;
  }

  const headers = ["Item", "Nome do Produtor", "CPF", "Status CAF", "Endereço", "Link Maps", "Localidade", "Telefone / Contato", "Patrulha Mecanizada"];
  const rows = producers.map((p, i) => [
    i + 1,
    `"${p.nome.replace(/"/g, '""')}"`,
    `"${maskCpfDisplay(p.cpf)}"`,
    `"${p.statusCaf}"`,
    `"${p.endereco.replace(/"/g, '""')}"`,
    `"${(p.maps || "").replace(/"/g, '""')}"`,
    `"${p.localidade.replace(/"/g, '""')}"`,
    `"${p.telefone.replace(/"/g, '""')}"`,
    `"${p.patrulha}"`
  ]);

  const csvContent = "\uFEFF" + [headers.join(";"), ...rows.map(r => r.join(";"))].join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "cadastro_produtores_gaf.csv";
  link.click();
  URL.revokeObjectURL(url);
});

/* COMUNICAÇÃO COM O INDEX.HTML (ALTURA DO IFRAME E CONTADOR) */
function notifyParentHeight() {
  if (window.parent && window.parent !== window) {
    const height = document.documentElement.scrollHeight;
    window.parent.postMessage({
      type: "gaf-embedded-report-height",
      height: height
    }, "*");
  }
}

function notifyParentStats(total) {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({
      type: "gaf-producers-count",
      total: total
    }, "*");
  }
}

function refreshAll() {
  populateLocalidadeFilter();
  updateKPIs();
  renderCharts();
  applyAccessState();
}

document.getElementById("filterSearch").addEventListener("input", renderTable);
document.getElementById("filterCaf").addEventListener("change", renderTable);
document.getElementById("filterLocalidade").addEventListener("change", renderTable);
document.getElementById("filterPatrulha").addEventListener("change", renderTable);

window.addEventListener("load", () => {
  refreshAll();
  notifyParentStats(producers.length);
  setTimeout(notifyParentHeight, 300);
});

window.addEventListener("resize", notifyParentHeight);