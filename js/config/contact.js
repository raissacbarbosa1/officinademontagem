// Dados de contato e lojas — todos claramente editáveis num único lugar.

// Número geral da OFFI (header, hero, rodapé, botão flutuante e carrinho).
const WHATSAPP_NUMBER = "5581984788768";

// Lojas físicas. `mapsQuery` é o texto usado para localizar cada loja no
// Google Maps (embed + link "Ver no mapa") — inclui bairro/cidade para o
// geocodificador acertar o pino, mesmo quando não aparece no endereço exibido.
// `phone` é o telefone fixo da loja; `whatsapp` é o WhatsApp direto daquela
// unidade (diferente do WHATSAPP_NUMBER geral acima).
const stores = [
  {
    id: "loja-001",
    name: "OFFI de Boa Viagem",
    address: "Avenida Conselheiro Aguiar, 2891 - Loja 03, Galeria Manoel Caetano",
    hours: "Seg. a sex.: 9h às 19h<br>Sáb.: 9h às 18h",
    mapsQuery: "Avenida Conselheiro Aguiar, 2891, Boa Viagem, Recife - PE",
    phone: "+55 (81) 3325-0773",
    whatsapp: "5581984221416",
  },
  {
    id: "loja-002",
    name: "OFFI do Espinheiro",
    address: "Rua Santo Elias, 367 - Loja 05, Galeria 367",
    hours: "Seg. a sex.: 9h às 19h<br>Sáb.: 9h às 18h30",
    mapsQuery: "Rua Santo Elias, 367, Espinheiro, Recife - PE",
    phone: "+55 (81) 3032-1855",
    whatsapp: "5581982369757",
  },
  {
    id: "loja-003",
    name: "OFFI da Jaqueira",
    address: "Rua do Futuro, 913 - Loja 03, Galeria Jaqueira Park Center",
    hours: "Seg. a sex.: 9h às 19h<br>Sáb.: 9h às 19h",
    mapsQuery: "Rua do Futuro, 913, Jaqueira, Recife - PE",
    phone: "+55 (81) 3032-6242",
    whatsapp: "5581983110535",
  },
  {
    id: "loja-004",
    name: "OFFI de Natal",
    address: "Midway Mall, Avenida Bernardo Vieira, 3775 - 2º piso, em frente à Centauro",
    hours: "Seg. a sáb.: 10h às 22h<br>Dom.: 14h às 20h",
    mapsQuery: "Midway Mall, Avenida Bernardo Vieira, 3775, Natal - RN",
    phone: "+55 (84) 2010-3227",
    whatsapp: "5584991167543",
  },
];

// URL do Google Apps Script (Web App) que grava cada cadastro na planilha
// "OFFI — Cadastros" no Google Sheets.
const leadFormEndpoint = "https://script.google.com/macros/s/AKfycbzn_MzD6Qzv2fps1jP2DCZnOlXHr2ha2czFEeK9jjys5ch0e58yV27UIbik-SoKdwfAgQ/exec";
