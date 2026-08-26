// Galeria preparada para os posts reais do Instagram. Sem acesso à API neste
// momento, usamos as fotos de referência já fornecidas — troque os `src`
// abaixo pelos posts reais (ou plugue a API do Instagram aqui) quando
// disponível.
const GALLERY_IMAGES = [
  "./assets/images/instagram/insta-01.jpg",
  "./assets/images/instagram/insta-02.jpg",
  "./assets/images/instagram/insta-03.jpg",
  "./assets/images/instagram/insta-04.jpg",
  "./assets/images/instagram/insta-05.jpg",
  "./assets/images/instagram/insta-06.jpg",
];

function renderInstagramSection(root) {
  root.innerHTML = `
    <div class="container">
      <div class="section-heading section-heading--center">
        <p class="eyebrow">${brand.instagramHandle}</p>
        <h2>Continue acompanhando a OFFI</h2>
        <p class="section-lead">Novas peças, combinações e inspirações todos os dias.</p>
      </div>
      <div class="instagram-gallery">
        ${GALLERY_IMAGES.map(
          (src, i) => `
            <a href="${brand.instagramUrl}" target="_blank" rel="noopener" aria-label="Abrir Instagram da OFFI">
              <img src="${src}" alt="" loading="lazy" width="300" height="300" />
            </a>
          `
        ).join("")}
      </div>
      <div class="instagram-cta">
        <a class="btn btn-outline" href="${brand.instagramUrl}" target="_blank" rel="noopener">
          ${icons.instagram} Seguir ${brand.instagramHandle}
        </a>
      </div>
    </div>
  `;
}
