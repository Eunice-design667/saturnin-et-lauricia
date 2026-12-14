/* =========================================================
   Saturnin & Lauricia — réglages faciles à modifier
   ========================================================= */
const CONFIG = {
  // Début de la célébration : 19 décembre 2026 à 9h00, heure de Ouagadougou (GMT)
  dateMariage: "2026-12-19T09:00:00Z",

  // Coordonnées GPS des lieux. Laissez null tant que la position n'est pas connue :
  // le site affiche alors « Plan disponible prochainement ».
  lieux: {
    eglise:    { lat: 12.3340515, lng: -1.480503 },   // Paroisse Saint François d'Assise, Karpala
    reception: { lat: 12.3974875, lng: -1.5278281 }   // Jardin la Belle Verdure, Tanghin barrage
  }
};

/* ========================================================= */

(function () {
  const body = document.body;
  const chargement = document.getElementById("chargement");
  const enveloppe = document.getElementById("enveloppe");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Écran de chargement puis enveloppe ---------- */
  const dejaOuverte = sessionStorage.getItem("invitation-ouverte") === "1";
  body.classList.add("verrou");
  if (dejaOuverte) { enveloppe.classList.add("finie"); }

  let pret = false;
  function finirChargement() {
    if (pret) return;
    pret = true;
    chargement.classList.add("cache");
    if (dejaOuverte) body.classList.remove("verrou");
  }
  const polices = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.all([polices, new Promise(r => setTimeout(r, 700))]).then(finirChargement);
  setTimeout(finirChargement, 3000); // sécurité sur réseau lent

  function ouvrir() {
    enveloppe.classList.add("ouverte");
    sessionStorage.setItem("invitation-ouverte", "1");
    setTimeout(() => {
      enveloppe.classList.add("finie");
      body.classList.remove("verrou");
    }, reduit ? 50 : 1300);
  }
  document.getElementById("ouvrir").addEventListener("click", ouvrir);

  /* ---------- Compte à rebours ---------- */
  const cible = new Date(CONFIG.dateMariage).getTime();
  const champs = {};
  document.querySelectorAll("#rebours [data-u]").forEach(el => { champs[el.dataset.u] = el; });
  const deux = n => String(n).padStart(2, "0");
  function tic() {
    const reste = cible - Date.now();
    if (reste <= 0) {
      document.getElementById("rebours").hidden = true;
      document.getElementById("rebours-fin").hidden = false;
      return false;
    }
    const s = Math.floor(reste / 1000);
    champs.j.textContent = Math.floor(s / 86400);
    champs.h.textContent = deux(Math.floor(s / 3600) % 24);
    champs.m.textContent = deux(Math.floor(s / 60) % 60);
    champs.s.textContent = deux(s % 60);
    return true;
  }
  if (tic()) { const t = setInterval(() => { if (!tic()) clearInterval(t); }, 1000); }

  /* ---------- Cartes et itinéraires ---------- */
  const icItineraire = '<svg viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8z"/></svg>';
  document.querySelectorAll("[data-lieu]").forEach(article => {
    const lieu = CONFIG.lieux[article.dataset.lieu];
    const carte = article.querySelector(".lieu__carte");
    const actions = article.querySelector(".lieu__actions");
    if (!lieu || lieu.lat == null || lieu.lng == null) {
      carte.innerHTML = '<p class="lieu__bientot">Plan disponible prochainement</p>';
      return;
    }
    const pos = lieu.lat + "," + lieu.lng;
    const nom = article.querySelector(".lieu__nom").textContent;
    carte.innerHTML =
      '<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Carte : ' + nom + '"' +
      ' src="https://maps.google.com/maps?q=' + pos + '&z=16&hl=fr&output=embed"></iframe>';
    actions.innerHTML =
      '<a class="bouton" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + pos + '">' +
      icItineraire + 'Itinéraire</a>';
  });

  /* ---------- Galerie : agrandir une photo ---------- */
  const visionneuse = document.getElementById("visionneuse");
  if (visionneuse && visionneuse.showModal) {
    const grande = visionneuse.querySelector("img");
    document.querySelectorAll(".galerie__item").forEach(lien => {
      lien.addEventListener("click", e => {
        e.preventDefault();
        grande.src = lien.href;
        grande.alt = lien.querySelector("img").alt;
        visionneuse.showModal();
      });
    });
    visionneuse.addEventListener("click", () => visionneuse.close());
  }

  /* ---------- Apparition au défilement ---------- */
  const blocs = document.querySelectorAll(".revele");
  if ("IntersectionObserver" in window && !reduit) {
    const obs = new IntersectionObserver(entrees => {
      entrees.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    blocs.forEach(b => obs.observe(b));
  } else {
    blocs.forEach(b => b.classList.add("visible"));
  }
})();
