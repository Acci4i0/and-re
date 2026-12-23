/* Lingua del sito: italiano o inglese.

   Una scelta sola, ricordata nel browser e condivisa da cruciverba (info/),
   work/ e CV della home: chi mette EN in una pagina trova EN anche nelle altre.
   Senza scelta si parte in italiano.

   Va caricato PRIMA degli altri script della pagina. Offre:
     Lingua.attuale        "it" | "en"
     Lingua.t(it, en)      il testo nella lingua attuale
     Lingua.traduci(dati)  nei dati, ogni campo "xxx_en" prende il posto di "xxx"
     Lingua.selettore()    l'HTML del comando IT / EN
     Lingua.alCambio       funzione da chiamare al cambio; se manca, la pagina
                           si ricarica nella lingua nuova */

(function () {
  "use strict";

  var CHIAVE = "andre-lingua";
  var CAMBIO = "andre-lingua-cambio";

  function salvata() {
    try { return localStorage.getItem(CHIAVE) === "en" ? "en" : "it"; } catch (_) { return Lingua.attuale || "it"; }
  }

  var Lingua = window.Lingua = {
    attuale: "it",
    alCambio: null,

    t: function (it, en) { return Lingua.attuale === "en" ? en : it; },

    traduci: function (dati) {
      if (Lingua.attuale !== "en" || !dati || typeof dati !== "object") return dati;
      Object.keys(dati).forEach(function (k) {
        if (/_en$/.test(k)) dati[k.slice(0, -3)] = dati[k];
        else Lingua.traduci(dati[k]);
      });
      return dati;
    },

    selettore: function () {
      function voce(l, nome) {
        return '<button type="button" data-lingua="' + l + '" lang="' + l + '" aria-label="' + nome + '" aria-pressed="' + (l === Lingua.attuale) + '">' + l.toUpperCase() + "</button>";
      }
      return '<span class="lingua" role="group" aria-label="Lingua / Language">' + voce("it", "Italiano") + "<i>/</i>" + voce("en", "English") + "</span>";
    }
  };

  function applica(l) {
    Lingua.attuale = l;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-lingua]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lingua") === l));
    });
  }

  function cambia(l) {
    if (l === Lingua.attuale) return;
    if (Lingua.alCambio) { applica(l); Lingua.alCambio(l); return; }
    // work/ lo legge per non rifare l'intro: non e' una ricarica dell'utente
    try { sessionStorage.setItem(CAMBIO, "1"); } catch (_) {}
    location.reload();
  }

  applica(salvata());

  // Le due sigle sono piccole: un tocco nell'area attorno passa all'altra lingua.
  document.addEventListener("click", function (e) {
    var gruppo = e.target.closest && e.target.closest(".lingua");
    if (!gruppo) return;
    var b = e.target.closest("[data-lingua]");
    var l = b ? b.getAttribute("data-lingua") : (Lingua.attuale === "it" ? "en" : "it");
    try { localStorage.setItem(CHIAVE, l); } catch (_) {}
    cambia(l);
  });

  // Tornando indietro il browser puo' ripescare la pagina com'era: se intanto
  // la lingua e' cambiata altrove, si riallinea.
  window.addEventListener("pageshow", function (e) { if (e.persisted) cambia(salvata()); });
})();
