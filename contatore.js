// Contatore visite giornaliero di Gianluca Bisesi.
// In fondo a ogni pagina mostra: visite di oggi e visite totali del sito.
// I conteggi stanno su Firestore (progetto «vetrina-occasioni», raccolta
// «visite», un documento per sito): incremento atomico lato server a ogni
// nuova sessione del visitatore (un conteggio per sessione, niente gonfiate
// a ogni ricarica). Se il conteggio non è leggibile, non mostra nulla.
(function () {
  var PROGETTO = "vetrina-occasioni";
  var BASE = "https://firestore.googleapis.com/v1/projects/" + PROGETTO + "/databases/(default)/documents";
  var host = location.hostname;
  var seg = location.pathname.split("/").filter(Boolean)[0] || "";
  var chiave = host;
  if (host === "vetrinaoccasioni.site" && seg && seg.indexOf(".") === -1) chiave = host + "_" + seg;
  chiave = chiave.replace(/[^a-zA-Z0-9_.-]/g, "_");
  var oggi = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" }).replace(/-/g, "");
  var campoOggi = "g" + oggi;
  var ieriData = new Date(Date.now() - 24 * 60 * 60 * 1000).toLocaleDateString("sv-SE", { timeZone: "Europe/Rome" }).replace(/-/g, "");
  var campoIeri = "g" + ieriData;

  var box = document.createElement("div");
  box.setAttribute("style", "margin:18px auto 8px;max-width:1100px;padding:10px 16px;background:#0a2547;color:#ffffff;border:2px solid #f2c94c;border-radius:999px;font-family:'Nunito',Arial,sans-serif;font-size:.95rem;font-weight:700;text-align:center;box-sizing:border-box");
  box.textContent = "👁️ Visite di oggi: … · Ieri: … · Storico totale: …";
  function monta() { document.body.appendChild(box); }
  if (document.body) monta(); else document.addEventListener("DOMContentLoaded", monta);

  function mostra(totale, oggiN, ieriN) {
    box.textContent = "👁️ Visite di oggi: " + oggiN + " · Ieri: " + ieriN + " · Storico totale: " + totale;
  }
  function leggi() {
    fetch(BASE + "/visite/" + encodeURIComponent(chiave))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.fields) { box.style.display = "none"; return; }
        var t = d.fields.totale ? parseInt(d.fields.totale.integerValue || "0", 10) : 0;
        var o = d.fields[campoOggi] ? parseInt(d.fields[campoOggi].integerValue || "0", 10) : 0;
        var i = d.fields[campoIeri] ? parseInt(d.fields[campoIeri].integerValue || "0", 10) : 0;
        mostra(t, o, i);
      })
      .catch(function () { box.style.display = "none"; });
  }
  var giaContata = false;
  try { giaContata = sessionStorage.getItem("gb-visita-" + chiave) === "1"; } catch (e) {}
  if (giaContata) { leggi(); return; }
  try { sessionStorage.setItem("gb-visita-" + chiave, "1"); } catch (e) {}
  var docPath = "projects/" + PROGETTO + "/databases/(default)/documents/visite/" + chiave;
  fetch(BASE + ":commit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ writes: [{ transform: { document: docPath, fieldTransforms: [
      { fieldPath: "totale", transform: { increment: { integerValue: "1" } } },
      { fieldPath: campoOggi, transform: { increment: { integerValue: "1" } } }
    ] } }] })
  }).then(function () { leggi(); }).catch(function () { leggi(); });
})();
