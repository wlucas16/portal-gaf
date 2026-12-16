// DATA DATASET extracted from PDF "Planilha Entrega Mudas 2026 - DASHBOARD.pdf"
    const monthlySummaryData = [
        { mes: "Janeiro", beneficiarios: 9, bandejas: 60, mudas: 12000 },
        { mes: "Fevereiro", beneficiarios: 10, bandejas: 70, mudas: 14000 },
        { mes: "Março", beneficiarios: 9, bandejas: 70, mudas: 14000 },
        { mes: "Abril", beneficiarios: 10, bandejas: 80, mudas: 16000 },
        { mes: "Maio", beneficiarios: 10, bandejas: 80, mudas: 16000 },
        { mes: "Junho", beneficiarios: 11, bandejas: 90, mudas: 18000 },
        { mes: "Julho", beneficiarios: 10, bandejas: 80, mudas: 16000 },
        { mes: "Agosto", beneficiarios: 14, bandejas: 80, mudas: 16000 },
        { mes: "Setembro", beneficiarios: 10, bandejas: 100, mudas: 16000 },
        { mes: "Outubro", beneficiarios: 14, bandejas: 80, mudas: 16000 },
        { mes: "Novembro", beneficiarios: 9, bandejas: 80, mudas: 16000 },
        { mes: "Dezembro", beneficiarios: 5, bandejas: 40, mudas: 8000 }
        //{ mes: "Dezembro", beneficiarios: 0, bandejas: 0, mudas: 0 }
    ];

    const productsData = [
        { nome: "Alface Crespa", bandejas: 117, mensal: [13, 12, 14, 14, 16, 16, 23, 18,18,18,12,8], cor: "#10b981" },
        { nome: "Cebolinha", bandejas: 86, mensal: [8,11,9,13,11,13,7,14,7,14,7,5], cor: "#059669" },
        { nome: "Salsa", bandejas: 83, mensal: [8,9,8,11,9,11,11,11,11,11,8,4], cor: "#047857" },
        { nome: "Alface Americana", bandejas: 81, mensal: [6,7,8,9,11,13,20,8,15,8,15,6], cor: "#3b82f6" },
        { nome: "Coentro", bandejas: 75, mensal: [9,8,10,9,10,9,9,13,9,13,8,6], cor: "#065f46" },
        { nome: "Couve", bandejas: 56, mensal: [5, 6, 6, 6, 10, 8, 10, 8,8,4], cor: "#15803d" },
        { nome: "Rúcula", bandejas: 52, mensal: [4,6,5,7,6,5,8,8,8,8,5,4], cor: "#166534" },
        { nome: "Almeirão", bandejas: 34, mensal: [4,3,5,3,5,3,7,5,7,5,3,3], cor: "#84cc16" },
        { nome: "Alface Lisa", bandejas: 16, mensal: [0,0,0,0,0,2,2,0,3,0,0], cor: "#60a5fa" },
        { nome: "Alface Roxa", bandejas: 10, mensal: [0,0,0,0,0,1,0,0,0,0,0,0], cor: "#a855f7" }
    ];

    const totalBandejasGeral = 894;
    const totalMudasGeral = 183000;

    // Helper Number Formatter (PT-BR)
    function formatBR(val, decimals = 0) {
        return val.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    }

    // 1. MONTHLY EVOLUTION CHART
    function initMonthlyChart() {
        const ctx = document.getElementById('monthlyChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: monthlySummaryData.map(d => d.mes),
                datasets: [
                    {
                        type: 'line',
                        label: 'Beneficiários Atendidos',
                        data: monthlySummaryData.map(d => d.beneficiarios),
                        borderColor: '#f59e0b', // Amber 500
                        backgroundColor: '#f59e0b',
                        borderWidth: 3,
                        pointRadius: 5,
                        pointHoverRadius: 7,
                        yAxisID: 'y1',
                        datalabels: {
                            anchor: 'end',
                            align: 'top',
                            color: '#b45309',
                            font: { family: 'Inter', size: 11, weight: 'bold' }
                        }
                    },
                    {
                        type: 'bar',
                        label: 'Bandejas Entregues',
                        data: monthlySummaryData.map(d => d.bandejas),
                        backgroundColor: '#10b981', // Emerald 500
                        hoverBackgroundColor: '#059669',
                        borderRadius: 6,
                        yAxisID: 'y',
                        datalabels: {
                            anchor: 'end',
                            align: 'top',
                            color: '#065f46',
                            font: { family: 'Inter', size: 11, weight: 'bold' },
                            formatter: (val) => `${val}`
                        }
                    }
                ]
            },
            plugins: [ChartDataLabels],
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 }, color: '#475569' }
                    },
                    y: {
                        beginAtZero: true,
                        suggestedMax: 105,
                        title: { display: true, text: 'Bandejas', font: { family: 'Inter', size: 11, weight: '600' } },
                        grid: { color: '#f1f5f9' },
                        ticks: { font: { family: 'Inter', size: 11 }, color: '#64748b' }
                    },
                    y1: {
                        beginAtZero: true,
                        suggestedMax: 20,
                        position: 'right',
                        title: { display: true, text: 'Beneficiários', font: { family: 'Inter', size: 11, weight: '600' } },
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 }, color: '#b45309' }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0f172a',
                        padding: 12,
                        callbacks: {
                            afterBody: function(items) {
                                if (items.length > 0) {
                                    const idx = items[0].dataIndex;
                                    const mudas = monthlySummaryData[idx].mudas;
                                    return `-------------------\n Total de Mudas: ${formatBR(mudas)} unidades`;
                                }
                            }
                        }
                    }
                }
            }
        });
    }

    // 2. RADIAL GAUGES CREATION
    function createGauge(id, value, max, color) {
        const ctx = document.getElementById(id).getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [value, Math.max(0, max - value)],
                    backgroundColor: [color, '#e2e8f0'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '80%',
                rotation: -90,
                circumference: 180,
                plugins: {
                    tooltip: { enabled: false },
                    datalabels: { display: false }
                }
            }
        });
    }

    function initGauges() {
        createGauge('gaugeBandejas', 850, 850, '#10b981');
        createGauge('gaugeMudas', 170000, 170000, '#3b82f6');
        createGauge('gaugeEntregas', 83, 100, '#f59e0b');
        createGauge('gaugeMeses', 8, 12, '#8b5cf6');
    }

    // 3. PRODUCTS HORIZONTAL BAR CHART
    function initProductsBarChart() {
        const ctx = document.getElementById('productsBarChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: productsData.map(p => p.nome),
                datasets: [{
                    label: 'Bandejas Total',
                    data: productsData.map(p => p.bandejas),
                    backgroundColor: productsData.map(p => p.cor),
                    borderRadius: 6,
                    barThickness: 22,
                    datalabels: {
                        anchor: 'end',
                        align: 'end',
                        color: '#1e293b',
                        font: { family: 'Inter', size: 11, weight: 'bold' },
                        formatter: (val) => {
                            const pct = ((val / totalBandejasGeral) * 100).toFixed(1).replace('.', ',');
                            return `${val} (${pct}%)`;
                        }
                    }
                }]
            },
            plugins: [ChartDataLabels],
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                layout: { padding: { right: 80 } },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#0f172a',
                        callbacks: {
                            label: (ctx) => ` Bandejas: ${ctx.raw} (${formatBR(ctx.raw * 200)} mudas)`
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        suggestedMax: 135,
                        grid: { color: '#f1f5f9' },
                        ticks: { font: { family: 'Inter', size: 11 }, color: '#64748b' }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11, weight: '600' }, color: '#334155' }
                    }
                }
            }
        });
    }

    // 4. PRODUCTS DONUT SHARE CHART
    function initProductsDonutChart() {
        const ctx = document.getElementById('productsDonutChart').getContext('2d');
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: productsData.map(p => p.nome),
                datasets: [{
                    data: productsData.map(p => p.bandejas),
                    backgroundColor: productsData.map(p => p.cor),
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '62%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            font: { family: 'Inter', size: 11 },
                            boxWidth: 12,
                            padding: 10
                        }
                    },
                    datalabels: { display: false },
                    tooltip: {
                        backgroundColor: '#0f172a',
                        callbacks: {
                            label: function(context) {
                                const val = context.raw;
                                const pct = ((val / totalBandejasGeral) * 100).toFixed(2).replace('.', ',');
                                return ` ${context.label}: ${val} bandejas (${pct}%)`;
                            }
                        }
                    }
                }
            }
        });
    }

    // 5. STACKED MONTHLY CHART
    function initStackedMonthlyChart() {
        const ctx = document.getElementById('stackedMonthlyChart').getContext('2d');
        
        const datasets = productsData.map(p => ({
            label: p.nome,
            data: p.mensal,
            backgroundColor: p.cor,
            borderRadius: 2
        }));

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: monthlySummaryData.map(d => d.mes),
                datasets: datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { font: { family: 'Inter', size: 11 }, boxWidth: 10 }
                    },
                    datalabels: { display: false },
                    tooltip: {
                        backgroundColor: '#0f172a',
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    x: {
                        stacked: true,
                        grid: { display: false },
                        ticks: { font: { family: 'Inter', size: 11 }, color: '#475569' }
                    },
                    y: {
                        stacked: true,
                        beginAtZero: true,
                        grid: { color: '#f1f5f9' },
                        ticks: { font: { family: 'Inter', size: 11 }, color: '#64748b' }
                    }
                }
            }
        });
    }

    // 6. POPULATE DETAILED TABLE
    function renderProductTable(filterText = '') {
        const tbody = document.getElementById('productTableBody');
        tbody.innerHTML = '';

        const filtered = productsData.filter(p => p.nome.toLowerCase().includes(filterText.toLowerCase().trim()));

        filtered.forEach((p, index) => {
            const mudasTotal = p.bandejas * 200;
            const pct = ((p.bandejas / totalBandejasGeral) * 100).toFixed(2).replace('.', ',');
            const mediaMensal = (p.bandejas / 8).toFixed(2).replace('.', ',');

            const tr = document.createElement('tr');
            tr.className = 'hover:bg-slate-50 transition border-b border-slate-100';
            tr.innerHTML = `
                <td class="py-3 px-4 font-semibold text-slate-400">${index + 1}</td>
                <td class="py-3 px-4 font-semibold text-slate-800 flex items-center gap-2">
                    <span class="w-3 h-3 rounded-full inline-block" style="background-color: ${p.cor}"></span>
                    <span>${p.nome}</span>
                </td>
                <td class="py-3 px-4 text-center font-bold text-slate-800">${p.bandejas}</td>
                <td class="py-3 px-4 text-center font-bold text-blue-600">${formatBR(mudasTotal)}</td>
                <td class="py-3 px-4 text-center text-slate-600 font-medium">
                    <span class="bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200 text-xs">${pct}%</span>
                </td>
                <td class="py-3 px-4 text-right text-slate-600 font-medium">${mediaMensal} band./mês</td>
            `;
            tbody.appendChild(tr);
        });
    }

    // EXPORT DASHBOARD FUNCTION
    function exportDashboardChart() {
        window.print();
    }

    // LISTENERS & INITIALIZATION
    document.getElementById('tableSearchInput').addEventListener('input', (e) => {
        renderProductTable(e.target.value);
    });

    window.onload = function() {
        lucide.createIcons();
        initMonthlyChart();
        initGauges();
        initProductsBarChart();
        initProductsDonutChart();
        initStackedMonthlyChart();
        renderProductTable();
    };
