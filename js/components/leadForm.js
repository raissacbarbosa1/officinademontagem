function isValidWhatsApp(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
}

function renderLeadForm(root) {
  root.innerHTML = `
    <div class="container">
      <div class="lead-inner">
        <p class="eyebrow">Fique por dentro</p>
        <h2>Quer ficar por dentro das novidades da OFFI?</h2>
        <p>Cadastre-se e receba novidades, lançamentos e conteúdos especiais da OFFI em primeira mão.</p>

        <form class="lead-form" id="lead-form" novalidate>
          <div class="lead-field" id="lead-field-name">
            <label for="lead-name">Nome</label>
            <input type="text" id="lead-name" name="name" autocomplete="name" required />
            <span class="lead-field-error">Digite seu nome.</span>
          </div>
          <div class="lead-field" id="lead-field-whatsapp">
            <label for="lead-whatsapp">WhatsApp</label>
            <input type="tel" id="lead-whatsapp" name="whatsapp" autocomplete="tel" placeholder="(00) 00000-0000" required />
            <span class="lead-field-error">Digite um número de WhatsApp válido.</span>
          </div>
          <button type="submit" class="btn btn-gold btn-block">Quero fazer parte</button>
        </form>

        <div class="lead-success" role="status">
          Pronto! Agora você faz parte do universo OFFI. ✨
        </div>
      </div>
    </div>
  `;

  const section = root;
  const form = root.querySelector("#lead-form");
  const nameField = root.querySelector("#lead-field-name");
  const whatsappField = root.querySelector("#lead-field-whatsapp");
  const nameInput = root.querySelector("#lead-name");
  const whatsappInput = root.querySelector("#lead-whatsapp");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameValid = nameInput.value.trim().length >= 2;
    const whatsappValid = isValidWhatsApp(whatsappInput.value);

    nameField.classList.toggle("has-error", !nameValid);
    whatsappField.classList.toggle("has-error", !whatsappValid);

    if (!nameValid || !whatsappValid) return;

    const submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;

    try {
      await submitLead({ name: nameInput.value.trim(), whatsapp: whatsappInput.value.trim() });
      section.setAttribute("data-status", "success");
    } catch (err) {
      submitBtn.disabled = false;
    }
  });
}
