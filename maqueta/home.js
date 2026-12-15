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
    Mock.toast(txt, { ok: to === "paid", undo: function () { b.st = from; b.paid = paid; board.render(); refresh(); moved(); } });
    refresh(); moved();
  }
  var board, moved = function () {};
  var COLS_G = null, LBL = {};

  /* Las columnas de la grilla: agregar, renombrar, mover y quitar (lo pagado antes no se borra) */
  function colMenu(btn) {
    var k = btn.dataset.col, i = COLS_G.indexOf(k);
    Mock.menu(btn, [
      { icon: "pencil", label: "Renombrar", onClick: function () { nameDialog({ title: "Renombrar la columna", value: LBL[k] || k, ok: "Renombrar", done: function (v) { var old = LBL[k]; LBL[k] = v; moved(); Mock.toast("Ahora se llama «" + Mock.esc(v) + "»", { ok: true, undo: function () { LBL[k] = old; moved(); } }); } }); } },
      { icon: "arrow-left", label: "Mover a la izquierda", disabled: i === 0, onClick: function () { COLS_G.splice(i - 1, 0, COLS_G.splice(i, 1)[0]); moved(); } },
      { icon: "arrow-right", label: "Mover a la derecha", disabled: i === COLS_G.length - 1, onClick: function () { COLS_G.splice(i + 1, 0, COLS_G.splice(i, 1)[0]); moved(); } },
      "sep",
      { icon: "trash-2", label: "Quitar la columna", sub: "Deja de aparecer en los meses que vienen; lo ya pagado queda en el total", danger: true, onClick: function () { COLS_G.splice(i, 1); moved(); Mock.toast("Se quitó «" + Mock.esc(LBL[k] || k) + "»", { undo: function () { COLS_G.splice(i, 0, k); moved(); } }); } }
    ]);
  }
  function nameDialog(o) {
    var d = (Mock.phone ? Mock.sheet : Mock.dialog)({ title: o.title, icon: "rows-3",
      body: '<div class="stack"><div class="field"><label>Nombre</label><input class="input" id="col-name" value="' + Mock.esc(o.value || "") + '" placeholder="Por ejemplo, Gimnasio"></div>' + (o.extra || "") + "</div>",
      foot: '<button class="btn btn-plain" data-close>Volver</button><span class="spacer"></span><button class="btn btn-primary" id="col-ok">' + o.ok + "</button>" });
    var inp = Mock.$("#col-name", d.el); setTimeout(function () { inp.focus(); inp.select(); }, 50);
    Mock.$("#col-ok", d.el).addEventListener("click", function () { var v = inp.value.trim(); if (!v) { inp.classList.add("is-invalid"); return; } d.close("ok"); o.done(v, d.el); });
  }
  function addCol() {
    nameDialog({ title: "Agregar una columna", ok: "Agregar",
      extra: '<div class="g2 keep"><div class="field"><label>Monto de julio</label><div class="input-group"><span class="affix">$</span><input class="input num" id="col-amt" placeholder="Opcional"></div></div><div class="field"><label>Vence el día</label><input class="input num" id="col-due" placeholder="Opcional"></div></div><span class="quiet">Si tiene monto, aparece en el tablero como pendiente.</span>',
      done: function (v) {
        if (COLS_G.indexOf(v) < 0) COLS_G.push(v);
        BILLS[v] = BILLS[v] || { icon: "receipt", kind: "Nueva", due: 30 };
        bills.push({ n: v, amt: 25000, st: "pend" }); CUR.v[v] = 25000; CUR.t += 25000;
        board.render(); moved(); refresh();
        Mock.toast("Se agregó la columna «" + Mock.esc(v) + "»", { ok: true });
      } });
  }

  function delta(now, prev) { return prev ? G.delta(now, prev) : '<span class="quieter">—</span>'; }

  /* Como la planilla: una fila por mes y una columna por cuenta; Mes y Total quedan fijos al desplazar */
  function monthsTable() {
    var rows = MONTHS.slice().reverse(), tot = {};
    MONTHS.forEach(function (x) { Object.keys(x.v).forEach(function (k) { tot[k] = (tot[k] || 0) + x.v[k]; }); });
    if (!COLS_G) COLS_G = Object.keys(tot).sort(function (a, b) { return tot[b] - tot[a]; });
    var cols = COLS_G;
    var paid = {}; bills.forEach(function (b) { paid[b.n] = b.st === "paid"; });
    function cell(x, k) {
      var v = x.v[k];
      if (!v) return '<td class="none">—</td>';
      var pend = x.cur && !paid[k], big = k === x.top;
      return '<td class="c num' + (pend ? " is-pend" : "") + (big ? " is-top" : "") + '"' + (pend ? ' title="Todavía sin pagar"' : "") + ">" + Mock.thousands(Math.round(v)) + "</td>";
    }
    return '<table class="table grid"><thead><tr><th class="fix-l">Mes</th>' +
      cols.map(function (k) { return '<th class="r"><button class="col-h" data-col="' + Mock.esc(k) + '">' + Mock.esc(LBL[k] || k) + Mock.icon("chevron-down", "icon-s") + "</button></th>"; }).join("") +
      '<th class="add-c"><button class="btn btn-soft btn-icon sm" id="add-col" aria-label="Agregar una columna" title="Agregar una columna"><i class="icon-s" data-icon="plus"></i></button></th><th class="r fix-r">Total</th></tr></thead><tbody>' +
      rows.map(function (x) {
        return '<tr data-go="month" data-m="' + x.id + '" class="' + (x.cur ? "is-cur" : "") + '"><td class="fix-l"><span class="t-row">' + x.name + "</span>" + (x.cur ? '<br><span class="quieter">en curso</span>' : "") + "</td>" +
          cols.map(function (k) { return cell(x, k); }).join("") + "<td></td>" +
          '<td class="r fix-r"><span class="t-row num">' + Mock.money(x.t) + "</span><br>" + delta(x.t, x.prev && x.prev.t) + "</td></tr>";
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
    moved = function () { Mock.$("#months").innerHTML = monthsTable(); if (window.paintIcons) window.paintIcons(Mock.$("#months")); };
    chart(); top(); refresh();
    if (window.paintIcons) window.paintIcons(document);
    Mock.$("#months").addEventListener("click", function (e) {
      var h = e.target.closest("[data-col]"); if (h) { e.stopPropagation(); colMenu(h); return; }
      if (e.target.closest("#add-col")) { e.stopPropagation(); addCol(); }
    }, true);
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
