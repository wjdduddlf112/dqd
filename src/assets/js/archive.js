(function () {
  const filterButtons = document.querySelectorAll("[data-archive-filter]");
  const search = document.querySelector("[data-archive-search]");
  const cards = document.querySelectorAll("[data-archive-category]");
  let category = new URLSearchParams(window.location.search).get("category") || "ALL";
  category = category.toUpperCase();

  function apply() {
    const query = (search?.value || "").trim().toLowerCase();
    filterButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.archiveFilter === category));
    cards.forEach((card) => {
      const matchesCategory = category === "ALL" || card.dataset.archiveCategory === category;
      const text = `${card.dataset.archiveTitle || ""} ${card.dataset.archiveExcerpt || ""}`.toLowerCase();
      card.hidden = !(matchesCategory && text.includes(query));
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      category = button.dataset.archiveFilter;
      apply();
    });
  });
  search?.addEventListener("input", apply);
  apply();
})();
