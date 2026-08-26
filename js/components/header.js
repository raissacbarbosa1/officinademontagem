function renderHeader(root) {
  const waLink = buildWhatsAppLink(whatsappMessages.generic);

  root.innerHTML = `
    <div class="container header-inner">
      <a href="#hero" class="header-logo" aria-label="${brand.fullName} — início">
        <img src="${brand.logo}" alt="${brand.fullName}" width="180" height="70" />
      </a>

      <nav class="header-nav" id="header-nav" data-open="false" aria-label="Navegação principal">
        <ul>
          <li><a href="#vitrine">Produtos</a></li>
          <li><a href="#universo">Sobre a OFFI</a></li>
          <li><a href="#lojas">Nossas Lojas</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <a class="icon-link" href="${brand.instagramUrl}" target="_blank" rel="noopener" aria-label="Abrir Instagram da OFFI">
          ${icons.instagram}
        </a>
        <a class="icon-link" href="${waLink}" target="_blank" rel="noopener" aria-label="Falar com a OFFI no WhatsApp">
          ${icons.whatsapp}
        </a>
        <button class="hamburger" id="hamburger-btn" aria-controls="header-nav" aria-expanded="false" aria-label="Abrir menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  `;

  const header = root;
  const nav = root.querySelector("#header-nav");
  const hamburger = root.querySelector("#hamburger-btn");

  hamburger.addEventListener("click", () => {
    const isOpen = nav.getAttribute("data-open") === "true";
    nav.setAttribute("data-open", String(!isOpen));
    hamburger.setAttribute("aria-expanded", String(!isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
    document.body.style.overflow = isOpen ? "" : "hidden";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.setAttribute("data-open", "false");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    },
    { passive: true }
  );
}
