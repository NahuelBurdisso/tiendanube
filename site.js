// Sin dependencias. No lee la URL ni manda nada a ningún lado.
(function () {
  'use strict';

  // Palanca del ticket: + $ redondeo(352.000 × N / 100)
  var rango = document.getElementById('palanca');
  if (rango) {
    var pct = document.getElementById('palanca-pct');
    var out = document.getElementById('palanca-out');
    var fmt = function (n) { return '+ $ ' + Math.round(352000 * n / 100).toLocaleString('es-AR'); };
    var pintar = function () {
      pct.textContent = rango.value;
      out.textContent = fmt(+rango.value);
    };
    rango.addEventListener('input', pintar);
    pintar();
  }

  // Barra fija mobile: aparece cuando los botones del hero salieron por arriba
  // y se va cuando el cierre está a la vista (o ya pasó).
  var barra = document.getElementById('barra');
  var heroAcc = document.getElementById('hero-acciones');
  var cierre = document.getElementById('cierre');
  if (!barra || !heroAcc || !cierre || !('IntersectionObserver' in window)) return;

  var chico = window.matchMedia('(max-width: 699.98px)');
  var heroArriba = false, cierreCerca = false;

  var actualizar = function () {
    var ver = chico.matches && heroArriba && !cierreCerca;
    barra.hidden = !ver;
    document.body.classList.toggle('con-barra', ver);
  };

  new IntersectionObserver(function (e) {
    var x = e[e.length - 1];
    heroArriba = !x.isIntersecting && x.boundingClientRect.top < 0;
    actualizar();
  }).observe(heroAcc);

  new IntersectionObserver(function (e) {
    var x = e[e.length - 1];
    cierreCerca = x.isIntersecting || x.boundingClientRect.top < 0;
    actualizar();
  }).observe(cierre);

  if (chico.addEventListener) chico.addEventListener('change', actualizar);
})();
