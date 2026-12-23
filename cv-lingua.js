/* Il CV in italiano o in inglese. L'italiano e' il testo della pagina; l'inglese
   sta accanto, nell'attributo data-en di ogni elemento. Qui si scambia sul
   posto, senza ricaricare: una ricarica farebbe ripartire l'intro azzurra. */
(function () {
  "use strict";
  var testi = [].map.call(document.querySelectorAll("#cv [data-en]"), function (el) {
    return { el: el, it: el.innerHTML, en: el.getAttribute("data-en") };
  });
  function scrivi() {
    testi.forEach(function (t) { t.el.innerHTML = Lingua.t(t.it, t.en); });
    // il resto della scrivania resta in italiano: la lingua vale per il CV
    document.documentElement.lang = "it";
    document.getElementById("cv").lang = Lingua.attuale;
  }
  document.getElementById("cv-lingua").innerHTML = Lingua.selettore();
  Lingua.alCambio = scrivi;
  scrivi();
})();
