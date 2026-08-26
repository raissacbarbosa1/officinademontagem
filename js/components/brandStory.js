function renderBrandStory(root) {
  root.innerHTML = `
    <div class="container brand-story-grid">
      <div class="brand-story-media" data-reveal>
        <img
          src="./assets/images/story/story-main.jpg"
          alt="Mãe e filha lado a lado usando colares statement da OFFI, mãos entrelaçadas"
          width="960"
          height="1280"
          loading="lazy"
        />
      </div>
      <div class="brand-story-text" data-reveal="1">
        <p class="eyebrow">Quem Somos</p>
        <h2>Uma marca que atravessa gerações.</h2>
        <p>
          Somos uma marca de acessórios autorais, criada por mulheres, para mulheres
          que valorizam peças únicas, cheias de personalidade e significado. Cada
          detalhe é pensado e nossas peças são montadas e produzidas artesanalmente.
        </p>
        <p>
          Mais do que uma loja, somos uma marca que atravessa gerações. A OFFI
          nasceu de um sonho e, ao longo dos anos, foi construída e passada de
          geração para geração, mantendo viva a essência artesanal enquanto se
          reinventa para acompanhar cada nova mulher que chega até nós.
        </p>
        <p>
          Hoje, carregamos três décadas de história, experiência e paixão pelo que
          fazemos, sempre com o propósito de oferecer acessórios que vão além da
          moda.
        </p>
        <p class="brand-story-closing">
          Officina de Montagem. Há mais de 37 anos, criando acessórios que
          atravessam gerações.
        </p>
      </div>
    </div>
  `;
}
