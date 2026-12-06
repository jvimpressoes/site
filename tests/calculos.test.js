/* Testes de cálculo, carrinho e mensagem do WhatsApp. Rode com: node tests/calculos.test.js */
global.window = global;
const store = {}; global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
const load = () => { ["cart"].forEach(f => delete require.cache[require.resolve("../js/" + f + ".js")]); ["config", "products", "calculator", "cart", "whatsapp"].forEach(f => require("../js/" + f + ".js")); };
load();
const ok = (c, m) => { if (!c) throw new Error("FALHOU: " + m); };
const P = JV.products.find(p => p.id === "polaroid");
const eq = (q, unit, total, saved) => { const c = JV.calc(P, q); ok(c.unit === unit && c.total === total && c.saved === saved, `polaroid q=${q}: ${JSON.stringify(c)}`); };
eq(1,100,100,0); eq(5,100,500,0); eq(6,90,540,60); eq(15,90,1350,150); eq(16,75,1200,400); eq(20,75,1500,500);
eq(30,75,2250,750); eq(31,70,2170,930); eq(50,70,3500,1500); eq(51,65,3315,1785); eq(100,65,6500,3500); eq(101,60,6060,4040);
ok(JV.calc(P, 17).next.missing === 14, "unidades que faltam"); ok(JV.range(P, 5) === "Acima de 100" && JV.range(P, 1) === "6 a 15", "rótulos de faixa");
ok(JV.isQty("5") && JV.isQty(" 12 ") && !JV.isQty("") && !JV.isQty("0") && !JV.isQty("-1") && !JV.isQty("2.5") && !JV.isQty("abc") && !JV.isQty(JV.MAX_QTY + 1) && JV.isQty(JV.MAX_QTY), "validação estrita de quantidade");
ok(JV.byId("polaroid").id === "polaroid" && !JV.byId("nao-existe"), "busca por id");
ok(JV.clampQty(-3) === 1 && JV.clampQty("") === 1 && JV.clampQty(2.7) === 2 && JV.clampQty("abc") === 1 && JV.clampQty(99999) === 9999, "validação de quantidade");
JV.products.forEach(p => { p.tiers.forEach((t, i) => { if (i) ok(t[0] > p.tiers[i - 1][0] && t[1] <= p.tiers[i - 1][1], `faixas de ${p.id} fora de ordem`); }); ok(p.tiers[0][0] === 1, `${p.id} deve começar em 1`); });
const F = JV.products.find(p => p.id === "foto"), K = JV.products.find(p => p.id === "photocard");
ok(JV.calc(K, 3).total === 750 && JV.calc(F, 4).total === 800, "preços únicos");
// carrinho
JV.cart.clear(); JV.cart.add("polaroid", 20); JV.cart.add("photocard", 3); JV.cart.add("polaroid", 0 + 5);
ok(JV.cart.lines().length === 2, "sem duplicar produto"); ok(JV.cart.count() === 28, "contagem");
const T = JV.cart.totals(); ok(T.total === JV.calc(P, 25).total + 750, "total do carrinho = calculadora");
load(); ok(JV.cart.count() === 28, "carrinho persiste após recarregar");
JV.cart.set("photocard", 0); ok(JV.cart.lines().length === 1, "remover pelo zero"); JV.cart.remove("polaroid"); ok(JV.cart.count() === 0, "remover");
// WhatsApp
JV.cart.add("polaroid", 20); const m = JV.whatsappMessage();
ok(m.startsWith("JV IMPRESSÕES — NOVO PEDIDO") && m.includes("20x Polaroids personalizadas") && m.includes("Total do pedido:") && m.includes("Nome:") && m.includes("Retirada ou entrega:") && m.includes("Observações:"), "formato da mensagem");
ok(!m.includes("desconto"), "sem desconto na mensagem por padrão");
JV.config.whatsapp = "+55 (81) 99999-0000"; ok(JV.whatsappUrl("a b\nç").startsWith("https://wa.me/5581999990000?text=a%20b%0A%C3%A7"), "link do WhatsApp");
console.log("Todos os testes passaram.");
