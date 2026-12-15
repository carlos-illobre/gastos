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

/* El historial: la planilla de enero a junio */
window.HISTORY = [
  { m: "Ene", name: "Enero", v: { "Mercado Pago": 54310.06, "Ualá": 105427.61, "AySA": 3466.28, "ABL": 4379.95, "Netflix": 746.48, "Edesur": 1036.78, "OSDE": 39961.33, "Contador": 8000, "AFIP": 31347, "Expensas": 39242.75, "Metrogas": 441.05 } },
  { m: "Feb", name: "Febrero", v: { "Mercado Pago": 44660.62, "Ualá": 109255.87, "IPlan": 5471.40, "AySA": 3466.28, "ABL": 4657.71, "Netflix": 746.48, "Edesur": 1036.78, "OSDE": 38288.48, "Contador": 8000, "AFIP": 15712.40, "Expensas": 48584.75, "Metrogas": 441.05 } },
  { m: "Mar", name: "Marzo", v: { "Ualá": 105665.96, "AySA": 3466.28, "Netflix": 1216.29, "Edesur": 1173.54, "Contador": 12000, "Metrogas": 441.33, "Personal": 7846, "Supermercado": 121429 } },
  { m: "Abr", name: "Abril", v: { "Mercado Pago": 73877.57, "Ualá": 196091.34, "IPlan": 5471.40, "AySA": 3466.28, "ABL": 5014.96, "Netflix": 1222.70, "Edesur": 1242.42, "OSDE": 51541, "Contador": 12000, "AFIP": 15712.40, "Expensas": 46951.75, "Metrogas": 374.21, "Personal": 24684, "UADE": 60686 } },
  { m: "May", name: "Mayo", v: { "Mercado Pago": 112057.98, "Ualá": 217695.82, "IPlan": 5471.40, "AySA": 3466.28, "ABL": 5305.69, "Netflix": 1216.29, "Edesur": 1561.49, "OSDE": 48126.48, "Contador": 12000, "Expensas": 65340.75, "Metrogas": 372.50, "Personal": 34226.15, "Claude": 2797.75 } },
  { m: "Jun", name: "Junio", v: { "Mercado Pago": 141819.18, "Ualá": 165651.90, "IPlan": 5471.40, "AySA": 3466.28, "ABL": 6646.11, "Netflix": 999, "Edesur": 1595.52, "OSDE": 50637.48, "Contador": 12000, "Expensas": 58942.75, "Metrogas": 458.24, "Personal": 15064.50, "UADE": 7766.25, "Claude": 2847.78 } }
];

/* Julio, el mes en curso (hoy, 14 de julio). paid: lo pagado; si no, se estima con junio */
window.TODAY = 14;
window.JULY = [
  { n: "Netflix", amt: 1216.29, paid: 3 },
  { n: "Claude", amt: 2847.78, paid: 5 },
  { n: "IPlan", amt: 5471.40, paid: 7 },
  { n: "OSDE", amt: 52410, paid: 10 },
  { n: "Contador", amt: 12000, paid: 10 },
  { n: "Edesur", amt: 1712.30 },
  { n: "AySA", amt: 3466.28 },
  { n: "Personal", amt: 15230 },
  { n: "Expensas", amt: 61300 },
  { n: "AFIP", amt: 15712.40 },
  { n: "ABL", amt: 6646.11 },
  { n: "Metrogas", amt: 470.15, est: true },
  { n: "Ualá", amt: 172480.55, est: true },
  { n: "Mercado Pago", amt: 138905.40, est: true },
  { n: "UADE", amt: 7766.25 }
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
