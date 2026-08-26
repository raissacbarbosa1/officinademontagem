function renderStoreSection(root) {
  const waLink = buildWhatsAppLink("Olá! Gostaria de saber o endereço das lojas físicas da OFFI.");

  root.innerHTML = `
    <div class="container stores-inner">
      <div class="stores-text" data-reveal>
        <div class="section-heading">
          <p class="eyebrow">Presença física</p>
          <h2>Venha conhecer a OFFI de perto.</h2>
          <p class="section-lead">Experimente, combine e descubra suas próximas peças favoritas.</p>
        </div>

        <div class="store-list">
          ${stores
            .map((store) => {
              const encodedQuery = encodeURIComponent(store.mapsQuery);
              const embedSrc = `https://www.google.com/maps?q=${encodedQuery}&output=embed`;
              const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
              const phoneHref = `tel:${store.phone.replace(/[^\d+]/g, "")}`;
              const storeWaLink = buildWhatsAppLink(
                `Olá! Gostaria de falar com a loja ${store.name} da OFFI.`,
                store.whatsapp
              );
              return `
                <div class="store-card">
                  <iframe
                    class="store-card-map"
                    src="${embedSrc}"
                    title="Mapa: ${store.name}"
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                  ></iframe>
                  <div class="store-card-body">
                    <h3>${store.name}</h3>
                    <p>${store.address}</p>
                    <p>${store.hours}</p>
                    <p class="store-card-contact">
                      <a href="${phoneHref}">${store.phone}</a>
                      <a href="${storeWaLink}" target="_blank" rel="noopener">${icons.whatsapp} WhatsApp</a>
                    </p>
                    <a href="${mapsLink}" target="_blank" rel="noopener">Ver no mapa</a>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>

        <a class="btn btn-primary" href="${waLink}" target="_blank" rel="noopener">Quero conhecer uma loja</a>
      </div>

      <div class="stores-visual" data-reveal="1">
        <img
          src="./assets/images/stores/store-visual.jpg"
          alt="Mãe e filha sorrindo juntas, usando acessórios OFFI"
          loading="lazy"
          width="960"
          height="1280"
        />
      </div>
    </div>
  `;
}
