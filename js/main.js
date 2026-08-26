function mount(id, renderFn) {
  const el = document.getElementById(id);
  if (el) renderFn(el);
}

mount("site-header", renderHeader);
mount("hero", renderHero);
mount("universo", renderBrandStory);
mount("marquee", renderMarqueeStrip);
mount("vitrine", renderProductSection);
mount("estilos", renderStyleSection);
mount("cadastro", renderLeadForm);
mount("instagram", renderInstagramSection);
mount("lojas", renderStoreSection);
mount("site-footer", renderFooter);
mount("whatsapp-float", renderFloatingWhatsapp);

initCartBar();
initScrollReveal();
