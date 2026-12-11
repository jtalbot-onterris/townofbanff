(function () {
  const PAGES = [
    { key: "home", href: "index.html", label: "Overview" },
    { key: "inventory", href: "2-inventory-dashboard.html", label: "Inventory" },
    { key: "scenario", href: "1-scenario-explorer.html", label: "Scenario Explorer" },
    { key: "engage", href: "4-engagement.html", label: "Have Your Say" },
    { key: "actiondb", href: "3-action-database.html", label: "Action Database", sub: "Optional Add-on" },
    { key: "roadmap", href: "5-implementation-roadmap.html", label: "Implementation", sub: "Optional Add-on" },
  ];

  function buildHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const current = host.dataset.page || "";
    const nav = PAGES.map(
      (p) => `<a href="${p.href}" class="${p.key === current ? "active" : ""}">${p.label}${p.sub ? `<span class="nav-sub">${p.sub}</span>` : ""}</a>`
    ).join("");
    host.outerHTML = `
      <header class="site-header">
        <div class="brand-bar">
          <div class="inner">
            <a class="brand" href="index.html">
              <img src="assets/logo.png" alt="Town of Banff">
              <span class="brand-text"><span class="sub">2027 Climate Action Plan</span></span>
            </a>
            <div class="demo-notice">
            <span class="demo-pill">For demonstration purposes only. Data is purely illustrative and should not be considered factual.</span>
            <img class="onterris-logo" src="assets/Onterris_Positive_Logo_TM_RGB.svg" alt="Onterris">
          </div>
          </div>
        </div>
        <div class="nav-bar">
          <div class="inner"><nav class="site-nav">${nav}</nav></div>
        </div>
      </header>`;
  }

  function buildFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;
    host.outerHTML = `
      <footer class="site-footer">
        <div class="inner">
          <div>Baseline data: Town of Banff Renewable Energy Transition Roadmap (December 2019).
          Values marked illustrative are placeholders.</div>
          <div>${document.body.dataset.photoCredit ? `Photo: ${document.body.dataset.photoCredit} · ` : ""}<a href="index.html">Back to overview</a></div>
        </div>
      </footer>`;
  }

  window.toast = function (msg) {
    let t = document.getElementById("toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
  };

  if (window.Chart) {
    Chart.defaults.font.family = '"Lato", "Segoe UI", Arial, sans-serif';
    Chart.defaults.color = "#443f3b";
    Chart.defaults.plugins.legend.labels.boxWidth = 12;
  }

  buildHeader();
  buildFooter();
})();
