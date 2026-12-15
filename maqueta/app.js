/* Lo compartido por la computadora y el celular: menú, cuentas y el historial de la planilla. */
window.MOCK_APP = {
  name: "Gastos", mark: "G",
  user: { name: "Usuario de prueba", role: "usuario@gmail.com", initials: "UP" },
  menu: [
    { id: "home", name: "Inicio", icon: "house", key: "I" },
    { id: "bills", name: "Cuentas", icon: "receipt-text", key: "C" },
    { id: "settings", name: "Ajustes", icon: "settings", key: "A" }
  ],
  ready: ["home", "month", "login"]
};

/* Las cuentas fijas: ícono, rubro y día de vencimiento */
window.BILLS = {
  "Mercado Pago": { icon: "wallet", kind: "Tarjeta", due: 28 },
  "Ualá":         { icon: "credit-card", kind: "Tarjeta", due: 26 },
  "IPlan":        { icon: "wifi", kind: "Internet", due: 8 },
  "AySA":         { icon: "gauge", kind: "Agua", due: 16 },
  "ABL":          { icon: "landmark", kind: "Impuesto", due: 22 },
  "Netflix":      { icon: "monitor", kind: "Suscripción", due: 3, auto: true },
  "Edesur":       { icon: "zap", kind: "Luz", due: 12 },
  "OSDE":         { icon: "heart", kind: "Salud", due: 10, auto: true },
  "Contador":     { icon: "calculator", kind: "Servicio", due: 10 },
  "AFIP":         { icon: "scroll-text", kind: "Impuesto", due: 20 },
  "Expensas":     { icon: "house", kind: "Vivienda", due: 18 },
  "Metrogas":     { icon: "plug-zap", kind: "Gas", due: 24 },
  "Personal":     { icon: "smartphone", kind: "Celular", due: 17 },
  "UADE":         { icon: "book-open", kind: "Educación", due: 28 },
  "Claude":       { icon: "sparkles", kind: "Suscripción", due: 5, auto: true }
};

/* El historial de enero a junio: montos inventados (datos de prueba, Constitución art. 11.2) */
window.HISTORY = [
  { m: "Ene", name: "Enero", v: { "Mercado Pago": 49500.00, "Ualá": 85300.00, "AySA": 3830.00, "ABL": 3340.00, "Netflix": 773.48, "Edesur": 970.00, "OSDE": 30100.00, "Contador": 8200.00, "AFIP": 23300.00, "Expensas": 38300.00, "Metrogas": 335.73 } },
  { m: "Feb", name: "Febrero", v: { "Mercado Pago": 34500.00, "Ualá": 106000.00, "IPlan": 6600.00, "AySA": 2750.00, "ABL": 3970.00, "Netflix": 810.00, "Edesur": 1330.00, "OSDE": 40600.00, "Contador": 7600.00, "AFIP": 20400.00, "Expensas": 36300.00, "Metrogas": 540.95 } },
  { m: "Mar", name: "Marzo", v: { "Ualá": 94100.00, "AySA": 2790.00, "Netflix": 960.00, "Edesur": 1060.00, "Contador": 14400.00, "Metrogas": 364.82, "Personal": 8300.00, "Supermercado": 133200.00 } },
  { m: "Abr", name: "Abril", v: { "Mercado Pago": 69400.00, "Ualá": 204600.00, "IPlan": 4140.00, "AySA": 2620.00, "ABL": 4220.00, "Netflix": 1370.00, "Edesur": 1210.00, "OSDE": 46700.00, "Contador": 12800.00, "AFIP": 15500.00, "Expensas": 42100.00, "Metrogas": 444.82, "Personal": 28000.00, "UADE": 52400.00 } },
  { m: "May", name: "Mayo", v: { "Mercado Pago": 118700.00, "Ualá": 224200.00, "IPlan": 6800.00, "AySA": 3990.00, "ABL": 4720.00, "Netflix": 1580.00, "Edesur": 1230.00, "OSDE": 46500.00, "Contador": 14000.00, "Expensas": 52900.00, "Metrogas": 375.66, "Personal": 25400.00, "Claude": 3120.00 } },
  { m: "Jun", name: "Junio", v: { "Mercado Pago": 166100.00, "Ualá": 175300.00, "IPlan": 6800.00, "AySA": 3140.00, "ABL": 7500.00, "Netflix": 1070.00, "Edesur": 1690.00, "OSDE": 50100.00, "Contador": 14600.00, "Expensas": 75300.00, "Metrogas": 458.11, "Personal": 16700.00, "UADE": 5900.00, "Claude": 3230.00 } }
];

