/* I progetti della cartella "work". E' l'unico file da toccare per aggiungerne
   o cambiarne uno: home, indice e pagina di dettaglio leggono tutti da qui.

   Ogni progetto:
     slug        indirizzo: progetto.html?p=<slug>
     titolo      nome mostrato
     tipo        seconda colonna della didascalia in home (desktop)
     categoria   terza colonna della didascalia in home (desktop)
     anno        ultima colonna della didascalia, e cella ANNO nella pagina
     descrizione due-tre righe; puo' contenere <a href="...">link</a>
     tag         lista
     link        [{ etichetta, href }] — se vuota, la colonna LINK sparisce
     cover       la foto del tile in home e la prima della pagina. E' 16:15
                 (1600x1500), non 4:3: nel tile la copertina e' alta il 125%
                 per il parallax, e solo cosi' riempie la larghezza senza
                 tagli ai lati. Si vede la fascia centrale (l'80% dell'altezza).
     apertura    facoltativa: prima vista della pagina al posto della cover,
                 quando il 4:3 della cover taglierebbe qualcosa
     anteprima   video 4:3 per il pannello in home e per l'indice
     media       le viste della pagina progetto, ognuna nella sua forma: il
                 riquadro prende le proporzioni del file. Le foto hanno
                 "margine" (0.06 = 3% sopra e 3% sotto) per il parallax: e' bordo
                 aggiunto, non contenuto. "mezza: true" su due viste di fila le
                 affianca da 810px in su. La prima compare accanto al tile (desktop) o sopra
                 (mobile) quando e' al centro. "etichetta" e' la didascalia
                 sotto l'immagine nella pagina, da 810px in su.
                 Al posto di una foto si puo' mettere un video:
                 { video: "…mp4", poster: "…jpg", w, h, alt }

   Foto e video vengono dalle pagine piu' belle di ciascun sito, non solo
   dalla homepage. Ogni ritaglio parte dal riquadro di un elemento vero (una
   scheda, una tabella, il footer) piu' un po' d'aria, quindi nessuna scritta
   e' tagliata a meta'. Foto larghe 2000 (1300 le mezze), video 1600 H.264
   muti con poster jpg. Rifacendo una foto con lo stesso nome non
   serve cambiarlo: la build aggiunge al percorso l'impronta del file. Le descrizioni vengono dai siti stessi:
   da rivedere con parole tue. */

