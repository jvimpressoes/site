/* INTERFACE — catálogo, calculadoras, carrinho, menu, galeria e contato. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const qtys = {}; let cat = "all", term = "", sortBy = "padrao", openId = null, lastFocus = null, uid = 0;
const qtyOf = id => qtys[id] || (qtys[id] = JV.byId(id).defaultQty || 1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ICON = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const minPrice = p => Math.min(...p.tiers.map(t => t[1]));
const priceNote = p => `${p.tiers.length > 1 ? "A partir de" : "Preço:"} <b>${JV.fmt(JV.cents(minPrice(p)))}</b> por ${p.unit}`;
const flash = (el, cls, ms = 400) => { el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); };   // destaque temporário

// Ilustração do produto (variante v muda a cor). Com fotos em p.images, mostra a foto preenchendo todo o quadro.
const art = (p, v = 0) => {
  const images = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
  if (images.length) return `<img class="pimg" src="${esc(images[v % images.length])}" alt="${esc(p.name)}" loading="lazy">`;
  const bg = ["#c8f56a", "#ffd1e8", "#bfe3ff"][v % 3];
  const body = p.cat === "polaroids"
    ? `<rect x="30" y="18" width="90" height="108" rx="3" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><rect x="38" y="26" width="74" height="72" fill="#4aa3ee" stroke="#1d2a6b" stroke-width="2"/><circle cx="62" cy="50" r="8" fill="#fff"/><path d="M38 98l24-26 18 16 12-10 20 20z" fill="#5fb83a"/>`
    : p.cat === "photocards"
    ? `<rect x="38" y="16" width="74" height="112" rx="10" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><rect x="45" y="23" width="60" height="80" rx="6" fill="#ff5ea8"/><path d="M75 44l6 13 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2z" fill="#fff"/>`
    : `<rect x="28" y="30" width="94" height="84" rx="3" fill="#fff" stroke="#1d2a6b" stroke-width="3"/><path d="M40 50h70M40 62h70M40 74h50M40 86h60" stroke="#1d2a6b" stroke-width="4"/>`;
  return `<svg viewBox="15 8 120 128" role="img" aria-label="${p.name}"><rect width="150" height="144" fill="${bg}"/>${body}</svg>`;
};
// Parte da calculadora que muda a cada digitação
const outHTML = (p, full) => {
  const c = JV.calc(p, qtyOf(p.id)), multi = p.tiers.length > 1;
  let h = `<p class="tier">${multi ? "Faixa: <b>" + JV.range(p, c.idx) + "</b> · " : ""}<b>${JV.fmt(c.unit)}</b> cada</p>
  <p class="total">${JV.fmt(c.total)}</p>
  ${multi ? `<p class="save">${c.saved ? "Você economiza " + JV.fmt(c.saved) : "Sem desconto nesta faixa"}</p>` : ""}
  ${c.msg ? `<p class="next">${c.msg}</p>` : ""}`;
  if (full && multi) h += `<table class="tiers"><caption>Descontos por quantidade</caption>${p.tiers.map((t, i) => `<tr class="${i === c.idx ? "on" : ""}"><td>${JV.range(p, i)}</td><td>${JV.fmt(JV.cents(t[1]))}</td></tr>`).join("")}</table>`;
  return h;
};
const calcHTML = (p, full) => { const u = ++uid; return `<div class="calc" data-id="${p.id}" data-full="${full ? 1 : ""}">
  <label class="sr" for="q${u}">Quantidade de ${p.name}</label>
  <div class="stepper"><button type="button" data-act="dec" data-id="${p.id}" aria-label="Diminuir quantidade">−</button>
  <input id="q${u}" type="number" inputmode="numeric" min="1" max="${JV.MAX_QTY}" step="1" value="${qtyOf(p.id)}" data-id="${p.id}">
  <button type="button" data-act="inc" data-id="${p.id}" aria-label="Aumentar quantidade">+</button></div>
  <p class="qerr" role="alert" hidden>Informe uma quantidade inteira, de 1 a ${JV.MAX_QTY}.</p>
  <div class="out" aria-live="polite">${outHTML(p, full)}</div>
  <button type="button" class="btn" data-act="add" data-id="${p.id}">Adicionar ao carrinho</button></div>`; };
const showErr = (box, bad) => { box.querySelector(".qerr").hidden = !bad; box.querySelector("input").setAttribute("aria-invalid", String(bad)); };
const refresh = id => $$(`.calc[data-id="${id}"]`).forEach(el => {
  const i = el.querySelector("input"); if (document.activeElement !== i) { i.value = qtyOf(id); showErr(el, false); }
  el.querySelector(".out").innerHTML = outHTML(JV.byId(id), el.dataset.full);
});

const card = p => `<article class="win card" id="produto-${p.id}" data-pid="${p.id}"><div class="body">
  <button type="button" class="art" data-act="detail" data-id="${p.id}" aria-label="Ver detalhes de ${p.name}">${art(p)}</button>
  ${p.provisional ? '<span class="tag">preço provisório</span>' : ""}<h3>${p.name}</h3><p>${p.short}</p>
  <p class="from">${priceNote(p)}</p>
  ${calcHTML(p)}<button type="button" class="link" data-act="detail" data-id="${p.id}">Ver detalhes</button></div></article>`;

function marks() {   // destaca no catálogo os produtos que já estão no carrinho
  const m = {}; JV.cart.lines().forEach(({ p, c }) => { m[p.id] = c.qty; });
  $$(".card[data-pid]").forEach(el => { if (m[el.dataset.pid]) el.dataset.incart = m[el.dataset.pid]; else delete el.dataset.incart; });
}
function renderCatalog() {
  const t = term.trim().toLowerCase();
  const list = JV.products.filter(p => (cat === "all" || p.cat === cat) && (p.name + " " + p.short).toLowerCase().includes(t));
  if (sortBy === "menor") list.sort((a, b) => minPrice(a) - minPrice(b)); else if (sortBy === "maior") list.sort((a, b) => minPrice(b) - minPrice(a));
  $("#grid").innerHTML = list.map(card).join("") || '<p class="empty">Nenhum produto encontrado. Tente outra palavra ou escolha “Tudo”.</p>';
  marks();
}
function renderCart() {
  const L = JV.cart.lines(), T = JV.cart.totals(), n = JV.cart.count();
  $("#badge").textContent = n; $("#badge").hidden = !n;
  $("#cartBtn").setAttribute("aria-label", `Abrir carrinho, ${n} ${n === 1 ? "item" : "itens"}`);
  $("#lines").innerHTML = L.length ? L.map(({ p, c }) => `<li><b>${p.name}</b>
    <div class="stepper"><button type="button" data-act="cdec" data-id="${p.id}" aria-label="Diminuir ${p.name}">−</button><span>${c.qty}</span><button type="button" data-act="cinc" data-id="${p.id}" aria-label="Aumentar ${p.name}">+</button>
    <button type="button" class="link" data-act="rm" data-id="${p.id}">Remover</button></div>
    <small>${JV.fmt(c.unit)} cada${c.saved ? " · desconto de " + JV.fmt(c.saved) : ""}</small><strong>${JV.fmt(c.total)}</strong></li>`).join("")
    : '<li class="empty">Seu carrinho está vazio. Escolha um produto para começar.</li>';
  $("#sum").innerHTML = L.length ? `<p>Subtotal <span>${JV.fmt(T.base)}</span></p>${T.saved ? `<p>Descontos <span>− ${JV.fmt(T.saved)}</span></p>` : ""}<p class="big">Total <span>${JV.fmt(T.total)}</span></p>` : "";
  $("#checkout").disabled = !L.length; $("#clearCart").hidden = !L.length; $("#waNote").hidden = !!JV.config.whatsapp;
  marks();
}
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200); };
const drawer = on => {
  $("#drawer").classList.toggle("open", on); $("#backdrop").classList.toggle("show", on);
  $("#drawer").setAttribute("aria-hidden", String(!on)); $("#drawer").inert = !on;
  if (on) { lastFocus = document.activeElement; $("#drawer .bar button").focus(); } else if (lastFocus) lastFocus.focus();
};
const menu = on => { $(".top").classList.toggle("open", on); $("#menuBtn").setAttribute("aria-expanded", String(on)); };
function openModal(id) {
  const p = JV.byId(id); openId = id;
  const n = (p.images && p.images.length) || 1;
  $("#modalBody").innerHTML = `<div class="gal">${art(p)}<div>${Array.from({ length: n }, (_, v) => v).map(v => `<button type="button" data-act="gal" data-v="${v}" aria-label="Imagem ${v + 1}">${art(p, v)}</button>`).join("")}</div></div>
  <div><h2 id="mt">${p.name}</h2><p>${p.desc}</p><p><b>Papel:</b> ${p.paper}</p><p><b>Personalização:</b> ${p.custom}</p>${calcHTML(p, true)}</div>`;
  $("#modal").showModal();
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const id = b.dataset.id, a = b.dataset.act;
  if (a === "inc" || a === "dec") { qtys[id] = JV.clampQty(qtyOf(id) + (a === "inc" ? 1 : -1)); refresh(id); }
  else if (a === "add") {
    const box = b.closest(".calc"), inp = box.querySelector("input");
    if (!JV.isQty(inp.value)) { showErr(box, true); inp.focus(); return; }
    qtys[id] = +inp.value; JV.cart.add(id, qtys[id]); renderCart();
    flash(b, "pop"); flash($("#cartBtn"), "bump");
    toast(`Adicionado ao carrinho: ${qtys[id]} × ${JV.byId(id).name}`);
  }
  else if (a === "detail") openModal(id);
  else if (a === "cinc" || a === "cdec") { JV.cart.set(id, JV.cart.lines().find(x => x.p.id === id).c.qty + (a === "cinc" ? 1 : -1)); renderCart(); }
  else if (a === "rm") { JV.cart.remove(id); renderCart(); }
  else if (a === "gal") $(".gal > :first-child").outerHTML = art(JV.byId(openId), +b.dataset.v);
  else if (a === "cart") drawer(true);
  else if (a === "close") drawer(false);
});
document.addEventListener("input", e => {
  if (!e.target.matches(".calc input")) return;
  const box = e.target.closest(".calc"), ok = JV.isQty(e.target.value); showErr(box, !ok);
  if (ok) { qtys[e.target.dataset.id] = +e.target.value; refresh(e.target.dataset.id); }
});
document.addEventListener("change", e => { if (e.target.matches(".calc input") && JV.isQty(e.target.value)) e.target.value = qtyOf(e.target.dataset.id); });   // valor inválido continua com o aviso e bloqueia o "Adicionar"
document.addEventListener("keydown", e => { if (e.key === "Escape") { if ($("#drawer").classList.contains("open")) drawer(false); menu(false); } });
$("#backdrop").addEventListener("click", () => drawer(false));
$("#menuBtn").addEventListener("click", () => menu(!$(".top").classList.contains("open")));
$("#menu").addEventListener("click", e => { if (e.target.closest("a")) menu(false); });
$("#modal").addEventListener("click", e => { if (e.target.id === "modal" || e.target.dataset.close != null) $("#modal").close(); });
$("#search").addEventListener("input", e => { term = e.target.value; renderCatalog(); });
$("#sort").addEventListener("change", e => { sortBy = e.target.value; renderCatalog(); });
$("#chips").innerHTML = [{ id: "all", name: "Tudo" }, ...JV.categories].map(c => `<button type="button" class="chip${c.id === "all" ? " on" : ""}" data-cat="${c.id}" aria-pressed="${c.id === "all"}">${c.name}</button>`).join("");
const setCat = c => { cat = c; $$(".chip").forEach(x => { const on = x.dataset.cat === c; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); }); renderCatalog(); };
$("#chips").addEventListener("click", e => { if (e.target.dataset.cat) setCat(e.target.dataset.cat); });
// Destaques: atalho compacto que leva ao cartão do produto no catálogo (sem repetir cartão, calculadora ou botão de compra)
$("#picks").addEventListener("click", e => {
  const a = e.target.closest("a[data-pick]"); if (!a) return; e.preventDefault();
  term = ""; $("#search").value = ""; setCat("all");   // garante que o produto esteja visível no catálogo
  const el = $("#produto-" + a.dataset.pick); el.scrollIntoView({ block: "center" }); flash(el, "flash", 1600);
});
$("#clearCart").addEventListener("click", e => {   // confirmação em dois cliques
  const b = e.currentTarget;
  if (b.dataset.sure) { clearTimeout(b.t); delete b.dataset.sure; b.textContent = "Limpar carrinho"; JV.cart.clear(); renderCart(); return; }
  b.dataset.sure = "1"; b.textContent = "Clique de novo para confirmar"; b.t = setTimeout(() => { delete b.dataset.sure; b.textContent = "Limpar carrinho"; }, 3000);
});
$("#checkout").addEventListener("click", () => { if (!JV.cart.count()) return; window.open(JV.whatsappUrl(JV.whatsappMessage()), "_blank", "noopener"); });

$("#picks").innerHTML = JV.products.filter(p => p.popular).map(p => `<li><a href="#produto-${p.id}" data-pick="${p.id}"><b>${p.name}</b><span>${priceNote(p)}</span></a></li>`).join("");
$("#tiersPromo").innerHTML = JV.products[0].tiers.map((t, i) => `<li><b>${JV.range(JV.products[0], i)}</b><span>${JV.fmt(JV.cents(t[1]))}</span></li>`).join("");
$("#gallery").innerHTML = JV.gallery.map(g => {
  const p = JV.products.find(x => x.cat === g.cat && x.images && x.images.length), src = g.img || (p ? p.images[0] : "");
  return `<figure>${src ? `<img src="${esc(src)}" alt="${esc(g.title)}" loading="lazy">` : `<div class="ph" role="img" aria-label="Espaço reservado: ${esc(g.title)}"><span>Foto de exemplo</span><small>Adicione a imagem em js/config.js</small></div>`}<figcaption>${esc(g.title)}</figcaption></figure>`;
}).join("");
const waLink = JV.whatsappUrl("Olá! Vim pelo site da JV Impressões.");
$("#wa").href = waLink;
$("#contatoLinks").innerHTML = `<a class="btn" href="${waLink}" target="_blank" rel="noopener">${ICON("wa")} Chamar no WhatsApp</a>` + (JV.config.instagram ? `<a class="btn alt" href="${esc(JV.config.instagram)}" target="_blank" rel="noopener">${ICON("ig")} Instagram</a>` : "");
$("#ano").textContent = new Date().getFullYear();
$("#drawer").inert = true;
renderCatalog(); renderCart();
