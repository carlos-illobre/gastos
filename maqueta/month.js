/* El detalle de un mes: importe, recargo, descuento y lo pagado de cada cuenta, y qué subió o bajó contra el mes anterior.
   El mes anterior se puede corregir durante los primeros 10 días del mes siguiente (RF-HI-07). */
(function () {
  var MONTHS = G.months();
  var CUR = MONTHS.length - 1, PREV = CUR - 1;
  var saved = null; try { saved = sessionStorage.getItem("gm-month"); } catch (e) {}
  Mock.addState({ id: "m", label: "Mes", options: MONTHS.map(function (x) { return [String(x.id), x.name + " " + x.y]; }) });
  Mock.addState({ id: "hoy", label: "Hoy es", options: [["14", "14 de julio (junio ya no se corrige)"], ["5", "5 de julio (junio se puede corregir)"]] });
  var M = MONTHS[+Mock.param("m", saved || PREV)] || MONTHS[PREV];
  var P = M.prev;
  var today = +Mock.param("hoy", "14");
  var canFix = M.id === PREV && today <= 10;
  document.body.setAttribute("data-title", M.name + " " + M.y);

  /* Cada fila: importe, recargo, descuento, lo pagado y el estado */
  var jul = {}; JULY.forEach(function (b) { jul[b.n] = b; });
  function rowsOf() {
    var out = [];
    if (M.cur) {
      JULY.forEach(function (b) {
        if (b.prev) return;
        var st = b.paid ? "paid" : !b.amt ? "wait" : b.due < TODAY ? "late" : "pend";
        out.push({ n: b.n, amt: b.amt, rec: b.rec || 0, desc: b.desc || 0, paid: b.paid ? G.paidOf(b) : 0, st: st, day: b.paid, due: b.due });
      });
    } else {
      Object.keys(M.v).forEach(function (n) {
        if (ACC[n].info) return;
        var x = M.id === PREV ? JUNE_EXTRA[n] || {} : {};
        var paid = M.v[n];
        out.push({ n: n, amt: paid - (x.rec || 0) + (x.desc || 0), rec: x.rec || 0, desc: x.desc || 0, paid: paid, st: "paid" });
      });
      if (M.id === PREV) JULY.forEach(function (b) { if (b.prev) out.push({ n: b.n, amt: b.amt, rec: 0, desc: 0, paid: 0, st: "late", due: b.due }); });
    }
    var tot = function (r) { return r.paid || r.amt; };
    return out.sort(function (a, b) { return tot(b) - tot(a); });
  }
  var ROWS = rowsOf();
  var PAID = ROWS.reduce(function (a, r) { return a + r.paid; }, 0);
  var REC = ROWS.reduce(function (a, r) { return a + r.rec; }, 0);
  var DESC = ROWS.reduce(function (a, r) { return a + r.desc; }, 0);

  function state(r) {
    if (r.st === "paid") return '<span class="pill success"><i class="icon-s" data-icon="circle-check"></i>Pagada' + (r.day ? " el " + r.day + "/7" : "") + "</span>";
    if (r.st === "late") return '<span class="pill error"><i class="icon-s" data-icon="clock-alert"></i>Vencida' + (r.due ? " el " + r.due : "") + "</span>";
    if (r.st === "wait") return '<span class="pill"><i class="icon-s" data-icon="mail-question"></i>Esperando la factura</span>';
    return '<span class="pill">Vence el ' + r.due + "</span>";
  }
  function money(n, sign) { return n ? (sign || "") + Mock.money(n) : '<span class="quieter">—</span>'; }
  function delta(r) { return P && P.v[r.n] && r.paid ? G.delta(r.paid, P.v[r.n]) : '<span class="quieter">' + (P && !P.v[r.n] ? "Nueva" : "—") + "</span>"; }
  function pct(r) { return r.paid && M.t ? Math.round(r.paid / M.t * 100) : 0; }

  function table() {
    if (Mock.phone) {
      return '<div class="list">' + ROWS.map(function (r) {
        return '<div class="item"' + (canFix ? ' data-fix="' + r.n + '"' : "") + '><span class="thumb"><i class="icon" data-icon="' + G.ICON(r.n) + '"></i></span><span class="main"><span class="t-row">' + r.n + "</span>" + state(r) +
          (r.rec || r.desc ? '<span class="quieter num">' + Mock.money(r.amt) + (r.rec ? " + " + Mock.money(r.rec) : "") + (r.desc ? " − " + Mock.money(r.desc) : "") + "</span>" : "") +
          '</span><span class="end"><span class="t-row num">' + (r.paid ? Mock.money(r.paid) : r.amt ? '<i class="quiet">' + Mock.money(r.amt) + "</i>" : "…") + "</span>" + delta(r) + "</span></div>";
      }).join("") + "</div>";
    }
    return '<table class="table"><thead><tr><th>Cuenta</th><th>Estado</th><th class="r">Importe</th><th class="r">Recargo</th><th class="r">Descuento</th><th class="r">Pagado</th><th>Del total</th><th class="r">Contra ' + (P ? P.name.toLowerCase() : "el anterior") + "</th>" + (canFix ? "<th></th>" : "") + "</tr></thead><tbody>" +
      ROWS.map(function (r) {
        return '<tr><td><span class="who-in"><span class="thumb sm"><i class="icon-s" data-icon="' + G.ICON(r.n) + '"></i></span><span class="t-row">' + r.n + "</span></span></td><td>" + state(r) + '</td><td class="r num">' + (r.amt ? Mock.money(r.amt) : '<span class="quieter">…</span>') +
          '</td><td class="r num' + (r.rec ? " is-rec" : "") + '">' + money(r.rec, "+ ") + '</td><td class="r num' + (r.desc ? " is-desc" : "") + '">' + money(r.desc, "− ") + '</td><td class="r t-row num">' + money(r.paid) +
          '</td><td><span class="pct"><span class="quiet num">' + (r.paid ? pct(r) + " %" : "") + '</span><div class="mini"><b style="width:' + pct(r) + '%"></b></div></span></td><td class="r">' + delta(r) + "</td>" +
          (canFix ? '<td class="r"><button class="btn btn-plain btn-icon sm" data-fix="' + r.n + '" aria-label="Corregir ' + r.n + '"><i class="icon-s" data-icon="pencil"></i></button></td>' : "") + "</tr>";
      }).join("") + "</tbody></table>";
  }

  function moves() {
    if (!P) return '<span class="quiet">Es el primer mes guardado.</span>';
    var keys = Object.keys(M.v).concat(Object.keys(P.v)).filter(function (n, i, a) { return a.indexOf(n) === i && !ACC[n].info; });
    var ch = keys.map(function (n) { return { n: n, d: (M.v[n] || 0) - (P.v[n] || 0) }; })
      .filter(function (c) { return c.d; }).sort(function (a, b) { return Math.abs(b.d) - Math.abs(a.d); }).slice(0, 5);
    return ch.map(function (c) {
      var up = c.d > 0;
      return '<div class="mv"><span class="thumb sm"><i class="icon-s" data-icon="' + G.ICON(c.n) + '"></i></span><span class="grow"><span class="t-row">' + c.n + '</span><span class="quieter" style="display:block">' + (!P.v[c.n] ? "No estaba en " + P.name.toLowerCase() : !M.v[c.n] ? (M.cur ? "Todavía sin pagar" : "No hubo en " + M.name.toLowerCase()) : Mock.money(P.v[c.n]) + " → " + Mock.money(M.v[c.n])) + '</span></span><span class="delta ' + (up ? "up" : "down") + ' num">' + (up ? "+" : "−") + Mock.money(Math.abs(c.d)) + "</span></div>";
    }).join("");
  }

  function fixDialog(n) {
    var r = ROWS.filter(function (x) { return x.n === n; })[0];
    var body = '<div class="stack"><div class="field"><label>Importe</label><div class="input-group"><span class="affix">$</span><input class="input num" id="f-amt" value="' + Mock.thousands(r.amt) + '"></div></div>' +
      '<div class="g2 keep"><div class="field"><label>Recargo</label><div class="input-group"><span class="affix">$</span><input class="input num" id="f-rec" value="' + (r.rec ? Mock.thousands(r.rec) : "") + '" placeholder="0"></div></div>' +
      '<div class="field"><label>Descuento</label><div class="input-group"><span class="affix">$</span><input class="input num" id="f-desc" value="' + (r.desc ? Mock.thousands(r.desc) : "") + '" placeholder="0"></div></div></div>' +
      '<p class="quiet">Hasta el 10 de julio podés corregir junio. Después queda cerrado.</p></div>';
    var d = (Mock.phone ? Mock.sheet : Mock.dialog)({ title: "Corregir " + n, subtitle: M.name + " " + M.y, icon: "pencil", body: body,
      foot: (r.st === "paid" ? '<button class="btn btn-plain" id="f-back">No la pagué: volver a Vencidas</button>' : '<button class="btn btn-plain" data-close>Volver</button>') +
        '<span class="spacer"></span><button class="btn btn-primary" id="f-ok">Guardar</button>' });
    Mock.$("#f-ok", d.el).addEventListener("click", function () { d.close("ok"); Mock.toast("Se corrigió " + n + " de " + M.name.toLowerCase(), { ok: true }); });
    var bk = Mock.$("#f-back", d.el); if (bk) bk.addEventListener("click", function () { d.close("ok"); Mock.toast(n + " volvió a Vencidas en el tablero", { icon: "undo-2" }); });
  }

  Mock.ready(function () {
    Mock.$("#total").innerHTML = Mock.moneyHtml(M.cur ? PAID : M.t);
    Mock.$("#total-l").textContent = M.cur ? "Pagado hasta hoy" : "Total pagado";
    Mock.$("#vs").innerHTML = P && !M.cur ? G.delta(M.t, P.t) + ' <span class="quiet">contra ' + P.name.toLowerCase() + " (" + Mock.money(P.t) + ")</span>" : P ? '<span class="quiet">' + P.name + " cerró en " + Mock.money(P.t) + "</span>" : '<span class="quiet">Primer mes guardado</span>';
    Mock.$("#count").textContent = ROWS.length + " cuentas" + (M.cur ? " · el mes está en curso" : "");
    Mock.$("#top-n").textContent = M.top;
    Mock.$("#top-v").textContent = Mock.money(M.v[M.top]) + " · " + Math.round(M.v[M.top] / M.t * 100) + " % del mes";
    Mock.$("#extra").innerHTML = '<span class="quiet">Recargos</span><span class="num t-row">' + (REC ? "+ " + Mock.money(REC) : "—") + '</span><span class="quiet">Descuentos</span><span class="num t-row">' + (DESC ? "− " + Mock.money(DESC) : "—") + "</span>";
    Mock.$("#super").innerHTML = M.v.Supermercado ? Mock.money(M.v.Supermercado) + (M.cur ? " hasta hoy" : "") : "—";
    Mock.$("#rows").innerHTML = table();
    Mock.$("#moves").innerHTML = moves();
    Mock.$("#moves-head").textContent = P ? "Contra " + P.name.toLowerCase() : "Contra el mes anterior";
    var fx = Mock.$("#fix");
    if (canFix) { fx.hidden = false; }
    else if (M.id === PREV) { fx.hidden = false; fx.className = "notice"; fx.innerHTML = '<i class="icon" data-icon="lock"></i><span>Junio se podía corregir hasta el 10 de julio. Ahora es solo lectura.</span>'; }
    if (window.paintIcons) window.paintIcons(document);
    Mock.$$("[data-fix]").forEach(function (b) { b.addEventListener("click", function () { fixDialog(b.dataset.fix); }); });
    Mock.$$("[data-step]").forEach(function (b) {
      var to = M.id + +b.dataset.step;
      b.disabled = to < 0 || to >= MONTHS.length;
      b.addEventListener("click", function () { try { sessionStorage.setItem("gm-month", to); } catch (e) {} location.search = "?m=" + to + (today !== 14 ? "&hoy=" + today : ""); });
    });
  });
})();
