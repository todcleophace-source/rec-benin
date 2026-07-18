/* ============================================================
   ECC — Administration : Logique complète
   Inclut : Dashboard amélioré, Actualités CRUD, Documents CRUD,
            Cascade géo 6 niveaux, GPS auto
   ============================================================ */
'use strict';

// ── AUTH CHECK ────────────────────────────────────────────
if (!AUTH.isAdmin()) {
  showToast('Accès refusé', 'error');
  setTimeout(() => { window.location.href = 'index.html'; }, 1000);
}

// ── CACHE ────────────────────────────────────────────────
let cache = { paroisses: [], recenseurs: [], actualites: [], documents: [], responsables: [] };

async function loadCache() {
  const [p, r, a, d, rsp] = await Promise.all([
    API.get('paroisses', { limit: 1000 }),
    API.get('recenseurs', { limit: 500 }),
    API.get('actualites', { limit: 500 }),
    API.get('documents', { limit: 200 }),
    API.get('responsables', { limit: 1000 })
  ]);
  cache.paroisses = p.data || [];
  cache.recenseurs = r.data || [];
  cache.actualites = a.data || [];
  cache.documents = d.data || [];
  cache.responsables = rsp.data || [];
}

// ── NAVIGATION ───────────────────────────────────────────
const PAGES = {
  dashboard:'Tableau de bord', paroisses:'Paroisses', recenseurs:'Recenseurs',
  actualites:'Actualités', documents:'Documents',
  statistiques:'Statistiques', responsables:'Responsables Hiérarchiques',
  grades:'Référentiel Grades', galerie:'Galerie Hero',
  'carte-search':'Recherche sur la Carte', export:'Export'
};

function navigateAdmin(page) {
  document.querySelectorAll('.admin-page-inner').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.admin-nav-link').forEach(l => l.classList.remove('active'));
  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) pageEl.classList.add('active');
  const nav = document.querySelector(`.admin-nav-link[data-page="${page}"]`);
  if (nav) nav.classList.add('active');
  document.getElementById('admin-breadcrumb').textContent = PAGES[page] || page;
  document.getElementById('admin-sidebar').classList.remove('mobile-open');
  switch (page) {
    case 'dashboard': renderDashboard(); break;
    case 'paroisses': renderParoisses(); break;
    case 'recenseurs': renderRecenseurs(); break;
    case 'actualites': renderActualitesAdmin(); break;
    case 'documents': renderDocumentsAdmin(); break;
    case 'statistiques': renderStats(); break;
    case 'responsables': renderResponsables(); break;
    case 'grades': renderGrades(); break;
    case 'galerie': renderGalerie(); break;
    case 'carte-search': renderCarteSearch(); break;
    case 'export': renderExportPage(); break;
  }
}
window.navigateAdmin = navigateAdmin;

// ── DASHBOARD ────────────────────────────────────────────
function renderDashboard() {
  const p = cache.paroisses;
  const now = Date.now();
  const oneWeek = 7 * 24 * 60 * 60 * 1000;
  const oneMonth = 30 * 24 * 60 * 60 * 1000;

  const actives = p.filter(x => x.statut === 'active').length;
  const suspended = p.filter(x => x.statut === 'suspendu').length;
  const recActifs = cache.recenseurs.filter(r => r.actif).length;
  const thisWeek = p.filter(x => (now - (x.created_at || 0)) < oneWeek).length;
  const thisMonth = p.filter(x => (now - (x.created_at || 0)) < oneMonth).length;
  const terrainPublic = p.filter(x => x.terrain_type === 'public').length;
  const terrainPrive = p.filter(x => x.terrain_type === 'prive').length;
  const terrainNd = p.filter(x => !x.terrain_type).length;

  document.getElementById('dash-total').textContent = p.length;
  document.getElementById('dash-active').textContent = actives;
  document.getElementById('dash-suspended').textContent = suspended;
  document.getElementById('dash-recenseurs').textContent = recActifs;
  document.getElementById('dash-terrain-public').textContent = terrainPublic;
  document.getElementById('dash-terrain-prive').textContent = terrainPrive;
  document.getElementById('dash-terrain-nd').textContent = terrainNd;
  document.getElementById('dash-this-week').textContent = thisWeek;
  document.getElementById('dash-this-month').textContent = thisMonth;

  renderChartRegions('chart-regions');
  renderChartStatuts('chart-statuts');
  renderRegionStatsTable();
  renderIncompleteList();
  renderEmptyZonesList();
  renderRecentList();
}

function renderRecentList() {
  const el = document.getElementById('recent-list');
  const recent = [...cache.paroisses].sort((a, b) => (b.created_at || 0) - (a.created_at || 0)).slice(0, 8);
  if (!recent.length) { el.innerHTML = '<div class="empty-state"><i class="fas fa-church"></i><p>Aucune paroisse</p></div>'; return; }
  el.innerHTML = recent.map(p => {
    const statut = p.statut || 'en_cours';
    return `<div class="activity-item">
      <div class="activity-dot ${statut === 'active' ? 'active' : statut === 'suspendu' ? 'suspended' : 'pending'}"></div>
      <div style="flex:1;min-width:0">
        <div style="font-weight:600;font-size:0.88rem">${h(p.paroisse_nom || '—')}</div>
        <div style="font-size:0.77rem;color:var(--ecc-gray-light)">${h(p.region_nom || '')} · ${h(p.district || '')}</div>
      </div>
      <span class="badge ${statut === 'active' ? 'badge-active' : statut === 'suspendu' ? 'badge-suspended' : 'badge-pending'}">${statut === 'active' ? 'Active' : statut === 'suspendu' ? 'Suspendu' : 'En attente'}</span>
    </div>`;
  }).join('');
}

function renderRegionStatsTable() {
  const tbody = document.getElementById('tbody-region-stats');
  if (!tbody) return;
  const totalParoisses = cache.paroisses.length || 1;
  const rows = GEO_ECC.map(r => {
    const count = cache.paroisses.filter(p => p.region_id === r.id).length;
    const fideles = cache.paroisses.filter(p => p.region_id === r.id).reduce((s, p) => s + (parseInt(p.nb_membres) || 0), 0);
    const pct = Math.round(count / totalParoisses * 100);
    return `<tr>
      <td><strong>${h(r.nom)}</strong></td>
      <td>${count}</td>
      <td>${fideles.toLocaleString('fr-FR')}</td>
      <td style="min-width:120px">
        <div style="display:flex;align-items:center;gap:8px">
          <div style="flex:1;background:var(--ecc-blue-pale);border-radius:4px;height:8px;overflow:hidden">
            <div class="region-stat-bar" style="width:${pct}%"></div>
          </div>
          <span style="font-size:0.75rem;color:var(--ecc-gray);width:28px">${pct}%</span>
        </div>
      </td>
    </tr>`;
  });
  tbody.innerHTML = rows.join('');
}

function renderIncompleteList() {
  const list = document.getElementById('list-incomplete');
  const badge = document.getElementById('badge-incomplete');
  const incomplete = cache.paroisses.filter(p => !p.latitude || !p.resp_telephone || !p.resp_nom || !p.resp_grade);
  if (badge) badge.textContent = incomplete.length;
  if (!list) return;
  if (!incomplete.length) { list.innerHTML = '<div style="text-align:center;color:var(--ecc-success);padding:16px"><i class="fas fa-check-circle"></i> Aucune fiche incomplète</div>'; return; }
  list.innerHTML = incomplete.slice(0, 20).map(p => {
    const issues = [];
    if (!p.resp_nom) issues.push('sans responsable');
    if (!p.resp_telephone) issues.push('sans contact');
    if (!p.latitude) issues.push('sans GPS');
    if (!p.resp_grade) issues.push('sans grade');
    return `<div class="dash-alert-item">
      <i class="fas fa-exclamation-triangle"></i>
      <span><strong>${h(p.paroisse_nom || '—')}</strong> — ${issues.join(', ')}</span>
    </div>`;
  }).join('');
}

function renderEmptyZonesList() {
  const list = document.getElementById('list-zones-empty');
  const badge = document.getElementById('badge-zones-empty');
  if (!list || !window.GEO_ECC) return;

  // Collecter toutes les zones
  const allZones = [];
  GEO_ECC.forEach(r => {
    r.provinces.forEach(prov => {
      prov.districts.forEach(dist => {
        dist.zones.forEach(z => {
          allZones.push({ zoneId: z.id, zoneNom: z.nom, districtNom: dist.nom, provinceNom: prov.nom, regionNom: r.nom });
        });
      });
    });
  });

  // Zones qui ont au moins une paroisse
  const zonesCoverts = new Set(cache.paroisses.map(p => p.zone_id).filter(Boolean));
  const zonesVides = allZones.filter(z => !zonesCoverts.has(z.zoneId));
  if (badge) badge.textContent = zonesVides.length;

  if (!zonesVides.length) { list.innerHTML = '<div style="text-align:center;color:var(--ecc-success);padding:16px"><i class="fas fa-check-circle"></i> Toutes les zones ont au moins une paroisse</div>'; return; }
  list.innerHTML = zonesVides.slice(0, 30).map(z => `
    <div class="dash-alert-item danger">
      <i class="fas fa-map-marker-times"></i>
      <span><strong>${h(z.zoneNom)}</strong> — ${h(z.districtNom)} · ${h(z.regionNom)}</span>
    </div>
  `).join('');
}

// ── CHARTS ───────────────────────────────────────────────
const chartInstances = {};

function destroyChart(id) { if (chartInstances[id]) { chartInstances[id].destroy(); delete chartInstances[id]; } }

function renderChartRegions(canvasId) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId)?.getContext('2d');
  if (!ctx) return;
  const regionLabels = GEO_ECC.map(r => r.nom.split('—')[1]?.trim() || r.nom);
  const counts = GEO_ECC.map(r => cache.paroisses.filter(p => p.region_id === r.id).length);
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'bar',
    data: { labels: regionLabels, datasets: [{ label: 'Paroisses', data: counts, backgroundColor: '#1A3A6B', borderRadius: 6 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
  });
}

