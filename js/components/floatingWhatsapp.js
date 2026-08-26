function renderFloatingWhatsapp(root) {
  const waLink = buildWhatsAppLink(whatsappMessages.generic);

  root.innerHTML = `
    <a class="whatsapp-float" href="${waLink}" target="_blank" rel="noopener" aria-label="Falar com a OFFI no WhatsApp">
      ${icons.whatsapp}
    </a>
  `;
}
