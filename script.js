/* =====================================
   1. IDENTIDADE VISUAL
===================================== */

:root {
  --blue: #283587;
  --blue-dark: #1c2869;
  --blue-light: #e9ecf9;

  --yellow: #ffcc00;
  --white: #ffffff;

  --bg: #f5f6fa;
  --surface: #ffffff;
  --text: #252b40;
  --muted: #747b8c;
  --border: #e3e5ed;

  --shadow: 0 5px 20px rgba(40,53,135,.07);

  --sidebar-width: 260px;
  --header-height: 72px;
}

body.dark {
  --bg: #151a2c;
  --surface: #202740;
  --text: #f2f4fc;
  --muted: #aeb6cc;
  --border: #343d5a;
  --blue-light: #303b67;
  --shadow: 0 5px 20px rgba(0,0,0,.2);
}

/* =====================================
   2. RESET
===================================== */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  font-family: Arial, Helvetica, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  transition: background .25s, color .25s;
}

button, input {
  font: inherit;
}

button {
  cursor: pointer;
}

a {
  text-decoration: none;
  color: inherit;
}

button:focus-visible,
a:focus-visible,
input:focus-visible {
  outline: 3px solid var(--yellow);
  outline-offset: 3px;
}

/* =====================================
   3. ESTRUTURA PRINCIPAL
===================================== */

.app {
  min-height: 100vh;
}

.sidebar {
  position: fixed;
  inset: 0 auto 0 0;
  width: var(--sidebar-width);
  height: 100dvh;
  background: var(--surface);
  border-right: 1px solid var(--border);
  padding: 24px 17px;
  overflow-y: auto;
  z-index: 100;
  transition: transform .3s ease;
}

.main {
  margin-left: var(--sidebar-width);
  min-height: 100vh;
  min-width: 0;
}

/* =====================================
   4. LOGOTIPO
===================================== */

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 5px 8px 27px;
}

.logo-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--blue);
  border-bottom: 4px solid var(--yellow);
  display: grid;
  place-items: center;
  color: white;
  font-size: 24px;
  flex-shrink: 0;
}

.logo strong {
  font-size: 19px;
  color: var(--blue);
  letter-spacing: .5px;
}

body.dark .logo strong {
  color: white;
}

.logo small {
  display: block;
  color: var(--muted);
  font-size: 10px;
  margin-top: 5px;
}

/* =====================================
   5. MENU LATERAL
===================================== */

.menu-label {
  font-size: 10px;
  font-weight: bold;
  color: var(--muted);
  letter-spacing: 1.2px;
  padding: 18px 12px 9px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px;
  margin-bottom: 3px;
  border-radius: 9px;
  color: var(--muted);
  font-size: 13px;
  transition: .2s;
}

.nav-link:hover,
.nav-link.active {
  background: var(--blue-light);
  color: var(--blue);
}

body.dark .nav-link:hover,
body.dark .nav-link.active {
  color: #ffffff;
}

.nav-link.active {
  font-weight: bold;
  border-left: 3px solid var(--yellow);
}

.nav-icon {
  width: 23px;
  text-align: center;
  font-size: 18px;
}

/* =====================================
   6. CABEÇALHO SUPERIOR
===================================== */

.topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  height: var(--header-height);
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 0 32px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.topbar-left,
.topbar-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.menu-toggle {
  display: none;
  border: 0;
  background: transparent;
  color: var(--text);
  font-size: 24px;
  padding: 5px;
}

.search-box {
  position: relative;
  width: min(360px, 35vw);
}

.search-box input {
  width: 100%;
  height: 40px;
  padding: 0 14px 0 40px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: var(--bg);
  color: var(--text);
  outline: none;
}

.search-box input:focus {
  border-color: var(--blue);
  box-shadow: 0 0 0 2px rgba(40,53,135,.1);
}

.search-icon {
  position: absolute;
  left: 13px;
  top: 10px;
  color: var(--muted);
}

.theme-button {
  width: 40px;
  height: 40px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: var(--surface);
  color: var(--text);
  font-size: 18px;
}

.clock {
  font-size: 11px;
  color: var(--muted);
  text-align: right;
  line-height: 1.5;
}

