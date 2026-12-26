/* ============================================================================
   GALLERIA LOCANDINE — manifest autonomo (sito principale)
   ----------------------------------------------------------------------------
   COME AGGIUNGERE UNA LOCANDINA (in futuro, senza toccare altro):
   1) Copia il file immagine (JPG leggero, max ~800px di larghezza)
      nella cartella  img/locandine/
   2) Aggiungi UNA riga all'elenco LOCANDINE qui sotto, con:
         { src: "img/locandine/nome-file.jpg", alt: "Testo descrittivo" },
   Fatto: la galleria in home la include da sola, in automatico.
   Per toglierne una, basta cancellare la sua riga dall'elenco.
   ============================================================================ */
window.LOCANDINE = [
  { src: 'img/locandine/sito-vetrina-99-codice.jpg', alt: 'Dietro ogni sito: ore e ore di codice — il tuo sito vetrina a 99 euro' },
  { src: 'img/locandine/buon-natale-2026.jpg',       alt: 'Locandina di auguri: Buon Natale 2026' },
  { src: 'img/locandine/sito-vetrina.jpg',           alt: 'Locandina Sito Vetrina: la tua attività online in una pagina' },
  { src: 'img/locandine/e-commerce.jpg',             alt: 'Locandina E-commerce: vendi online i tuoi prodotti' },
  { src: 'img/locandine/gestione-social.jpg',        alt: 'Locandina Gestione Social: pagine Facebook e Instagram curate per te' },
  { src: 'img/locandine/email-marketing.jpg',        alt: 'Locandina Email Marketing: newsletter e invii ai tuoi clienti' },
  { src: 'img/locandine/landing-page.jpg',           alt: 'Locandina Landing Page: una pagina che trasforma le visite in contatti' },
  { src: 'img/locandine/portfolio.jpg',              alt: 'Locandina Portfolio: mostra i tuoi lavori al meglio' },
  { src: 'img/locandine/sito-hotel-bb.jpg',          alt: 'Locandina Sito per Hotel e B&B: più prenotazioni dirette' },
  { src: 'img/locandine/sito-professionisti.jpg',    alt: 'Locandina Sito per Professionisti: studi e consulenti online' },
  { src: 'img/locandine/sito-ristorante.jpg',        alt: 'Locandina Sito per Ristoranti: menu e prenotazioni online' },
  { src: 'img/locandine/blog.jpg',                   alt: 'Locandina Blog: articoli che ti fanno trovare su Google' },
  { src: 'img/locandine/offerta-sito.jpg',           alt: 'Offerta Sito Web: il tuo sito vetrina a 99 euro una tantum' },
  { src: 'img/locandine/offerta-social.jpg',         alt: 'Offerta Gestione Social a 99 euro al mese' },
  { src: 'img/locandine/offerta-completo.jpg',       alt: 'Offerta Pacchetto Completo sito e social a 150 euro al mese' },
  { src: 'img/locandine/offerta-app-vetrina.jpg',    alt: 'Offerta App Vetrina per la tua attività' },
  { src: 'img/locandine/offerta-app-misura.jpg',     alt: 'Offerta App su Misura per la tua attività' },
  { src: 'img/locandine/app-fatture.jpg',            alt: 'Locandina App Fatture di Bisesi Gianluca' },
  { src: 'img/locandine/app-su-misura.jpg',          alt: 'Locandina App su Misura di Bisesi Gianluca' },
  { src: 'img/locandine/app-buste-paga.jpg',         alt: 'Locandina App Buste Paga di Bisesi Gianluca' },
  { src: 'img/locandine/app-centri-sportivi.jpg',    alt: 'Locandina App Centri Sportivi di Bisesi Gianluca' },
  { src: 'img/locandine/app-cv.jpg',                 alt: 'Locandina App Genera CV di Bisesi Gianluca' },
  { src: 'img/locandine/app-deliveroo.jpg',          alt: 'Locandina App Deliveroo di Bisesi Gianluca' },
  { src: 'img/locandine/app-diario-tratte.jpg',      alt: 'Locandina App Diario Tratte di Bisesi Gianluca' },
  { src: 'img/locandine/app-dieta.jpg',              alt: 'Locandina App Dieta di Bisesi Gianluca' },
  { src: 'img/locandine/app-risolvi.jpg',            alt: 'Locandina App Risolvi Algebra e Geometria di Bisesi Gianluca' },
  { src: 'img/locandine/satispay.jpg',               alt: 'Locandina Satispay: 5 euro di benvenuto per te' },
  { src: 'img/locandine/revolut.jpg',                alt: 'Locandina Revolut: unisciti a milioni di utenti' },
  { src: 'img/locandine/revolut-business.jpg',       alt: 'Locandina Revolut Business: il conto business semplice e veloce' },
   { src: 'img/locandine/prototipo-commercio.jpg', alt: 'Prototipo locandina Commercio', caption: 'Commercio' },
   { src: 'img/locandine/prototipo-bellezza.jpg', alt: 'Prototipo locandina Bellezza e benessere', caption: 'Bellezza e benessere' },
   { src: 'img/locandine/prototipo-salute.jpg', alt: 'Prototipo locandina Salute privata', caption: 'Salute privata' },
   { src: 'img/locandine/prototipo-casa-artigiani.jpg', alt: 'Prototipo locandina Casa e artigiani', caption: 'Casa e artigiani' },
   { src: 'img/locandine/prototipo-auto.jpg', alt: 'Prototipo locandina Auto', caption: 'Auto' },
   { src: 'img/locandine/prototipo-eventi.jpg', alt: 'Prototipo locandina Eventi', caption: 'Eventi' },
   { src: 'img/locandine/prototipo-immobiliare.jpg', alt: 'Prototipo locandina Immobiliare e professionisti', caption: 'Immobiliare e professionisti' },
   { src: 'img/locandine/prototipo-animali.jpg', alt: 'Prototipo locandina Animali', caption: 'Animali' },

];

