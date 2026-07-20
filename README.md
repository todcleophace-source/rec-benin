# ECC — Église du Christianisme Céleste
## Recensement National · Bénin (CSMO)

Site statique HTML/CSS/JS — aucun serveur requis, déployé via Cloudflare Pages.

---

## ✅ Fonctionnalités complétées

### Interface publique (`index.html`)
- Topbar bleu uni `#1A3A6B` sticky — glassmorphism supprimé
- Hamburger (☰) → drawer latéral droit fluide avec animation professionnelle
- Bouton **Portail** en or élégant (`#D4AF37`) dans le drawer
- Hero gallery dynamique (slides depuis API `hero_gallery`)
- Bannière de stats (paroisses, diocèses, pays, fidèles)
- Section Actualités avec pagination (API `actualites`)
- Section Légende — 3 documents de référence (Constitution, Lumière, Ordre du Culte)
- Section CTA + Footer complet
- Bande liturgique multicolore supprimée (`.liturgical-bar { display: none }`)
- Toutes les couleurs jaune/or remplacées par blanc/bleu selon contexte

### Documents de référence
- `doc-constitution.html` — Constitution Bleue (texte extrait du PDF officiel 61p)
- `doc-lumiere.html` — Lumière sur le Christianisme Céleste (texte extrait du PDF 62p)
- `doc-ordre-culte.html` — Ordre du Culte (structure établie, texte PDF intégré)
- Reader avec : TOC sidebar, taille de police ajustable, barre de progression

### Portail Admin (`admin.html`)
- Tableau de bord complet : paroisses, galerie hero, actualités, documents, recenseurs
- CRUD complet sur toutes les tables via API REST
- Galerie hero : upload URL, tri par ordre, prévisualisation
- Recherche par carte (carte.html) avec filtre diocèse
- Accès sécurisé par authentification SHA-256

### Portail Recenseur (`recenseur.html`)
- Saisie de recensement de paroisse
- Géolocalisation GPS automatique
- Sélecteur diocèse avec hiérarchie géographique complète (Bénin)
- 194 pays dans le sélecteur pays d'origine

### Carte (`carte.html`)
- Carte interactive des paroisses (lien admin supprimé côté public)

---

## 🔐 Authentification Admin

**Mécanisme :** SHA-256 via Web Crypto API (`crypto.subtle.digest`)  
- Le mot de passe n'est **jamais stocké en clair** dans le code
- La vérification compare les hashs du couple `identifiant|motdepasse`
- Implémenté dans `js/ecc-data.js` → `AUTH.verifyAdmin(user, pass)`
- Identifiant admin : `adminjcs`
- Le mot de passe est celui défini par l'administrateur (**ne pas le noter ici**)

---

## 📁 Structure des fichiers

```
index.html              Page d'accueil publique
admin.html              Portail administrateur
carte.html              Carte des paroisses
recenseur.html          Formulaire recenseur
doc-constitution.html   Constitution Bleue (texte PDF)
doc-lumiere.html        Lumière sur le CC (texte PDF)
doc-ordre-culte.html    Ordre du Culte (texte PDF)
pdfs/
  constitution.pdf      PDF source — Constitution Bleue (61p)
  lumiere.pdf           PDF source — Lumière sur le CC (62p)
  ordre-culte.pdf       PDF source — Ordre du Culte (60p)
css/
  ecc.css               Styles globaux (topbar, drawer, hero, footer…)
  doc-reader.css        Styles du lecteur de documents
js/
  ecc-data.js           API, AUTH (SHA-256), données de référence
  ecc-public.js         Interactions page publique
  ecc-admin.js          CRUD admin
  ecc-recenseur.js      Logique formulaire recenseur
  geo_ecc.js            Hiérarchie géographique Bénin complète
images/                 Logo, hero gallery locale
```

---

## 🌐 API REST (tables)

Base : `/tables/{nom}`  
Méthodes : `GET`, `POST`, `PUT`, `PATCH`, `DELETE`

| Table | Usage |
|-------|-------|
| `hero_gallery` | Images du slider héro |
| `paroisses` | Données paroisses recensées |
| `actualites` | Actualités / événements |
| `documents` | Documents téléchargeables |
| `recenseurs` | Comptes recenseurs (identifiant + mot de passe) |

---

## 🚀 Prochaines étapes recommandées

1. Déployer via l'onglet **Publier** pour mettre en ligne
2. Ajouter des images de galerie via le portail Admin → Galerie
3. Publier les premières actualités via Admin → Actualités
4. Créer les comptes recenseurs via Admin → Recenseurs
5. Enregistrer les paroisses via Recenseur ou Admin → Paroisses

---

*Dernière mise à jour : Juillet 2026 — CSMO Bénin*
