/* ============================================================
   ECC — Interactions page publique (index.html)
   Inclut : portail UX, stats publiques
   ============================================================ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  // ── MOBILE MENU ────────────────────────────────────────
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('pub-nav');
  if (mobileBtn && nav) {
    mobileBtn.addEventListener('click', () => nav.classList.toggle('open'));
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && e.target !== mobileBtn) nav.classList.remove('open');
    });
  }

  // ── PORTAL MODAL ──────────────────────────────────────
  const overlay = document.getElementById('portal-overlay');

  function openPortal() {
    overlay.classList.remove('hidden');
    showRoles();
  }

  // Boutons qui ouvrent le portail
  const portalTriggers = {
    'btn-portail-nav': null,
    'btn-portail-hero': null,
    'btn-portail-cta': null,
    'footer-link-admin': 'admin',
    'footer-link-recenseur': 'recenseur'
  };

  Object.entries(portalTriggers).forEach(([id, role]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openPortal();
      if (role) setTimeout(() => selectRole(role), 60);
    });
  });

  // Fermer en cliquant sur l'overlay
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePortal();
  });

  // Bouton X fermer
  document.getElementById('portal-close-btn')?.addEventListener('click', closePortal);

  // Fermer avec Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePortal();
  });

  function closePortal() {
    overlay.classList.add('hidden');
  }

  function showRoles() {
    document.getElementById('portal-role-select').style.display = 'block';
    document.getElementById('form-admin').style.display = 'none';
    document.getElementById('form-recenseur').style.display = 'none';
  }

  function selectRole(role) {
    document.getElementById('portal-role-select').style.display = 'none';
    document.getElementById('form-admin').style.display = role === 'admin' ? 'block' : 'none';
    document.getElementById('form-recenseur').style.display = role === 'recenseur' ? 'block' : 'none';
  }

  // Cartes de rôle (nouveau design)
  document.querySelectorAll('.portal-role-card').forEach(card => {
    card.addEventListener('click', () => selectRole(card.dataset.role));
  });

  // Boutons "Retour"
  document.getElementById('btn-back-roles')?.addEventListener('click', showRoles);
  document.getElementById('btn-back-roles2')?.addEventListener('click', showRoles);

  // ── ADMIN LOGIN (vérification via hash SHA-256) ────────
  document.getElementById('btn-admin-login')?.addEventListener('click', async () => {
    const user = document.getElementById('admin-user')?.value.trim();
    const pass = document.getElementById('admin-pass')?.value;
    if (!user || !pass) { showToast('Veuillez remplir tous les champs', 'error'); return; }

    const btn = document.getElementById('btn-admin-login');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Vérification...';

    try {
      const ok = await AUTH.verifyAdmin(user, pass);
      if (ok) {
        AUTH.setSession('admin', user);
        showToast('Connexion réussie ! Redirection...', 'success');
        setTimeout(() => { window.location.href = 'admin.html'; }, 900);
      } else {
        showToast('Identifiants incorrects', 'error');
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Se connecter';
      }
    } catch {
      showToast('Erreur lors de la vérification', 'error');
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Se connecter';
    }
  });

  ['admin-user', 'admin-pass'].forEach(id => {
    document.getElementById(id)?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') document.getElementById('btn-admin-login')?.click();
    });
  });

  // ── RECENSEUR LOGIN ────────────────────────────────────
  document.getElementById('btn-rec-login')?.addEventListener('click', async () => {
    const user = document.getElementById('rec-user')?.value.trim();
    const pass = document.getElementById('rec-pass')?.value;
    if (!user || !pass) { showToast('Veuillez remplir tous les champs', 'error'); return; }

    const btn = document.getElementById('btn-rec-login');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Vérification...';

    try {
      const rec = await AUTH.verifyRecenseur(user, pass);
      if (rec) {
        AUTH.setSession('recenseur', rec.id);
        localStorage.setItem('ecc_rec_name', `${rec.prenom || ''} ${rec.nom || ''}`.trim());
        showToast('Connexion réussie ! Redirection...', 'success');
        setTimeout(() => { window.location.href = 'recenseur.html'; }, 900);
      } else {
        showToast('Identifiants incorrects ou compte désactivé', 'error');
      }
    } catch {
      showToast('Erreur de connexion. Réessayez.', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Se connecter';
    }
  });

  ['rec-user', 'rec-pass'].forEach(id => {
    document.getElementById(id)?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') document.getElementById('btn-rec-login')?.click();
    });
  });

  // ── LOAD TOUT ─────────────────────────────────────────
  loadPublicStats();
});

// ── STATS DYNAMIQUES ──────────────────────────────────────
async function loadPublicStats() {
  try {
    const paroisses = await API.get('paroisses');
    const p = paroisses.data || [];
    const totalFideles = p.reduce((sum, x) => sum + (parseInt(x.nb_membres) || 0), 0);
    // Estimation fidèles : si 0 des paroisses ont des fidèles, afficher estimation
    const fideles = totalFideles > 0 ? totalFideles : estimateFideles(p.length);

    animateCount('stat-paroisses', p.length);
    animateCount('stat-membres', fideles);
  } catch { /* silently ignore */ }
}

function estimateFideles(nParoisses) {
  // Estimation : ~50 fidèles par paroisse en moyenne
  return nParoisses * 50;
}

function animateCount(id, target) {
  const el = document.getElementById(id);
  if (!el || typeof target !== 'number' || target === 0) { if (el) el.textContent = '0'; return; }
  const dur = 1200;
  const steps = 40;
  let current = 0;
  const step = target / steps;
  const interval = dur / steps;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.round(current).toLocaleString('fr-FR');
    if (current >= target) clearInterval(timer);
  }, interval);
}

// ── HELPERS ───────────────────────────────────────────────
function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch { return dateStr; }
}
