// Coleções da OFFI. Fotos ainda são provisórias (reaproveitadas do ensaio
// geral) — troque `image` por foto própria de cada coleção assim que a
// cliente separar o material por coleção.
const COLLECTIONS = [
  { key: "brisa", title: "Brisa", image: "./assets/images/style/style-minimalista.jpg" },
  { key: "lume", title: "Lume", image: "./assets/images/style/style-marcante.jpg" },
  { key: "agata", title: "Ágata", image: "./assets/images/products/colar-turquesa-coral.jpg" },
  { key: "aurea", title: "Áurea", image: "./assets/images/products/colar-franjas-douradas.jpg" },
  { key: "essenza", title: "Essenza", image: "./assets/images/products/colar-pintado-1.jpg" },
];

function renderStyleSection(root) {
  root.innerHTML = `
    <div class="container">
      <div class="section-heading section-heading--center">
        <p class="eyebrow">Coleções OFFI</p>
        <h2>Acesse nossas coleções</h2>
      </div>
      <div class="style-grid">
        ${COLLECTIONS.map(
          (collection, i) => `
            <article class="style-card" data-reveal="${i % 3}">
              <img src="${collection.image}" alt="Coleção ${collection.title} OFFI" loading="lazy" width="800" height="1000" />
              <div class="style-card-overlay">
                <h3>${collection.title}</h3>
              </div>
            </article>
          `
        ).join("")}
      </div>
    </div>
  `;
}
