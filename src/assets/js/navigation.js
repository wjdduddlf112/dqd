(function () {
  const header = document.querySelector("[data-site-header]");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  const backToTop = document.querySelector("[data-back-to-top]");

  function syncHeader() {
    const scrolled = window.scrollY > 24;
    header?.classList.toggle("is-solid", scrolled);
    backToTop?.classList.toggle("is-visible", window.scrollY > 640);
  }

  function closeMenu() {
    menu?.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
  }

  toggle?.addEventListener("click", () => {
    const open = !menu?.classList.contains("is-open");
    menu?.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  document.addEventListener("click", (event) => {
    if (!menu || !toggle) return;
    if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });

  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    const target = new URL(link.href, window.location.origin).pathname;
    const current = window.location.pathname;
    const active = target === "/" ? current === "/" : current.startsWith(target);
    link.classList.toggle("is-active", active);
  });

  backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-revealed");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section, .sub-hero, .cta-band").forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
})();