/* --- Motore della galleria: costruisce la striscia a scorrimento continuo
       leggendo SOLO l'elenco qui sopra. Non serve modificare questo blocco. --- */
(function () {
  var striscia = document.getElementById('gl-striscia');
  if (!striscia || !window.LOCANDINE || !window.LOCANDINE.length) return;

  function creaItem(loc) {
    var a = document.createElement('a');
    a.className = 'gl-item';
    a.href = loc.src;
    a.setAttribute('aria-label', loc.alt);
    var img = document.createElement('img');
    img.src = loc.src;
    img.alt = loc.alt;
    img.loading = 'lazy';
    a.appendChild(img);
    return a;
  }

  // Svuota il fallback statico e costruisce la striscia: due copie dell'elenco
  // per un giro continuo senza salti.
  striscia.innerHTML = '';
  var copia;
  for (var giro = 0; giro < 2; giro++) {
    for (var i = 0; i < window.LOCANDINE.length; i++) {
      copia = creaItem(window.LOCANDINE[i]);
      if (giro === 1) copia.setAttribute('aria-hidden', 'true');
      striscia.appendChild(copia);
    }
  }
  // Durata proporzionale al numero di locandine (giro lento e regolare).
  striscia.style.animationDuration = (window.LOCANDINE.length * 4) + 's';
  striscia.parentElement.classList.add('gl-on');

  // Pausa al tocco (su telefono/tablet).
  var finestra = striscia.parentElement;
  finestra.addEventListener('touchstart', function () { striscia.style.animationPlayState = 'paused'; }, { passive: true });
  finestra.addEventListener('touchend', function () { striscia.style.animationPlayState = ''; }, { passive: true });

  // Lightbox: clic su una locandina -> si apre a tutto schermo.
  var box = document.createElement('div');
  box.className = 'gl-lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Locandina ingrandita');
  box.innerHTML = '<button class="gl-lb-x" type="button" aria-label="Chiudi">&times;</button><img alt="">';
  document.body.appendChild(box);
  var lbImg = box.querySelector('img');
  function chiudi() { box.classList.remove('gl-lb-open'); lbImg.src = ''; }
  box.addEventListener('click', chiudi);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudi(); });
  striscia.addEventListener('click', function (e) {
    var a = e.target.closest('a.gl-item');
    if (!a) return;
    e.preventDefault();
    lbImg.src = a.getAttribute('href');
    lbImg.alt = a.getAttribute('aria-label') || '';
    box.classList.add('gl-lb-open');
  });
})();
