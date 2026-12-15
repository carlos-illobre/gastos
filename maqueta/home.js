/* Inicio: CU-03 tablero del mes y CU-02 cuentas (la grilla y los indicadores, en home-grid.js).
   Lo comparten la computadora y el celular. */
(function () {
  Mock.addState({ id: "case", label: "Caso", options: [["normal", "Mitad de julio"], ["first", "Primer ingreso del mes"], ["done", "Todo pagado"], ["broken", "Planilla con forma inválida"]] });
  var CASE = Mock.param("case", "normal");
  var COLS = [
    { id: "pend", name: "Pendientes", icon: "clock", tone: "action", help: "Los pagos del mes. Toman el importe y el vencimiento de la factura que llega a tu correo. Se destacan 2 días antes de vencer." },
    { id: "late", name: "Vencidas", icon: "circle-alert", tone: "error", help: "Pasaron su vencimiento sin pagarse. Siguen acá, mes a mes, hasta que las pagues; cuentan en el mes en que vencieron." },
    { id: "paid", name: "Pagadas", icon: "circle-check", tone: "success" }
  ];
  var today = CASE === "first" ? 2 : TODAY;
  var bills = JULY.map(function (b) {
    var x = Object.assign({}, b);
    if (CASE === "first") { x.paid = null; x.fresh = false; if (["OSDE", "Netflix", "Claude", "Contador", "IPlan"].indexOf(x.n) < 0) { x.amt = 0; x.due = null; } }
    if (CASE === "done" && x.amt) x.paid = Math.min(x.due || 14, 14);
    return x;
  }).filter(function (x) { return x.amt || !x.prev; });
  var COLS_G = ACCOUNTS.map(function (a) { return a.n; });
  var hiddenCols = CASE === "normal" ? ["Claude"] : [];
  var range = 12, board, MONTHS;

  function stOf(b) { return b.paid ? "paid" : b.prev || (b.due && b.due < today) ? "late" : "pend"; }
  function sum(xs) { return xs.reduce(function (s, b) { return s + (b.paid ? G.paidOf(b) : b.amt); }, 0); }
  function waiting(b) { return !b.amt; }
  function missing(b) { return waiting(b) && ACC[b.n].from <= today; }
  function alerting(b) { return stOf(b) === "pend" && b.due && b.due - today <= 2; }

  /* ---- La tarjeta ---- */
  function whenHtml(b) {
    var st = stOf(b), a = ACC[b.n];
    if (st === "paid") return '<span class="pill success"><i class="icon-s" data-icon="circle-check"></i>Pagada el ' + b.paid + "/7</span>" + (b.rec ? '<span class="quiet">con recargo</span>' : "") + (b.desc ? '<span class="quiet">con descuento</span>' : "");
    if (st === "late") return '<span class="pill error"><i class="icon-s" data-icon="clock-alert"></i>Venció el ' + b.due + (b.prev ? "/6 · de " + b.prev : "/7") + "</span>";
    if (missing(b)) return '<span class="pill urgent"><i class="icon-s" data-icon="mail"></i>No llegó la factura</span>';
    if (waiting(b)) return '<span class="quiet">Esperando la factura · desde el ' + a.from + "/7</span>";
    var d = b.due - today;
    if (d <= 2) return '<span class="pill urgent"><i class="icon-s" data-icon="bell"></i>' + (d === 0 ? "Vence hoy" : d === 1 ? "Vence mañana" : "Vence en 2 días") + "</span>";
    return '<span class="quiet">Vence el ' + b.due + "/7</span>";
  }
  function card(b) {
    var a = ACC[b.n], st = stOf(b);
    var amt = waiting(b) ? '<span class="kb-amt quieter">Sin importe</span>' : '<span class="kb-amt num">' + Mock.money(st === "paid" ? G.paidOf(b) : b.amt) + "</span>";
    return '<div class="r1"><span class="t-row">' + b.n + "</span>" + (b.fresh ? '<span class="pill brand">Nueva</span>' : "") + amt + "</div>" +
      '<span class="line quieter"><i class="icon-s" data-icon="mail"></i><span>' + Mock.esc(a.subject) + "</span></span>" +
      (st !== "paid" ? '<span class="line quiet"><i class="icon-s" data-icon="wallet"></i><span>' + Mock.esc(a.pay) + "</span></span>" : "") +
      '<div class="when">' + whenHtml(b) + "</div>";
  }

  /* ---- Pagar: recargo y descuento (RF-PA-07) ---- */
  function payDialog(b, done) {
    var late = stOf(b) === "late", closed = false;
    var body = '<div class="stack"><dl class="facts"><dt>Importe de la factura</dt><dd class="num">' + Mock.money(b.amt) + "</dd><dt>Medio recomendado</dt><dd>" + Mock.esc(ACC[b.n].pay) + "</dd></dl>" +
      '<div class="g2 keep"><div class="field"><label>Recargo por intereses</label><div class="input-group"><span class="affix">$</span><input class="input num" id="p-rec" value="' + (late ? "190" : "") + '" placeholder="0"></div></div>' +
      '<div class="field"><label>Descuento</label><div class="input-group"><span class="affix">$</span><input class="input num" id="p-desc" placeholder="0"></div></div></div>' +
      '<div class="paid-total"><span class="t-label">Pagado</span><span class="t-number num" id="p-tot"></span></div></div>';
    var d = (Mock.phone ? Mock.sheet : Mock.dialog)({ title: "Pagar " + b.n, subtitle: late ? "Vencida: sumá el recargo que te cobraron" : "", icon: "circle-check", body: body,
      foot: '<button class="btn btn-plain" data-close>Volver</button><span class="spacer"></span><button class="btn btn-primary" id="p-ok">Marcar pagada</button>',
      onClose: function () { if (!closed) done(false); } });
    function num(id) { return +(Mock.$(id, d.el).value || "0").replace(/\./g, "").replace(",", ".") || 0; }
    function upd() { Mock.$("#p-tot", d.el).innerHTML = Mock.moneyHtml(b.amt + num("#p-rec") - num("#p-desc")); }
    d.el.addEventListener("input", upd); upd();
    Mock.$("#p-ok", d.el).addEventListener("click", function () {
      closed = true; b.rec = num("#p-rec"); b.desc = num("#p-desc"); b.paid = today; d.close("ok"); done(true);
      Mock.toast(b.n + " quedó pagada · " + Mock.money(G.paidOf(b)), { ok: true, undo: function () { b.paid = null; b.rec = b.desc = 0; refresh(); } });
      refresh(true);
    });
  }

  /* ---- Editar la cuenta (y cargar a mano lo que no llegó: RF-PA-10) ---- */
  function editDialog(n) {
    var a = ACC[n], b = bills.filter(function (x) { return x.n === n; })[0];
    var manual = b && !b.paid && waiting(b) ? '<div class="divider"></div><span class="t-label">Factura de julio, si no llega por correo</span><div class="g2 keep"><div class="field"><label>Importe</label><div class="input-group"><span class="affix">$</span><input class="input num" id="e-amt" placeholder="0"></div></div><div class="field"><label>Vence el día</label><input class="input num" id="e-due" placeholder="Por ejemplo, 25"></div></div>' : "";
    var d = (Mock.phone ? Mock.sheet : Mock.dialog)({ title: n, subtitle: "Estos datos valen para todos los meses", icon: a.icon,
      body: '<div class="stack"><div class="field"><label>Nombre</label><input class="input" value="' + Mock.esc(n) + '"></div>' +
        '<div class="field"><label>Asunto del correo de la factura</label><input class="input" value="' + Mock.esc(a.subject || "") + '"></div>' +
        '<div class="g2 keep"><div class="field"><label>Buscar la factura desde el día</label><input class="input num" value="' + (a.from || "") + '"></div>' +
        '<div class="field"><label>Medio de pago recomendado</label><input class="input" value="' + Mock.esc(a.pay || "") + '"></div></div>' + manual + "</div>",
      foot: '<button class="btn btn-plain" data-close>Volver</button><span class="spacer"></span><button class="btn btn-primary" id="e-ok">Guardar</button>' });
    Mock.$("#e-ok", d.el).addEventListener("click", function () {
      var amt = Mock.$("#e-amt", d.el);
      if (amt && amt.value) { b.amt = +amt.value.replace(/\./g, "") || 0; b.due = parseInt(Mock.$("#e-due", d.el).value, 10) || null; }
      d.close("ok"); refresh(); Mock.toast("Se guardó " + Mock.esc(n), { ok: true });
    });
  }

  function refresh(skipBoard) {
    if (board && !skipBoard) board.render();
    MONTHS = G.months(bills);
    var s = Mock.$("#due"); if (s) s.innerHTML = Mock.moneyHtml(sum(bills.filter(function (b) { return !b.paid; })));
    HomeGrid.draw(MONTHS, bills, COLS_G, hiddenCols, range);
  }
  window.HomeState = {
    cols: COLS_G, hidden: hiddenCols, refresh: refresh, edit: editDialog,
    setRange: function (r) { range = r; refresh(true); },
    addAccount: function (n) { ACC[n] = { n: n, icon: "receipt", kind: "Nueva", subject: "", from: 1, pay: "" }; COLS_G.push(n); bills.push({ n: n, amt: 0 }); refresh(); }
  };

  Mock.ready(function () {
    if (CASE === "broken") Mock.$("#screen").insertAdjacentHTML("afterbegin", '<div class="notice error broken"><i class="icon" data-icon="triangle-alert"></i><span class="grow">Tu Google Sheet «Gastos» cambió de forma: a la hoja <b>Pagos</b> le falta la columna <b>Monto</b>. No se guarda nada hasta que se arregle.</span><button class="btn btn-soft sm">Abrir la planilla</button></div>');
    board = FB.board(Mock.$("#board"), {
      cols: COLS, start: "pend",
      items: function () { return bills.slice().sort(function (a, b) { return (a.due || 99) - (b.due || 99); }); },
      id: function (b) { return b.n + (b.prev || ""); }, colOf: stOf,
      card: card, cls: function (b) { return (alerting(b) ? "is-alert " : "") + (missing(b) && !b.paid ? "is-missing" : ""); },
      targets: function (b) { return stOf(b) === "paid" || waiting(b) ? [] : ["paid"]; },
      move: function (b, to, done) { payDialog(b, done); },
      open: function (b) { editDialog(b.n); },
      moveTip: function () { return "Cargás el recargo y el descuento"; },
      sum: function (c, xs) { var t = sum(xs); return t ? Mock.money(t) : ""; },
      empty: function (c) { return Mock.icon(c.icon, "icon") + "<span>" + { pend: "No queda nada pendiente", late: "Nada vencido", paid: "Todavía no pagaste nada" }[c.id] + "</span>"; }
    });
    refresh(true);
    HomeGrid.wire();
    if (CASE === "normal") setTimeout(function () { Mock.toast("Se leyeron 3 facturas nuevas de tu correo", { icon: "mail" }); }, 600);
  });
})();
