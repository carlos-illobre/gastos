/* Gastos: datos de prueba compartidos por la computadora y el celular.
   Todos los montos son inventados (Constitución, art. 9.2). */
window.MOCK_APP = {
  name: "Gastos", mark: "G",
  user: { name: "Usuario de prueba", role: "usuario@gmail.com", initials: "UP" },
  /* En la computadora no hay menú lateral: estas opciones van arriba, al lado del título.
     En el celular son el menú de abajo, con íconos. */
  menu: [
    { id: "home", name: "Inicio", icon: "house", key: "I" },
    { id: "sheet", name: "Abrir mi Google Sheet", short: "Planilla", icon: "file-spreadsheet" },
    { id: "config", name: "Configuración", icon: "settings", key: "C" },
    { id: "login", name: "Salir", icon: "log-out" }
  ],
  ready: ["home", "month", "login", "config"]
};
/* «Planilla» no es una pantalla: abre la Google Sheet en otra pestaña */
document.addEventListener("click", function (e) {
  var g = e.target.closest && e.target.closest('[data-go="sheet"]');
  if (!g) return;
  e.preventDefault(); e.stopImmediatePropagation();
  Mock.toast("Se abre tu Google Sheet «" + (localStorage.getItem("gm-sheet") || "Gastos") + "» en otra pestaña", { icon: "file-spreadsheet" });
}, true);

/* Las cuentas (columnas de la grilla): datos que valen para todos los meses (RF-PA-03, RF-PA-03.2) */
window.ACCOUNTS = [
  { n: "Ualá", icon: "credit-card", kind: "Tarjeta de crédito", subject: "Tu resumen de Ualá está listo", from: 20, pay: "Débito automático" },
  { n: "Mercado Pago", icon: "wallet", kind: "Tarjeta de crédito", subject: "Ya está disponible tu resumen", from: 22, pay: "Dinero en cuenta de Mercado Pago" },
  { n: "Expensas", icon: "house", kind: "Vivienda", subject: "Liquidación de expensas", from: 5, pay: "Transferencia" },
  { n: "OSDE", icon: "heart", kind: "Salud", subject: "Tu factura OSDE", from: 2, pay: "Débito automático" },
  { n: "AFIP", icon: "scroll-text", kind: "Impuesto", subject: "Vencimiento monotributo", from: 5, pay: "Mercado Pago (10 % de descuento)" },
  { n: "Personal", icon: "wifi", kind: "Internet por cable", subject: "Tu factura de Personal", from: 6, pay: "Tarjeta Ualá" },
  { n: "Celular", icon: "smartphone", kind: "Claro", subject: "Claro - Tu factura está disponible", from: 6, pay: "Tarjeta Ualá" },
  { n: "Contador", icon: "calculator", kind: "Servicio", subject: "Honorarios", from: 1, pay: "Transferencia" },
  { n: "UADE", icon: "book-open", kind: "Educación", subject: "UADE - Aviso de cuota", from: 10, pay: "Transferencia" },
  { n: "IPlan", icon: "wifi", kind: "Internet", subject: "IPLAN Factura electrónica", from: 3, pay: "Débito con 10 % de descuento" },
  { n: "ABL", icon: "landmark", kind: "Impuesto", subject: "Boleta ABL", from: 8, pay: "Mercado Pago" },
  { n: "AySA", icon: "gauge", kind: "Agua", subject: "AySA: tu factura digital", from: 4, pay: "Mercado Pago" },
  { n: "Claude", icon: "sparkles", kind: "Suscripción", subject: "Your receipt from Anthropic", from: 1, pay: "Tarjeta Ualá" },
  { n: "Edesur", icon: "zap", kind: "Luz", subject: "Edesur - Factura digital", from: 4, pay: "Mercado Pago" },
  { n: "Netflix", icon: "monitor", kind: "Suscripción", subject: "Tu factura de Netflix", from: 1, pay: "Tarjeta Mercado Pago" },
  { n: "Metrogas", icon: "plug-zap", kind: "Gas", subject: "Metrogas - Factura", from: 12, pay: "Mercado Pago" },
  { n: "Supermercado", icon: "shopping-cart", kind: "De los resúmenes de las tarjetas", info: true }
];
window.ACC = {}; ACCOUNTS.forEach(function (a) { ACC[a.n] = a; });

