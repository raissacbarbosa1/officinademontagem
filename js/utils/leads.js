/**
 * Ponto único de envio de leads. Sempre registra localmente (localStorage)
 * como fallback; quando `leadFormEndpoint` estiver configurado em
 * config/contact.js (URL do Google Apps Script), também envia os dados para
 * a planilha. Usa mode:"no-cors" + text/plain porque é assim que o Apps
 * Script aceita POST de um site estático sem servidor por trás — não dá pra
 * ler a resposta, então a sincronização remota é "melhor esforço": se falhar
 * (endpoint errado, sem internet), o cadastro local e a mensagem de sucesso
 * para quem preencheu não são afetados.
 */
async function submitLead({ name, whatsapp }) {
  const entry = { name, whatsapp, submittedAt: new Date().toISOString() };

  const stored = JSON.parse(localStorage.getItem("offi_leads") || "[]");
  stored.push(entry);
  localStorage.setItem("offi_leads", JSON.stringify(stored));

  if (leadFormEndpoint) {
    try {
      await fetch(leadFormEndpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(entry),
      });
    } catch (err) {
      // Falha ao sincronizar com a planilha não deve travar o cadastro.
    }
  }

  return entry;
}
