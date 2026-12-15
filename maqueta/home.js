/* Inicio: el tablero de los pagos del mes, el historial por mes, el gráfico y los mayores gastos.
   Lo comparten la computadora y el celular. */
(function () {
  Mock.addState({ id: "case", label: "Caso", options: [["normal", "Mitad de julio"], ["start", "Recién empieza el mes"], ["done", "Todo pagado"]] });
  var CASE = Mock.param("case", "normal");
  var MONTHS = G.months(), CUR = MONTHS[MONTHS.length - 1], JUN = MONTHS[MONTHS.length - 2].v;
  var COLS = [
    { id: "pend", name: "Pendientes", icon: "clock", tone: "action", help: "Los pagos de este mes que todavía no hiciste. Primero los que vencen antes. Pasalos a Pagadas cuando los pagues." },
    { id: "late", name: "Vencidas", icon: "circle-alert", tone: "error", help: "Pasaron su fecha de vencimiento sin pagarse. Una pendiente pasa sola acá el día después de vencer, o la podés pasar vos." },
    { id: "paid", name: "Pagadas", icon: "circle-check", tone: "success" }
  ];
  var bills = JULY.map(function (b) {
    var x = Object.assign({}, b);
    if (CASE === "start") x.paid = null;
    if (CASE === "done" && !x.paid) x.paid = Math.min(BILLS[x.n].due, 14);
    x.st = x.paid ? "paid" : BILLS[x.n].due < TODAY && CASE !== "start" ? "late" : "pend";
    return x;
  });
  var ORDER = function (a, b) { return BILLS[a.n].due - BILLS[b.n].due; };

  function sum(xs) { return xs.reduce(function (s, b) { return s + b.amt; }, 0); }
  function when(b) {
    var due = BILLS[b.n].due, d = due - (CASE === "start" ? 2 : TODAY);
    if (b.st === "paid") return '<span class="pill success"><i class="icon-s" data-icon="circle-check"></i>Pagada el ' + (b.paid || TODAY) + "/7</span>";
    if (b.st === "late") return '<span class="pill error"><i class="icon-s" data-icon="clock-alert"></i>Venció el ' + due + "/7</span>";
    if (d <= 3) return '<span class="pill urgent"><i class="icon-s" data-icon="clock"></i>' + (d <= 0 ? "Vence hoy" : d === 1 ? "Vence mañana" : "Vence en " + d + " días") + "</span>";
    return '<span class="quiet">Vence el ' + due + "/7</span>";
  }
  function card(b) {
    var info = BILLS[b.n];
    return '<div class="r1"><span class="t-row">' + b.n + '</span><span class="kb-amt num">' + Mock.money(b.amt) + "</span></div>" +
      '<span class="quieter">' + info.kind + (b.est ? " · estimado" : "") + (info.auto ? " · débito automático" : "") + "</span>" +
      '<div class="when">' + when(b) + "</div>";
  }
  function move(b, to, done) {
    var from = b.st, paid = b.paid;
    b.st = to; b.paid = to === "paid" ? TODAY : null; if (to === "paid") b.est = false;
    done(true);
    var txt = to === "paid" ? b.n + " quedó pagada · " + Mock.money(b.amt) : to === "late" ? b.n + " pasó a vencidas" : b.n + " volvió a pendientes";
    Mock.toast(txt, { ok: to === "paid", undo: function () { b.st = from; b.paid = paid; board.render(); refresh(); } });
    refresh();
  }
  var board;

  function delta(now, prev) { return prev ? G.delta(now, prev) : '<span class="quieter">—</span>'; }

  function monthsTable() {
    var rows = MONTHS.slice().reverse();
    if (Mock.phone) {
      return '<div class="list">' + rows.map(function (x) {
        return '<button class="item" data-go="month" data-m="' + x.id + '"><span class="main"><span class="t-row">' + x.name + (x.cur ? " · en curso" : "") + '</span><span class="quiet">' + x.n + " cuentas · la mayor, " + x.top + '</span></span><span class="end"><span class="t-row num">' + Mock.money(x.t) + "</span>" + delta(x.t, x.prev && x.prev.t) + "</span></button>";
      }).join("") + "</div>";
    }
    return '<table class="table"><thead><tr><th>Mes</th><th class="r">Total</th><th class="r">Contra el anterior</th><th class="r">Cuentas</th><th>La más grande</th><th></th></tr></thead><tbody>' +
      rows.map(function (x) {
        var paidTxt = x.cur ? '<span class="pill brand">En curso</span>' : '<span class="quiet">' + x.n + " pagadas</span>";
        return '<tr data-go="month" data-m="' + x.id + '" class="' + (x.cur ? "is-cur" : "") + '"><td><span class="t-row">' + x.name + "</span> " + "</td>" +
          '<td class="r t-row num">' + Mock.money(x.t) + '</td><td class="r">' + delta(x.t, x.prev && x.prev.t) + '</td><td class="r">' + paidTxt + "</td>" +
          '<td><span class="who-in"><span class="thumb sm"><i class="icon-s" data-icon="' + G.ICON(x.top) + '"></i></span><span>' + x.top + ' <span class="quiet num">' + Mock.money(x.v[x.top]) + "</span></span></span></td>" +
          '<td class="r"><i class="icon-s" data-icon="chevron-right"></i></td></tr>';
      }).join("") + "</tbody></table>";
  }

  function chart() {
    var max = Math.max.apply(null, MONTHS.map(function (x) { return x.t; }));
    Mock.$("#chart").innerHTML = '<div class="fb-bars">' + MONTHS.map(function (x, i) {
      return '<div class="col' + (x.cur ? " is-today" : "") + '" data-go="month" data-m="' + x.id + '" title="' + x.name + ": " + Mock.money(x.t) + '"><span class="amt num">' + Math.round(x.t / 1000) + ' mil</span><span class="bar" style="height:' + Math.round(x.t / max * 100) + "%;animation-delay:" + i * 60 + 'ms"></span><span class="lbl">' + x.m + "</span></div>";
    }).join("") + "</div>";
    var past = MONTHS.filter(function (x) { return !x.cur; });
    Mock.$("#avg").textContent = Mock.money(sum(past.map(function (x) { return { amt: x.t }; })) / past.length);
  }

  var range = "all";
  function top() {
    var tot = {};
    (range === "cur" ? [CUR] : MONTHS.filter(function (x) { return !x.cur; })).forEach(function (x) { Object.keys(x.v).forEach(function (k) { tot[k] = (tot[k] || 0) + x.v[k]; }); });
    var keys = Object.keys(tot).sort(function (a, b) { return tot[b] - tot[a]; }).slice(0, 5), all = G.sum(tot);
    Mock.$("#top").innerHTML = keys.map(function (k) {
      return '<div class="bar-item"><div class="row"><span class="t-row">' + k + '</span><span class="row" style="gap:8px"><span class="quieter">' + Math.round(tot[k] / all * 100) + ' %</span><span class="t-row num">' + Mock.money(tot[k]) + '</span></span></div><div class="bar"><b style="width:' + Math.round(tot[k] / tot[keys[0]] * 100) + '%"></b></div></div>';
    }).join("");
  }

  function refresh() {
    var pend = bills.filter(function (b) { return b.st !== "paid"; });
    var s = Mock.$("#due"); if (s) s.innerHTML = Mock.moneyHtml(sum(pend));
  }

  Mock.ready(function () {
    board = FB.board(Mock.$("#board"), {
      cols: COLS, start: "pend",
      items: function () { return bills.slice().sort(ORDER); },
      id: function (b) { return b.n; }, colOf: function (b) { return b.st; },
      card: card, targets: function (b) { return { pend: ["paid", "late"], late: ["paid"], paid: ["pend"] }[b.st]; },
      move: move,
      moveSub: function (b, t) { return { paid: "Con el monto de hoy", late: "No llegaste a pagarla", pend: "Se puede volver a pagar" }[t]; },
      sum: function (c, xs) { return xs.length ? Mock.money(sum(xs)) : ""; },
      empty: function (c) { return Mock.icon(c.icon, "icon") + "<span>" + { pend: "No queda nada pendiente", late: "Nada vencido", paid: "Todavía no pagaste nada" }[c.id] + "</span>"; }
    });
    Mock.$("#months").innerHTML = monthsTable();
    chart(); top(); refresh();
    if (window.paintIcons) window.paintIcons(document);
    Mock.$("#range").addEventListener("click", function (e) { var b = e.target.closest("[data-r]"); if (!b) return; range = b.dataset.r; top(); });
    document.addEventListener("click", function (e) {
      var r = e.target.closest("[data-m]"); if (r) try { sessionStorage.setItem("gm-month", r.dataset.m); } catch (x) {}
    }, true);
    Mock.$("#add").addEventListener("click", function () {
      var body = '<div class="stack"><div class="field"><label>Cuenta</label><select class="select"><option>Edesur</option><option>AySA</option><option>Supermercado</option><option>Otra…</option></select></div>' +
        '<div class="g2 keep"><div class="field"><label>Monto</label><div class="input-group"><span class="affix">$</span><input class="input num" value="1.712,30"></div></div><div class="field"><label>Vence</label><input class="input" value="12/07"></div></div>' +
        '<label class="check"><input type="checkbox"> Ya la pagué</label></div>';
      (Mock.phone ? Mock.sheet : Mock.dialog)({ title: "Cargar gasto", icon: "receipt", body: body,
        foot: '<button class="btn btn-plain" data-close>Volver</button><span class="spacer"></span><button class="btn btn-primary" data-close>Guardar</button>' });
    });
  });
})();
