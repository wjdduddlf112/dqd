(function () {
  document.querySelectorAll("[data-program-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
    });
  });

  document.querySelectorAll("[data-tab-group]").forEach((group) => {
    const buttons = group.querySelectorAll("[data-tab-target]");
    const panels = group.querySelectorAll("[data-tab-panel]");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.dataset.tabTarget;
        buttons.forEach((item) => item.classList.toggle("is-active", item === button));
        panels.forEach((panel) => panel.hidden = panel.dataset.tabPanel !== target);
      });
    });
  });

  document.querySelectorAll("[data-profile]").forEach((button) => {
    button.addEventListener("click", () => {
      const data = button.dataset;
      window.openVanModal?.(`
        <div class="profile-modal">
          <img src="${data.image}" alt="${data.name} portrait placeholder">
          <div>
            <span>${data.category}</span>
            <h2 id="modal-title">${data.name}</h2>
            <p><strong>${data.organization}</strong></p>
            <p>${data.position}</p>
            <p>${data.bio}</p>
            <dl><dt>Session</dt><dd>${data.session}</dd></dl>
          </div>
        </div>
      `);
    });
  });

  const subnav = document.querySelector("[data-conference-subnav]");
  if (subnav) {
    const links = [...subnav.querySelectorAll("a[href^='#']")];
    const sections = links.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => spy.observe(section));
  }
})();
