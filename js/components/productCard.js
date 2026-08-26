function productCardHTML(product) {
  const [firstImage] = product.images;
  const label = categorySingular[product.category] || product.category;
  const inCart = isInCart(product.id);

  return `
    <article class="product-card" data-reveal>
      <button
        type="button"
        class="product-card-media"
        data-product-id="${product.id}"
        aria-label="Ver detalhes de ${label}"
      >
        ${product.isNew ? `<span class="product-card-badge">Novidade</span>` : ""}
        <img src="${firstImage}" alt="${label} OFFI" loading="lazy" width="480" height="640" />
      </button>
      <div class="product-card-body">
        <h3 class="product-card-name">${label}</h3>
        <button
          type="button"
          class="product-card-cta${inCart ? " is-added" : ""}"
          data-cart-toggle="${product.id}"
        >
          ${inCart ? `${icons.check} Adicionado` : `${icons.cart} Adicionar ao carrinho`}
        </button>
      </div>
    </article>
  `;
}
