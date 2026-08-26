function renderCategoryFilter(root, { categories, active, onChange }) {
  const all = ["Todos", ...categories];

  root.innerHTML = all
    .map(
      (cat) => `
        <button
          type="button"
          class="filter-pill${cat === active ? " is-active" : ""}"
          data-category="${cat}"
          role="tab"
          aria-selected="${cat === active}"
        >
          ${cat}
        </button>
      `
    )
    .join("");

  root.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => onChange(btn.dataset.category));
  });
}