function renderChartStatuts(canvasId) {
  destroyChart(canvasId);
  const ctx = document.getElementById(canvasId)?.getContext('2d');
  if (!ctx) return;
  const active = cache.paroisses.filter(p => p.statut === 'active').length;
  const suspended = cache.paroisses.filter(p => p.statut === 'suspendu').length;
  const other = cache.paroisses.filter(p => !p.statut || (p.statut !== 'active' && p.statut !== 'suspendu')).length;
  chartInstances[canvasId] = new Chart(ctx, {
    type: 'doughnut',
    data: { labels: ['Actives', 'Autres', 'Suspendues'], datasets: [{ data: [active, other, suspended], backgroundColor: ['#276749', '#4A90D9', '#C0392B'], borderWidth: 0 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
  });
}

// ── PAROISSES ────────────────────────────────────────────
function populateRegionFilters() {
  ['filter-region-p', 'export-region-pdf'].forEach(selId => {
    const sel = document.getElementById(selId);
    if (!sel || sel.options.length > 1) return;
    GEO_ECC.forEach(r => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = r.nom;
      sel.appendChild(opt);
    });
  });
}

function renderParoisses(searchText = '') {
  const tbody = document.getElementById('tbody-paroisses');
  const regionFilter = document.getElementById('filter-region-p')?.value || '';
  const statutFilter = document.getElementById('filter-statut-p')?.value || '';
  let data = cache.paroisses;
  if (regionFilter) data = data.filter(p => p.region_id === regionFilter);
  if (statutFilter) data = data.filter(p => (p.statut || 'en_cours') === statutFilter);
  if (searchText) {
    const q = searchText.toLowerCase();
    data = data.filter(p =>
      (p.paroisse_nom || '').toLowerCase().includes(q) ||
      (p.resp_nom || '').toLowerCase().includes(q) ||
      (p.resp_prenom || '').toLowerCase().includes(q) ||
      (p.district || '').toLowerCase().includes(q) ||
      (p.zone || '').toLowerCase().includes(q)
    );
  }
  if (!data.length) { tbody.innerHTML = `<tr><td colspan="8"><div class="empty-state"><i class="fas fa-church"></i><p>Aucune paroisse trouvée</p></div></td></tr>`; return; }
  tbody.innerHTML = data.map(p => {
    const statut = p.statut || 'en_cours';
    const badgeClass = statut === 'active' ? 'badge-active' : statut === 'suspendu' ? 'badge-suspended' : 'badge-pending';
    const badgeLabel = statut === 'active' ? 'Active' : statut === 'suspendu' ? 'Suspendu' : 'En attente';
    return `<tr>
      <td><strong>${h(p.paroisse_nom || '—')}</strong></td>
      <td>${h(p.resp_prenom || '')} ${h(p.resp_nom || '')}</td>
      <td><span style="font-size:0.78rem;color:var(--ecc-blue)">${h(p.resp_grade || '—')}</span></td>
      <td>${h(p.region_nom || '—')}</td>
      <td>${h(p.district || '—')}</td>
      <td>${h(p.resp_telephone || '—')}</td>
      <td><span class="badge ${badgeClass}">${badgeLabel}</span></td>
      <td class="actions-cell">
        <button class="btn-icon view" title="Voir" onclick="viewParoisse('${p.id}')"><i class="fas fa-eye"></i></button>
        <button class="btn-icon edit" title="Modifier" onclick="editParoisse('${p.id}')"><i class="fas fa-edit"></i></button>
        <button class="btn-icon" title="Activer" onclick="setStatut('${p.id}','active')" style="color:var(--ecc-success)"><i class="fas fa-check-circle"></i></button>
        <button class="btn-icon" title="Suspendre" onclick="setStatut('${p.id}','suspendu')" style="color:var(--ecc-warning)"><i class="fas fa-pause-circle"></i></button>
        <button class="btn-icon del" title="Supprimer" onclick="deleteParoisse('${p.id}')"><i class="fas fa-trash"></i></button>
      </td>
    </tr>`;
  }).join('');
}

async function setStatut(id, statut) {
  try {
    await API.patch('paroisses', id, { statut });
    const p = cache.paroisses.find(x => x.id === id);
    if (p) p.statut = statut;
    renderParoisses();
    showToast(`Statut mis à jour : ${statut}`);
  } catch (e) { showToast('Erreur: ' + e.message, 'error'); }
}
window.setStatut = setStatut;

function viewParoisse(id) {
  const p = cache.paroisses.find(x => x.id === id);
  if (!p) return;
  const body = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
      <div>
        <p class="form-section-title"><i class="fas fa-church"></i> Paroisse</p>
        ${detailRow('Nom', p.paroisse_nom)}
        ${detailRow('Date création', p.date_creation)}
        ${detailRow('Nombre de fidèles', p.nb_membres)}
        ${detailRow('Adresse', p.adresse)}
        ${detailRow('Statut', p.statut)}
      </div>
      <div>
        <p class="form-section-title"><i class="fas fa-id-card"></i> Responsable</p>
        ${detailRow('Nom', `${p.resp_prenom || ''} ${p.resp_nom || ''}`)}
        ${detailRow('Grade', p.resp_grade)}
        ${detailRow('Téléphone', p.resp_telephone)}
        ${detailRow('Email', p.resp_email)}
        ${detailRow('Adresse', p.resp_adresse)}
      </div>
    </div>
    <p class="form-section-title" style="margin-top:16px"><i class="fas fa-map-marked-alt"></i> Géolocalisation</p>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px">
      ${detailRow('Région', p.region_nom)}
      ${detailRow('Province', p.province)}
      ${detailRow('District', p.district)}
      ${detailRow('Zone', p.zone)}
      ${detailRow('Quartier/Village', p.quartier)}
      ${p.latitude ? detailRow('Coordonnées GPS', `${p.latitude}, ${p.longitude}`) : ''}
    </div>
    <p class="form-section-title" style="margin-top:16px"><i class="fas fa-info-circle"></i> Méta</p>
    ${detailRow('Soumis le', p.date_soumission ? new Date(p.date_soumission).toLocaleString('fr-FR') : '—')}
    ${detailRow('Recenseur ID', p.recenseur_id)}
    <p class="form-section-title" style="margin-top:16px"><i class="fas fa-file-contract"></i> Statut du terrain</p>
    ${detailRow('Type de terrain', p.terrain_type === 'public' ? '✅ Public — au nom de l\'Église' : p.terrain_type === 'prive' ? '⚠️ Privé — au nom d\'une personne' : 'Non précisé')}
    ${p.terrain_type === 'prive' ? detailRow('Nom du titulaire', p.terrain_titulaire || '—') : ''}
  `;
  document.getElementById('modal-d-title').innerHTML = `<i class="fas fa-church"></i> ${h(p.paroisse_nom || 'Détail')}`;
  document.getElementById('modal-d-body').innerHTML = body;
  openModal('modal-detail');
}
window.viewParoisse = viewParoisse;

function detailRow(label, value) {
  return `<div style="margin-bottom:12px"><div style="font-size:0.76rem;font-weight:700;text-transform:uppercase;color:var(--ecc-gray-light);letter-spacing:0.04em;margin-bottom:2px">${h(label)}</div><div style="font-size:0.9rem;color:var(--ecc-dark)">${h(value || '—')}</div></div>`;
}

function buildParoisseForm(data = {}) {
  const statutOpts = STATUTS_PAROISSE.map(s => `<option value="${s.id}" ${(data.statut || 'en_cours') === s.id ? 'selected' : ''}>${s.label}</option>`).join('');
  const gradeCatOpts = ECC_GRADE_CATEGORIES.map(c => `<option value="${c.id}" ${data.resp_grade_categorie === c.id ? 'selected' : ''}>${h(c.label)}</option>`).join('');
  const isPriveChecked = data.terrain_type === 'prive';
  const isPublicChecked = data.terrain_type === 'public';

  return `
    <p class="form-section-title"><i class="fas fa-church"></i> Informations de la paroisse</p>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Nom de la paroisse <span class="req">*</span></label>
        <input type="text" class="form-control" id="fp-nom" value="${h(data.paroisse_nom || '')}" placeholder="Nom de la paroisse">
      </div>
      <div class="form-group">
        <label class="form-label">Statut</label>
        <select class="form-control" id="fp-statut">${statutOpts}</select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Date de création</label>
        <input type="date" class="form-control" id="fp-date" value="${h(data.date_creation || '')}">
      </div>
      <div class="form-group">
        <label class="form-label">Nombre de fidèles</label>
        <input type="number" class="form-control" id="fp-nb" value="${h(data.nb_membres || '')}" min="0">
      </div>
    </div>

    <p class="form-section-title" style="margin-top:16px"><i class="fas fa-id-card"></i> Responsable paroissial</p>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Nom <span class="req">*</span></label><input type="text" class="form-control" id="fp-resp-nom" value="${h(data.resp_nom || '')}"></div>
      <div class="form-group"><label class="form-label">Prénom</label><input type="text" class="form-control" id="fp-resp-prenom" value="${h(data.resp_prenom || '')}"></div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Catégorie grade</label>
        <select class="form-control" id="fp-grade-cat" onchange="adminGradeCatChange()">
          <option value="">— Catégorie —</option>${gradeCatOpts}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Grade</label>
        <select class="form-control" id="fp-grade" ${!data.resp_grade_categorie ? 'disabled' : ''}>
          <option value="${h(data.resp_grade || '')}">${h(data.resp_grade || '— Grade —')}</option>
        </select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Téléphone</label><input type="tel" class="form-control" id="fp-tel" value="${h(data.resp_telephone || '')}"></div>
      <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-control" id="fp-email" value="${h(data.resp_email || '')}"></div>
    </div>
    <div class="form-group"><label class="form-label">Adresse du responsable</label><input type="text" class="form-control" id="fp-adresse-resp" value="${h(data.resp_adresse || '')}"></div>

    <p class="form-section-title" style="margin-top:16px"><i class="fas fa-map-marked-alt"></i> Géolocalisation (6 niveaux)</p>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Diocèse / Pays <span class="req">*</span></label>
        <select class="form-control" id="fp-diocese"><!-- Rempli par buildPaysSelect --></select>
      </div>
      <div class="form-group">
        <label class="form-label">Matricule paroissial</label>
        <input type="text" class="form-control" id="fp-matricule" value="${h(data.matricule || '')}" placeholder="Ex: BJ-LIT-COT1-001" readonly style="background:var(--ecc-blue-ultra);color:var(--ecc-blue);font-weight:700;letter-spacing:0.08em">
        <div class="form-hint">Généré automatiquement selon la hiérarchie géographique</div>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Région <span class="req">*</span></label>
        <select class="form-control" id="fp-region"><option value="">— Région —</option></select>
      </div>
      <div class="form-group">
        <label class="form-label">Province</label>
        <select class="form-control" id="fp-province" disabled><option value="">— Province —</option></select>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">District</label>
        <select class="form-control" id="fp-district" disabled><option value="">— District —</option></select>
      </div>
      <div class="form-group">
        <label class="form-label">Zone</label>
        <select class="form-control" id="fp-zone" disabled><option value="">— Zone —</option></select>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Quartier / Village</label>
      <select class="form-control" id="fp-quartier" disabled><option value="">— Quartier/Village —</option></select>
    </div>
    <div class="form-group">
      <label class="form-label">Adresse physique détaillée</label>
      <input type="text" class="form-control" id="fp-adresse" value="${h(data.adresse || '')}" placeholder="Rue, carrefour, point de repère...">
    </div>

    <p class="form-section-title" style="margin-top:16px"><i class="fas fa-satellite"></i> Coordonnées GPS</p>
    <div class="form-row" style="align-items:flex-end">
      <div class="form-group">
        <label class="form-label">Latitude</label>
        <input type="number" class="form-control" id="fp-lat" step="0.000001" value="${h(data.latitude || '')}" placeholder="Ex: 6.3654">
      </div>
      <div class="form-group">
        <label class="form-label">Longitude</label>
        <input type="number" class="form-control" id="fp-lng" step="0.000001" value="${h(data.longitude || '')}" placeholder="Ex: 2.4183">
      </div>
      <div class="form-group" style="flex:0 0 auto">
        <button type="button" class="btn btn-secondary" id="btn-gps-admin" onclick="getAdminGPS()">
          <i class="fas fa-crosshairs"></i> Ma position GPS
        </button>
      </div>
    </div>
    <div id="gps-admin-msg" style="font-size:0.82rem;margin-top:4px;display:none"></div>

    <p class="form-section-title" style="margin-top:16px"><i class="fas fa-file-contract"></i> Statut du terrain</p>
    <p style="font-size:0.85rem;color:var(--ecc-gray);margin-bottom:12px">Le terrain de la paroisse est-il enregistré au nom de l'Église ou au nom d'une personne ?</p>
    <div class="form-group">
      <label class="form-label">Type de terrain</label>
      <div style="display:flex;gap:20px;margin-bottom:10px">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.9rem">
          <input type="radio" name="terrain_type" value="public" id="fp-terrain-public" ${isPublicChecked ? 'checked' : ''} onchange="onTerrainTypeChange()">
          <span><i class="fas fa-landmark" style="color:var(--ecc-success)"></i> Public — au nom de l'Église</span>
        </label>
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.9rem">
          <input type="radio" name="terrain_type" value="prive" id="fp-terrain-prive" ${isPriveChecked ? 'checked' : ''} onchange="onTerrainTypeChange()">
          <span><i class="fas fa-user-shield" style="color:var(--ecc-warning)"></i> Privé — au nom d'une personne</span>
        </label>
      </div>
      <div id="fp-terrain-titulaire-group" style="display:${isPriveChecked ? 'block' : 'none'}">
        <label class="form-label">Nom du titulaire du terrain <span class="req">*</span></label>
        <input type="text" class="form-control" id="fp-terrain-titulaire" value="${h(data.terrain_titulaire || '')}" placeholder="Nom complet du propriétaire">
      </div>
    </div>
  `;
}

// Initialisation cascade après ouverture du formulaire
function initParoisseFormCascade(data = {}) {
  // Initialiser le dropdown pays
  const dioceseEl = document.getElementById('fp-diocese');
  if (dioceseEl && window.buildPaysSelect) {
    buildPaysSelect(dioceseEl, data.diocese || 'BJ');
  }

  if (!window.geoInitCascade) return;
  geoInitCascade({ regionSel: 'fp-region', provinceSel: 'fp-province', districtSel: 'fp-district', zoneSel: 'fp-zone', villageSel: 'fp-quartier' });

  // Mise à jour matricule automatique à chaque changement geo
  function updateMatricule() {
    const geoVals = window.geoCollectValues ? geoCollectValues({
      regionSel: 'fp-region', provinceSel: 'fp-province', districtSel: 'fp-district',
      zoneSel: 'fp-zone', villageSel: 'fp-quartier'
    }) : {};
    const paysCode = dioceseEl?.value || 'BJ';
    if (geoVals.province_id && geoVals.district_id) {
      const annee = new Date().getFullYear().toString().slice(-2);
      const count = cache.paroisses.filter(p =>
        p.district_id === geoVals.district_id && p.zone_id === geoVals.zone_id
      ).length + 1;
      const mat = window.geoGenerateMatricule
        ? geoGenerateMatricule(paysCode, geoVals.province_id, geoVals.district_id, geoVals.zone_id, `${annee}${String(count).padStart(3,'0')}`)
        : '';
      const matEl = document.getElementById('fp-matricule');
      if (matEl && !data.matricule) matEl.value = mat;
    }
  }

  ['fp-diocese','fp-province','fp-district','fp-zone'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', updateMatricule);
  });

  // Restauration si mode édition
  if (data.region_id) {
    geoRestoreCascade(
      { regionSel: 'fp-region', provinceSel: 'fp-province', districtSel: 'fp-district', zoneSel: 'fp-zone', villageSel: 'fp-quartier' },
      { regionId: data.region_id, provinceId: data.province_id, districtId: data.district_id, zoneId: data.zone_id, village: data.quartier }
    );
  }
}

window.adminGradeCatChange = function() {
  const cat = document.getElementById('fp-grade-cat')?.value;
  const sel = document.getElementById('fp-grade');
  if (!sel) return;
  if (cat) { buildGradeSelect(sel, cat); sel.disabled = false; }
  else { sel.disabled = true; sel.innerHTML = '<option value="">— Grade —</option>'; }
};

window.getAdminGPS = function() {
  const msg = document.getElementById('gps-admin-msg');
  msg.style.display = 'block';
  msg.style.color = 'var(--ecc-blue)';
  msg.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Récupération de la position GPS...';
  if (!navigator.geolocation) {
    msg.style.color = 'var(--ecc-danger)';
    msg.textContent = 'La géolocalisation n\'est pas disponible sur cet appareil.';
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      document.getElementById('fp-lat').value = pos.coords.latitude.toFixed(6);
      document.getElementById('fp-lng').value = pos.coords.longitude.toFixed(6);
      msg.style.color = 'var(--ecc-success)';
      msg.innerHTML = '<i class="fas fa-check-circle"></i> Position GPS obtenue avec succès.';
      setTimeout(() => { msg.style.display = 'none'; }, 3000);
    },
    (err) => {
      msg.style.color = 'var(--ecc-danger)';
      msg.innerHTML = '<i class="fas fa-times-circle"></i> Impossible d\'obtenir la position. Veuillez saisir les coordonnées manuellement.';
    },
    { timeout: 10000, enableHighAccuracy: true }
  );
};

function collectParoisseForm() {
  const geoData = window.geoCollectValues ? geoCollectValues({ regionSel: 'fp-region', provinceSel: 'fp-province', districtSel: 'fp-district', zoneSel: 'fp-zone', villageSel: 'fp-quartier' }) : {};
  const terrainRadio = document.querySelector('input[name="terrain_type"]:checked');
  return {
    paroisse_nom: document.getElementById('fp-nom')?.value.trim(),
    statut: document.getElementById('fp-statut')?.value,
    date_creation: document.getElementById('fp-date')?.value,
    nb_membres: document.getElementById('fp-nb')?.value,
    diocese: document.getElementById('fp-diocese')?.value || 'BJ',
    matricule: document.getElementById('fp-matricule')?.value.trim() || '',
    resp_nom: document.getElementById('fp-resp-nom')?.value.trim(),
    resp_prenom: document.getElementById('fp-resp-prenom')?.value.trim(),
    resp_grade_categorie: document.getElementById('fp-grade-cat')?.value,
    resp_grade: document.getElementById('fp-grade')?.value,
    resp_telephone: document.getElementById('fp-tel')?.value.trim(),
    resp_email: document.getElementById('fp-email')?.value.trim(),
    resp_adresse: document.getElementById('fp-adresse-resp')?.value.trim(),
    adresse: document.getElementById('fp-adresse')?.value.trim(),
    latitude: document.getElementById('fp-lat')?.value || '',
    longitude: document.getElementById('fp-lng')?.value || '',
    terrain_type: terrainRadio?.value || '',
    terrain_titulaire: terrainRadio?.value === 'prive' ? (document.getElementById('fp-terrain-titulaire')?.value.trim() || '') : '',
    ...geoData
  };
}

function openAddParoisse() {
  document.getElementById('modal-p-title').innerHTML = '<i class="fas fa-plus"></i> Nouvelle paroisse';
  document.getElementById('modal-p-body').innerHTML = buildParoisseForm();
  currentParoisseId = null;
  openModal('modal-paroisse');
  setTimeout(() => initParoisseFormCascade(), 100);
}

let currentParoisseId = null;
function editParoisse(id) {
  const p = cache.paroisses.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modal-p-title').innerHTML = `<i class="fas fa-edit"></i> Modifier : ${h(p.paroisse_nom)}`;
  document.getElementById('modal-p-body').innerHTML = buildParoisseForm(p);
  currentParoisseId = id;
  openModal('modal-paroisse');
  setTimeout(() => initParoisseFormCascade(p), 100);
  // Restaurer grade si besoin
  if (p.resp_grade_categorie) { setTimeout(() => { const cat = document.getElementById('fp-grade-cat'); if (cat) { cat.value = p.resp_grade_categorie; adminGradeCatChange(); setTimeout(() => { const gSel = document.getElementById('fp-grade'); if (gSel && p.resp_grade) gSel.value = p.resp_grade; }, 100); } }, 200); }
}
window.editParoisse = editParoisse;

async function saveParoisse() {
  const data = collectParoisseForm();
  if (!data.paroisse_nom) { showToast('Le nom de la paroisse est requis', 'error'); return; }
  if (!data.resp_nom) { showToast('Le nom du responsable est requis', 'error'); return; }
  try {
    if (currentParoisseId) {
      const updated = await API.update('paroisses', currentParoisseId, data);
      const idx = cache.paroisses.findIndex(x => x.id === currentParoisseId);
      if (idx >= 0) cache.paroisses[idx] = { ...cache.paroisses[idx], ...updated };
      showToast('Paroisse mise à jour');
    } else {
      const created = await API.create('paroisses', { ...data, date_soumission: new Date().toISOString() });
      cache.paroisses.unshift(created);
      showToast('Paroisse ajoutée');
    }
    closeModal('modal-paroisse');
    renderParoisses();
  } catch (e) { showToast('Erreur: ' + e.message, 'error'); }
}

function deleteParoisse(id) {
  const p = cache.paroisses.find(x => x.id === id);
  confirmAction(`Supprimer la paroisse "${p ? p.paroisse_nom : ''}" ?`, async () => {
    await API.delete('paroisses', id);
    cache.paroisses = cache.paroisses.filter(x => x.id !== id);
    renderParoisses();
    showToast('Paroisse supprimée');
  });
}
window.deleteParoisse = deleteParoisse;

// ── RECENSEURS ───────────────────────────────────────────
function renderRecenseurs(searchText = '') {
  const tbody = document.getElementById('tbody-recenseurs');
  let data = cache.recenseurs;
  if (searchText) {
    const q = searchText.toLowerCase();
    data = data.filter(r => (r.nom || '').toLowerCase().includes(q) || (r.prenom || '').toLowerCase().includes(q) || (r.identifiant || '').toLowerCase().includes(q));
  }
  if (!data.length) { tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="fas fa-user-plus"></i><p>Aucun recenseur</p></div></td></tr>`; return; }
  tbody.innerHTML = data.map(r => {
    const pCount = cache.paroisses.filter(p => p.recenseur_id === r.id).length;
    return `<tr>
      <td><strong>${h(r.prenom || '')} ${h(r.nom || '')}</strong></td>
      <td><code style="font-size:0.82rem;background:var(--ecc-blue-pale);padding:2px 8px;border-radius:4px">${h(r.identifiant || '—')}</code></td>
      <td>${h(r.zone || '—')}</td>
      <td><span class="badge badge-info">${pCount}</span></td>
      <td><span class="badge ${r.actif ? 'badge-active' : 'badge-suspended'}">${r.actif ? 'Actif' : 'Inactif'}</span></td>
      <td class="actions-cell">
        <button class="btn-icon edit" title="Modifier" onclick="editRecenseur('${r.id}')"><i class="fas fa-edit"></i></button>
        <button class="btn-icon del" title="Supprimer" onclick="deleteRecenseur('${r.id}')"><i class="fas fa-trash"></i></button>
      </td>
    </tr>`;
  }).join('');
}

function buildRecenseurForm(data = {}) {
  return `
    <div class="form-row">
      <div class="form-group"><label class="form-label">Nom <span class="req">*</span></label><input type="text" class="form-control" id="fr-nom" value="${h(data.nom || '')}"></div>
      <div class="form-group"><label class="form-label">Prénom</label><input type="text" class="form-control" id="fr-prenom" value="${h(data.prenom || '')}"></div>
    </div>
    <div class="form-group"><label class="form-label">Identifiant <span class="req">*</span></label><input type="text" class="form-control" id="fr-identifiant" value="${h(data.identifiant || '')}"><div class="form-hint">Utilisé pour la connexion au portail recenseur (ex: REC-001)</div></div>
    <div class="form-group"><label class="form-label">Mot de passe ${data.id ? '' : '<span class="req">*</span>'}</label><input type="password" class="form-control" id="fr-pass" placeholder="${data.id ? 'Laisser vide pour ne pas modifier' : 'Mot de passe'}"></div>
    <div class="form-row">
      <div class="form-group"><label class="form-label">Téléphone</label><input type="tel" class="form-control" id="fr-tel" value="${h(data.telephone || '')}"></div>
      <div class="form-group"><label class="form-label">Zone assignée</label><input type="text" class="form-control" id="fr-zone" value="${h(data.zone || '')}"></div>
    </div>
    <div class="form-group"><label class="form-label">Statut</label><select class="form-control" id="fr-actif"><option value="true" ${data.actif !== false ? 'selected' : ''}>Actif</option><option value="false" ${data.actif === false ? 'selected' : ''}>Inactif</option></select></div>
  `;
}

let currentRecenseurId = null;
function openAddRecenseur() {
  document.getElementById('modal-r-title').innerHTML = '<i class="fas fa-user-plus"></i> Nouveau recenseur';
  document.getElementById('modal-r-body').innerHTML = buildRecenseurForm();
  currentRecenseurId = null;
  openModal('modal-recenseur');
}
function editRecenseur(id) {
  const r = cache.recenseurs.find(x => x.id === id);
  if (!r) return;
  document.getElementById('modal-r-title').innerHTML = '<i class="fas fa-edit"></i> Modifier le recenseur';
  document.getElementById('modal-r-body').innerHTML = buildRecenseurForm(r);
  currentRecenseurId = id;
  openModal('modal-recenseur');
}
window.editRecenseur = editRecenseur;

async function saveRecenseur() {
  const nom = document.getElementById('fr-nom')?.value.trim();
  const ident = document.getElementById('fr-identifiant')?.value.trim();
  const pass = document.getElementById('fr-pass')?.value;
  if (!nom) { showToast('Le nom est requis', 'error'); return; }
  if (!ident) { showToast('L\'identifiant est requis', 'error'); return; }
  if (!currentRecenseurId && !pass) { showToast('Le mot de passe est requis', 'error'); return; }
  const data = {
    nom, prenom: document.getElementById('fr-prenom')?.value.trim(),
    identifiant: ident, telephone: document.getElementById('fr-tel')?.value.trim(),
    zone: document.getElementById('fr-zone')?.value.trim(),
    actif: document.getElementById('fr-actif')?.value === 'true'
  };
  if (pass) data.mot_de_passe = pass;
  try {
    if (currentRecenseurId) {
      const updated = await API.update('recenseurs', currentRecenseurId, data);
      const idx = cache.recenseurs.findIndex(x => x.id === currentRecenseurId);
      if (idx >= 0) cache.recenseurs[idx] = { ...cache.recenseurs[idx], ...updated };
      showToast('Recenseur mis à jour');
    } else {
      const created = await API.create('recenseurs', data);
      cache.recenseurs.push(created);
      showToast('Recenseur créé');
    }
    closeModal('modal-recenseur');
    renderRecenseurs();
  } catch (e) { showToast('Erreur: ' + e.message, 'error'); }
}

function deleteRecenseur(id) {
  confirmAction('Supprimer ce recenseur ?', async () => {
    await API.delete('recenseurs', id);
    cache.recenseurs = cache.recenseurs.filter(x => x.id !== id);
    renderRecenseurs();
    showToast('Recenseur supprimé');
  });
}
window.deleteRecenseur = deleteRecenseur;

// ── ACTUALITÉS CRUD ───────────────────────────────────────
function renderActualitesAdmin() {
  const container = document.getElementById('actu-admin-list');
  const sorted = [...cache.actualites].sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
  if (!sorted.length) {
    container.innerHTML = '<div class="empty-state"><i class="fas fa-newspaper"></i><p>Aucun article publié.</p><p style="font-size:0.82rem">Cliquez sur « Publier un article » pour commencer.</p></div>';
    return;
  }
  container.innerHTML = sorted.map(a => {
    const dateStr = a.date_evenement ? new Date(a.date_evenement).toLocaleDateString('fr-FR') : '—';
    const isPublie = a.publie !== false;
    return `<div class="actu-admin-card">
      <div class="actu-admin-card-img">
        ${a.photo_url ? `<img src="${h(a.photo_url)}" alt="${h(a.titre)}" onerror="this.parentElement.innerHTML='<i class=\\'fas fa-image\\'></i>'">` : '<i class="fas fa-image"></i>'}
      </div>
      <div class="actu-admin-card-body">
        <div class="actu-admin-card-title">${h(a.titre)}</div>
        <div class="actu-admin-card-meta">
          <span><i class="fas fa-calendar"></i> ${dateStr}</span>
          ${a.lieu ? `<span><i class="fas fa-map-marker-alt"></i> ${h(a.lieu)}</span>` : ''}
          <span class="badge ${isPublie ? 'badge-active' : 'badge-draft'}">${isPublie ? 'Publié' : 'Brouillon'}</span>
        </div>
        <div class="actu-admin-card-actions">
          <button class="btn btn-secondary btn-sm" onclick="editActu('${a.id}')"><i class="fas fa-edit"></i> Modifier</button>
          <button class="btn btn-sm" style="background:var(--ecc-danger);color:#fff;border:none" onclick="deleteActu('${a.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>`;
  }).join('');
}

let currentActuId = null;
function openAddActu() {
  document.getElementById('modal-actu-title').innerHTML = '<i class="fas fa-plus"></i> Publier un article';
  document.getElementById('fa-titre').value = '';
  document.getElementById('fa-date').value = '';
  document.getElementById('fa-lieu').value = '';
  document.getElementById('fa-photo-url').value = '';
  document.getElementById('fa-desc').value = '';
  document.getElementById('fa-publie').value = 'true';
  document.getElementById('fa-photo-preview').style.display = 'none';
  currentActuId = null;
  openModal('modal-actu');
}

function editActu(id) {
  const a = cache.actualites.find(x => x.id === id);
  if (!a) return;
  document.getElementById('modal-actu-title').innerHTML = '<i class="fas fa-edit"></i> Modifier l\'article';
  document.getElementById('fa-titre').value = a.titre || '';
  document.getElementById('fa-date').value = a.date_evenement || '';
  document.getElementById('fa-lieu').value = a.lieu || '';
  document.getElementById('fa-photo-url').value = a.photo_url || '';
  document.getElementById('fa-desc').value = a.description || '';
  document.getElementById('fa-publie').value = a.publie === false ? 'false' : 'true';
  const preview = document.getElementById('fa-photo-preview');
  if (a.photo_url) { preview.src = a.photo_url; preview.style.display = 'block'; }
  else preview.style.display = 'none';
  currentActuId = id;
  openModal('modal-actu');
}
window.editActu = editActu;

async function saveActu() {
  const titre = document.getElementById('fa-titre')?.value.trim();
  if (!titre) { showToast('Le titre est requis', 'error'); return; }
  const desc = document.getElementById('fa-desc')?.value.trim();
  if (!desc) { showToast('La description est requise', 'error'); return; }

  // Photo : fichier uploadé ou URL
  let photoUrl = document.getElementById('fa-photo-url')?.value.trim();
  const fileInput = document.getElementById('fa-photo-file');
  if (fileInput?.files?.[0]) {
    photoUrl = await fileToDataUrl(fileInput.files[0]);
  }

  const data = {
    titre, description: desc,
    date_evenement: document.getElementById('fa-date')?.value || '',
    lieu: document.getElementById('fa-lieu')?.value.trim() || '',
    photo_url: photoUrl || '',
    publie: document.getElementById('fa-publie')?.value !== 'false',
    auteur: 'Administrateur ECC'
  };
  try {
    if (currentActuId) {
      const updated = await API.update('actualites', currentActuId, data);
      const idx = cache.actualites.findIndex(x => x.id === currentActuId);
      if (idx >= 0) cache.actualites[idx] = { ...cache.actualites[idx], ...updated };
      showToast('Article mis à jour');
    } else {
      const created = await API.create('actualites', data);
      cache.actualites.unshift(created);
      showToast('Article publié');
    }
    closeModal('modal-actu');
    renderActualitesAdmin();
  } catch (e) { showToast('Erreur: ' + e.message, 'error'); }
}

function deleteActu(id) {
  const a = cache.actualites.find(x => x.id === id);
  confirmAction(`Supprimer l'article "${a ? a.titre : ''}" ?`, async () => {
    await API.delete('actualites', id);
    cache.actualites = cache.actualites.filter(x => x.id !== id);
    renderActualitesAdmin();
    showToast('Article supprimé');
  });
}
window.deleteActu = deleteActu;

// ── DOCUMENTS CRUD ───────────────────────────────────────
function renderDocumentsAdmin() {
  const container = document.getElementById('doc-admin-list');
  const sorted = [...cache.documents].sort((a, b) => (b.created_at || 0) - (a.created_at || 0));
  if (!sorted.length) {
    container.innerHTML = '<div class="empty-state"><i class="fas fa-file-pdf"></i><p>Aucun document ajouté.</p><p style="font-size:0.82rem">Cliquez sur « Ajouter un document » pour commencer.</p></div>';
    return;
  }
  container.innerHTML = sorted.map(d => {
    const isPublie = d.publie !== false;
    const taille = d.fichier_taille ? (d.fichier_taille > 1024 * 1024 ? (d.fichier_taille / 1024 / 1024).toFixed(1) + ' MB' : Math.round(d.fichier_taille / 1024) + ' KB') : '';
    return `<div class="doc-admin-row">
      <div class="doc-admin-row-icon"><i class="fas fa-file-pdf"></i></div>
      <div class="doc-admin-row-info">
        <div class="doc-admin-row-title">${h(d.titre)}</div>
        <div class="doc-admin-row-desc">${h(d.description || '')} ${taille ? `<span style="color:var(--ecc-gray-light)">(${taille})</span>` : ''}</div>
      </div>
      <div style="flex-shrink:0"><span class="badge ${isPublie ? 'badge-active' : 'badge-draft'}">${isPublie ? 'Publié' : 'Non publié'}</span></div>
      <div class="doc-admin-row-actions">
        <button class="btn btn-secondary btn-sm" onclick="editDoc('${d.id}')"><i class="fas fa-edit"></i></button>
        <button class="btn btn-sm" style="background:var(--ecc-danger);color:#fff;border:none" onclick="deleteDoc('${d.id}')"><i class="fas fa-trash"></i></button>
      </div>
    </div>`;
  }).join('');
}

let currentDocId = null;
function openAddDoc() {
  document.getElementById('modal-doc-title').innerHTML = '<i class="fas fa-plus"></i> Ajouter un document';
  document.getElementById('fd-titre').value = '';
  document.getElementById('fd-desc').value = '';
  document.getElementById('fd-publie').value = 'true';
  document.getElementById('fd-fichier').value = '';
  document.getElementById('fd-fichier-name').textContent = '';
  currentDocId = null;
  openModal('modal-document');
}

function editDoc(id) {
  const d = cache.documents.find(x => x.id === id);
  if (!d) return;
  document.getElementById('modal-doc-title').innerHTML = '<i class="fas fa-edit"></i> Modifier le document';
  document.getElementById('fd-titre').value = d.titre || '';
  document.getElementById('fd-desc').value = d.description || '';
  document.getElementById('fd-publie').value = d.publie === false ? 'false' : 'true';
  document.getElementById('fd-fichier').value = '';
  document.getElementById('fd-fichier-name').textContent = d.fichier_nom ? `Fichier actuel : ${d.fichier_nom}` : '';
  currentDocId = id;
  openModal('modal-document');
}
window.editDoc = editDoc;

async function saveDoc() {
  const titre = document.getElementById('fd-titre')?.value.trim();
  if (!titre) { showToast('Le titre est requis', 'error'); return; }

  const fileInput = document.getElementById('fd-fichier');
  const file = fileInput?.files?.[0];

  // Si nouveau document, fichier obligatoire
  if (!currentDocId && !file) { showToast('Veuillez choisir un fichier PDF', 'error'); return; }

  const btn = document.getElementById('btn-save-doc');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';

  try {
    let fichierUrl = '', fichierNom = '', fichierTaille = 0;
    if (file) {
      if (file.size > 10 * 1024 * 1024) { showToast('Fichier trop volumineux (max 10 MB)', 'error'); return; }
      fichierUrl = await fileToDataUrl(file);
      fichierNom = file.name;
      fichierTaille = file.size;
    } else if (currentDocId) {
      const existing = cache.documents.find(x => x.id === currentDocId);
      fichierUrl = existing?.fichier_url || '';
      fichierNom = existing?.fichier_nom || '';
      fichierTaille = existing?.fichier_taille || 0;
    }

    const data = {
      titre,
      description: document.getElementById('fd-desc')?.value.trim() || '',
      publie: document.getElementById('fd-publie')?.value !== 'false',
      fichier_url: fichierUrl,
      fichier_nom: fichierNom,
      fichier_taille: fichierTaille
    };

    if (currentDocId) {
      const updated = await API.update('documents', currentDocId, data);
      const idx = cache.documents.findIndex(x => x.id === currentDocId);
      if (idx >= 0) cache.documents[idx] = { ...cache.documents[idx], ...updated };
      showToast('Document mis à jour');
    } else {
      const created = await API.create('documents', data);
      cache.documents.unshift(created);
      showToast('Document ajouté');
    }
    closeModal('modal-document');
    renderDocumentsAdmin();
  } catch (e) { showToast('Erreur: ' + e.message, 'error'); }
  finally { btn.disabled = false; btn.innerHTML = '<i class="fas fa-save"></i> Enregistrer'; }
}

function deleteDoc(id) {
  const d = cache.documents.find(x => x.id === id);
  confirmAction(`Supprimer le document "${d ? d.titre : ''}" ?`, async () => {
    await API.delete('documents', id);
    cache.documents = cache.documents.filter(x => x.id !== id);
    renderDocumentsAdmin();
    showToast('Document supprimé');
  });
}
window.deleteDoc = deleteDoc;

// ── STATISTIQUES ─────────────────────────────────────────
function renderStats() {
  const p = cache.paroisses;
  const actives = p.filter(x => x.statut === 'active').length;
  const totalMb = p.reduce((s, x) => s + (parseInt(x.nb_membres) || 0), 0);
  const taux = p.length ? Math.round(actives / p.length * 100) : 0;
  document.getElementById('stat-total-p').textContent = p.length;
  document.getElementById('stat-total-mb').textContent = totalMb.toLocaleString('fr-FR');
  document.getElementById('stat-taux').textContent = taux + '%';
  renderChartRegions('chart-stat-regions');
  renderChartStatuts('chart-stat-statuts');
}

// ── GRADES ───────────────────────────────────────────────
function renderGrades() {
  const container = document.getElementById('grades-container');
  let html = '';
  ECC_GRADE_CATEGORIES.forEach(cat => {
    html += `<div class="card grades-section" style="margin-bottom:20px">
      <div class="card-header"><h3 style="font-size:0.95rem;font-weight:700;color:var(--ecc-blue)"><i class="fas fa-award"></i> ${h(cat.label)}</h3></div>
      <div class="card-body" style="padding:16px">
        <div class="table-responsive">
          <table class="grades-table">
            <thead><tr><th>Onction</th><th>Grade actuel (FR)</th><th>Harmonisation (FR)</th><th>Harmonisation (EN)</th></tr></thead>
            <tbody>
              ${cat.grades.map(g => {
                const isBasc = g.fr_harmonise === '→ Lignée Leaders' || g.fr_harmonise === '→ Vénérables Séniors Maman Woly';
                return `<tr ${isBasc ? 'style="opacity:0.6"' : ''}>
                  <td><span class="onction-badge">${g.onction}</span></td>
                  <td>${h(g.fr_actuel)}</td>
                  <td>${isBasc ? `<span class="basculement"><i class="fas fa-arrow-right"></i> ${g.fr_harmonise}</span>` : h(g.fr_harmonise)}</td>
                  <td>${h(g.en)}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  });
  container.innerHTML = html;
}

window.onTerrainTypeChange = function() {
  const val = document.querySelector('input[name="terrain_type"]:checked')?.value;
  const grp = document.getElementById('fp-terrain-titulaire-group');
  if (grp) grp.style.display = val === 'prive' ? 'block' : 'none';
};

// ── RESPONSABLES ─────────────────────────────────────────
let currentRespId = null;

function buildRespGeoSelects() {
  if (!window.GEO_ECC) return;
  const rspRegion = document.getElementById('rsp-region');
  if (!rspRegion || rspRegion.options.length > 1) return;
  GEO_ECC.forEach(r => { rspRegion.innerHTML += `<option value="${r.id}">${r.nom}</option>`; });
}

window.onRespLevelChange = function() {
  const level = document.getElementById('rsp-level')?.value;
  const selProvince = document.getElementById('rsp-province');
  const selDistrict = document.getElementById('rsp-district');
  const selZone = document.getElementById('rsp-zone');
  const selRegion = document.getElementById('rsp-region');
  if (!selProvince) return;
  selProvince.style.display = ['province','district','zone'].includes(level) ? 'block' : 'none';
  selDistrict.style.display = ['district','zone'].includes(level) ? 'block' : 'none';
  selZone.style.display = level === 'zone' ? 'block' : 'none';
  // populate province on region change
  if (!selRegion._respBound) {
    selRegion._respBound = true;
    selRegion.addEventListener('change', () => {
      selProvince.innerHTML = '<option value="">— Province —</option>';
      selDistrict.innerHTML = '<option value="">— District —</option>';
      selZone.innerHTML = '<option value="">— Zone —</option>';
      const r = GEO_ECC.find(x => x.id === selRegion.value);
      if (r) r.provinces.forEach(p => { selProvince.innerHTML += `<option value="${p.id}">${p.nom}</option>`; });
    });
    selProvince.addEventListener('change', () => {
      selDistrict.innerHTML = '<option value="">— District —</option>';
      selZone.innerHTML = '<option value="">— Zone —</option>';
      const r = GEO_ECC.find(x => x.id === selRegion.value);
      const prov = r?.provinces.find(x => x.id === selProvince.value);
      if (prov) prov.districts.forEach(d => { selDistrict.innerHTML += `<option value="${d.id}">${d.nom}</option>`; });
    });
    selDistrict.addEventListener('change', () => {
      selZone.innerHTML = '<option value="">— Zone —</option>';
      const r = GEO_ECC.find(x => x.id === selRegion.value);
      const prov = r?.provinces.find(x => x.id === selProvince.value);
      const dist = prov?.districts.find(x => x.id === selDistrict.value);
      if (dist) dist.zones.forEach(z => { selZone.innerHTML += `<option value="${z.id}">${z.nom}</option>`; });
    });
  }
};

function collectRespGeoInfo() {
  const level = document.getElementById('rsp-level')?.value;
  const rId = document.getElementById('rsp-region')?.value;
  const pId = document.getElementById('rsp-province')?.value;
  const dId = document.getElementById('rsp-district')?.value;
  const zId = document.getElementById('rsp-zone')?.value;
  const region = GEO_ECC.find(x => x.id === rId);
  const prov = region?.provinces.find(x => x.id === pId);
  const dist = prov?.districts.find(x => x.id === dId);
  const zone = dist?.zones.find(x => x.id === zId);
  let levelId = '', levelNom = '';
  if (level === 'region') { levelId = rId; levelNom = region?.nom || ''; }
  else if (level === 'province') { levelId = pId; levelNom = prov?.nom || ''; }
  else if (level === 'district') { levelId = dId; levelNom = dist?.nom || ''; }
  else if (level === 'zone') { levelId = zId; levelNom = zone?.nom || ''; }
  return { levelId, levelNom, region_id: rId, province_id: pId || '', district_id: dId || '' };
}

function renderResponsables() {
  const filterLevel = document.getElementById('filter-resp-level')?.value || '';
  const filterRegion = document.getElementById('filter-resp-region')?.value || '';
  // Populate filter-resp-region
  const frSel = document.getElementById('filter-resp-region');
  if (frSel && frSel.options.length <= 1) {
    GEO_ECC.forEach(r => { frSel.innerHTML += `<option value="${r.id}">${r.nom}</option>`; });
  }
  const levels = ['region','province','district','zone'];
  levels.forEach(lv => {
    const grid = document.getElementById(`resp-grid-${lv}`);
    const section = document.getElementById(`resp-level-${lv}`);
    if (!grid || !section) return;
    // Filter visibility
    if (filterLevel && filterLevel !== lv) { section.style.display = 'none'; return; }
    section.style.display = '';
    let data = cache.responsables.filter(r => r.level_type === lv);
    if (filterRegion) data = data.filter(r => r.region_id === filterRegion);
    if (!data.length) {
      grid.innerHTML = `<div class="resp-empty"><i class="fas fa-user-plus"></i> Aucun responsable défini pour ce niveau. <a href="#" onclick="openAddResponsable('${lv}')" style="color:var(--ecc-blue)">Ajouter</a></div>`;
      return;
    }
    grid.innerHTML = data.map(r => `
      <div class="resp-card">
        <div class="resp-card-actions">
          <button class="btn-icon edit" title="Modifier" onclick="editResponsable('${r.id}')"><i class="fas fa-edit"></i></button>
          <button class="btn-icon del" title="Supprimer" onclick="deleteResponsable('${r.id}')"><i class="fas fa-trash"></i></button>
        </div>
        <div class="resp-card-level"><i class="fas fa-${lv === 'region' ? 'globe-africa' : lv === 'province' ? 'map' : lv === 'district' ? 'map-marker-alt' : 'location-arrow'}"></i> ${h(r.level_nom || '')}</div>
        <div class="resp-card-name">${h(r.prenom || '')} ${h(r.nom || '')}</div>
        <div class="resp-card-grade">${h(r.grade || '—')}</div>
        <div class="resp-card-contact">
          ${r.telephone ? `<span><i class="fas fa-phone" style="color:var(--ecc-blue);width:14px"></i> ${h(r.telephone)}</span>` : ''}
          ${r.email ? `<span><i class="fas fa-envelope" style="color:var(--ecc-blue);width:14px"></i> ${h(r.email)}</span>` : ''}
        </div>
      </div>`);
  });
}

function openAddResponsable(preLevel = 'region') {
  document.getElementById('modal-resp-title').innerHTML = '<i class="fas fa-plus"></i> Nouveau responsable';
  document.getElementById('rsp-level').value = preLevel;
  document.getElementById('rsp-nom').value = '';
  document.getElementById('rsp-prenom').value = '';
  document.getElementById('rsp-grade').value = '';
  document.getElementById('rsp-tel').value = '';
  document.getElementById('rsp-email').value = '';
  currentRespId = null;
  openModal('modal-responsable');
  buildRespGeoSelects();
  onRespLevelChange();
}
window.openAddResponsable = openAddResponsable;

function editResponsable(id) {
  const r = cache.responsables.find(x => x.id === id);
  if (!r) return;
  document.getElementById('modal-resp-title').innerHTML = '<i class="fas fa-edit"></i> Modifier le responsable';
  document.getElementById('rsp-level').value = r.level_type || 'region';
  document.getElementById('rsp-nom').value = r.nom || '';
  document.getElementById('rsp-prenom').value = r.prenom || '';
  document.getElementById('rsp-grade').value = r.grade || '';
  document.getElementById('rsp-tel').value = r.telephone || '';
  document.getElementById('rsp-email').value = r.email || '';
  currentRespId = id;
  openModal('modal-responsable');
  buildRespGeoSelects();
  onRespLevelChange();
  // Restaurer valeurs geo
  setTimeout(() => {
    if (r.region_id) {
      const rSel = document.getElementById('rsp-region');
      if (rSel) { rSel.value = r.region_id; rSel.dispatchEvent(new Event('change')); }
      setTimeout(() => {
        if (r.province_id) {
          const pSel = document.getElementById('rsp-province');
          if (pSel) { pSel.value = r.province_id; pSel.dispatchEvent(new Event('change')); }
          setTimeout(() => {
            if (r.district_id) {
              const dSel = document.getElementById('rsp-district');
              if (dSel) { dSel.value = r.district_id; dSel.dispatchEvent(new Event('change')); }
              setTimeout(() => {
                if (r.level_id && r.level_type === 'zone') { const zSel = document.getElementById('rsp-zone'); if (zSel) zSel.value = r.level_id; }
              }, 50);
            }
          }, 50);
        }
      }, 50);
    } else if (r.level_id) {
      const rSel = document.getElementById('rsp-region');
      if (rSel) rSel.value = r.level_id;
    }
  }, 100);
}
window.editResponsable = editResponsable;

async function saveResponsable() {
  const nom = document.getElementById('rsp-nom')?.value.trim();
  if (!nom) { showToast('Le nom est requis', 'error'); return; }
  const geo = collectRespGeoInfo();
  if (!geo.levelId) { showToast('Veuillez sélectionner le niveau géographique', 'error'); return; }
  const data = {
    level_type: document.getElementById('rsp-level')?.value,
    level_id: geo.levelId,
    level_nom: geo.levelNom,
    nom,
    prenom: document.getElementById('rsp-prenom')?.value.trim() || '',
    grade: document.getElementById('rsp-grade')?.value.trim() || '',
    telephone: document.getElementById('rsp-tel')?.value.trim() || '',
    email: document.getElementById('rsp-email')?.value.trim() || '',
    region_id: geo.region_id || '',
    province_id: geo.province_id || '',
    district_id: geo.district_id || ''
  };
  try {
    if (currentRespId) {
      const updated = await API.update('responsables', currentRespId, data);
      const idx = cache.responsables.findIndex(x => x.id === currentRespId);
      if (idx >= 0) cache.responsables[idx] = { ...cache.responsables[idx], ...updated };
      showToast('Responsable mis à jour');
    } else {
      const created = await API.create('responsables', data);
      cache.responsables.push(created);
      showToast('Responsable ajouté');
    }
    closeModal('modal-responsable');
    renderResponsables();
  } catch (e) { showToast('Erreur: ' + e.message, 'error'); }
}

function deleteResponsable(id) {
  const r = cache.responsables.find(x => x.id === id);
  confirmAction(`Supprimer le responsable "${r ? r.prenom + ' ' + r.nom : ''}" ?`, async () => {
    await API.delete('responsables', id);
    cache.responsables = cache.responsables.filter(x => x.id !== id);
    renderResponsables();
    showToast('Responsable supprimé');
  });
}
window.deleteResponsable = deleteResponsable;

// ── EXPORT PAGE INIT ─────────────────────────────────────
function renderExportPage() {
  // Populate export-hier-level choices
  const levelSel = document.getElementById('export-hier-level');
  const valueSel = document.getElementById('export-hier-value');
  if (!levelSel || !valueSel) return;
  function fillHierValue() {
    const level = levelSel.value;
    valueSel.innerHTML = '<option value="">— Sélectionner —</option>';
    if (level === 'region') {
      GEO_ECC.forEach(r => { valueSel.innerHTML += `<option value="${r.id}" data-nom="${r.nom}">${r.nom}</option>`; });
    } else if (level === 'province') {
      GEO_ECC.forEach(r => { r.provinces.forEach(p => { valueSel.innerHTML += `<option value="${p.id}" data-nom="${p.nom}" data-region="${r.id}">${p.nom} (${r.nom})</option>`; }); });
    } else if (level === 'district') {
      GEO_ECC.forEach(r => { r.provinces.forEach(p => { p.districts.forEach(d => { valueSel.innerHTML += `<option value="${d.id}" data-nom="${d.nom}" data-province="${p.id}" data-region="${r.id}">${d.nom} (${p.nom})</option>`; }); }); });
    } else if (level === 'zone') {
      GEO_ECC.forEach(r => { r.provinces.forEach(p => { p.districts.forEach(d => { d.zones.forEach(z => { valueSel.innerHTML += `<option value="${z.id}" data-nom="${z.nom}" data-district="${d.id}" data-province="${p.id}" data-region="${r.id}">${z.nom} (${d.nom})</option>`; }); }); }); });
    }
  }
  if (!levelSel._hierBound) {
    levelSel._hierBound = true;
    levelSel.addEventListener('change', fillHierValue);
  }
  fillHierValue();
}

function getHierFilteredParoisses() {
  const level = document.getElementById('export-hier-level')?.value;
  const valueId = document.getElementById('export-hier-value')?.value;
  if (!valueId) return null;
  let data = cache.paroisses;
  if (level === 'region') data = data.filter(p => p.region_id === valueId);
  else if (level === 'province') data = data.filter(p => p.province_id === valueId);
  else if (level === 'district') data = data.filter(p => p.district_id === valueId);
  else if (level === 'zone') data = data.filter(p => p.zone_id === valueId);
  return data;
}

function exportHierExcel() {
  const data = getHierFilteredParoisses();
  if (data === null) { showToast('Veuillez sélectionner une valeur', 'error'); return; }
  const level = document.getElementById('export-hier-level')?.value;
  const nomVal = document.getElementById('export-hier-value')?.options[document.getElementById('export-hier-value').selectedIndex]?.getAttribute('data-nom') || '';
  const rows = data.map(p => ({
    'Nom Paroisse': p.paroisse_nom || '', 'Responsable': `${p.resp_prenom || ''} ${p.resp_nom || ''}`.trim(),
    'Grade': p.resp_grade || '', 'Téléphone': p.resp_telephone || '',
    'Région': p.region_nom || '', 'Province': p.province || '', 'District': p.district || '',
    'Zone': p.zone || '', 'Quartier': p.quartier || '', 'Adresse': p.adresse || '',
    'Latitude': p.latitude || '', 'Longitude': p.longitude || '',
    'Terrain': p.terrain_type === 'public' ? 'Public (Église)' : p.terrain_type === 'prive' ? `Privé (${p.terrain_titulaire || ''})` : 'Non précisé',
    'Statut': p.statut || '', 'Fidèles': p.nb_membres || 0
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Paroisses');
  XLSX.writeFile(wb, `ECC_${level}_${nomVal}_${new Date().toISOString().slice(0,10)}.xlsx`);
  showToast('Export Excel téléchargé !');
}

function exportHierPDF() {
  const data = getHierFilteredParoisses();
  if (data === null) { showToast('Veuillez sélectionner une valeur', 'error'); return; }
  const level = document.getElementById('export-hier-level')?.value;
  const nomVal = document.getElementById('export-hier-value')?.options[document.getElementById('export-hier-value').selectedIndex]?.getAttribute('data-nom') || '';
  const win = window.open('', '_blank');
  const date = new Date().toLocaleDateString('fr-FR', { year:'numeric', month:'long', day:'numeric' });
  const rows = data.map((p, i) => `<tr>
    <td>${i+1}</td><td><strong>${h(p.paroisse_nom || '—')}</strong></td>
    <td>${h(p.resp_prenom || '')} ${h(p.resp_nom || '')}</td><td>${h(p.resp_grade || '—')}</td>
    <td>${h(p.district || '—')}</td><td>${h(p.zone || '—')}</td><td>${h(p.quartier || '—')}</td>
    <td>${h(p.resp_telephone || '—')}</td>
    <td>${p.terrain_type === 'public' ? '<span style="color:#276749">Église</span>' : p.terrain_type === 'prive' ? `<span style="color:#C0392B">Privé</span>` : '—'}</td>
    <td>${p.statut === 'active' ? '<span style="color:#276749">Active</span>' : p.statut === 'suspendu' ? '<span style="color:#C0392B">Suspendu</span>' : p.statut || '—'}</td>
  </tr>`).join('');
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Export ECC</title>
  <style>body{font-family:'Segoe UI',sans-serif;font-size:11px;padding:20px}h1{color:#1A3A6B;font-size:16px}h2{color:#1A3A6B;font-size:13px}table{width:100%;border-collapse:collapse}th{background:#1A3A6B;color:#fff;padding:8px}td{padding:7px;border-bottom:1px solid #e5e7eb}tr:nth-child(even)td{background:#f8faff}</style>
  </head><body><h1>Recensement des Paroisses — ECC Bénin</h1>
  <h2>${h(level.charAt(0).toUpperCase() + level.slice(1))} : ${h(nomVal)}</h2>
  <p style="color:#666;font-size:10px">CSMO Bénin · ${date} · Total : ${data.length} paroisse(s)</p>
  <table><thead><tr><th>#</th><th>Nom paroisse</th><th>Responsable</th><th>Grade</th><th>District</th><th>Zone</th><th>Quartier</th><th>Téléphone</th><th>Terrain</th><th>Statut</th></tr></thead>
  <tbody>${rows}</tbody></table></body></html>`);
  win.document.close();
  setTimeout(() => win.print(), 500);
}

// ── EXPORT ────────────────────────────────────────────────
function exportExcel() {
  const data = cache.paroisses.map(p => ({
    'Nom Paroisse': p.paroisse_nom || '', 'Responsable': `${p.resp_prenom || ''} ${p.resp_nom || ''}`.trim(),
    'Grade': p.resp_grade || '', 'Téléphone': p.resp_telephone || '', 'Email': p.resp_email || '',
    'Région': p.region_nom || '', 'Province': p.province || '', 'District': p.district || '',
    'Zone': p.zone || '', 'Quartier': p.quartier || '', 'Adresse': p.adresse || '',
    'Latitude': p.latitude || '', 'Longitude': p.longitude || '',
    'Statut': p.statut || 'en_cours', 'Fidèles': p.nb_membres || 0,
    'Date création': p.date_creation || '', 'Date soumission': p.date_soumission ? new Date(p.date_soumission).toLocaleDateString('fr-FR') : ''
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Paroisses');
  XLSX.writeFile(wb, `ECC_Paroisses_${new Date().toISOString().slice(0,10)}.xlsx`);
  showToast('Export Excel téléchargé !');
}

function exportRecenseursExcel() {
  const data = cache.recenseurs.map(r => ({
    'Nom': r.nom || '', 'Prénom': r.prenom || '', 'Identifiant': r.identifiant || '',
    'Téléphone': r.telephone || '', 'Zone': r.zone || '',
    'Statut': r.actif ? 'Actif' : 'Inactif',
    'Paroisses soumises': cache.paroisses.filter(p => p.recenseur_id === r.id).length
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Recenseurs');
  XLSX.writeFile(wb, `ECC_Recenseurs_${new Date().toISOString().slice(0,10)}.xlsx`);
  showToast('Export recenseurs téléchargé !');
}

function exportPDF() {
  const regionFilter = document.getElementById('export-region-pdf')?.value;
  const statutFilter = document.getElementById('export-statut-pdf')?.value;
  let data = cache.paroisses;
  if (regionFilter) data = data.filter(p => p.region_id === regionFilter);
  if (statutFilter) data = data.filter(p => (p.statut || 'en_cours') === statutFilter);
  const win = window.open('', '_blank');
  const date = new Date().toLocaleDateString('fr-FR', { year:'numeric', month:'long', day:'numeric' });
  const rows = data.map((p, i) => `<tr>
    <td>${i+1}</td><td><strong>${h(p.paroisse_nom || '—')}</strong></td>
    <td>${h(p.resp_prenom || '')} ${h(p.resp_nom || '')}</td><td>${h(p.resp_grade || '—')}</td>
    <td>${h(p.region_nom || '—')}</td><td>${h(p.district || '—')}</td>
    <td>${h(p.quartier || '—')}</td><td>${h(p.resp_telephone || '—')}</td>
    <td>${p.statut === 'active' ? '<span style="color:#276749;font-weight:700">Active</span>' : p.statut === 'suspendu' ? '<span style="color:#C0392B">Suspendu</span>' : '<span style="color:#B7791F">En attente</span>'}</td>
  </tr>`).join('');
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Recensement ECC</title>
  <style>body{font-family:'Segoe UI',sans-serif;font-size:11px;padding:20px}h1{color:#1A3A6B;font-size:16px}table{width:100%;border-collapse:collapse}th{background:#1A3A6B;color:#fff;padding:8px}td{padding:7px;border-bottom:1px solid #e5e7eb}tr:nth-child(even)td{background:#f8faff}</style>
  </head><body><h1>Recensement des Paroisses — ECC Bénin</h1>
  <p style="color:#666;font-size:10px">CSMO Bénin · ${date} · Total : ${data.length} paroisse(s)</p>
  <table><thead><tr><th>#</th><th>Nom paroisse</th><th>Responsable</th><th>Grade</th><th>Région</th><th>District</th><th>Quartier</th><th>Téléphone</th><th>Statut</th></tr></thead>
  <tbody>${rows}</tbody></table></body></html>`);
  win.document.close();
  setTimeout(() => win.print(), 500);
}

// ── MODAL HELPERS ─────────────────────────────────────────
function openModal(id) { document.getElementById(id)?.classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id)?.classList.add('hidden'); }

// ── FILE TO DATA URL ──────────────────────────────────────
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = e => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ── GALERIE HERO ──────────────────────────────────────────
let gallerySlides = [];
let editingSlideId = null;

async function renderGalerie() {
  const listEl = document.getElementById('galerie-list');
  if (!listEl) return;
  listEl.innerHTML = '<div style="text-align:center;padding:40px;color:var(--ecc-gray-light)"><i class="fas fa-spinner fa-spin" style="font-size:2rem"></i></div>';
  try {
    const resp = await API.get('hero_gallery', { limit: 50, sort: 'ordre' });
    gallerySlides = resp.data || [];
  } catch(e) { gallerySlides = []; }

  if (!gallerySlides.length) {
    listEl.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--ecc-gray-light)">
      <i class="fas fa-images" style="font-size:3rem;opacity:0.3;display:block;margin-bottom:12px"></i>
      <p>Aucune image dans la galerie. Cliquez sur « Ajouter une image » pour commencer.</p>
      <p style="font-size:0.82rem;margin-top:8px;color:var(--ecc-gray)">Par défaut, 3 images pré-chargées seront affichées sur la page d'accueil.</p>
    </div>`;
    return;
  }

  listEl.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px">
    ${gallerySlides.map((s, i) => `
      <div style="background:#fff;border-radius:12px;border:1px solid #e8eef6;overflow:hidden;box-shadow:0 2px 10px rgba(26,58,107,0.06)">
        <div style="width:100%;height:160px;background:#f0f4f8;position:relative;overflow:hidden">
          ${s.image_url ? `<img src="${escH(s.image_url)}" style="width:100%;height:100%;object-fit:cover" alt="" onerror="this.style.display='none'">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:#9ca3af"><i class="fas fa-image" style="font-size:2rem"></i></div>`}
          <div style="position:absolute;top:8px;left:8px;background:rgba(15,35,71,0.7);color:#fff;font-size:0.72rem;font-weight:700;padding:3px 9px;border-radius:20px">Slide ${i+1}</div>
        </div>
        <div style="padding:14px 16px">
          ${s.caption ? `<p style="font-size:0.83rem;color:var(--ecc-gray);font-style:italic;margin-bottom:10px;line-height:1.4">"${escH(s.caption)}"</p>` : `<p style="font-size:0.8rem;color:#ccc;margin-bottom:10px;font-style:italic">Aucun texte</p>`}
          <div style="font-size:0.75rem;color:var(--ecc-gray-light);margin-bottom:12px">Ordre: ${s.ordre || i+1}</div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-secondary btn-sm" style="flex:1" onclick="editSlide('${s.id}')"><i class="fas fa-edit"></i> Modifier</button>
            <button class="btn btn-sm" style="flex:1;background:#fde8e8;color:#c0392b;border:1px solid #fca5a5" onclick="deleteSlide('${s.id}')"><i class="fas fa-trash"></i> Supprimer</button>
          </div>
        </div>
      </div>`).join('')}
  </div>`;
}

function openSlideModal(slide = null) {
  editingSlideId = slide ? slide.id : null;
  const modal = document.getElementById('modal-slide');
  if (!modal) return;
  document.getElementById('slide-modal-title').innerHTML = slide
    ? '<i class="fas fa-edit"></i> Modifier l\'image'
    : '<i class="fas fa-plus"></i> Ajouter une image';
  document.getElementById('slide-image-url').value = slide ? (slide.image_url || '') : '';
  document.getElementById('slide-caption').value = slide ? (slide.caption || '') : '';
  document.getElementById('slide-ordre').value = slide ? (slide.ordre || 1) : (gallerySlides.length + 1);
  updateSlidePreview();
  modal.style.display = 'flex';
}

function updateSlidePreview() {
  const url = document.getElementById('slide-image-url')?.value;
  const preview = document.getElementById('slide-preview');
  if (!preview) return;
  if (url) {
    preview.innerHTML = `<img src="${escH(url)}" style="width:100%;height:100%;object-fit:cover" alt="" onerror="this.innerHTML='<span style=\\'color:#9ca3af;font-size:0.85rem\\'><i class=\\'fas fa-exclamation-circle\\'></i> URL invalide ou image inaccessible</span>'">`;
  } else {
    preview.innerHTML = '<span style="color:#9ca3af;font-size:0.85rem"><i class="fas fa-image" style="margin-right:6px"></i>Aperçu de l\'image</span>';
  }
}

async function saveSlide() {
  const url = document.getElementById('slide-image-url')?.value?.trim();
  const caption = document.getElementById('slide-caption')?.value?.trim();
  const ordre = parseInt(document.getElementById('slide-ordre')?.value) || 1;
  if (!url) { showToast('URL de l\'image requise', 'error'); return; }
  const data = { image_url: url, caption, ordre };
  try {
    if (editingSlideId) {
      await API.put('hero_gallery', editingSlideId, data);
      showToast('Image mise à jour !');
    } else {
      await API.post('hero_gallery', data);
      showToast('Image ajoutée à la galerie !');
    }
    document.getElementById('modal-slide').style.display = 'none';
    renderGalerie();
  } catch(e) { showToast('Erreur: ' + e.message, 'error'); }
}

function editSlide(id) {
  const slide = gallerySlides.find(s => s.id === id);
  if (slide) openSlideModal(slide);
}
window.editSlide = editSlide;

function deleteSlide(id) {
  const s = gallerySlides.find(x => x.id === id);
  confirmAction('Supprimer cette image de la galerie ?', async () => {
    await API.delete('hero_gallery', id);
    showToast('Image supprimée');
    renderGalerie();
  });
}
window.deleteSlide = deleteSlide;

function escH(str) {
  return String(str || '').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── CARTE SEARCH ──────────────────────────────────────────
let mapSelectedParoisse = null;

function renderCarteSearch() {
  // Remplir le filtre région
  const regionSel = document.getElementById('map-search-region');
  if (regionSel && regionSel.options.length <= 1 && window.GEO_ECC) {
    GEO_ECC.forEach(r => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = r.nom;
      regionSel.appendChild(opt);
    });
  }
  doMapSearch();
}

function doMapSearch() {
  const query = (document.getElementById('map-search-input')?.value || '').toLowerCase().trim();
  const region = document.getElementById('map-search-region')?.value || '';
  const container = document.getElementById('map-search-results');
  if (!container) return;

  let data = cache.paroisses;
  if (region) data = data.filter(p => p.region_id === region);
  if (query) {
    data = data.filter(p =>
      (p.paroisse_nom || '').toLowerCase().includes(query) ||
      (p.resp_nom || '').toLowerCase().includes(query) ||
      (p.resp_prenom || '').toLowerCase().includes(query) ||
      (p.district || '').toLowerCase().includes(query) ||
      (p.zone || '').toLowerCase().includes(query) ||
      (p.matricule || '').toLowerCase().includes(query)
    );
  }

  if (!data.length) {
    container.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><i class="fas fa-search"></i><p>Aucune paroisse trouvée</p></div>';
    return;
  }

  container.innerHTML = data.slice(0, 50).map(p => {
    const statut = p.statut || 'en_cours';
    const badgeClass = statut === 'active' ? 'badge-active' : statut === 'suspendu' ? 'badge-suspended' : 'badge-pending';
    const hasGPS = p.latitude && p.longitude;
    return `<div onclick="selectMapParoisse('${p.id}')" style="background:#fff;border:1.5px solid var(--ecc-gray-pale);border-radius:10px;padding:14px 16px;cursor:pointer;transition:all 0.18s;${mapSelectedParoisse?.id === p.id ? 'border-color:var(--ecc-blue);background:var(--ecc-blue-ultra);' : ''}" onmouseover="this.style.borderColor='var(--ecc-blue-light)'" onmouseout="this.style.borderColor='${mapSelectedParoisse?.id === p.id ? 'var(--ecc-blue)' : 'var(--ecc-gray-pale)'}'">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
        <strong style="font-size:0.9rem;color:var(--ecc-dark)">${h(p.paroisse_nom || '—')}</strong>
        <span class="badge ${badgeClass}" style="font-size:0.7rem">${statut === 'active' ? 'Active' : statut === 'suspendu' ? 'Suspendu' : 'En cours'}</span>
      </div>
      <div style="font-size:0.8rem;color:var(--ecc-gray);display:flex;flex-direction:column;gap:2px">
        <span><i class="fas fa-user" style="width:14px;color:var(--ecc-blue)"></i> ${h(p.resp_prenom || '')} ${h(p.resp_nom || '')}</span>
        <span><i class="fas fa-map-marker-alt" style="width:14px;color:var(--ecc-blue)"></i> ${h(p.district || '')}${p.zone ? ' — ' + h(p.zone) : ''}</span>
        ${p.matricule ? `<span><i class="fas fa-barcode" style="width:14px;color:var(--ecc-blue)"></i> <code style="font-size:0.78rem;color:var(--benin-vert)">${h(p.matricule)}</code></span>` : ''}
        ${hasGPS ? `<span style="color:var(--ecc-success)"><i class="fas fa-satellite" style="width:14px"></i> GPS disponible</span>` : '<span style="color:var(--ecc-warning)"><i class="fas fa-exclamation-triangle" style="width:14px"></i> GPS manquant</span>'}
      </div>
    </div>`;
  }).join('');
}

window.selectMapParoisse = function(id) {
  const p = cache.paroisses.find(x => x.id === id);
  if (!p) return;
  mapSelectedParoisse = p;
  doMapSearch();

  const infoEl = document.getElementById('map-selected-info');
  const nameEl = document.getElementById('map-selected-name');
  const detailEl = document.getElementById('map-selected-details');
  const btnOpen = document.getElementById('btn-open-map-selected');

  if (infoEl) infoEl.style.display = 'block';
  if (nameEl) nameEl.textContent = p.paroisse_nom || '—';
  if (detailEl) detailEl.innerHTML = `
    <strong>Responsable:</strong> ${h(p.resp_prenom || '')} ${h(p.resp_nom || '')} · ${h(p.resp_grade || '')}<br>
    <strong>District:</strong> ${h(p.district || '—')} · <strong>Zone:</strong> ${h(p.zone || '—')}<br>
    ${p.matricule ? `<strong>Matricule:</strong> <code style="color:var(--benin-vert);font-weight:700">${h(p.matricule)}</code><br>` : ''}
    ${p.latitude ? `<strong>GPS:</strong> ${p.latitude}, ${p.longitude}` : '<em style="color:var(--ecc-warning)">GPS non renseigné</em>'}
  `;
  if (btnOpen) {
    btnOpen.disabled = false;
    btnOpen.onclick = () => {
      const url = p.latitude
        ? `carte.html#lat=${p.latitude}&lng=${p.longitude}&nom=${encodeURIComponent(p.paroisse_nom || '')}`
        : `carte.html#search=${encodeURIComponent(p.paroisse_nom || '')}`;
      window.open(url, '_blank');
    };
  }
};

// ── EVENTS ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  if (!AUTH.isAdmin()) return;

  // Navigation
  document.querySelectorAll('.admin-nav-link').forEach(link => {
    link.addEventListener('click', (e) => { e.preventDefault(); navigateAdmin(link.dataset.page); });
  });

  // Sidebar collapse
  document.getElementById('collapse-btn')?.addEventListener('click', () => {
    document.getElementById('admin-sidebar').classList.toggle('collapsed');
    document.getElementById('admin-main').classList.toggle('collapsed');
  });

  // Mobile sidebar
  document.getElementById('mobile-sidebar-btn')?.addEventListener('click', () => {
    document.getElementById('admin-sidebar').classList.toggle('mobile-open');
  });

  // Logout
  ['btn-logout', 'btn-logout2'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => { AUTH.logout(); window.location.href = 'index.html'; });
  });

  // Modal close (data-close)
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll('.modal-overlay').forEach(ov => {
    ov.addEventListener('click', (e) => { if (e.target === ov) ov.classList.add('hidden'); });
  });

  // ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
  });

  // Save buttons
  document.getElementById('btn-save-paroisse')?.addEventListener('click', saveParoisse);
  document.getElementById('btn-save-recenseur')?.addEventListener('click', saveRecenseur);
  document.getElementById('btn-save-actu')?.addEventListener('click', saveActu);
  document.getElementById('btn-save-doc')?.addEventListener('click', saveDoc);

  // Add buttons
  document.getElementById('btn-add-paroisse')?.addEventListener('click', openAddParoisse);
  document.getElementById('btn-add-recenseur')?.addEventListener('click', openAddRecenseur);
  document.getElementById('btn-add-actu')?.addEventListener('click', openAddActu);
  document.getElementById('btn-add-doc')?.addEventListener('click', openAddDoc);
  document.getElementById('btn-add-responsable')?.addEventListener('click', () => openAddResponsable());
  document.getElementById('btn-save-responsable')?.addEventListener('click', saveResponsable);

  // Galerie Hero
  document.getElementById('btn-add-slide')?.addEventListener('click', () => openSlideModal());
  document.getElementById('btn-save-slide')?.addEventListener('click', saveSlide);
  document.getElementById('btn-cancel-slide')?.addEventListener('click', () => { document.getElementById('modal-slide').style.display = 'none'; });
  document.getElementById('btn-close-slide-modal')?.addEventListener('click', () => { document.getElementById('modal-slide').style.display = 'none'; });
  document.getElementById('slide-image-url')?.addEventListener('input', updateSlidePreview);
  document.getElementById('modal-slide')?.addEventListener('click', (e) => { if (e.target === document.getElementById('modal-slide')) document.getElementById('modal-slide').style.display = 'none'; });
  document.getElementById('filter-resp-level')?.addEventListener('change', renderResponsables);
  document.getElementById('filter-resp-region')?.addEventListener('change', renderResponsables);

  // Search & filters
  document.getElementById('search-paroisses')?.addEventListener('input', (e) => renderParoisses(e.target.value));
  document.getElementById('filter-region-p')?.addEventListener('change', () => renderParoisses());
  document.getElementById('filter-statut-p')?.addEventListener('change', () => renderParoisses());
  document.getElementById('search-recenseurs')?.addEventListener('input', (e) => renderRecenseurs(e.target.value));

  // Carte search events
  document.getElementById('btn-map-search')?.addEventListener('click', doMapSearch);
  document.getElementById('btn-map-reset')?.addEventListener('click', () => {
    const inp = document.getElementById('map-search-input');
    const reg = document.getElementById('map-search-region');
    if (inp) inp.value = '';
    if (reg) reg.value = '';
    mapSelectedParoisse = null;
    const infoEl = document.getElementById('map-selected-info');
    const btnOpen = document.getElementById('btn-open-map-selected');
    if (infoEl) infoEl.style.display = 'none';
    if (btnOpen) btnOpen.disabled = true;
    doMapSearch();
  });
  document.getElementById('map-search-input')?.addEventListener('keyup', (e) => { if (e.key === 'Enter') doMapSearch(); });
  document.getElementById('map-search-region')?.addEventListener('change', doMapSearch);

  // Export
  document.getElementById('btn-export-excel')?.addEventListener('click', exportExcel);
  document.getElementById('btn-export-recenseurs-excel')?.addEventListener('click', exportRecenseursExcel);
  document.getElementById('btn-export-pdf')?.addEventListener('click', exportPDF);
  document.getElementById('btn-export-hier-excel')?.addEventListener('click', exportHierExcel);
  document.getElementById('btn-export-hier-pdf')?.addEventListener('click', exportHierPDF);
  document.getElementById('export-hier-level')?.addEventListener('change', renderExportPage);

  // Confirm cancel
  document.getElementById('confirm-cancel')?.addEventListener('click', () => document.getElementById('confirm-overlay').classList.add('hidden'));

  // Photo preview actualité
  document.getElementById('fa-photo-url')?.addEventListener('input', (e) => {
    const preview = document.getElementById('fa-photo-preview');
    if (e.target.value) { preview.src = e.target.value; preview.style.display = 'block'; }
    else preview.style.display = 'none';
  });
  document.getElementById('fa-photo-file')?.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = await fileToDataUrl(file);
    const preview = document.getElementById('fa-photo-preview');
    preview.src = url;
    preview.style.display = 'block';
  });

  // Fichier PDF nom
  document.getElementById('fd-fichier')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    const nameEl = document.getElementById('fd-fichier-name');
    if (file && nameEl) nameEl.textContent = `Fichier choisi : ${file.name} (${(file.size / 1024).toFixed(0)} KB)`;
  });

  // Charger données
  try {
    await loadCache();
    populateRegionFilters();
    navigateAdmin('dashboard');
  } catch (e) {
    showToast('Erreur de chargement des données', 'error');
    navigateAdmin('dashboard');
  }
});
