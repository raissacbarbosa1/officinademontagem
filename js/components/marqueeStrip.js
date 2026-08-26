const MARQUEE_IMAGES = [
  "./assets/images/marquee/marquee-01.jpg",
  "./assets/images/marquee/marquee-02.jpg",
  "./assets/images/marquee/marquee-03.jpg",
  "./assets/images/marquee/marquee-04.jpg",
  "./assets/images/marquee/marquee-05.jpg",
  "./assets/images/marquee/marquee-06.jpg",
  "./assets/images/marquee/marquee-07.jpg",
  "./assets/images/marquee/marquee-08.jpg",
];

function renderMarqueeStrip(root) {
  // A lista é duplicada para criar um loop contínuo sem salto visível — a
  // animação em CSS desloca exatamente 50% (o comprimento de uma cópia).
  const items = MARQUEE_IMAGES.concat(MARQUEE_IMAGES)
    .map(
      (src) => `
        <div class="marquee-item">
          <img src="${src}" alt="" loading="lazy" width="320" height="400" />
        </div>
      `
    )
    .join("");

  root.innerHTML = `<div class="marquee-track">${items}</div>`;
}