window.WORK = {
  nome: "ANDRE",
  about:
    "Testo segnaposto. Due o tre frasi su chi sei, che lavori fai e per chi. " +
    "Qui va il tono del sito, non un curriculum.",
  contatti: [
    { etichetta: "INSTAGRAM", href: "https://instagram.com/andrelndo" },
    { etichetta: "EMAIL", href: "mailto:lando.andrea04@gmail.com" },
  ],

  // ordine della colonna in home: l'intro si ferma sul primo. L'indice e
  // "prossimo progetto" seguono invece l'ordine di "progetti" qui sotto.
  ordineHome: ["vibrolux", "fase", "estetica-skincare"],

  progetti: [
    {
      slug: "estetica-skincare",
      titolo: "Estetica Skincare",
      tipo: "Sito web",
      categoria: "Beauty",
      anno: "2026",
      descrizione:
        "Il sito di un centro estetico a San Giuseppe di Cassola, aperto dal 1990: trattamenti viso e corpo, tecnologie, e prenotazione su WhatsApp o al telefono.",
      tag: ["Sito web", "Beauty", "Centro estetico"],
      link: [{ etichetta: "VISITA", href: "https://esteticaskincare.it/" }],
      anteprima: { video: "assets/photos/estetica-skincare/anteprima.mp4", poster: "assets/photos/estetica-skincare/anteprima.jpg", w: 1280, h: 960 },
      cover: { src: "assets/photos/estetica-skincare/cover.jpg", w: 1600, h: 1500, margine: 0.25, alt: "Homepage di Estetica Skincare: il nome in grande su una crema avorio, sotto l'elenco dei trattamenti" },
      apertura: { video: "assets/photos/estetica-skincare/apertura.mp4", poster: "assets/photos/estetica-skincare/apertura.jpg", w: 1600, h: 678, alt: "Homepage di Estetica Skincare: il nome in grande sulla crema in movimento" },
      media: [
        { video: "assets/photos/estetica-skincare/trattamenti.mp4", poster: "assets/photos/estetica-skincare/trattamenti.jpg", w: 1600, h: 750, etichetta: "TRATTAMENTI", alt: "I trattamenti divisi per categoria: viso, corpo, massaggi" },
        { src: "assets/photos/estetica-skincare/hydra-glow.jpg", w: 2000, h: 1698, margine: 0.06, etichetta: "SCHEDA TRATTAMENTO", alt: "La scheda del trattamento Hydra Glow: prezzo, descrizione e prodotti usati" },
        { src: "assets/photos/estetica-skincare/tecnologia.jpg", w: 2000, h: 897, margine: 0.06, etichetta: "TECNOLOGIA", alt: "Sezione Tecnologia: Starvac e pressoterapia Wave" },
        { src: "assets/photos/estetica-skincare/prodotti.jpg", w: 2000, h: 1283, margine: 0.06, etichetta: "PRODOTTI", alt: "Sezione Prodotti: le linee e i flaconi di Skin Regimen" },
        { video: "assets/photos/estetica-skincare/footer.mp4", poster: "assets/photos/estetica-skincare/footer.jpg", w: 1600, h: 416, etichetta: "FOOTER", alt: "Il footer: il nome in grande sopra la crema in movimento" },
      ],
    },
    {
      slug: "fase",
      titolo: "Fase",
      tipo: "Sito web",
      categoria: "Industria",
      anno: "2026",
      descrizione:
        "Il sito di Fase Mechanical Engineering: centrifughe, impianti e trituratori per il truciolo metallico, con una pagina per ogni prodotto.",
      tag: ["Sito web", "Industria", "Catalogo"],
      link: [{ etichetta: "VISITA", href: "https://fasemec.com/" }],
      anteprima: { video: "assets/photos/fase/anteprima.mp4", poster: "assets/photos/fase/anteprima.jpg", w: 1280, h: 960 },
      cover: { src: "assets/photos/fase/cover.jpg", w: 1600, h: 1500, margine: 0.25, alt: "Homepage di Fase: una centrifuga in primo piano e il titolo Truciolo asciutto, fluido in circolo" },
      media: [
        { video: "assets/photos/fase/metodo.mp4", poster: "assets/photos/fase/metodo.jpg", w: 1600, h: 900, etichetta: "AZIENDA", alt: "Pagina Azienda: i tre passaggi del metodo, 01, 02, 03" },
        { src: "assets/photos/fase/scheda-fd.jpg", w: 2000, h: 1598, margine: 0.06, etichetta: "SCHEDA MACCHINA", alt: "La pagina della centrifuga Serie FD: titolo e carosello di foto" },
        { video: "assets/photos/fase/taglie.mp4", poster: "assets/photos/fase/taglie.jpg", w: 1600, h: 646, etichetta: "SCHEDA MACCHINA", alt: "La tabella delle taglie: passando su una riga compare la foto della macchina" },
        { src: "assets/photos/fase/triturazione.jpg", w: 1296, h: 1280, margine: 0.06, mezza: true, etichetta: "APPLICAZIONI", alt: "Triturazione di trucioli lunghi e matasse" },
        { src: "assets/photos/fase/linea.jpg", w: 1296, h: 1280, margine: 0.06, mezza: true, etichetta: "APPLICAZIONI", alt: "Trattamento in linea: un impianto automatico completo" },
        { src: "assets/photos/fase/applicazioni.jpg", w: 2000, h: 1549, margine: 0.06, etichetta: "APPLICAZIONI", alt: "Dal truciolo bagnato al truciolo asciutto: una punta al lavoro sotto il getto di lubrorefrigerante" },
        { src: "assets/photos/fase/numeri.jpg", w: 2000, h: 1457, margine: 0.06, etichetta: "HOMEPAGE", alt: "I quattro riquadri con i numeri di Fase e la mappa dell'Italia" },
        { src: "assets/photos/fase/footer.jpg", w: 2000, h: 1142, margine: 0.06, etichetta: "FOOTER", alt: "Il footer rosso con l'indice del sito e il logo Fase" },
      ],
    },
    {
      slug: "vibrolux",
      titolo: "Vibrolux",
      tipo: "Sito web",
      categoria: "Industria",
      anno: "2026",
      descrizione:
        "Il sito di Vibrolux, trattamenti superficiali dei metalli a Sant'Ambrogio di Torino: le lavorazioni, lo stabilimento e il percorso dal pezzo grezzo al controllo finale.",
      tag: ["Sito web", "Industria", "Next.js"],
      link: [{ etichetta: "VISITA", href: "https://acci4i0.github.io/vibrolux/" }],
      anteprima: { video: "assets/photos/vibrolux/anteprima.mp4", poster: "assets/photos/vibrolux/anteprima.jpg", w: 1280, h: 960 },
      cover: { src: "assets/photos/vibrolux/cover.jpg", w: 1600, h: 1500, margine: 0.25, alt: "Homepage di Vibrolux: piastre su un nastro trasportatore e il titolo La finitura che si misura" },
      media: [
        { video: "assets/photos/vibrolux/lavorazioni-menu.mp4", poster: "assets/photos/vibrolux/lavorazioni-menu.jpg", w: 1600, h: 930, etichetta: "HOMEPAGE", alt: "L'elenco delle lavorazioni: aprendo una voce cambia la foto" },
        { src: "assets/photos/vibrolux/tribofinitura.jpg", w: 1400, h: 927, margine: 0.06, mezza: true, etichetta: "TRIBOFINITURA", alt: "Apertura della pagina Tribofinitura isotropica: le vasche del reparto" },
        { src: "assets/photos/vibrolux/sabbiatura.jpg", w: 1400, h: 927, margine: 0.06, mezza: true, etichetta: "SABBIATURA", alt: "Apertura della pagina Sabbiatura: le macchine del reparto" },
        { src: "assets/photos/vibrolux/lavorazioni.jpg", w: 2000, h: 1418, margine: 0.06, etichetta: "LAVORAZIONI", alt: "Le sei lavorazioni in una griglia di foto" },
        { video: "assets/photos/vibrolux/prima-dopo.mp4", poster: "assets/photos/vibrolux/prima-dopo.jpg", w: 1600, h: 808, etichetta: "HOMEPAGE", alt: "Il confronto prima e dopo la tribofinitura isotropica" },
        { src: "assets/photos/vibrolux/sede.jpg", w: 2000, h: 1169, margine: 0.06, etichetta: "CONTATTI", alt: "Lo stabilimento di Sant'Ambrogio dall'alto, con la mappa e i numeri della sede" },
        { video: "assets/photos/vibrolux/footer.mp4", poster: "assets/photos/vibrolux/footer.jpg", w: 1600, h: 800, etichetta: "FOOTER", alt: "Il footer scuro con l'indice del sito e il logo Vibrolux" },
      ],
    },
  ],
};
