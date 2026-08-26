/**
 * Monta um link do WhatsApp (wa.me) com mensagem pré-preenchida.
 * Reutilizada por todos os CTAs de WhatsApp do site. Por padrão usa o número
 * geral da OFFI; passe `number` para falar direto com uma loja específica.
 */
function buildWhatsAppLink(message, number) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number || WHATSAPP_NUMBER}?text=${encoded}`;
}

const whatsappMessages = {
  generic: "Olá! Vim pelo site da OFFI e gostaria de saber mais.",
  interest: "Olá! Tenho interesse em conhecer as peças da OFFI.",
  product: (productName) =>
    `Olá! Vi o produto "${productName}" no site da OFFI e gostaria de saber mais.`,
  lead: (name) =>
    `Olá! Sou ${name}, acabei de me cadastrar no site da OFFI e quero saber mais novidades.`,
};
