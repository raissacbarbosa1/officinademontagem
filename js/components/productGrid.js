function renderProductSection(root) {
  root.innerHTML = `
    <div class="container">
      <div class="section-heading">
        <p class="eyebrow">Vitrine</p>
        <h2>Peças para descobrir e combinar</h2>
        <p class="section-lead">
          Adicione as peças que você gostar ao carrinho e envie tudo numa única mensagem pelo WhatsApp.
        </p>
      </div>
      <div class="category-filter" id="category-filter" role="tablist" aria-label="Filtrar por categoria"></div>
      <div class="product-grid" id="product-grid"></div>
    </div>
    <div class="product-modal" id="product-modal" data-state="closed" aria-hidden="true"></div>
  `;

  const filterEl = root.querySelector("#category-filter");
  const gridEl = root.querySelector("#product-grid");
  const modalEl = root.querySelector("#product-modal");

  const modal = createProductModal(modalEl);

  // Proteção contra duplicação: garante que cada id apareça uma única vez,
  // mesmo que o catálogo em data/products.js seja editado no futuro.
  const seenIds = new Set();
  const uniqueProducts = products.filter((p) => {
    if (seenIds.has(p.id)) return false;
    seenIds.add(p.id);
    return true;
  });

  let activeCategory = "Todos";

  function findProduct(id) {
    return uniqueProducts.find((p) => p.id === id);
  }

  function renderGrid() {
    const filtered =
      activeCategory === "Todos"
        ? uniqueProducts
        : uniqueProducts.filter((p) =>
            activeCategory === "Novidades" ? p.isNew : p.category === activeCategory
          );

    gridEl.innerHTML = filtered.length
      ? filtered.map(productCardHTML).join("")
      : `<p class="products-empty">Em breve, novas peças nesta categoria.</p>`;

    gridEl.querySelectorAll("[data-product-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const product = findProduct(el.dataset.productId);
        if (product) modal.open(product);
      });
    });

    gridEl.querySelectorAll("[data-cart-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = findProduct(btn.dataset.cartToggle);
        if (!product) return;
        toggleCart(product);
        const inCart = isInCart(product.id);
        btn.classList.toggle("is-added", inCart);
        btn.innerHTML = inCart ? `${icons.check} Adicionado` : `${icons.cart} Adicionar ao carrinho`;
      });
    });

    initScrollReveal();
  }

  function handleCategoryChange(cat) {
    activeCategory = cat;
    renderCategoryFilter(filterEl, { categories, active: activeCategory, onChange: handleCategoryChange });
    renderGrid();
  }

  renderCategoryFilter(filterEl, { categories, active: activeCategory, onChange: handleCategoryChange });
  renderGrid();
}
