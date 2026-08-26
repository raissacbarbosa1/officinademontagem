function renderFooter(root) {
  const waLink = buildWhatsAppLink(whatsappMessages.generic);
  const year = new Date().getFullYear();

  root.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="${brand.logo}" alt="${brand.fullName}" width="140" height="54" />
          <p>${brand.fullName}</p>
        </div>

        <div class="footer-col">
          <h4>Navegue</h4>
          <ul>
            <li><a href="#vitrine">Produtos</a></li>
            <li><a href="#universo">Sobre a OFFI</a></li>
            <li><a href="#lojas">Lojas</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Conecte-se</h4>
          <ul>
            <li>
              <a class="footer-social" href="${brand.instagramUrl}" target="_blank" rel="noopener">
                ${icons.instagram} ${brand.instagramHandle}
              </a>
            </li>
            <li>
              <a class="footer-social" href="${waLink}" target="_blank" rel="noopener">
                ${icons.whatsapp} WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>&copy; ${year} ${brand.fullName}. Todos os direitos reservados.</span>
        <span>Feito à mão, com carinho.</span>
      </div>
    </div>
  `;
}