/* Doce meses: lo pagado de cada cuenta (importe + recargo − descuento). Supermercado es informativo. */
window.HISTORY = [
  { m: "Ago", name: "Agosto", y: 2025, v: { "Ualá": 79800, "Mercado Pago": 41200, "Expensas": 33900, "OSDE": 27600, "AFIP": 19800, "Personal": 7100, "Celular": 6200, "Contador": 7600, "IPlan": 5100, "ABL": 2900, "AySA": 2300, "Edesur": 880, "Netflix": 690, "Metrogas": 310, "Supermercado": 82400 } },
  { m: "Sep", name: "Septiembre", y: 2025, v: { "Ualá": 88300, "Mercado Pago": 39700, "Expensas": 33900, "OSDE": 27600, "AFIP": 19800, "Personal": 7100, "Celular": 6400, "Contador": 7600, "IPlan": 5100, "ABL": 2900, "AySA": 2450, "Edesur": 910, "Netflix": 690, "Metrogas": 330, "Supermercado": 88100 } },
  { m: "Oct", name: "Octubre", y: 2025, v: { "Ualá": 91200, "Mercado Pago": 52400, "Expensas": 35100, "OSDE": 29300, "AFIP": 19800, "Personal": 7400, "Celular": 6400, "Contador": 7600, "IPlan": 5600, "ABL": 3100, "AySA": 2450, "Edesur": 1020, "Netflix": 750, "Metrogas": 300, "Supermercado": 91700 } },
  { m: "Nov", name: "Noviembre", y: 2025, v: { "Ualá": 97600, "Mercado Pago": 47300, "Expensas": 35100, "OSDE": 29300, "AFIP": 21500, "Personal": 7400, "Celular": 6700, "Contador": 8200, "IPlan": 5600, "ABL": 3100, "AySA": 2600, "Edesur": 1110, "Netflix": 750, "Metrogas": 290, "Supermercado": 94300 } },
  { m: "Dic", name: "Diciembre", y: 2025, v: { "Ualá": 132400, "Mercado Pago": 68900, "Expensas": 37800, "OSDE": 29300, "AFIP": 21500, "Personal": 7400, "Celular": 6700, "Contador": 8200, "IPlan": 5600, "ABL": 3100, "AySA": 2600, "Edesur": 1340, "Netflix": 750, "Metrogas": 280, "Supermercado": 126800 } },
  { m: "Ene", name: "Enero", y: 2026, v: { "Mercado Pago": 49500, "Ualá": 85300, "AySA": 3830, "ABL": 3340, "Netflix": 773, "Edesur": 970, "OSDE": 30100, "Contador": 8200, "AFIP": 23300, "Expensas": 38300, "Metrogas": 336, "Celular": 6900, "Supermercado": 97200 } },
  { m: "Feb", name: "Febrero", y: 2026, v: { "Mercado Pago": 34500, "Ualá": 106000, "IPlan": 6600, "AySA": 2750, "ABL": 3970, "Netflix": 810, "Edesur": 1330, "OSDE": 40600, "Contador": 7600, "AFIP": 20400, "Expensas": 36300, "Metrogas": 541, "Celular": 7200, "Supermercado": 89900 } },
  { m: "Mar", name: "Marzo", y: 2026, v: { "Ualá": 94100, "Mercado Pago": 51800, "AySA": 2790, "Netflix": 960, "Edesur": 1060, "Contador": 14400, "Metrogas": 365, "Personal": 8300, "OSDE": 41200, "Expensas": 39900, "Celular": 7200, "Supermercado": 104600 } },
  { m: "Abr", name: "Abril", y: 2026, v: { "Mercado Pago": 69400, "Ualá": 204600, "IPlan": 4140, "AySA": 2620, "ABL": 4220, "Netflix": 1370, "Edesur": 1210, "OSDE": 46900, "Contador": 14400, "AFIP": 20400, "Expensas": 44900, "Metrogas": 410, "Personal": 22100, "UADE": 52300, "Celular": 7900, "Supermercado": 118200 } },
  { m: "May", name: "Mayo", y: 2026, v: { "Mercado Pago": 118700, "Ualá": 224200, "IPlan": 6800, "AySA": 3990, "ABL": 4720, "Netflix": 1580, "Edesur": 1230, "OSDE": 46100, "Contador": 14400, "Expensas": 59800, "Metrogas": 320, "Personal": 30100, "Claude": 3400, "Celular": 8300, "Supermercado": 121900 } },
  { m: "Jun", name: "Junio", y: 2026, v: { "Mercado Pago": 166100, "Ualá": 175300, "IPlan": 6800, "AySA": 3140, "ABL": 7500, "Netflix": 1070, "Edesur": 1690, "OSDE": 51900, "Contador": 11400, "Expensas": 49600, "Personal": 14100, "UADE": 7200, "Claude": 3500, "Celular": 8800, "Supermercado": 116400 } }
];
/* Recargos y descuentos de algunos pagos de junio, para el detalle del mes */
window.JUNE_EXTRA = { "Edesur": { rec: 140 }, "IPlan": { desc: 750 }, "Expensas": { rec: 1900 } };

