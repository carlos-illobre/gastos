/* Inicio: CU-07 la grilla (una fila por mes, una columna por cuenta), CU-02 sus columnas
   y CU-08 el panel de indicadores (colapsable en la computadora). */
window.HomeGrid = (function () {
  var last = {};

  function cell(x, k, bills) {
    var v = x.v[k], info = ACC[k] && ACC[k].info;
    if (x.cur && !info) {
      var b = bills.filter(function (y) { return y.n === k && !y.prev; })[0];
      if (b && !b.amt) return '<td class="c none" title="Esperando la factura">…</td>';
      if (b && !b.paid) return '<td class="c num is-pend" title="Todavía sin pagar">' + Mock.thousands(b.amt) + "</td>";
    }
    if (!v) return '<td class="c none">—</td>';
    return '<td class="c num' + (k === x.top ? " is-top" : "") + (info ? " is-info" : "") + '">' + Mock.thousands(Math.round(v)) + "</td>";
  }
  function head(k) {
    var info = ACC[k] && ACC[k].info;
    return '<th class="r' + (info ? " is-info" : "") + '"><button class="col-h" data-col="' + Mock.esc(k) + '"' + (info ? ' title="Informativa: no suma al total, ya está en los resúmenes de las tarjetas"' : "") + ">" +
      (info ? Mock.icon("info", "icon-s") : "") + Mock.esc(k) + Mock.icon("chevron-down", "icon-s") + "</button></th>";
  }
  function table(months, bills, cols, hidden) {
    var shown = cols.filter(function (k) { return hidden.indexOf(k) < 0; });
    return '<table class="table grid"><thead><tr><th class="fix-l">Mes</th>' + shown.map(head).join("") +
      '<th class="add-c"><button class="btn btn-soft btn-icon sm" id="add-col" aria-label="Agregar una cuenta" title="Agregar una cuenta"><i class="icon-s" data-icon="plus"></i></button></th><th class="r fix-r">Total pagado</th></tr></thead><tbody>' +
      months.slice().reverse().map(function (x) {
        return '<tr data-go="month" data-m="' + x.id + '" class="' + (x.cur ? "is-cur" : "") + '"><td class="fix-l"><span class="t-row">' + x.name + '</span> <span class="quieter">' + (x.cur ? "en curso" : x.y) + "</span></td>" +
          shown.map(function (k) { return cell(x, k, bills); }).join("") + "<td></td>" +
          '<td class="r fix-r"><span class="t-row num">' + Mock.money(x.t) + "</span> " + (x.prev && !x.cur ? G.delta(x.t, x.prev.t) : x.cur ? '<span class="quieter">a la fecha</span>' : "") + "</td></tr>";
      }).join("") + "</tbody></table>";
  }

  function side(months, range) {
    var xs = months.slice(-range), max = Math.max.apply(null, xs.map(function (x) { return x.t; }));
    Mock.$("#chart").innerHTML = '<div class="fb-bars">' + xs.map(function (x, i) {
      return '<div class="col' + (x.cur ? " is-today" : "") + '" data-go="month" data-m="' + x.id + '" title="' + x.name + " " + x.y + ": " + Mock.money(x.t) + '"><span class="amt num">' + Math.round(x.t / 1000) + '</span><span class="bar" style="height:' + Math.round(x.t / max * 100) + "%;animation-delay:" + i * 40 + 'ms"></span><span class="lbl">' + x.m + "</span></div>";
    }).join("") + "</div>";
    var full = xs.filter(function (x) { return !x.cur; });
    Mock.$("#avg").textContent = Mock.money(full.reduce(function (a, x) { return a + x.t; }, 0) / (full.length || 1));
    var tot = {};
    xs.forEach(function (x) { Object.keys(x.v).forEach(function (k) { if (!ACC[k].info) tot[k] = (tot[k] || 0) + x.v[k]; }); });
    var keys = Object.keys(tot).sort(function (a, b) { return tot[b] - tot[a]; }).slice(0, 5), all = Object.keys(tot).reduce(function (a, k) { return a + tot[k]; }, 0);
    Mock.$("#top").innerHTML = keys.map(function (k) {
      return '<div class="bar-item"><div class="row"><span class="t-row">' + k + '</span><span class="row" style="gap:8px"><span class="quieter">' + Math.round(tot[k] / all * 100) + ' %</span><span class="t-row num">' + Mock.money(tot[k]) + '</span></span></div><div class="bar"><b style="width:' + Math.round(tot[k] / tot[keys[0]] * 100) + '%"></b></div></div>';
    }).join("");
    var cur = months[months.length - 1], prev = cur.prev;
    Mock.$("#vs").innerHTML = "Junio contra mayo " + G.delta(prev.t, prev.prev.t);
  }

  function draw(months, bills, cols, hidden, range) {
    last = { months: months, bills: bills, range: range };
    var wrap = Mock.$("#months"), sl = wrap.scrollLeft;
    wrap.innerHTML = table(months, bills, cols, hidden);
    wrap.scrollLeft = sl;
    side(months, range);
    var hb = Mock.$("#hidden-cols"); hb.hidden = !hidden.length; Mock.$(".n", hb).textContent = hidden.length;
    if (window.paintIcons) window.paintIcons(document);
  }

  /* ---- Las columnas: editar, renombrar, mover, ocultar y mostrar (RF-HI-02, RF-HI-03) ---- */
  function colMenu(btn) {
    var S = HomeState, k = btn.dataset.col, cols = S.cols, i = cols.indexOf(k), info = ACC[k].info;
    Mock.menu(btn, [
      !info && { icon: "pencil", label: "Editar la cuenta", sub: "Asunto del correo, día de búsqueda y medio de pago", onClick: function () { S.edit(k); } },
      { icon: "arrow-left", label: "Mover a la izquierda", disabled: i === 0, onClick: function () { cols.splice(i - 1, 0, cols.splice(i, 1)[0]); S.refresh(true); } },
      { icon: "arrow-right", label: "Mover a la derecha", disabled: i === cols.length - 1, onClick: function () { cols.splice(i + 1, 0, cols.splice(i, 1)[0]); S.refresh(true); } },
      "sep",
      { icon: "eye-off", label: "Ocultar la columna", sub: "Sus datos siguen en tu Google Sheet; la podés volver a mostrar", onClick: function () {
        S.hidden.push(k); S.refresh(true);
        Mock.toast("Se ocultó «" + Mock.esc(k) + "»", { undo: function () { S.hidden.splice(S.hidden.indexOf(k), 1); S.refresh(true); } });
      } }
    ]);
  }
  function hiddenMenu(btn) {
    var S = HomeState;
    Mock.menu(btn, S.hidden.map(function (k) {
      return { icon: "eye", label: "Mostrar «" + k + "»", onClick: function () { S.hidden.splice(S.hidden.indexOf(k), 1); S.refresh(true); Mock.toast("Se volvió a mostrar «" + Mock.esc(k) + "»", { ok: true }); } };
    }));
  }
  function addAccount() {
    var d = (Mock.phone ? Mock.sheet : Mock.dialog)({ title: "Agregar una cuenta", subtitle: "Una columna nueva y su tarjeta en el tablero, desde este mes", icon: "plus",
      body: '<div class="stack"><div class="field"><label>Nombre</label><input class="input" id="a-name" placeholder="Por ejemplo, Gimnasio"></div>' +
        '<div class="field"><label>Asunto del correo de la factura</label><input class="input" placeholder="Por ejemplo, Tu cuota del mes"></div>' +
        '<div class="g2 keep"><div class="field"><label>Buscar la factura desde el día</label><input class="input num" placeholder="1"></div><div class="field"><label>Medio de pago recomendado</label><input class="input" placeholder="Opcional"></div></div></div>',
      foot: '<button class="btn btn-plain" data-close>Volver</button><span class="spacer"></span><button class="btn btn-primary" id="a-ok">Agregar</button>' });
    var inp = Mock.$("#a-name", d.el); setTimeout(function () { inp.focus(); }, 50);
    Mock.$("#a-ok", d.el).addEventListener("click", function () {
      var v = inp.value.trim(); if (!v) { inp.classList.add("is-invalid"); return; }
      d.close("ok"); HomeState.addAccount(v);
      var w = Mock.$("#months"); w.scrollLeft = w.scrollWidth;
      Mock.toast("Se agregó «" + Mock.esc(v) + "»: su tarjeta ya está en Pendientes", { ok: true });
    });
  }

  /* ---- El panel de indicadores, colapsable (RF-IN-05) ---- */
  function setFold(on) {
    document.querySelector(".home").classList.toggle("is-folded", on);
    try { localStorage.setItem("gm-side-folded", on ? "1" : ""); } catch (e) {}
  }

  function wire() {
    Mock.$("#months").addEventListener("click", function (e) {
      var h = e.target.closest("[data-col]"); if (h) { e.stopPropagation(); colMenu(h); return; }
      if (e.target.closest("#add-col")) { e.stopPropagation(); addAccount(); }
    }, true);
    Mock.$("#hidden-cols").addEventListener("click", function () { hiddenMenu(this); });
    Mock.$("#range").addEventListener("click", function (e) { var b = e.target.closest("[data-r]"); if (b) HomeState.setRange(+b.dataset.r); });
    Mock.$$("[data-fold]").forEach(function (b) { b.addEventListener("click", function () { setFold(b.dataset.fold === "1"); }); });
    var f = false; try { f = localStorage.getItem("gm-side-folded") === "1"; } catch (e) {}
    if (Mock.param("side") === "folded") f = true;
    if (!Mock.phone) setFold(f);
    document.addEventListener("click", function (e) { var r = e.target.closest("[data-m]"); if (r) try { sessionStorage.setItem("gm-month", r.dataset.m); } catch (x) {} }, true);
  }

  return { draw: draw, wire: wire };
})();
