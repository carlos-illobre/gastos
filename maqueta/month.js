/* El detalle de un mes: lo que se pagó, cuánto pesa cada cuenta y qué subió o bajó contra el mes anterior. */
(function () {
  var MONTHS = G.months();
  var saved = null; try { saved = sessionStorage.getItem("gm-month"); } catch (e) {}
  Mock.addState({ id: "m", label: "Mes", options: MONTHS.map(function (x) { return [String(x.id), x.name]; }) });
  var M = MONTHS[+Mock.param("m", saved || 5)] || MONTHS[5];
  var P = M.prev;
  document.body.setAttribute("data-title", M.name + " 2026");

  function pctBar(v) { return '<div class="mini"><b style="width:' + Math.round(v / M.t * 100) + '%"></b></div>'; }
  function delta(n) { return P && P.v[n] ? G.delta(M.v[n], P.v[n]) : '<span class="quieter">' + (P ? "Nueva" : "—") + "</span>"; }

  function rows() {
    var keys = Object.keys(M.v).sort(function (a, b) { return M.v[b] - M.v[a]; });
    var jul = {}; JULY.forEach(function (b) { jul[b.n] = b; });
    function state(n) {
      if (!M.cur) return '<span class="pill success"><i class="icon-s" data-icon="circle-check"></i>Pagada</span>';
      var b = jul[n]; if (b.paid) return '<span class="pill success"><i class="icon-s" data-icon="circle-check"></i>Pagada el ' + b.paid + "/7</span>";
      return BILLS[n].due < TODAY ? '<span class="pill error">Vencida</span>' : '<span class="pill">Pendiente</span>';
    }
    if (Mock.phone) {
      return '<div class="list">' + keys.map(function (n) {
        return '<div class="item"><span class="thumb"><i class="icon" data-icon="' + G.ICON(n) + '"></i></span><span class="main"><span class="t-row">' + n + '</span><span class="quiet">' + Math.round(M.v[n] / M.t * 100) + ' % del mes</span></span><span class="end"><span class="t-row num">' + Mock.money(M.v[n]) + "</span>" + delta(n) + "</span></div>";
      }).join("") + "</div>";
    }
    return '<table class="table"><thead><tr><th>Cuenta</th><th>Estado</th><th class="r">Monto</th><th>Del total</th><th class="r">Contra ' + (P ? P.name.toLowerCase() : "el anterior") + "</th></tr></thead><tbody>" +
      keys.map(function (n) {
        var info = BILLS[n] || { kind: "Variable" };
        return '<tr><td><span class="who-in"><span class="thumb sm"><i class="icon-s" data-icon="' + G.ICON(n) + '"></i></span><span><span class="t-row" style="display:block">' + n + '</span><span class="quieter">' + info.kind + "</span></span></span></td>" +
          "<td>" + state(n) + '</td><td class="r t-row num">' + Mock.money(M.v[n]) + '</td><td><span class="pct"><span class="quiet num">' + Math.round(M.v[n] / M.t * 100) + " %</span>" + pctBar(M.v[n]) + '</span></td><td class="r">' + delta(n) + "</td></tr>";
      }).join("") + "</tbody></table>";
  }

  function moves() {
    if (!P) return '<span class="quiet">Es el primer mes de la planilla.</span>';
    var ch = Object.keys(M.v).concat(Object.keys(P.v)).filter(function (n, i, a) { return a.indexOf(n) === i; })
      .map(function (n) { return { n: n, d: (M.v[n] || 0) - (P.v[n] || 0) }; })
      .sort(function (a, b) { return Math.abs(b.d) - Math.abs(a.d); }).slice(0, 5);
    return ch.map(function (c) {
      var up = c.d > 0;
      return '<div class="mv"><span class="thumb sm"><i class="icon-s" data-icon="' + G.ICON(c.n) + '"></i></span><span class="grow"><span class="t-row">' + c.n + '</span><span class="quieter" style="display:block">' + (!P.v[c.n] ? "No estaba en " + P.name.toLowerCase() : !M.v[c.n] ? "No hubo en " + M.name.toLowerCase() : Mock.money(P.v[c.n]) + " → " + Mock.money(M.v[c.n])) + '</span></span><span class="delta ' + (up ? "up" : "down") + ' num">' + (up ? "+" : "") + Mock.money(c.d) + "</span></div>";
    }).join("");
  }

  Mock.ready(function () {
    Mock.$("#total").innerHTML = Mock.moneyHtml(M.t);
    Mock.$("#vs").innerHTML = P ? G.delta(M.t, P.t) + ' <span class="quiet">contra ' + P.name.toLowerCase() + " (" + Mock.money(P.t) + ")</span>" : '<span class="quiet">Primer mes</span>';
    Mock.$("#count").textContent = Object.keys(M.v).length + " cuentas" + (M.cur ? " · julio va por la mitad" : "");
    Mock.$("#top-n").textContent = M.top;
    Mock.$("#top-v").textContent = Mock.money(M.v[M.top]) + " · " + Math.round(M.v[M.top] / M.t * 100) + " % del mes";
    Mock.$("#rows").innerHTML = rows();
    var mv = Mock.$("#moves"); if (mv) mv.innerHTML = moves();
    var hd = Mock.$("#moves-head"); if (hd) hd.textContent = P ? "Contra " + P.name.toLowerCase() : "Contra el mes anterior";
    if (window.paintIcons) window.paintIcons(document);
    Mock.$$("[data-step]").forEach(function (b) {
      var to = M.id + +b.dataset.step;
      b.disabled = to < 0 || to >= MONTHS.length;
      b.addEventListener("click", function () { location.search = "?m=" + to; });
    });
  });
})();
