// Carrinho de seleção da vitrine: a cliente marca várias peças e manda tudo
// numa única mensagem de WhatsApp, em vez de uma conversa por peça.
const cart = new Map();

function isInCart(id) {
  return cart.has(id);
}

function toggleCart(product) {
  if (cart.has(product.id)) {
    cart.delete(product.id);
  } else {
    cart.set(product.id, product);
  }
  updateCartBar();
}

function updateCartBar() {
  const bar = document.getElementById("cart-bar");
  if (!bar) return;
  const count = cart.size;
  bar.setAttribute("data-state", count > 0 ? "visible" : "hidden");
  const countEl = bar.querySelector("#cart-count");
  if (countEl) {
    countEl.textContent = count === 1 ? "1 peça selecionada" : `${count} peças selecionadas`;
  }

  // Evita dois elementos flutuantes de WhatsApp empilhados no mobile — a
  // barra do carrinho já tem seu próprio botão de envio.
  const floatBtn = document.querySelector(".whatsapp-float");
  if (floatBtn) floatBtn.classList.toggle("is-hidden-by-cart", count > 0);
}

function resetCartButtons() {
  document.querySelectorAll("[data-cart-toggle]").forEach((btn) => {
    btn.classList.remove("is-added");
    btn.innerHTML = `${icons.cart} Adicionar ao carrinho`;
  });
}

function sendCartToWhatsApp() {
  const items = Array.from(cart.values());
  if (!items.length) return;

  // wa.me só aceita texto (não dá pra anexar a imagem em si na mensagem),
  // então mandamos o link direto da foto de cada peça — o WhatsApp gera uma
  // prévia com a imagem automaticamente ao lado do texto.
  const blocks = items.map((p) => {
    const label = categorySingular[p.category] || p.category;
    const imageUrl = `${brand.siteUrl}/${p.images[0].replace(/^\.\//, "")}`;
    return `- ${label} (ref. ${p.id})\n${imageUrl}`;
  });

  const message = `Olá! Tenho interesse nessas peças da OFFI:\n\n${blocks.join("\n\n")}`;
  window.open(buildWhatsAppLink(message), "_blank", "noopener");
}

function initCartBar() {
  const bar = document.getElementById("cart-bar");
  if (!bar) return;

  bar.innerHTML = `
    <span id="cart-count"></span>
    <div class="cart-bar-actions">
      <button type="button" id="cart-send" class="btn btn-whatsapp">${icons.whatsapp} Enviar pelo WhatsApp</button>
      <button type="button" id="cart-clear" class="cart-clear" aria-label="Limpar seleção">${icons.close}</button>
    </div>
  `;

  bar.querySelector("#cart-send").addEventListener("click", sendCartToWhatsApp);
  bar.querySelector("#cart-clear").addEventListener("click", () => {
    cart.clear();
    updateCartBar();
    resetCartButtons();
  });
}
