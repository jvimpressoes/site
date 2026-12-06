/* CARRINHO — guarda {idProduto: quantidade} no LocalStorage. */
window.JV = window.JV || {};
JV.cart = (() => {
  const KEY = "jv-cart-v1";
  let items = {};
  try { items = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { items = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} };
  Object.keys(items).forEach(id => { if (!JV.byId(id)) delete items[id]; });
  return {
    add(id, q) { items[id] = JV.clampQty((items[id] || 0) + q); save(); },
    set(id, q) { if (q < 1) delete items[id]; else items[id] = JV.clampQty(q); save(); },
    remove(id) { delete items[id]; save(); },
    clear() { items = {}; save(); },
    count: () => Object.values(items).reduce((a, b) => a + b, 0),
    lines: () => Object.keys(items).map(id => ({ p: JV.byId(id), c: JV.calc(JV.byId(id), items[id]) })),
    totals() {
      const l = this.lines();
      return { base: l.reduce((a, x) => a + x.c.base, 0), total: l.reduce((a, x) => a + x.c.total, 0), saved: l.reduce((a, x) => a + x.c.saved, 0) };
    },
  };
})();
