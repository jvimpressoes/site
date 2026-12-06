/* CALCULADORA — tudo em CENTAVOS (inteiros) para evitar erros de arredondamento. */
window.JV = window.JV || {};
JV.cents = v => Math.round(v * 100);
JV.fmt = c => (c / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
JV.MAX_QTY = 9999;
JV.clampQty = q => Math.min(JV.MAX_QTY, Math.max(1, Math.floor(Number(q)) || 1));   // normaliza para inteiro de 1 a MAX_QTY
JV.isQty = v => /^\d+$/.test(String(v).trim()) && +v >= 1 && +v <= JV.MAX_QTY;       // validação estrita do que o cliente digita
JV.byId = id => JV.products.find(p => p.id === id);
JV.range = (p, i) => {            // rótulo da faixa: "6 a 15" / "Acima de 100"
  const t = p.tiers, n = t[i + 1];
  return n ? (n[0] - 1 === t[i][0] ? `${t[i][0]}` : `${t[i][0]} a ${n[0] - 1}`) : (i ? `Acima de ${t[i][0] - 1}` : `${t[i][0]} ou mais`);
};
JV.calc = (p, qty) => {
  const q = JV.clampQty(qty);
  let idx = 0; p.tiers.forEach((t, k) => { if (q >= t[0]) idx = k; });
  const unit = JV.cents(p.tiers[idx][1]), base = JV.cents(p.tiers[0][1]), n = p.tiers[idx + 1];
  const r = { qty: q, idx, unit, total: unit * q, base: base * q, saved: (base - unit) * q, next: null, msg: "" };
  if (n) {
    const nu = JV.cents(n[1]), miss = n[0] - q;
    r.next = { min: n[0], unit: nu, missing: miss };
    r.msg = `Adicione mais ${miss} ${miss > 1 ? "unidades" : "unidade"} e pague ${JV.fmt(nu)} por cada ${p.unit}!`;
    if (nu * n[0] < r.total) r.msg += ` Levando ${n[0]}, você paga ${JV.fmt(nu * n[0])}: menos que agora.`;
  } else r.msg = p.tiers.length > 1 ? "Você já está na melhor faixa de preço!" : "";
  return r;
};
