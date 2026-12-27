/* Menu a tendina (APP, Le nostre chicche): apertura e chiusura controllate.
   Si chiudono quando si scorre la pagina, si tocca o si clicca fuori, o con Esc.
   Lo scorrimento DENTRO il pannello non lo chiude. (Richiesta Gianluca 27/12/2026) */
(function () {
  function chiudiTutte() {
    document.querySelectorAll('.nav-dropdown.aperto').forEach(function (d) { d.classList.remove('aperto'); });
  }
  document.querySelectorAll('.nav-dropdown').forEach(function (d) {
    var t = d.querySelector('.dropdown-toggle');
    if (!t) return;
    t.addEventListener('click', function (e) {
      e.preventDefault();
      var eraAperto = d.classList.contains('aperto');
      chiudiTutte();
      if (!eraAperto) d.classList.add('aperto');
    });
  });
  window.addEventListener('scroll', chiudiTutte, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (!e.target.closest || !e.target.closest('.dropdown-panel')) chiudiTutte();
  }, { passive: true });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.nav-dropdown')) chiudiTutte();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') chiudiTutte(); });
})();
