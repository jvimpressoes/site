/* WHATSAPP — monta a mensagem do pedido e o link. */
window.JV = window.JV || {};
JV.whatsappMessage = () => {
  const L = JV.cart.lines(), T = JV.cart.totals(), d = JV.config.incluirDescontoNaMensagem;
  let m = `${JV.config.store.toUpperCase()} — NOVO PEDIDO\n\nProdutos:\n`;
  L.forEach(({ p, c }) => {
    m += `- ${c.qty}x ${p.name}\n  ${JV.fmt(c.unit)} cada${d && c.saved ? ` (desconto de ${JV.fmt(c.saved)})` : ""} = ${JV.fmt(c.total)}\n`;
  });
  m += `\nTotal do pedido: ${JV.fmt(T.total)}`;
  if (d && T.saved) m += ` (descontos: ${JV.fmt(T.saved)})`;
  return m + return m;
};
JV.whatsappUrl = text => `https://wa.me/${String(JV.config.whatsapp).replace(/\D/g, "")}${text ? "?text=" + encodeURIComponent(text) : ""}`;