/* Julio, el mes en curso (hoy, 14 de julio). paid: lo pagado; si no, se estima con junio */
window.TODAY = 14;
window.JULY = [
  { n: "Netflix", amt: 1340.00, paid: 3 },
  { n: "Claude", amt: 3720.00, paid: 5 },
  { n: "IPlan", amt: 6600.00, paid: 7 },
  { n: "OSDE", amt: 46500.00, paid: 10 },
  { n: "Contador", amt: 11400.00, paid: 10 },
  { n: "Edesur", amt: 1910.00 },
  { n: "AySA", amt: 2540.00 },
  { n: "Personal", amt: 15100.00 },
  { n: "Expensas", amt: 50200.00 },
  { n: "AFIP", amt: 12400.00 },
  { n: "ABL", amt: 5000.00 },
  { n: "Metrogas", amt: 551.61, est: true },
  { n: "Ualá", amt: 137300.00, est: true },
  { n: "Mercado Pago", amt: 120300.00, est: true },
  { n: "UADE", amt: 7400.00 }
];

window.G = {
  sum: function (o) { return Object.keys(o).reduce(function (a, k) { return a + o[k]; }, 0); },
  state: function (b) {
    if (b.paid) return "paid";
    var d = BILLS[b.n].due - TODAY;
    if (d < 0) return "late";
    if (d <= 7) return "soon";
    return "todo";
  },
  STATES: {
    late: ["error", "circle-alert", "Vencida"],
    soon: ["urgent", "clock", "Vence pronto"],
    todo: ["", "", "Pendiente"],
    paid: ["success", "circle-check", "Pagada"]
  },
  dueText: function (b) {
    var due = BILLS[b.n].due, d = due - TODAY;
    if (b.paid) return "Pagada el " + b.paid + "/7";
    if (d < 0) return "Venció el " + due + "/7";
    if (d === 0) return "Vence hoy";
    if (d === 1) return "Vence mañana";
    return "Vence el " + due + "/7 · en " + d + " días";
  },
  dueCell: function (b) {
    var due = BILLS[b.n].due, d = due - TODAY, sub;
    if (b.paid) return '<span class="t-row" style="display:block">' + b.paid + '/7</span><span class="quieter">pagada</span>';
    sub = d < 0 ? "hace " + (-d) + (d === -1 ? " día" : " días") : d === 0 ? "hoy" : d === 1 ? "mañana" : "en " + d + " días";
    return '<span class="t-row" style="display:block">' + due + '/7</span><span class="quieter">' + sub + "</span>";
  },
  pct: function (now, prev) { return prev ? Math.round((now - prev) / prev * 100) : null; },
  delta: function (now, prev) {
    var p = G.pct(now, prev);
    if (p === null) return '<span class="quieter">Nueva</span>';
    if (p === 0) return '<span class="quieter">Igual</span>';
    var up = p > 0;
    return '<span class="delta ' + (up ? "up" : "down") + '">' + Mock.icon(up ? "trending-up" : "trending-down", "icon-s") + (up ? "+" : "") + p + " %</span>";
  }
};

/* Los meses como filas: enero a junio de la planilla y julio, el mes en curso */
G.months = function () {
  var jul = {}; JULY.forEach(function (b) { jul[b.n] = b.amt; });
  var all = HISTORY.map(function (h, i) { return { id: i, m: h.m, name: h.name, v: h.v }; })
    .concat([{ id: 6, m: "Jul", name: "Julio", v: jul, cur: true }]);
  all.forEach(function (x, i) {
    x.t = G.sum(x.v);
    x.n = Object.keys(x.v).length;
    x.prev = i ? all[i - 1] : null;
    x.top = Object.keys(x.v).sort(function (a, b) { return x.v[b] - x.v[a]; })[0];
  });
  return all;
};
G.ICON = function (n) { return (BILLS[n] || { icon: "shopping-cart" }).icon; };
