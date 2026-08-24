(function () {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  const filterButtons = document.querySelectorAll("[data-archive-filter]");
  const archiveCards = document.querySelectorAll("[data-archive-category]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.archiveFilter;
      filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      archiveCards.forEach((card) => {
        card.hidden = selected !== "ALL" && card.dataset.archiveCategory !== selected;
      });
    });
  });

  const contactTypeButtons = document.querySelectorAll("[data-contact-type]");
  const inquirySelect = document.querySelector("[name='inquiryType']");
  contactTypeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      contactTypeButtons.forEach((item) => item.classList.toggle("is-active", item === button));
      if (inquirySelect) {
        inquirySelect.value = button.dataset.contactType;
      }
    });
  });
})();