/* Julio, el mes en curso: hoy es el 14. amt 0 = todavía no llegó la factura */
window.TODAY = 14;
window.JULY = [
  { n: "Netflix", amt: 1340, due: 3, paid: 2 },
  { n: "Claude", amt: 3720, due: 5, paid: 5 },
  { n: "IPlan", amt: 7400, due: 8, paid: 7, desc: 740 },
  { n: "OSDE", amt: 52900, due: 10, paid: 10 },
  { n: "Contador", amt: 11400, due: 10, paid: 9 },
  { n: "Metrogas", amt: 520, due: 24, prev: "junio" },
  { n: "Edesur", amt: 1910, due: 12 },
  { n: "AySA", amt: 3260, due: 16, fresh: true },
  { n: "Personal", amt: 15100, due: 17 },
  { n: "Expensas", amt: 50200, due: 18, fresh: true },
  { n: "AFIP", amt: 21500, due: 20 },
  { n: "Celular", amt: 9100, due: 21, fresh: true },
  { n: "ABL", amt: 7500, due: 22 },
  { n: "UADE", amt: 0 },
  { n: "Ualá", amt: 0 },
  { n: "Mercado Pago", amt: 0 }
];

window.G = {
  sum: function (o) { return Object.keys(o).reduce(function (a, k) { return ACC[k] && ACC[k].info ? a : a + o[k]; }, 0); },
  pct: function (now, prev) { return prev ? Math.round((now - prev) / prev * 100) : null; },
  delta: function (now, prev) {
    var p = G.pct(now, prev);
    if (p === null) return '<span class="quieter">Nueva</span>';
    if (p === 0) return '<span class="quieter">Igual</span>';
    var up = p > 0;
    return '<span class="delta ' + (up ? "up" : "down") + '">' + Mock.icon(up ? "trending-up" : "trending-down", "icon-s") + (up ? "+" : "") + p + " %</span>";
  },
  paidOf: function (b) { return b.amt + (b.rec || 0) - (b.desc || 0); },
  ICON: function (n) { return (ACC[n] || { icon: "receipt" }).icon; }
};

/* Los meses como filas: agosto a junio guardados y julio, el mes en curso */
G.months = function (july) {
  var jul = {}; (july || JULY).forEach(function (b) { if (!b.prev && b.amt) jul[b.n] = b.paid ? G.paidOf(b) : b.amt; });
  jul.Supermercado = 58300;
  var all = HISTORY.map(function (h, i) { return { id: i, m: h.m, name: h.name, y: h.y, v: h.v }; })
    .concat([{ id: HISTORY.length, m: "Jul", name: "Julio", y: 2026, v: jul, cur: true }]);
  all.forEach(function (x, i) {
    x.t = G.sum(x.v);
    x.prev = i ? all[i - 1] : null;
    x.top = Object.keys(x.v).filter(function (k) { return !ACC[k].info; }).sort(function (a, b) { return x.v[b] - x.v[a]; })[0];
  });
  return all;
};
