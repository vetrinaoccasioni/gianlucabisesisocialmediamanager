// Configurazione Firebase del progetto condiviso «Vetrina Occasioni»
// (vale per entrambi i siti GitHub di Gianluca Bisesi: un unico account per tutti e due).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAgtNsTrNMltF3u-H9BL0qVfq-imiVLGQo",
  authDomain: "vetrina-occasioni.firebaseapp.com",
  projectId: "vetrina-occasioni",
  storageBucket: "vetrina-occasioni.firebasestorage.app",
  messagingSenderId: "774451304597",
  appId: "1:774451304597:web:2bad390b8b7e7a95e2239c"
};


/* ===== EFFETTI VIVI (evx-) — aggiunti 30/12/2026 ===== */
/* ============================================================
   EFFETTI VIVI — motore JS condiviso (vanilla, difensivo).
   Aggiunto il 30/12/2026 ai tre siti principali.
   Non tocca moduli, download, auth o altri script esistenti.
   ============================================================ */
(function () {
  'use strict';
  var reduced = false;
  try { reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  /* ---------- Blob fluttuanti negli host marcati ---------- */
  function blobs() {
    if (reduced) return;
    var hosts = document.querySelectorAll('.evx-blob-host');
    for (var i = 0; i < hosts.length; i++) {
      var host = hosts[i];
      if (host.querySelector(':scope > .evx-blobs')) continue;
      var box = document.createElement('div');
      box.className = 'evx-blobs';
      box.setAttribute('aria-hidden', 'true');
      for (var j = 1; j <= 3; j++) {
        var b = document.createElement('span');
        b.className = 'evx-blob b' + j;
        box.appendChild(b);
      }
      host.insertBefore(box, host.firstChild);
    }
  }

  /* ---------- Comparsa allo scroll ---------- */
  var REV_SELECTORS = [
    '.offer-card', '.service-card', '.highlight-card',
    '.tp-card', '.tl-step', '.check-item', '.price-col',
    '.v27p-card', '.v27f-card', '.v27s-card', '.offer-col',
    '.gbt-card', '.gbp-tile', '.gb-real-card', '.gbc-real-card',
    '.gs-panel', '.gs-sogno', '.evx-vignette', '.evx-video-frame',
    '.tl-step', '.step-card', '.nl-band', '.promo-band',
    '.guida-articolo', '.cf-sezione', '.gb-cta', '.consiglio', '.guida-gallery', '.installa-app'
  ].join(',');
  var MANAGED = /(gs-rv|gbp-rev|gbc-rev|v27-rev|v27s-rev|v27p-rev|v27f-rev|evx-rev)/;

  function reveal() {
    var els;
    try { els = document.querySelectorAll(REV_SELECTORS); } catch (e) { return; }
    var list = [];
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (MANAGED.test(el.className || '')) continue;
      if (el.closest && el.closest('.evx-marquee')) continue;
      list.push(el);
    }
    if (!list.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      return; /* niente stati nascosti: tutto resta visibile */
    }
    var perParent = {};
    list.forEach(function (el) {
      el.classList.add('evx-rev');
      var p = el.parentNode;
      var idx = perParent[p ? (p.className || 'x') : 'x'] = (perParent[p ? (p.className || 'x') : 'x'] || 0) + 1;
      el.style.transitionDelay = Math.min((idx - 1) % 4, 3) * 90 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var t = en.target;
          t.classList.add('evx-in');
          io.unobserve(t);
          setTimeout(function () { t.style.transitionDelay = '0ms'; }, 1200);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    list.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Contatori animati (solo numeri veri, da attributo) ---------- */
  function counters() {
    var els = document.querySelectorAll('[data-evx-count]');
    if (!els.length) return;
    function run(el) {
      var target = parseFloat(el.getAttribute('data-evx-count'));
      if (isNaN(target)) return;
      var dec = parseInt(el.getAttribute('data-evx-dec') || '0', 10);
      if (reduced) { el.textContent = target.toFixed(dec); return; }
      var t0 = null, dur = 1300;
      function step(ts) {
        if (!t0) t0 = ts;
        var k = Math.min((ts - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - k, 3);
        el.textContent = (target * eased).toFixed(dec);
        if (k < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(dec);
      }
      requestAnimationFrame(step);
    }
    if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Linea dei passi che si disegna ---------- */
  function steps() {
    var wraps = document.querySelectorAll('.evx-steps');
    if (!wraps.length) return;
    wraps.forEach(function (w) {
      if (!w.querySelector(':scope > .evx-progress')) {
        var bar = document.createElement('div');
        bar.className = 'evx-progress';
        bar.setAttribute('aria-hidden', 'true');
        w.insertBefore(bar, w.firstChild);
      }
    });
    if (reduced) {
      wraps.forEach(function (w) {
        var b = w.querySelector(':scope > .evx-progress');
        if (b) b.style.transform = 'scaleX(1)';
        w.classList.add('evx-on');
      });
      return;
    }
    var ticking = false;
    function update() {
      ticking = false;
      var vh = window.innerHeight || 800;
      wraps.forEach(function (w) {
        var r = w.getBoundingClientRect();
        var bar = w.querySelector(':scope > .evx-progress');
        if (!bar) return;
        var p = (vh * 0.72 - r.top) / Math.max(r.height, 1);
        p = Math.max(0, Math.min(1, p));
        bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
        if (p > 0.12) w.classList.add('evx-on');
      });
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- Vignette: leggero parallax col mouse ---------- */
  function vignettes() {
    if (reduced) return;
    try {
      if (!window.matchMedia('(pointer: fine)').matches) return;
    } catch (e) { return; }
    document.querySelectorAll('.evx-vig-frame').forEach(function (frame) {
      frame.addEventListener('mousemove', function (ev) {
        var r = frame.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5;
        var y = (ev.clientY - r.top) / r.height - 0.5;
        frame.style.transform = 'perspective(900px) rotateY(' + (x * 5).toFixed(2) + 'deg) rotateX(' + (-y * 5).toFixed(2) + 'deg)';
      });
      frame.addEventListener('mouseleave', function () { frame.style.transform = ''; });
    });
  }

  /* ---------- Video: autoplay dolce quando visibile ---------- */
  function videos() {
    var vids = document.querySelectorAll('video[data-evx-video]');
    vids.forEach(function (v) {
      v.muted = true;
      v.setAttribute('playsinline', '');
      var tryPlay = function () {
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () {});
      };
      if (!('IntersectionObserver' in window)) { tryPlay(); return; }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) tryPlay();
          else if (!v.paused) v.pause();
        });
      }, { threshold: 0.25 });
      io.observe(v);
    });
  }

  function init() {
    blobs();
    reveal();
    counters();
    steps();
    vignettes();
    videos();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* Voce «Tutorial» nel menu (richiesta di Gianluca, 31/12/2026): inserita via script
   accanto a «Blog» in tutte le pagine che caricano questo file; rimanda alla
   sezione Tutorial dell'indice guide. */
(function () {
  function addVoceTutorial() {
    try {
      if (document.querySelector('a.nvc[href="guide.html#tutorial"]')) return;
      var blog = document.querySelector('a.nvc[href="blog.html"]');
      if (!blog || !blog.parentNode) return;
      if (!document.getElementById('nvc16-style')) {
        var st = document.createElement('style');
        st.id = 'nvc16-style';
        st.textContent = '.nvc16{color:#ba68c8;animation-delay:5.25s}';
        document.head.appendChild(st);
      }
      var a = document.createElement('a');
      a.className = 'nvc nvc16';
      a.href = 'guide.html#tutorial';
      a.textContent = 'Tutorial';
      blog.parentNode.insertBefore(a, blog.nextSibling);
    } catch (e) { /* la voce di menu non deve mai rompere la pagina */ }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addVoceTutorial);
  } else {
    addVoceTutorial();
  }
})();
