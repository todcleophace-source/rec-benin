/* ============================================================
   ECC — Portail Recenseur : logique formulaire paroisse
   Cascade 6 niveaux via geo_ecc.js + GPS auto
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ── AUTH CHECK ─────────────────────────────────────────
  if (!AUTH.isRecenseur() && !AUTH.isAdmin()) {
    showToast('Accès refusé. Veuillez vous connecter.', 'error');
    setTimeout(() => { window.location.href = 'index.html'; }, 1200);
    return;
  }

  // Nom du recenseur
  const recName = localStorage.getItem('ecc_rec_name') || 'Recenseur';
  const nameEl = document.getElementById('rec-display-name');
  if (nameEl) nameEl.textContent = recName;

  // Déconnexion
  document.getElementById('btn-logout-rec')?.addEventListener('click', () => {
    AUTH.logout();
    window.location.href = 'index.html';
  });

  // ── STEPPER ────────────────────────────────────────────
  let currentStep = 1;

  function goToStep(n) {
    currentStep = n;
    document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
    document.getElementById(`step-${n}`)?.classList.add('active');
    document.querySelectorAll('.sbar-step').forEach(s => {
      const sn = parseInt(s.dataset.step);
      s.classList.toggle('active', sn === n);
      s.classList.toggle('done', sn < n);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.getElementById('btn-step1-next')?.addEventListener('click', () => {
    if (!validateStep1()) return;
    goToStep(2);
  });

  document.getElementById('btn-step2-back')?.addEventListener('click', () => goToStep(1));

  // ── VALIDATION ÉTAPE 1 ──────────────────────────────────
  function validateStep1() {
    const nom = document.getElementById('p-nom')?.value.trim();
    const prenom = document.getElementById('p-prenom')?.value.trim();
    const grade = document.getElementById('p-grade')?.value;
    const tel = document.getElementById('p-tel')?.value.trim();
    const paroisse = document.getElementById('p-paroisse-nom')?.value.trim();

    if (!nom) { showToast('Le nom est requis', 'error'); document.getElementById('p-nom').focus(); return false; }
    if (!prenom) { showToast('Le prénom est requis', 'error'); document.getElementById('p-prenom').focus(); return false; }
    if (!grade) { showToast('Veuillez sélectionner un grade', 'error'); return false; }
    if (!tel) { showToast('Le contact est requis', 'error'); document.getElementById('p-tel').focus(); return false; }
    if (!paroisse) { showToast('Le nom de la paroisse est requis', 'error'); document.getElementById('p-paroisse-nom').focus(); return false; }
    return true;
  }

  // ── GRADE CASCADANT ────────────────────────────────────
  window.onGradeCatChange = function() {
    const cat = document.getElementById('p-grade-cat')?.value;
    const gradeSelect = document.getElementById('p-grade');
    if (!gradeSelect) return;
    if (!cat) {
      gradeSelect.disabled = true;
      gradeSelect.innerHTML = '<option value="">— Sélectionnez d\'abord la catégorie —</option>';
      return;
    }
    buildGradeSelect(gradeSelect, cat);
    gradeSelect.disabled = false;
  };

  // ── DIOCÈSE / PAYS DROPDOWN ────────────────────────────
  const dioceseSelect = document.getElementById('p-diocese');
  if (dioceseSelect && window.buildPaysSelect) {
    buildPaysSelect(dioceseSelect, 'BJ');
  }

  // ── CASCADE GÉO 6 NIVEAUX (via geo_ecc.js) ────────────
  if (window.geoInitCascade) {
    geoInitCascade({
      regionSel: 'p-region',
      provinceSel: 'p-province',
      districtSel: 'p-district',
      zoneSel: 'p-zone',
      villageSel: 'p-quartier'
    });
  }

  // ── GPS AUTOMATIQUE ────────────────────────────────────
  document.getElementById('btn-geolocate')?.addEventListener('click', () => {
    const statusEl = document.getElementById('geo-status');
    const coordsEl = document.getElementById('geo-coords');
    const btn = document.getElementById('btn-geolocate');

    if (!navigator.geolocation) {
      statusEl.className = 'geo-status err';
      statusEl.innerHTML = '<i class="fas fa-times-circle"></i> La géolocalisation n\'est pas disponible sur cet appareil.';
      return;
    }

    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Localisation...';
    btn.disabled = true;
    statusEl.className = 'geo-status';
    statusEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Récupération de la position GPS...';

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude.toFixed(6);
        const lon = pos.coords.longitude.toFixed(6);

        // Remplir les champs latitude / longitude
        const latEl = document.getElementById('p-lat');
        const lonEl = document.getElementById('p-lon');
        if (latEl) latEl.value = lat;
        if (lonEl) lonEl.value = lon;

        // Afficher les coordonnées
        const geoLatEl = document.getElementById('geo-lat');
        const geoLonEl = document.getElementById('geo-lon');
        if (geoLatEl) geoLatEl.textContent = lat;
        if (geoLonEl) geoLonEl.textContent = lon;
        if (coordsEl) coordsEl.style.display = 'flex';

        statusEl.className = 'geo-status ok';
        statusEl.innerHTML = '<i class="fas fa-check-circle"></i> Position GPS obtenue avec succès !';

        // Reverse geocoding Nominatim (pour suggérer l'adresse)
        try {
          const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}&accept-language=fr`);
          const data = await r.json();
          const addr = data.address || {};
          const city = addr.city || addr.town || addr.village || '';
          const suburb = addr.suburb || addr.neighbourhood || addr.quarter || '';
          const road = addr.road || '';

          // Remplir l'adresse physique si vide
          const adresseEl = document.getElementById('p-adresse-paroisse');
          if (adresseEl && !adresseEl.value) {
            adresseEl.value = [road, suburb, city].filter(Boolean).join(', ');
          }

          if (city || suburb) {
            statusEl.innerHTML = `<i class="fas fa-map-marker-alt"></i> Position obtenue : <strong>${[suburb, city].filter(Boolean).join(', ')}</strong>`;
          }
        } catch {
          // Reverse geocoding échoué — pas grave
        }

        btn.innerHTML = '<i class="fas fa-check"></i> Localisé';
        btn.disabled = false;
      },
      (err) => {
        statusEl.className = 'geo-status err';
        const msgs = {
          1: 'Permission refusée. Activez la géolocalisation dans votre navigateur puis réessayez.',
          2: 'Position indisponible. Vérifiez votre connexion GPS.',
          3: 'Délai dépassé. Réessayez ou saisissez les coordonnées manuellement.'
        };
        statusEl.innerHTML = `<i class="fas fa-exclamation-triangle"></i> ${msgs[err.code] || 'Erreur inconnue. Saisissez les coordonnées manuellement.'}`;
        btn.innerHTML = '<i class="fas fa-location-arrow"></i> Réessayer';
        btn.disabled = false;
      },
      { timeout: 12000, enableHighAccuracy: true }
    );
  });

  // ── SOUMISSION FINALE ──────────────────────────────────
  document.getElementById('btn-submit-paroisse')?.addEventListener('click', async () => {
    if (!validateStep2()) return;

    const btn = document.getElementById('btn-submit-paroisse');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enregistrement...';

    const data = collectFormData();

    try {
      const result = await API.create('paroisses', data);
      showSuccess(data.paroisse_nom, result.id || 'N/A');
    } catch (err) {
      showToast('Erreur lors de l\'enregistrement. Veuillez réessayer.', 'error');
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Soumettre';
    }
  });

  function validateStep2() {
    const region = document.getElementById('p-region')?.value;
    const province = document.getElementById('p-province')?.value;
    const district = document.getElementById('p-district')?.value;

    if (!region) { showToast('Veuillez sélectionner une région', 'error'); return false; }
    if (!province) { showToast('Veuillez sélectionner une province', 'error'); return false; }
    if (!district) { showToast('Veuillez sélectionner un district', 'error'); return false; }

    const terrainRadio = document.querySelector('input[name="terrain_type"]:checked');
    if (terrainRadio?.value === 'prive') {
      const titulaire = document.getElementById('p-terrain-titulaire')?.value.trim();
      if (!titulaire) { showToast('Veuillez indiquer le nom du titulaire du terrain', 'error'); return false; }
    }
    return true;
  }

  // Terrain type toggle
  window.onRecTerrainChange = function() {
    const val = document.querySelector('input[name="terrain_type"]:checked')?.value;
    const grp = document.getElementById('rec-terrain-titulaire-group');
    if (grp) grp.style.display = val === 'prive' ? 'block' : 'none';
  };

  function collectFormData() {
    // Collecter les données geo via helper geo_ecc.js
    const geoData = window.geoCollectValues ? geoCollectValues({
      regionSel: 'p-region',
      provinceSel: 'p-province',
      districtSel: 'p-district',
      zoneSel: 'p-zone',
      villageSel: 'p-quartier'
    }) : {};

    return {
      // Responsable
      resp_nom: document.getElementById('p-nom')?.value.trim(),
      resp_prenom: document.getElementById('p-prenom')?.value.trim(),
      resp_grade_categorie: document.getElementById('p-grade-cat')?.value,
      resp_grade: document.getElementById('p-grade')?.value,
      resp_telephone: document.getElementById('p-tel')?.value.trim(),
      resp_email: document.getElementById('p-email')?.value.trim(),
      resp_adresse: document.getElementById('p-adresse')?.value.trim(),
      // Paroisse
      paroisse_nom: document.getElementById('p-paroisse-nom')?.value.trim(),
      date_creation: document.getElementById('p-date-creation')?.value,
      nb_membres: document.getElementById('p-nb-membres')?.value || '0',
      // Géolocalisation complète 6 niveaux
      diocese: document.getElementById('p-diocese')?.value.trim(),
      ...geoData, // region_id, region_nom, province_id, province, district_id, district, zone_id, zone, quartier
      adresse: document.getElementById('p-adresse-paroisse')?.value.trim(),
      latitude: document.getElementById('p-lat')?.value || '',
      longitude: document.getElementById('p-lon')?.value || '',
      // Terrain
      terrain_type: document.querySelector('input[name="terrain_type"]:checked')?.value || '',
      terrain_titulaire: document.querySelector('input[name="terrain_type"]:checked')?.value === 'prive' ? (document.getElementById('p-terrain-titulaire')?.value.trim() || '') : '',
      // Méta
      statut: 'en_cours',
      recenseur_id: AUTH.getUid() || '',
      date_soumission: new Date().toISOString(),
    };
  }

  function showSuccess(paroisseNom, refId) {
    document.getElementById('form-card').style.display = 'none';
    document.querySelector('.stepper-bar').style.display = 'none';
    const sw = document.getElementById('success-wrap');
    sw.classList.add('show');
    document.getElementById('success-paroisse-name').textContent = paroisseNom;
    document.getElementById('success-ref').textContent = `ECC-${String(refId).substring(0, 8).toUpperCase()}`;
    showToast('Paroisse enregistrée avec succès !');
  }

  document.getElementById('btn-new-paroisse')?.addEventListener('click', () => {
    document.getElementById('success-wrap').classList.remove('show');
    document.getElementById('form-card').style.display = '';
    document.querySelector('.stepper-bar').style.display = '';
    // Reset tous les champs
    document.querySelectorAll('.form-control').forEach(el => {
      if (el.tagName === 'SELECT') el.selectedIndex = 0;
      else el.value = '';
    });
    document.getElementById('geo-status').innerHTML = '';
    if (document.getElementById('geo-coords')) document.getElementById('geo-coords').style.display = 'none';
    document.getElementById('p-grade').disabled = true;
    document.getElementById('p-diocese').value = 'Bénin';
    // Reset terrain
    document.querySelectorAll('input[name="terrain_type"]').forEach(r => r.checked = false);
    const tg = document.getElementById('rec-terrain-titulaire-group');
    if (tg) tg.style.display = 'none';
    // Réinitialiser la cascade
    if (window.geoInitCascade) {
      geoInitCascade({
        regionSel: 'p-region',
        provinceSel: 'p-province',
        districtSel: 'p-district',
        zoneSel: 'p-zone',
        villageSel: 'p-quartier'
      });
    }
    goToStep(1);
  });

  // Enter key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'SELECT') {
      if (currentStep === 1) document.getElementById('btn-step1-next')?.click();
    }
  });

});
