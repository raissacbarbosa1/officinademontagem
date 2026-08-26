function renderHero(root) {
  const waLink = buildWhatsAppLink(whatsappMessages.interest);

  root.innerHTML = `
    <div class="hero-content container">
      <span class="hero-mark">${brand.name}</span>
      <span class="hero-submark">${brand.fullName}</span>
      <h1 class="hero-headline">${brand.tagline}</h1>
      <p class="hero-sub">${brand.subtagline}</p>
      <div class="hero-ctas">
        <a class="btn btn-primary" href="#universo">Quero conhecer a OFFI</a>
        <a class="btn btn-whatsapp" href="${waLink}" target="_blank" rel="noopener">
          ${icons.whatsapp} Falar pelo WhatsApp
        </a>
      </div>
      <a class="hero-instagram" href="${brand.instagramUrl}" target="_blank" rel="noopener">
        ${icons.instagram} ${brand.instagramHandle}
      </a>
    </div>
    <div class="hero-media">
      <img
        src="./assets/images/hero/hero-main.jpg"
        alt="Mulher sorridente usando colar dourado escultural e pulseira da OFFI, em ambiente aconchegante"
        width="960"
        height="1280"
        fetchpriority="high"
      />
    </div>
  `;
}
