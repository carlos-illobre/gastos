/* Configuración: el nombre de la Google Sheet que usa la aplicación (RF-DA-05). */
(function () {
  var KNOWN = ["Gastos", "Gastos 2025"];   /* planillas que creó la aplicación en el Drive de la cuenta */
  var cur = "Gastos"; try { cur = localStorage.getItem("gm-sheet") || "Gastos"; } catch (e) {}
  function use(n, isNew) {
    cur = n; try { localStorage.setItem("gm-sheet", n); } catch (e) {}
    Mock.$("#now").textContent = n;
    Mock.toast(isNew ? "Se creó la planilla «" + n + "» en tu Drive y ahora se usa esa" : "Ahora se usa la planilla «" + n + "»", { ok: true });
  }
  Mock.ready(function () {
    var inp = Mock.$("#sheet-name"); inp.value = cur; Mock.$("#now").textContent = cur;
    Mock.$("#known").innerHTML = KNOWN.map(function (n) { return '<button class="chip" data-pick="' + n + '">' + Mock.icon("file-spreadsheet", "icon-s") + n + "</button>"; }).join("");
    Mock.$$("[data-pick]").forEach(function (b) { b.addEventListener("click", function () { inp.value = b.dataset.pick; inp.focus(); }); });
    Mock.$("#save").addEventListener("click", function () {
      var n = inp.value.trim();
      if (!n) { Mock.toast("Poné el nombre de la planilla", { icon: "circle-alert" }); inp.focus(); return; }
      if (n === cur) { Mock.toast("Ya se usa «" + n + "»", { icon: "info" }); return; }
      if (KNOWN.indexOf(n) >= 0) { use(n, false); return; }
      var d = (Mock.phone ? Mock.sheet : Mock.dialog)({ title: "¿Crear «" + Mock.esc(n) + "»?", icon: "file-spreadsheet", body:
        "<p>En tu Drive no hay ninguna planilla «" + Mock.esc(n) + "» creada por Gastos. Se crea una nueva, vacía, con las mismas cuentas. La planilla «" + Mock.esc(cur) + "» queda como está.</p>",
        foot: '<button class="btn btn-plain" data-close>Volver</button><span class="spacer"></span><button class="btn btn-primary" id="c-ok">Crear y usar</button>' });
      Mock.$("#c-ok", d.el).addEventListener("click", function () { d.close("ok"); KNOWN.push(n); use(n, true); });
    });
  });
})();
