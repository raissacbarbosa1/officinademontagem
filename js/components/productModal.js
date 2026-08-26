function createProductModal(root) {
  root.innerHTML = `
    <div class="product-modal-backdrop" data-close></div>
    <div class="product-modal-panel" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
      <button type="button" class="product-modal-close" data-close aria-label="Fechar">
        ${icons.close}
      </button>
      <div class="product-modal-gallery">
        <img class="product-modal-image" id="product-modal-image" alt="" />
        <div class="product-modal-thumbs" id="product-modal-thumbs"></div>
      </div>
      <div class="product-modal-info">
        <h3 id="product-modal-title"></h3>
        <p class="product-modal-desc" id="product-modal-desc"></p>
        <button type="button" class="btn btn-gold btn-block" id="product-modal-cta"></button>
      </div>
    </div>
  `;

  const imageEl = root.querySelector("#product-modal-image");
  const thumbsEl = root.querySelector("#product-modal-thumbs");
  const titleEl = root.querySelector("#product-modal-title");
  const descEl = root.querySelector("#product-modal-desc");
  const ctaEl = root.querySelector("#product-modal-cta");

  let lastFocused = null;
  let currentProduct = null;

  function setActiveImage(product, index) {
    imageEl.src = product.images[index];
    imageEl.alt = `${titleEl.textContent} — foto ${index + 1}`;
    thumbsEl.querySelectorAll("button").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === index);
    });
  }

  function renderCta() {
    const inCart = isInCart(currentProduct.id);
    ctaEl.classList.toggle("is-added", inCart);
    ctaEl.innerHTML = inCart ? `${icons.check} Adicionado ao carrinho` : `${icons.cart} Adicionar ao carrinho`;
  }

  ctaEl.addEventListener("click", () => {
    if (!currentProduct) return;
    toggleCart(currentProduct);
    renderCta();
    const cardBtn = document.querySelector(`[data-cart-toggle="${currentProduct.id}"]`);
    if (cardBtn) {
      const inCart = isInCart(currentProduct.id);
      cardBtn.classList.toggle("is-added", inCart);
      cardBtn.innerHTML = inCart ? `${icons.check} Adicionado` : `${icons.cart} Adicionar ao carrinho`;
    }
  });

  function open(product) {
    lastFocused = document.activeElement;
    currentProduct = product;

    const label = categorySingular[product.category] || product.category;
    titleEl.textContent = label;
    descEl.textContent = product.description || "";
    renderCta();

    thumbsEl.innerHTML = product.images
      .map(
        (src, i) => `
          <button type="button" data-index="${i}" aria-label="Ver foto ${i + 1} de ${label}">
            <img src="${src}" alt="" loading="lazy" />
          </button>
        `
      )
      .join("");

    thumbsEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => setActiveImage(product, Number(btn.dataset.index)));
    });

    setActiveImage(product, 0);

    root.setAttribute("data-state", "open");
    root.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    root.querySelector(".product-modal-close").focus();
  }

  function close() {
    root.setAttribute("data-state", "closed");
    root.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  root.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.getAttribute("data-state") === "open") close();

    if (e.key === "Tab" && root.getAttribute("data-state") === "open") {
      const focusable = root.querySelectorAll(
        'button, a[href]'
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  return { open, close };
}
