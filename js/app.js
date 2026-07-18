/* ============================================================
   RECENSEMENT DES ÉGLISES PAROISSIALES - Application principale
   ============================================================ */

'use strict';

// ===================== UTILITAIRES API =====================
const API = {
    async get(table, params = {}) {
        const qs = new URLSearchParams({ page: 1, limit: 500, ...params }).toString();
        const res = await fetch(`tables/${table}?${qs}`);
        if (!res.ok) throw new Error(`Erreur API: ${res.status}`);
        return res.json();
    },
    async getOne(table, id) {
        const res = await fetch(`tables/${table}/${id}`);
        if (!res.ok) throw new Error(`Erreur API: ${res.status}`);
        return res.json();
    },
    async create(table, data) {
        const res = await fetch(`tables/${table}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(`Erreur API: ${res.status}`);
        return res.json();
    },
    async update(table, id, data) {
        const res = await fetch(`tables/${table}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(`Erreur API: ${res.status}`);
        return res.json();
    },
    async delete(table, id) {
        const res = await fetch(`tables/${table}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error(`Erreur API: ${res.status}`);
    }
};

// ===================== CACHE =====================
let cache = {
    regions: [],
    sous_regions: [],
    eglises: [],
    membres: []
};

async function loadAll() {
    const [r, sr, e, m] = await Promise.all([
        API.get('regions'),
        API.get('sous_regions'),
        API.get('eglises'),
        API.get('membres')
    ]);
    cache.regions = r.data || [];
    cache.sous_regions = sr.data || [];
    cache.eglises = e.data || [];
    cache.membres = m.data || [];
}

// ===================== NAVIGATION =====================
function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    const pageEl = document.getElementById(`page-${page}`);
    if (pageEl) pageEl.classList.add('active');

    const navLink = document.querySelector(`.nav-link[data-page="${page}"]`);
    if (navLink) navLink.classList.add('active');

    const labels = {
        dashboard: 'Tableau de bord',
        regions: 'Régions',
        sous_regions: 'Sous-régions',
        eglises: 'Églises',
        membres: 'Membres',
        recherche: 'Recherche avancée'
    };
    document.getElementById('breadcrumb').textContent = labels[page] || page;

    // Fermer sidebar mobile
    document.getElementById('sidebar').classList.remove('mobile-open');

    // Render de la page
    switch (page) {
        case 'dashboard': renderDashboard(); break;
        case 'regions': renderRegions(); break;
        case 'sous_regions': renderSousRegions(); break;
        case 'eglises': renderEglises(); break;
        case 'membres': renderMembres(); break;
        case 'recherche': break;
    }
}

// ===================== LABELS ET HELPERS =====================
const ROLES_LABELS = {
    charge_paroissial: 'Chargé paroissial',
    secretaire: 'Secrétaire',
    secretaire_adjoint: 'Secrétaire adjoint',
    maitre_choeurs: 'Maître de chœurs',
    adjoint_maitre_choeurs: 'Adjoint maître de chœurs',
    fidele: 'Fidèle'
};

const ROLES_ICONS = {
    charge_paroissial: 'fas fa-star',
    secretaire: 'fas fa-file-alt',
    secretaire_adjoint: 'fas fa-file',
    maitre_choeurs: 'fas fa-music',
    adjoint_maitre_choeurs: 'fas fa-guitar',
    fidele: 'fas fa-user'
};

function getRoleClass(role) {
    const map = {
        charge_paroissial: 'role-charge',
        secretaire: 'role-secretaire',
        secretaire_adjoint: 'role-secretaire_adjoint',
        maitre_choeurs: 'role-maitre',
        adjoint_maitre_choeurs: 'role-adjoint_maitre',
        fidele: 'role-fidele'
    };
    return map[role] || 'role-fidele';
}

function getRegionName(id) {
    const r = cache.regions.find(x => x.id === id);
    return r ? r.nom : '—';
}

function getSousRegionName(id) {
    const sr = cache.sous_regions.find(x => x.id === id);
    return sr ? sr.nom : '—';
}

function getEgliseName(id) {
    const e = cache.eglises.find(x => x.id === id);
    return e ? e.nom : '—';
}

function countSousRegions(regionId) {
    return cache.sous_regions.filter(sr => sr.region_id === regionId).length;
}

function countEglisesForRegion(regionId) {
    return cache.eglises.filter(e => e.region_id === regionId).length;
}

function countEglisesForSR(srId) {
    return cache.eglises.filter(e => e.sous_region_id === srId).length;
}

function countMembresForEglise(egliseId) {
    return cache.membres.filter(m => m.eglise_id === egliseId).length;
}

function initials(nom, prenom) {
    return ((nom || '')[0] || '') + ((prenom || '')[0] || '');
}

// ===================== DASHBOARD =====================
function renderDashboard() {
    document.getElementById('count-regions').textContent = cache.regions.length;
    document.getElementById('count-sous-regions').textContent = cache.sous_regions.length;
    document.getElementById('count-eglises').textContent = cache.eglises.length;
    document.getElementById('count-membres').textContent = cache.membres.length;

    renderHierarchyTree();
    renderRolesSummary();
}

function renderHierarchyTree() {
    const container = document.getElementById('hierarchy-tree');
    if (cache.regions.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-sitemap"></i><p>Aucune donnée. Commencez par ajouter des régions.</p></div>';
        return;
    }

    let html = '';
    cache.regions.forEach(region => {
        const sousRegions = cache.sous_regions.filter(sr => sr.region_id === region.id);
        html += `<div class="tree-region">
            <div class="tree-region-header">
                <i class="fas fa-map"></i> ${escHtml(region.nom)}
                <span style="margin-left:auto;font-size:0.78rem;opacity:0.75">${sousRegions.length} sous-région(s)</span>
            </div>`;

        if (sousRegions.length === 0) {
            html += `<div class="tree-sous-region"><span class="text-muted"><i class="fas fa-info-circle"></i> Aucune sous-région</span></div>`;
        } else {
            sousRegions.forEach(sr => {
                const eglises = cache.eglises.filter(e => e.sous_region_id === sr.id);
                html += `<div class="tree-sous-region">
                    <div class="tree-sous-region-name">
                        <i class="fas fa-map-marker-alt"></i> ${escHtml(sr.nom)}
                        <span class="badge badge-count" style="margin-left:6px">${eglises.length}</span>
                    </div>`;
                if (eglises.length > 0) {
                    html += `<div class="tree-eglise-list">`;
                    eglises.forEach(eg => {
                        html += `<div class="tree-eglise" onclick="openEgliseDetail('${eg.id}')">
                            <i class="fas fa-church"></i> ${escHtml(eg.nom)}
                            <span style="margin-left:auto;font-size:0.72rem">${countMembresForEglise(eg.id)} mbr.</span>
                        </div>`;
                    });
                    html += `</div>`;
                }
                html += `</div>`;
            });
        }
        html += `</div>`;
    });
    container.innerHTML = html;
}

function renderRolesSummary() {
    const container = document.getElementById('roles-summary');
    const roles = Object.keys(ROLES_LABELS);
    let html = '';
    roles.forEach(role => {
        const count = cache.membres.filter(m => m.role === role).length;
        html += `<div class="role-row">
            <span class="role-label">
                <i class="${ROLES_ICONS[role]}" style="color:var(--primary)"></i>
                ${ROLES_LABELS[role]}
            </span>
            <span class="role-count">${count}</span>
        </div>`;
    });
    container.innerHTML = html || '<div class="empty-state">Aucun membre enregistré</div>';
}

// ===================== REGIONS =====================
function renderRegions(filterText = '') {
    const tbody = document.getElementById('tbody-regions');
    let data = cache.regions;
    if (filterText) {
        const q = filterText.toLowerCase();
        data = data.filter(r => r.nom.toLowerCase().includes(q) || (r.responsable || '').toLowerCase().includes(q));
    }

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5"><div class="empty-state"><i class="fas fa-map"></i><p>Aucune région trouvée</p></div></td></tr>`;
        return;
    }

    tbody.innerHTML = data.map(r => `
        <tr>
            <td><strong>${escHtml(r.nom)}</strong></td>
            <td>${escHtml(r.responsable || '—')}</td>
            <td><span class="badge badge-info">${countSousRegions(r.id)}</span></td>
            <td><span class="badge badge-info">${countEglisesForRegion(r.id)}</span></td>
            <td class="actions-cell">
                <button class="btn-icon view" title="Voir les sous-régions" onclick="filterToSousRegions('${r.id}')"><i class="fas fa-eye"></i></button>
                <button class="btn-icon edit" title="Modifier" onclick="editRegion('${r.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-icon delete" title="Supprimer" onclick="deleteRegion('${r.id}')"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function filterToSousRegions(regionId) {
    navigateTo('sous_regions');
    const select = document.getElementById('filter-region-sr');
    if (select) { select.value = regionId; renderSousRegions(); }
}

function openAddRegion() {
    openModal('Nouvelle région', buildRegionForm(), async () => {
        const data = collectRegionForm();
        if (!data.nom) return showToast('Le nom est requis', 'error');
        await API.create('regions', data);
        await loadAll();
        renderRegions();
        updateDashboardStats();
        showToast('Région ajoutée avec succès');
    });
}

function editRegion(id) {
    const reg = cache.regions.find(r => r.id === id);
    if (!reg) return;
    openModal('Modifier la région', buildRegionForm(reg), async () => {
        const data = collectRegionForm();
        if (!data.nom) return showToast('Le nom est requis', 'error');
        await API.update('regions', id, data);
        await loadAll();
        renderRegions();
        showToast('Région mise à jour');
    });
}

function deleteRegion(id) {
    const reg = cache.regions.find(r => r.id === id);
    confirmAction(`Supprimer la région "${reg ? reg.nom : ''}" ? Cette action est irréversible.`, async () => {
        await API.delete('regions', id);
        await loadAll();
        renderRegions();
        renderDashboard();
        showToast('Région supprimée');
    });
}

function buildRegionForm(data = {}) {
    return `
        <div class="form-group">
            <label>Nom de la région <span class="required">*</span></label>
            <input type="text" class="form-control" id="f-region-nom" value="${escHtml(data.nom || '')}" placeholder="Ex: Région Nord">
        </div>
        <div class="form-group">
            <label>Responsable</label>
            <input type="text" class="form-control" id="f-region-resp" value="${escHtml(data.responsable || '')}" placeholder="Nom du responsable">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" id="f-region-desc" rows="3" placeholder="Description de la région...">${escHtml(data.description || '')}</textarea>
        </div>
    `;
}

function collectRegionForm() {
    return {
        nom: document.getElementById('f-region-nom').value.trim(),
        responsable: document.getElementById('f-region-resp').value.trim(),
        description: document.getElementById('f-region-desc').value.trim()
    };
}

// ===================== SOUS-REGIONS =====================
function renderSousRegions(filterText = '') {
    const tbody = document.getElementById('tbody-sous-regions');
    const regionFilter = document.getElementById('filter-region-sr')?.value || '';
    let data = cache.sous_regions;

    if (regionFilter) data = data.filter(sr => sr.region_id === regionFilter);
    if (filterText) {
        const q = filterText.toLowerCase();
        data = data.filter(sr => sr.nom.toLowerCase().includes(q) || (sr.responsable || '').toLowerCase().includes(q));
    }

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5"><div class="empty-state"><i class="fas fa-map-marker-alt"></i><p>Aucune sous-région trouvée</p></div></td></tr>`;
        return;
    }

    tbody.innerHTML = data.map(sr => `
        <tr>
            <td><strong>${escHtml(sr.nom)}</strong></td>
            <td><span class="badge badge-info">${escHtml(getRegionName(sr.region_id))}</span></td>
            <td>${escHtml(sr.responsable || '—')}</td>
            <td><span class="badge badge-info">${countEglisesForSR(sr.id)}</span></td>
            <td class="actions-cell">
                <button class="btn-icon view" title="Voir les églises" onclick="filterToEglises('${sr.id}')"><i class="fas fa-eye"></i></button>
                <button class="btn-icon edit" title="Modifier" onclick="editSousRegion('${sr.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-icon delete" title="Supprimer" onclick="deleteSousRegion('${sr.id}')"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function filterToEglises(srId) {
    navigateTo('eglises');
    setTimeout(() => {
        const select = document.getElementById('filter-sr-eg');
        if (select) { select.value = srId; renderEglises(); }
    }, 100);
}

function populateRegionFilterSR() {
    const sel = document.getElementById('filter-region-sr');
    if (!sel) return;
    const current = sel.value;
    sel.innerHTML = '<option value="">Toutes les régions</option>' +
        cache.regions.map(r => `<option value="${r.id}" ${r.id === current ? 'selected' : ''}>${escHtml(r.nom)}</option>`).join('');
}

function openAddSousRegion() {
    openModal('Nouvelle sous-région', buildSRForm(), async () => {
        const data = collectSRForm();
        if (!data.nom) return showToast('Le nom est requis', 'error');
        await API.create('sous_regions', data);
        await loadAll();
        renderSousRegions();
        updateDashboardStats();
        showToast('Sous-région ajoutée avec succès');
    });
}

function editSousRegion(id) {
    const sr = cache.sous_regions.find(x => x.id === id);
    if (!sr) return;
    openModal('Modifier la sous-région', buildSRForm(sr), async () => {
        const data = collectSRForm();
        if (!data.nom) return showToast('Le nom est requis', 'error');
        await API.update('sous_regions', id, data);
        await loadAll();
        renderSousRegions();
        showToast('Sous-région mise à jour');
    });
}

function deleteSousRegion(id) {
    const sr = cache.sous_regions.find(x => x.id === id);
    confirmAction(`Supprimer la sous-région "${sr ? sr.nom : ''}" ?`, async () => {
        await API.delete('sous_regions', id);
        await loadAll();
        renderSousRegions();
        renderDashboard();
        showToast('Sous-région supprimée');
    });
}

function buildSRForm(data = {}) {
    const opts = cache.regions.map(r => `<option value="${r.id}" ${data.region_id === r.id ? 'selected' : ''}>${escHtml(r.nom)}</option>`).join('');
    return `
        <div class="form-group">
            <label>Nom de la sous-région <span class="required">*</span></label>
            <input type="text" class="form-control" id="f-sr-nom" value="${escHtml(data.nom || '')}" placeholder="Ex: Sous-région Est">
        </div>
        <div class="form-group">
            <label>Région <span class="required">*</span></label>
            <select class="form-control" id="f-sr-region">
                <option value="">— Sélectionnez une région —</option>
                ${opts}
            </select>
        </div>
        <div class="form-group">
            <label>Responsable</label>
            <input type="text" class="form-control" id="f-sr-resp" value="${escHtml(data.responsable || '')}" placeholder="Nom du responsable">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" id="f-sr-desc" rows="3">${escHtml(data.description || '')}</textarea>
        </div>
    `;
}

function collectSRForm() {
    return {
        nom: document.getElementById('f-sr-nom').value.trim(),
        region_id: document.getElementById('f-sr-region').value,
        responsable: document.getElementById('f-sr-resp').value.trim(),
        description: document.getElementById('f-sr-desc').value.trim()
    };
}

// ===================== EGLISES =====================
function renderEglises(filterText = '') {
    const tbody = document.getElementById('tbody-eglises');
    const regionFilter = document.getElementById('filter-region-eg')?.value || '';
    const srFilter = document.getElementById('filter-sr-eg')?.value || '';
    let data = cache.eglises;

    if (regionFilter) data = data.filter(e => e.region_id === regionFilter);
    if (srFilter) data = data.filter(e => e.sous_region_id === srFilter);
    if (filterText) {
        const q = filterText.toLowerCase();
        data = data.filter(e => e.nom.toLowerCase().includes(q) || (e.adresse || '').toLowerCase().includes(q));
    }

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="fas fa-church"></i><p>Aucune église trouvée</p></div></td></tr>`;
        return;
    }

    tbody.innerHTML = data.map(e => `
        <tr>
            <td><strong>${escHtml(e.nom)}</strong></td>
            <td>${escHtml(getRegionName(e.region_id))}</td>
            <td>${escHtml(getSousRegionName(e.sous_region_id))}</td>
            <td>${escHtml(e.adresse || '—')}</td>
            <td><span class="badge badge-count">${countMembresForEglise(e.id)} membres</span></td>
            <td class="actions-cell">
                <button class="btn-icon view" title="Voir les détails" onclick="openEgliseDetail('${e.id}')"><i class="fas fa-eye"></i></button>
                <button class="btn-icon edit" title="Modifier" onclick="editEglise('${e.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-icon delete" title="Supprimer" onclick="deleteEglise('${e.id}')"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function populateEgliseFilters() {
    const selRegion = document.getElementById('filter-region-eg');
    const selSR = document.getElementById('filter-sr-eg');
    if (!selRegion || !selSR) return;

    const creg = selRegion.value;
    selRegion.innerHTML = '<option value="">Toutes les régions</option>' +
        cache.regions.map(r => `<option value="${r.id}" ${r.id === creg ? 'selected' : ''}>${escHtml(r.nom)}</option>`).join('');

    const csr = selSR.value;
    selSR.innerHTML = '<option value="">Toutes les sous-régions</option>' +
        cache.sous_regions.map(sr => `<option value="${sr.id}" ${sr.id === csr ? 'selected' : ''}>${escHtml(sr.nom)}</option>`).join('');
}

function populateEgliseFilterMB() {
    const sel = document.getElementById('filter-eglise-mb');
    if (!sel) return;
    const cur = sel.value;
    sel.innerHTML = '<option value="">Toutes les églises</option>' +
        cache.eglises.map(e => `<option value="${e.id}" ${e.id === cur ? 'selected' : ''}>${escHtml(e.nom)}</option>`).join('');
}

function openAddEglise() {
    openModal('Nouvelle église', buildEgliseForm(), async () => {
        const data = collectEgliseForm();
        if (!data.nom) return showToast('Le nom est requis', 'error');
        await API.create('eglises', data);
        await loadAll();
        renderEglises();
        updateDashboardStats();
        showToast('Église ajoutée avec succès');
    });
}

function editEglise(id) {
    const eg = cache.eglises.find(x => x.id === id);
    if (!eg) return;
    openModal('Modifier l\'église', buildEgliseForm(eg), async () => {
        const data = collectEgliseForm();
        if (!data.nom) return showToast('Le nom est requis', 'error');
        await API.update('eglises', id, data);
        await loadAll();
        renderEglises();
        showToast('Église mise à jour');
    });
}

function deleteEglise(id) {
    const eg = cache.eglises.find(x => x.id === id);
    confirmAction(`Supprimer l'église "${eg ? eg.nom : ''}" ?`, async () => {
        await API.delete('eglises', id);
        await loadAll();
        renderEglises();
        renderDashboard();
        showToast('Église supprimée');
    });
}

function buildEgliseForm(data = {}) {
    const regionOpts = cache.regions.map(r => `<option value="${r.id}" ${data.region_id === r.id ? 'selected' : ''}>${escHtml(r.nom)}</option>`).join('');
    const srOpts = cache.sous_regions.map(sr => `<option value="${sr.id}" ${data.sous_region_id === sr.id ? 'selected' : ''}>${escHtml(sr.nom)}</option>`).join('');
    return `
        <div class="form-group">
            <label>Nom de l'église <span class="required">*</span></label>
            <input type="text" class="form-control" id="f-eg-nom" value="${escHtml(data.nom || '')}" placeholder="Ex: Église Saint-Pierre">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Région <span class="required">*</span></label>
                <select class="form-control" id="f-eg-region">
                    <option value="">— Région —</option>
                    ${regionOpts}
                </select>
            </div>
            <div class="form-group">
                <label>Sous-région</label>
                <select class="form-control" id="f-eg-sr">
                    <option value="">— Sous-région —</option>
                    ${srOpts}
                </select>
            </div>
        </div>
        <div class="form-group">
            <label>Adresse</label>
            <input type="text" class="form-control" id="f-eg-adresse" value="${escHtml(data.adresse || '')}" placeholder="Adresse complète">
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Téléphone</label>
                <input type="text" class="form-control" id="f-eg-tel" value="${escHtml(data.telephone || '')}" placeholder="+XXX XXX XXX">
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" class="form-control" id="f-eg-email" value="${escHtml(data.email || '')}" placeholder="contact@eglise.com">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Date de fondation</label>
                <input type="text" class="form-control" id="f-eg-date" value="${escHtml(data.date_fondation || '')}" placeholder="Ex: 1985">
            </div>
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="form-control" id="f-eg-desc" rows="3">${escHtml(data.description || '')}</textarea>
        </div>
    `;
}

function collectEgliseForm() {
    return {
        nom: document.getElementById('f-eg-nom').value.trim(),
        region_id: document.getElementById('f-eg-region').value,
        sous_region_id: document.getElementById('f-eg-sr').value,
        adresse: document.getElementById('f-eg-adresse').value.trim(),
        telephone: document.getElementById('f-eg-tel').value.trim(),
        email: document.getElementById('f-eg-email').value.trim(),
        date_fondation: document.getElementById('f-eg-date').value.trim(),
        description: document.getElementById('f-eg-desc').value.trim()
    };
}

// ===================== DÉTAIL ÉGLISE =====================
function openEgliseDetail(id) {
    const eg = cache.eglises.find(x => x.id === id);
    if (!eg) return;

    const membres = cache.membres.filter(m => m.eglise_id === id);
    const region = getRegionName(eg.region_id);
    const sousRegion = getSousRegionName(eg.sous_region_id);

    const rolesOrder = ['charge_paroissial', 'secretaire', 'secretaire_adjoint', 'maitre_choeurs', 'adjoint_maitre_choeurs', 'fidele'];

    let membresHtml = '';
    rolesOrder.forEach(role => {
        const group = membres.filter(m => m.role === role);
        if (group.length === 0) return;
        membresHtml += `<div class="role-group">
            <div class="role-group-title">
                <i class="${ROLES_ICONS[role]}"></i> ${ROLES_LABELS[role]}
                <span class="badge badge-count">${group.length}</span>
            </div>`;
        group.forEach(m => {
            const ini = initials(m.nom, m.prenom);
            membresHtml += `<div class="membre-card">
                <div class="membre-avatar">${escHtml(ini.toUpperCase())}</div>
                <div class="membre-info">
                    <div class="membre-name">${escHtml(m.prenom || '')} ${escHtml(m.nom || '')}</div>
                    <div class="membre-grade">${escHtml(m.grade || '')} ${m.telephone ? '· ' + escHtml(m.telephone) : ''}</div>
                </div>
                <span class="badge ${m.actif ? 'badge-success' : 'badge-danger'}">${m.actif ? 'Actif' : 'Inactif'}</span>
            </div>`;
        });
        membresHtml += `</div>`;
    });

    document.getElementById('detail-eglise-title').innerHTML = `<i class="fas fa-church"></i> ${escHtml(eg.nom)}`;
    document.getElementById('detail-eglise-body').innerHTML = `
        <div class="detail-grid">
            <div>
                <div class="detail-info"><h4>Région</h4><p>${escHtml(region)}</p></div>
                <div class="detail-info"><h4>Sous-région</h4><p>${escHtml(sousRegion)}</p></div>
                <div class="detail-info"><h4>Adresse</h4><p>${escHtml(eg.adresse || '—')}</p></div>
            </div>
            <div>
                <div class="detail-info"><h4>Téléphone</h4><p>${escHtml(eg.telephone || '—')}</p></div>
                <div class="detail-info"><h4>Email</h4><p>${escHtml(eg.email || '—')}</p></div>
                <div class="detail-info"><h4>Date de fondation</h4><p>${escHtml(eg.date_fondation || '—')}</p></div>
            </div>
        </div>
        ${eg.description ? `<div class="detail-info"><h4>Description</h4><p>${escHtml(eg.description)}</p></div>` : ''}
        <div class="membres-section">
            <h3><i class="fas fa-users"></i> Membres (${membres.length})</h3>
            ${membresHtml || '<div class="empty-state"><i class="fas fa-user-plus"></i><p>Aucun membre enregistré</p></div>'}
        </div>
    `;
    document.getElementById('modal-eglise-detail').classList.remove('hidden');
}

// ===================== MEMBRES =====================
function renderMembres(filterText = '') {
    const tbody = document.getElementById('tbody-membres');
    const egliseFilter = document.getElementById('filter-eglise-mb')?.value || '';
    const roleFilter = document.getElementById('filter-role-mb')?.value || '';
    let data = cache.membres;

    if (egliseFilter) data = data.filter(m => m.eglise_id === egliseFilter);
    if (roleFilter) data = data.filter(m => m.role === roleFilter);
    if (filterText) {
        const q = filterText.toLowerCase();
        data = data.filter(m =>
            (m.nom || '').toLowerCase().includes(q) ||
            (m.prenom || '').toLowerCase().includes(q) ||
            (m.grade || '').toLowerCase().includes(q)
        );
    }

    if (data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><i class="fas fa-users"></i><p>Aucun membre trouvé</p></div></td></tr>`;
        return;
    }

    tbody.innerHTML = data.map(m => `
        <tr>
            <td>
                <div style="display:flex;align-items:center;gap:10px">
                    <div class="membre-avatar" style="width:32px;height:32px;font-size:0.72rem">${escHtml(initials(m.nom, m.prenom).toUpperCase())}</div>
                    <strong>${escHtml(m.prenom || '')} ${escHtml(m.nom || '')}</strong>
                </div>
            </td>
            <td><span class="role-badge ${getRoleClass(m.role)}"><i class="${ROLES_ICONS[m.role] || 'fas fa-user'}"></i> ${ROLES_LABELS[m.role] || m.role}</span></td>
            <td>${escHtml(m.grade || '—')}</td>
            <td>${escHtml(getEgliseName(m.eglise_id))}</td>
            <td>${escHtml(m.telephone || '—')}</td>
            <td><span class="badge ${m.actif ? 'badge-success' : 'badge-danger'}">${m.actif ? 'Actif' : 'Inactif'}</span></td>
            <td class="actions-cell">
                <button class="btn-icon edit" title="Modifier" onclick="editMembre('${m.id}')"><i class="fas fa-edit"></i></button>
                <button class="btn-icon delete" title="Supprimer" onclick="deleteMembre('${m.id}')"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function openAddMembre() {
    openModal('Nouveau membre', buildMembreForm(), async () => {
        const data = collectMembreForm();
        if (!data.nom) return showToast('Le nom est requis', 'error');
        if (!data.eglise_id) return showToast('L\'église est requise', 'error');
        await API.create('membres', data);
        await loadAll();
        renderMembres();
        updateDashboardStats();
        showToast('Membre ajouté avec succès');
    });
}

function editMembre(id) {
    const m = cache.membres.find(x => x.id === id);
    if (!m) return;
    openModal('Modifier le membre', buildMembreForm(m), async () => {
        const data = collectMembreForm();
        if (!data.nom) return showToast('Le nom est requis', 'error');
        await API.update('membres', id, data);
        await loadAll();
        renderMembres();
        showToast('Membre mis à jour');
    });
}

function deleteMembre(id) {
    const m = cache.membres.find(x => x.id === id);
    confirmAction(`Supprimer le membre "${m ? (m.prenom + ' ' + m.nom) : ''}" ?`, async () => {
        await API.delete('membres', id);
        await loadAll();
        renderMembres();
        renderDashboard();
        showToast('Membre supprimé');
    });
}

function buildMembreForm(data = {}) {
    const egliseOpts = cache.eglises.map(e => `<option value="${e.id}" ${data.eglise_id === e.id ? 'selected' : ''}>${escHtml(e.nom)}</option>`).join('');
    const roleOpts = Object.entries(ROLES_LABELS).map(([val, label]) =>
        `<option value="${val}" ${data.role === val ? 'selected' : ''}>${label}</option>`
    ).join('');

    return `
        <div class="form-row">
            <div class="form-group">
                <label>Nom <span class="required">*</span></label>
                <input type="text" class="form-control" id="f-mb-nom" value="${escHtml(data.nom || '')}" placeholder="Nom de famille">
            </div>
            <div class="form-group">
                <label>Prénom</label>
                <input type="text" class="form-control" id="f-mb-prenom" value="${escHtml(data.prenom || '')}" placeholder="Prénom">
            </div>
        </div>
        <div class="form-group">
            <label>Église <span class="required">*</span></label>
            <select class="form-control" id="f-mb-eglise">
                <option value="">— Sélectionnez une église —</option>
                ${egliseOpts}
            </select>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Rôle <span class="required">*</span></label>
                <select class="form-control" id="f-mb-role">
                    <option value="">— Rôle —</option>
                    ${roleOpts}
                </select>
            </div>
            <div class="form-group">
                <label>Grade / Titre</label>
                <input type="text" class="form-control" id="f-mb-grade" value="${escHtml(data.grade || '')}" placeholder="Ex: Diacre, Ancien...">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Téléphone</label>
                <input type="text" class="form-control" id="f-mb-tel" value="${escHtml(data.telephone || '')}" placeholder="+XXX XXX XXX">
            </div>
            <div class="form-group">
                <label>Email</label>
                <input type="email" class="form-control" id="f-mb-email" value="${escHtml(data.email || '')}" placeholder="membre@email.com">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Date d'adhésion</label>
                <input type="date" class="form-control" id="f-mb-date" value="${escHtml(data.date_adhesion || '')}">
            </div>
            <div class="form-group">
                <label>Statut</label>
                <select class="form-control" id="f-mb-actif">
                    <option value="true" ${data.actif !== false ? 'selected' : ''}>Actif</option>
                    <option value="false" ${data.actif === false ? 'selected' : ''}>Inactif</option>
                </select>
            </div>
        </div>
    `;
}

function collectMembreForm() {
    return {
        nom: document.getElementById('f-mb-nom').value.trim(),
        prenom: document.getElementById('f-mb-prenom').value.trim(),
        eglise_id: document.getElementById('f-mb-eglise').value,
        role: document.getElementById('f-mb-role').value,
        grade: document.getElementById('f-mb-grade').value.trim(),
        telephone: document.getElementById('f-mb-tel').value.trim(),
        email: document.getElementById('f-mb-email').value.trim(),
        date_adhesion: document.getElementById('f-mb-date').value,
        actif: document.getElementById('f-mb-actif').value === 'true'
    };
}

// ===================== RECHERCHE AVANCÉE =====================
function performSearch() {
    const query = document.getElementById('adv-search-input').value.trim();
    const type = document.getElementById('adv-search-type').value;
    const container = document.getElementById('search-results');

    if (!query) {
        container.innerHTML = `<div class="search-empty"><i class="fas fa-search"></i><p>Entrez un terme de recherche</p></div>`;
        return;
    }

    const q = query.toLowerCase();
    let results = {};

    if (type === 'all' || type === 'regions') {
        results.regions = cache.regions.filter(r =>
            r.nom.toLowerCase().includes(q) || (r.responsable || '').toLowerCase().includes(q)
        );
    }
    if (type === 'all' || type === 'sous_regions') {
        results.sous_regions = cache.sous_regions.filter(sr =>
            sr.nom.toLowerCase().includes(q) || (sr.responsable || '').toLowerCase().includes(q)
        );
    }
    if (type === 'all' || type === 'eglises') {
        results.eglises = cache.eglises.filter(e =>
            e.nom.toLowerCase().includes(q) || (e.adresse || '').toLowerCase().includes(q)
        );
    }
    if (type === 'all' || type === 'membres') {
        results.membres = cache.membres.filter(m =>
            (m.nom || '').toLowerCase().includes(q) ||
            (m.prenom || '').toLowerCase().includes(q) ||
            (m.grade || '').toLowerCase().includes(q) ||
            (m.telephone || '').toLowerCase().includes(q)
        );
    }

    const total = Object.values(results).reduce((sum, arr) => sum + (arr ? arr.length : 0), 0);

    if (total === 0) {
        container.innerHTML = `<div class="search-empty"><i class="fas fa-search"></i><p>Aucun résultat pour "<strong>${escHtml(query)}</strong>"</p></div>`;
        return;
    }

    let html = `<p style="margin-bottom:16px;color:var(--text-secondary);font-size:0.88rem"><strong>${total}</strong> résultat(s) pour "<strong>${escHtml(query)}</strong>"</p>`;

    if (results.regions && results.regions.length > 0) {
        html += `<div class="search-result-group">
            <div class="search-result-group-title"><i class="fas fa-map"></i> Régions (${results.regions.length})</div>`;
        results.regions.forEach(r => {
            html += `<div class="search-result-item" onclick="navigateTo('regions')">
                <div class="search-result-icon" style="background:#e3f0fb;color:var(--primary)"><i class="fas fa-map"></i></div>
                <div class="search-result-info">
                    <div class="search-result-name">${highlight(escHtml(r.nom), query)}</div>
                    <div class="search-result-sub">Responsable: ${escHtml(r.responsable || '—')}</div>
                </div>
            </div>`;
        });
        html += `</div>`;
    }

    if (results.sous_regions && results.sous_regions.length > 0) {
        html += `<div class="search-result-group">
            <div class="search-result-group-title"><i class="fas fa-map-marker-alt"></i> Sous-régions (${results.sous_regions.length})</div>`;
        results.sous_regions.forEach(sr => {
            html += `<div class="search-result-item" onclick="navigateTo('sous_regions')">
                <div class="search-result-icon" style="background:#f5ecd8;color:var(--secondary)"><i class="fas fa-map-marker-alt"></i></div>
                <div class="search-result-info">
                    <div class="search-result-name">${highlight(escHtml(sr.nom), query)}</div>
                    <div class="search-result-sub">Région: ${escHtml(getRegionName(sr.region_id))}</div>
                </div>
            </div>`;
        });
        html += `</div>`;
    }

    if (results.eglises && results.eglises.length > 0) {
        html += `<div class="search-result-group">
            <div class="search-result-group-title"><i class="fas fa-church"></i> Églises (${results.eglises.length})</div>`;
        results.eglises.forEach(e => {
            html += `<div class="search-result-item" onclick="openEgliseDetail('${e.id}')">
                <div class="search-result-icon" style="background:#f4e9fb;color:var(--accent)"><i class="fas fa-church"></i></div>
                <div class="search-result-info">
                    <div class="search-result-name">${highlight(escHtml(e.nom), query)}</div>
                    <div class="search-result-sub">${escHtml(getSousRegionName(e.sous_region_id))} · ${escHtml(e.adresse || '—')}</div>
                </div>
            </div>`;
        });
        html += `</div>`;
    }

    if (results.membres && results.membres.length > 0) {
        html += `<div class="search-result-group">
            <div class="search-result-group-title"><i class="fas fa-users"></i> Membres (${results.membres.length})</div>`;
        results.membres.forEach(m => {
            const fullName = `${m.prenom || ''} ${m.nom || ''}`.trim();
            html += `<div class="search-result-item" onclick="navigateTo('membres')">
                <div class="search-result-icon" style="background:#e8f8ef;color:var(--success)">
                    <span style="font-weight:700;font-size:0.85rem">${escHtml(initials(m.nom, m.prenom).toUpperCase())}</span>
                </div>
                <div class="search-result-info">
                    <div class="search-result-name">${highlight(escHtml(fullName), query)}</div>
                    <div class="search-result-sub">${ROLES_LABELS[m.role] || m.role} · ${escHtml(getEgliseName(m.eglise_id))}</div>
                </div>
                <span class="role-badge ${getRoleClass(m.role)}">${ROLES_LABELS[m.role] || m.role}</span>
            </div>`;
        });
        html += `</div>`;
    }

    container.innerHTML = html;
}

function highlight(text, query) {
    const regex = new RegExp(`(${escRegex(query)})`, 'gi');
    return text.replace(regex, '<mark style="background:#fff3b0;border-radius:2px">$1</mark>');
}

function escRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ===================== MODAL GÉNÉRIQUE =====================
let modalSaveCallback = null;

function openModal(title, bodyHtml, onSave) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    modalSaveCallback = onSave;
    document.getElementById('modal-overlay').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
    modalSaveCallback = null;
}

// ===================== CONFIRM =====================
let confirmCallback = null;

function confirmAction(message, onConfirm) {
    document.getElementById('confirm-message').textContent = message;
    confirmCallback = onConfirm;
    document.getElementById('confirm-overlay').classList.remove('hidden');
}

// ===================== TOAST =====================
let toastTimer = null;
function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toast-msg');
    const icon = toast.querySelector('.toast-icon');

    msgEl.textContent = msg;
    toast.className = `toast ${type}`;
    icon.className = `fas ${type === 'error' ? 'fa-times-circle' : 'fa-check-circle'} toast-icon`;

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

// ===================== MISC =====================
function escHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function updateDashboardStats() {
    document.getElementById('count-regions').textContent = cache.regions.length;
    document.getElementById('count-sous-regions').textContent = cache.sous_regions.length;
    document.getElementById('count-eglises').textContent = cache.eglises.length;
    document.getElementById('count-membres').textContent = cache.membres.length;
}

// ===================== GLOBAL SEARCH =====================
document.getElementById('global-search').addEventListener('input', function () {
    const q = this.value.trim();
    if (!q) return;
    // Navigate to search and perform
    navigateTo('recherche');
    document.getElementById('adv-search-input').value = q;
    performSearch();
});

// ===================== EVENTS =====================
function setupEvents() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(link.dataset.page);
        });
    });

    // Sidebar toggle
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
        const sidebar = document.getElementById('sidebar');
        const main = document.getElementById('main-content');
        sidebar.classList.toggle('collapsed');
        main.classList.toggle('sidebar-collapsed');
    });

    // Mobile toggle
    document.getElementById('mobile-toggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('mobile-open');
    });

    // Modal
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });
    document.getElementById('modal-save').addEventListener('click', async () => {
        if (modalSaveCallback) {
            try {
                await modalSaveCallback();
                closeModal();
            } catch (err) {
                showToast('Erreur: ' + err.message, 'error');
            }
        }
    });

    // Eglise detail modal close
    document.getElementById('close-eglise-detail').addEventListener('click', () => {
        document.getElementById('modal-eglise-detail').classList.add('hidden');
    });
    document.getElementById('modal-eglise-detail').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) document.getElementById('modal-eglise-detail').classList.add('hidden');
    });

    // Confirm dialog
    document.getElementById('confirm-cancel').addEventListener('click', () => {
        document.getElementById('confirm-overlay').classList.add('hidden');
        confirmCallback = null;
    });
    document.getElementById('confirm-ok').addEventListener('click', async () => {
        document.getElementById('confirm-overlay').classList.add('hidden');
        if (confirmCallback) {
            try { await confirmCallback(); } catch (err) { showToast('Erreur: ' + err.message, 'error'); }
            confirmCallback = null;
        }
    });

    // Add buttons
    document.getElementById('btn-add-region').addEventListener('click', openAddRegion);
    document.getElementById('btn-add-sous-region').addEventListener('click', openAddSousRegion);
    document.getElementById('btn-add-eglise').addEventListener('click', openAddEglise);
    document.getElementById('btn-add-membre').addEventListener('click', openAddMembre);

    // Search filters - regions
    document.getElementById('search-regions').addEventListener('input', (e) => renderRegions(e.target.value));

    // Search filters - sous-regions
    document.getElementById('search-sous-regions').addEventListener('input', (e) => renderSousRegions(e.target.value));
    document.getElementById('filter-region-sr').addEventListener('change', () => renderSousRegions());

    // Search filters - eglises
    document.getElementById('search-eglises').addEventListener('input', (e) => renderEglises(e.target.value));
    document.getElementById('filter-region-eg').addEventListener('change', () => renderEglises());
    document.getElementById('filter-sr-eg').addEventListener('change', () => renderEglises());

    // Search filters - membres
    document.getElementById('search-membres').addEventListener('input', (e) => renderMembres(e.target.value));
    document.getElementById('filter-eglise-mb').addEventListener('change', () => renderMembres());
    document.getElementById('filter-role-mb').addEventListener('change', () => renderMembres());

    // Advanced search
    document.getElementById('btn-adv-search').addEventListener('click', performSearch);
    document.getElementById('adv-search-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.getElementById('modal-eglise-detail').classList.add('hidden');
            document.getElementById('confirm-overlay').classList.add('hidden');
        }
    });
}

// ===================== INIT =====================
async function init() {
    setupEvents();
    try {
        await loadAll();
        populateRegionFilterSR();
        populateEgliseFilters();
        populateEgliseFilterMB();
        navigateTo('dashboard');
    } catch (err) {
        console.error('Erreur initialisation:', err);
        showToast('Erreur de chargement des données', 'error');
        navigateTo('dashboard');
    }
}

document.addEventListener('DOMContentLoaded', init);