.clock strong {
  color: var(--text);
}

.mobile-overlay {
  display: none;
}

/* =====================================
   7. CONTEÚDO
===================================== */

.content {
  max-width: 1600px;
  padding: 30px 32px;
  margin: auto;
}

.welcome {
  position: relative;
  overflow: hidden;
  padding: 38px;
  border-radius: 16px;
  background: linear-gradient(115deg, #283587, #394da5);
  color: white;
  border-bottom: 5px solid var(--yellow);
}

.welcome::after {
  content: "🌱";
  position: absolute;
  right: 45px;
  top: 10px;
  font-size: 100px;
  opacity: .16;
  pointer-events: none;
}

.welcome small {
  font-size: 11px;
  letter-spacing: 1px;
  opacity: .85;
}

.welcome h1 {
  font-size: clamp(23px, 3vw, 33px);
  margin: 13px 0;
}

.welcome p {
  max-width: 620px;
  font-size: 14px;
  line-height: 1.7;
  opacity: .92;
}

.section-title {
  font-size: 18px;
  margin: 30px 0 17px;
}

/* =====================================
   8. INDICADORES
===================================== */

.stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0,1fr));
  gap: 16px;
}

.stat-card {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 20px;
  border-radius: 13px;
  box-shadow: var(--shadow);
  min-width: 0;
}

.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.stat-icon,
.module-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  background: rgba(255,204,0,.17);
  color: var(--blue);
  border-radius: 11px;
  font-size: 21px;
  flex-shrink: 0;
}

.stat-tag {
  color: var(--muted);
  font-size: 9px;
  font-weight: bold;
}

.stat-card h2 {
  font-size: 27px;
  margin: 15px 0 5px;
}

.stat-card p {
  font-size: 12px;
  color: var(--muted);
}

/* =====================================
   9. FILTROS
===================================== */

.filters {
  display: flex;
  gap: 9px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.filter-btn {
  padding: 9px 16px;
  border: 1px solid var(--border);
  border-radius: 22px;
  background: var(--surface);
  color: var(--muted);
  font-size: 12px;
  transition: .2s;
}

.filter-btn:hover,
.filter-btn.active {
  background: var(--blue);
  color: white;
  border-color: var(--blue);
}

.filter-btn.active {
  box-shadow: inset 0 -3px 0 var(--yellow);
}

/* =====================================
   10. CARDS DOS MÓDULOS
===================================== */

.modules {
  display: grid;
  grid-template-columns: repeat(3, minmax(0,1fr));
  gap: 17px;
}

.module-card {
  min-width: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 13px;
  padding: 21px;
  display: flex;
  flex-direction: column;
  transition: transform .2s, border-color .2s, box-shadow .2s;
}

.module-card:hover {
  transform: translateY(-4px);
  border-color: var(--yellow);
  box-shadow: var(--shadow);
}

.module-card h3 {
  font-size: 15px;
  margin: 14px 0 8px;
}

.module-card p {
  font-size: 12px;
  line-height: 1.6;
  color: var(--muted);
  flex: 1;
}

.module-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 18px;
  padding-top: 13px;
  border-top: 1px solid var(--border);
  color: var(--blue);
  font-size: 11px;
  font-weight: bold;
}

body.dark .module-footer {
  color: #dce2ff;
}

.no-results {
  grid-column: 1 / -1;
  text-align: center;
  background: var(--surface);
  padding: 35px;
  border-radius: 12px;
  color: var(--muted);
}

/* =====================================
   11. RODAPÉ
===================================== */

footer {
  text-align: center;
  border-top: 1px solid var(--border);
  margin-top: 45px;
  padding: 23px 10px;
  font-size: 11px;
  color: var(--muted);
  line-height: 1.8;
}

/* =====================================
   12. TABLETS
===================================== */

@media (max-width: 1100px) {

  :root {
    --sidebar-width: 230px;
  }

  .content {
    padding: 25px 22px;
  }

  .topbar {
    padding: 0 22px;
  }

  .stats {
    grid-template-columns: repeat(2, minmax(0,1fr));
  }

  .modules {
    grid-template-columns: repeat(2, minmax(0,1fr));
  }
}

