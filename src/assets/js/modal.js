(function () {
  const layer = document.querySelector("[data-modal]");
  const card = document.querySelector(".modal-card");
  const content = document.querySelector("[data-modal-content]");
  const closeButton = document.querySelector("[data-modal-close]");
  let lastFocus = null;

  window.openVanModal = function (html) {
    if (!layer || !content || !card) return;
    lastFocus = document.activeElement;
    content.innerHTML = html;
    layer.hidden = false;
    document.body.classList.add("modal-open");
    card.focus();
  };

  function close() {
    if (!layer) return;
    layer.hidden = true;
    document.body.classList.remove("modal-open");
    if (content) content.innerHTML = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  window.closeVanModal = close;
  closeButton?.addEventListener("click", close);
  layer?.addEventListener("click", (event) => {
    if (event.target === layer) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      close();
      document.querySelector(".nav-menu.is-open")?.classList.remove("is-open");
      document.querySelector(".nav-toggle")?.setAttribute("aria-expanded", "false");
    }
  });
})();