/* =====================================
   13. CELULARES E TABLETS PEQUENOS
===================================== */

@media (max-width: 760px) {

  .sidebar {
    transform: translateX(-105%);
    width: min(285px, 85vw);
  }

  .sidebar.open {
    transform: translateX(0);
    box-shadow: 10px 0 35px rgba(0,0,0,.2);
  }

  .main {
    margin-left: 0;
  }

  .menu-toggle {
    display: block;
  }

  .mobile-overlay.show {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,.45);
    z-index: 90;
  }

  .topbar {
    height: 65px;
    padding: 0 15px;
    gap: 8px;
  }

  .topbar-left {
    flex: 1;
    min-width: 0;
    gap: 9px;
  }

  .search-box {
    width: 100%;
    min-width: 0;
  }

  .topbar-right {
    gap: 7px;
  }

  .clock {
    display: none;
  }

  .content {
    padding: 20px 15px;
  }

  .welcome {
    padding: 27px 22px;
  }

  .welcome::after {
    right: 12px;
    top: 20px;
    font-size: 65px;
  }

  .welcome h1 {
    max-width: 80%;
  }

  .welcome p {
    font-size: 13px;
  }

  .section-title {
    margin-top: 25px;
  }

}

/* =====================================
   14. CELULARES
===================================== */

@media (max-width: 520px) {

  .stats {
    grid-template-columns: repeat(2, minmax(0,1fr));
    gap: 10px;
  }

  .stat-card {
    padding: 14px;
  }

  .stat-card h2 {
    font-size: 23px;
  }

  .stat-card p {
    font-size: 11px;
    line-height: 1.4;
  }

  .stat-tag {
    font-size: 8px;
  }

  .modules {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .module-card {
    padding: 17px;
  }

  .filters {
    gap: 7px;
  }

  .filter-btn {
    padding: 8px 12px;
    font-size: 11px;
  }

}

/* =====================================
   15. CELULARES MUITO PEQUENOS
===================================== */

@media (max-width: 360px) {

  .stats {
    grid-template-columns: 1fr;
  }

  .welcome {
    padding: 23px 17px;
  }

  .welcome h1 {
    font-size: 22px;
  }

  .search-box input {
    font-size: 12px;
  }

}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}
/* =====================================
   16. VISUALIZAÇÃO INTERNA DE RELATÓRIO
===================================== */
.report-view { min-width: 0; }
.report-toolbar { display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; margin-bottom:18px; }
.report-toolbar h1 { color:var(--text); font-size:clamp(20px,2.5vw,27px); margin-top:5px; }
.report-eyebrow { color:var(--muted); font-size:10px; font-weight:bold; letter-spacing:1px; }
.report-back { border:1px solid var(--border); background:var(--surface); color:var(--text); border-radius:9px; padding:10px 14px; font-weight:bold; font-size:12px; }
.report-back:hover { border-color:var(--yellow); background:var(--blue-light); }
#tractorReportFrame { display:block; width:100%; min-height:900px; height:calc(100vh - 190px); border:1px solid var(--border); border-radius:14px; background:#f8fafc; }
@media(max-width:760px) { #tractorReportFrame { height:calc(100vh - 190px); min-height:780px; } .report-toolbar { align-items:flex-start; } }
@media print { .sidebar,.topbar,.report-toolbar { display:none!important; } .main { margin:0!important; } .content { padding:0!important; } #tractorReportFrame { height:auto!important; min-height:100vh; border:0; } }


/* Correções de layout e acessibilidade do Portal GAF */
[hidden] { display: none !important; }
html, body { width: 100%; overflow-x: hidden; }
.main, .content, .report-view { min-width: 0; }
.module-card { text-align: left; }
.module-card:focus-visible { outline: 3px solid var(--yellow); outline-offset: 3px; }
#tractorReportFrame { max-width: 100%; }
@media (max-width: 760px) {
  .report-toolbar { gap: 12px; }
  .report-toolbar h1 { line-height: 1.3; }
  #tractorReportFrame { min-height: 760px; }
}

