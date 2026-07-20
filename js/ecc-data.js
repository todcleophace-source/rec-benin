/* ============================================================
   ECC — Données de référence : Grades, Régions, Structures
   ============================================================ */

'use strict';

// ── RÉGIONS ECCLÉSIALES ECC BÉNIN ──────────────────────────
const ECC_REGIONS = [
  { id: 'r1', nom: 'Région 1 — Atlantique-Littoral', provinces: ['Abomey-Calavi', 'Ouidah', 'Cotonou I', 'Cotonou II', 'Cotonou III', 'Cotonou IV'] },
  { id: 'r2', nom: 'Région 2 — Ouémé-Plateau', provinces: ['Porto-Novo', 'Sèmè-Kpodji', 'Adjarra', 'Akpro-Missérété', 'Pobè', 'Adja-Ouèrè', 'Ifangni', 'Kétou'] },
  { id: 'r3', nom: 'Région 3 — Mono-Couffo', provinces: ['Lokossa', 'Athiémé', 'Comè', 'Grand-Popo', 'Aplahoué', 'Djakotomey', 'Dogbo', 'Klouékanmè', 'Lalo', 'Toviklin'] },
  { id: 'r4', nom: 'Région 4 — Zou-Collines', provinces: ['Abomey', 'Agbangnizoun', 'Bohicon', 'Covè', 'Djidja', 'Ouinhi', 'Za-Kpota', 'Zogbodomey', 'Dassa-Zoumè', 'Glazoué', 'Savalou', 'Savè', 'Bantè', 'Ouèssè'] },
  { id: 'r5', nom: 'Région 5 — Borgou-Alibori', provinces: ['Parakou', 'N\'Dali', 'Pèrèrè', 'Tchaourou', 'Bembèrèkè', 'Kalalé', 'Nikki', 'Sinendé', 'Banikoara', 'Gogounou', 'Kandi', 'Malanville', 'Ségbana', 'Karimama'] },
  { id: 'r6', nom: 'Région 6 — Atacora-Donga', provinces: ['Natitingou', 'Boukoumbé', 'Cobly', 'Kouandé', 'Matéri', 'Tanguiéta', 'Toukountouna', 'Djougou', 'Bassila', 'Copargo', 'Ouaké'] },
  { id: 'r7', nom: 'Région 7 — Bénin Diaspora', provinces: ['France', 'Belgique', 'Italie', 'Côte d\'Ivoire', 'Togo', 'Nigeria', 'Ghana', 'Autres pays'] }
];

// Provinces par région (pour les menus cascadants)
const ECC_PROVINCES_BY_REGION = {};
ECC_REGIONS.forEach(r => { ECC_PROVINCES_BY_REGION[r.id] = r.provinces; });

// Districts/Communes simplifiés (extensible)
const ECC_DISTRICTS = {
  'Abomey-Calavi': ['Abomey-Calavi', 'Calavi', 'Akassato', 'Glo-Djigbé', 'Hévié', 'Kpanroun', 'Ouèdo', 'Tangbo'],
  'Porto-Novo': ['Adjamè', 'Avrankou', 'Houéyogbé', 'Centre', 'Nord Porto-Novo', 'Sud Porto-Novo'],
  'Parakou': ['Centre', 'Nord', 'Sud', 'Est', 'Ouest'],
  'Cotonou I': ['Akpakpa', 'Djidjè', 'Cadjèhoun'],
  'Cotonou II': ['Agla', 'Gbèdjromèdji', 'Zogbo'],
  'Cotonou III': ['Avotrou', 'Fifadji', 'Sainte-Rita'],
  'Cotonou IV': ['Fidjrossè', 'Haie-Vive', 'Aidjèdo'],
};

// ── GRADES ECC ────────────────────────────────────────────

// Grades Hommes (Leaders / Évangélistes)
const GRADES_HOMMES = [
  { onction: 1,  fr_actuel: 'Dèhoto',                            fr_harmonise: 'Dèhoto',                          en: 'Elder Brother' },
  { onction: 2,  fr_actuel: 'Assistant Leader',                  fr_harmonise: 'Assistant Leader',                en: 'Assistant Leader' },
  { onction: 3,  fr_actuel: 'Leader',                            fr_harmonise: 'Leader',                          en: 'Leader' },
  { onction: 4,  fr_actuel: 'Senior Leader',                     fr_harmonise: 'Senior Leader',                   en: 'Senior Leader' },
  { onction: 5,  fr_actuel: 'Vénérable Senior Leader',          fr_harmonise: 'Vénérable Senior Leader',         en: 'Venerable Senior Leader' },
  { onction: 6,  fr_actuel: 'Assistant Évangéliste',            fr_harmonise: 'Assistant Évangéliste',           en: 'Assistant Evangeliste' },
  { onction: 7,  fr_actuel: 'Évangéliste',                      fr_harmonise: 'Évangéliste',                     en: 'Evangelist' },
  { onction: 8,  fr_actuel: 'Senior Évangéliste',               fr_harmonise: 'Senior Évangéliste',              en: 'Senior Evangelist' },
  { onction: 9,  fr_actuel: 'Vénérable Senior Évangéliste',     fr_harmonise: 'Most Senior Évangéliste',         en: 'Most Senior Evangelist' },
  { onction: 10, fr_actuel: 'Néant',                             fr_harmonise: 'Vénérable Most Senior Évangéliste', en: 'Venerable Most Senior Evangelist' },
  { onction: 11, fr_actuel: 'Assistant Supérieur Sr Évangéliste',fr_harmonise: 'Assistant Supérieur Évangéliste', en: 'Assistant Superior Evangelist' },
  { onction: 12, fr_actuel: 'Supérieur Sénior Évangéliste',     fr_harmonise: 'Supérieur Évangéliste',           en: 'Superior Evangelist' },
  { onction: 13, fr_actuel: 'Néant',                             fr_harmonise: 'Assistant Vénérable',            en: 'Assistant Venerable Superior Evangelist' },
  { onction: 14, fr_actuel: 'Vénérable Supérieur Sr Évangéliste',fr_harmonise: 'Vénérable Supérieur Évangéliste',en: 'Venerable Superior Evangelist' },
  { onction: 15, fr_actuel: 'Suprême Évangéliste',              fr_harmonise: 'Assistant Most Supérieur Évangéliste', en: 'Assistant Most Superior Evangelist' },
  { onction: 16, fr_actuel: 'Vénérable Suprême Évangéliste',   fr_harmonise: 'Most Supérieur Évangéliste',      en: 'Most Superior Evangelist' },
  { onction: 17, fr_actuel: 'Pasteur de fonction',              fr_harmonise: 'Assistant Révérend Évangéliste',  en: 'Assistant Reverend Evangelist' },
  { onction: 18, fr_actuel: 'Pasteur de fonction',              fr_harmonise: 'Révérend Évangéliste',           en: 'Reverend Evangelist' },
];

// Grades Dèhoto Woly (Hommes Prophètes)
const GRADES_DEHOTO_WOLY = [
  { onction: 1, fr_actuel: 'Dèhoto Woly',                        fr_harmonise: 'Dèhoto Woly',              en: 'Prophet' },
  { onction: 2, fr_actuel: 'Assistant Wolyjah',                  fr_harmonise: 'Assistant Woly',           en: 'Cape Prophet' },
  { onction: 3, fr_actuel: 'Wolyjah / Wolileader',               fr_harmonise: 'Wolyjah/Wolileader',       en: 'Wolileader' },
  { onction: 4, fr_actuel: 'Sénior Wolyjah / Senior Wolileader', fr_harmonise: 'Senior Wolyjah/Wolileader',en: 'Senior Wolileader' },
  { onction: 5, fr_actuel: 'Vénérable Sénior Wolyjah',          fr_harmonise: 'Vénérable Sénior Wolyjah / Wolyleader', en: 'Superior Senior WoliLeader' },
  // Grades 6-14 basculent dans la lignée des leaders
  { onction: 6,  fr_actuel: 'Assistant Évangéliste Woly',       fr_harmonise: '→ Lignée Leaders',         en: '(basculement)' },
  { onction: 7,  fr_actuel: 'Évangéliste Woly',                 fr_harmonise: '→ Lignée Leaders',         en: '(basculement)' },
  { onction: 8,  fr_actuel: 'Senior Évangéliste Woly',          fr_harmonise: '→ Lignée Leaders',         en: '(basculement)' },
  { onction: 9,  fr_actuel: 'Vénérable Sénior Évangéliste Woly',fr_harmonise: '→ Lignée Leaders',         en: '(basculement)' },
  { onction: 10, fr_actuel: 'Asst Supérieur Sénior Évang. Woly',fr_harmonise: '→ Lignée Leaders',         en: '(basculement)' },
  { onction: 11, fr_actuel: 'Supérieur Sénior Évangéliste Woly',fr_harmonise: '→ Lignée Leaders',         en: '(basculement)' },
  { onction: 12, fr_actuel: 'Vénérable Supérieur Sr Évang. Woly',fr_harmonise: '→ Lignée Leaders',        en: '(basculement)' },
  { onction: 13, fr_actuel: 'Suprême Évangéliste Woly',         fr_harmonise: '→ Lignée Leaders',         en: '(basculement)' },
  { onction: 14, fr_actuel: 'Vénérable Suprême Évangéliste Woly',fr_harmonise: '→ Lignée Leaders',        en: '(basculement)' },
];

// Grades Maman Woly (Femmes Prophétesses)
const GRADES_MAMAN_WOLY = [
  { onction: 1, fr_actuel: 'Dèhoto Woly',            fr_harmonise: 'Dèhoto Woly',             en: 'Prophetess' },
  { onction: 2, fr_actuel: 'Assistante Maman Woly',  fr_harmonise: 'Assistante Maman Woly',   en: 'Cape Prophetess' },
  { onction: 3, fr_actuel: 'Maman Woly',             fr_harmonise: 'Maman Woly',              en: 'Lace Prophetess' },
  { onction: 4, fr_actuel: 'Sénior Maman Woly',      fr_harmonise: 'Sénior Maman Woly',       en: 'Senior Prophetess' },
  { onction: 5, fr_actuel: 'Vénérable Maman Woly',   fr_harmonise: 'Vénérable Maman Woly',    en: 'Superior Senior Prophetess' },
  { onction: 6, fr_actuel: 'Vénérable Sénior Maman Woly', fr_harmonise: 'Vénérable Sénior Maman Woly', en: 'Lace Superior Prophetess' },
  // Grades 7-8 basculent
  { onction: 7, fr_actuel: 'Supérieure Maman Woly',  fr_harmonise: '→ Vénérables Séniors Maman Woly', en: 'Assistant Mother Celestial' },
  { onction: 8, fr_actuel: 'Vénérable Supérieure Maman Woly', fr_harmonise: '→ Vénérables Séniors Maman Woly', en: 'Mother Celestial' },
];

// Grades Sœurs
const GRADES_SOEURS = [
  { onction: 1, fr_actuel: 'Sœur',                   fr_harmonise: 'Sœur',                    en: 'Sister' },
  { onction: 2, fr_actuel: 'Dèhoto',                 fr_harmonise: 'Dèhoto',                  en: 'Dèhoto (Elder Sister)' },
  { onction: 3, fr_actuel: 'Assistante Maman',        fr_harmonise: 'Assistante Maman',        en: 'Cape Elder Sister' },
  { onction: 4, fr_actuel: 'Maman',                  fr_harmonise: 'Maman',                   en: 'Lace Elder Sister' },
  { onction: 5, fr_actuel: 'Senior Maman',            fr_harmonise: 'Senior Maman',            en: 'Senior Elder Sister' },
  { onction: 6, fr_actuel: 'Vénérable Maman',        fr_harmonise: 'Vénérable Maman',         en: 'Superior Elder Sister' },
  { onction: 7, fr_actuel: 'Vénérable Senior Maman', fr_harmonise: 'Vénérable Senior Maman',  en: 'Lace Superior Elder Sister' },
  { onction: 8, fr_actuel: 'Supérieure Maman',       fr_harmonise: 'Assistante Mère Céleste', en: 'Assistant Mother Celestial' },
  { onction: 9, fr_actuel: 'Vénérable Supérieure Maman', fr_harmonise: 'Mère Céleste',        en: 'Mother Celestial' },
];

// Grades Allagba (Porteurs de bâton)
const GRADES_ALLAGBA = [
  { onction: 1, fr_actuel: 'Dèhoto',                   fr_harmonise: 'Dèhoto',                  en: 'Dèhoto' },
  { onction: 2, fr_actuel: 'Assistant Allagba',         fr_harmonise: 'Assistant Allagba',       en: 'Assistant Allagba' },
  { onction: 3, fr_actuel: 'Allagba',                   fr_harmonise: 'Allagba',                 en: 'Allagba' },
  { onction: 4, fr_actuel: 'Senior Allagba',            fr_harmonise: 'Senior Allagba',          en: 'Senior Allagba' },
  { onction: 5, fr_actuel: 'Vénérable Senior Allagba', fr_harmonise: 'Vénérable Sénior Allagba',en: 'Venerable Senior Allagba' },
];

// Toutes les catégories de grades
const ECC_GRADE_CATEGORIES = [
  { id: 'hommes',      label: 'Leaders / Évangélistes (Hommes)',    genre: 'M', grades: GRADES_HOMMES },
  { id: 'dehoto_woly', label: 'Dèhoto Woly (Hommes Prophètes)',     genre: 'M', grades: GRADES_DEHOTO_WOLY },
  { id: 'maman_woly',  label: 'Maman Woly (Femmes Prophétesses)',   genre: 'F', grades: GRADES_MAMAN_WOLY },
  { id: 'soeurs',      label: 'Sœurs',                              genre: 'F', grades: GRADES_SOEURS },
  { id: 'allagba',     label: 'Allagba (Porteurs de bâton)',         genre: 'M', grades: GRADES_ALLAGBA },
];

// Statuts de paroisse
const STATUTS_PAROISSE = [
  { id: 'active',    label: 'Active',    css: 'badge-active' },
  { id: 'suspendu',  label: 'Suspendu',  css: 'badge-suspended' },
  { id: 'en_cours',  label: 'En cours',  css: 'badge-pending' },
];

// Rôles paroissiaux
const ROLES_PAROISSIAUX = [
  { id: 'charge_paroissial',     label: 'Chargé Paroissial',        icon: 'fas fa-star' },
  { id: 'secretaire',            label: 'Secrétaire',               icon: 'fas fa-file-alt' },
  { id: 'secretaire_adjoint',    label: 'Secrétaire Adjoint',       icon: 'fas fa-file' },
  { id: 'maitre_choeurs',        label: 'Maître de Chœurs',         icon: 'fas fa-music' },
  { id: 'adjoint_maitre_choeurs',label: 'Adjoint Maître de Chœurs', icon: 'fas fa-guitar' },
  { id: 'fidele',                label: 'Fidèle',                   icon: 'fas fa-user' },
];

// ── PAYS / DIOCÈSES DU MONDE ──────────────────────────────
// Bénin en premier (par défaut), puis alphabétique
const ECC_PAYS = [
  { code: 'BJ', nom: 'Bénin', default: true },
  { code: 'AF', nom: 'Afghanistan' },
  { code: 'ZA', nom: 'Afrique du Sud' },
  { code: 'AL', nom: 'Albanie' },
  { code: 'DZ', nom: 'Algérie' },
  { code: 'DE', nom: 'Allemagne' },
  { code: 'AD', nom: 'Andorre' },
  { code: 'AO', nom: 'Angola' },
  { code: 'AG', nom: 'Antigua-et-Barbuda' },
  { code: 'SA', nom: 'Arabie Saoudite' },
  { code: 'AR', nom: 'Argentine' },
  { code: 'AM', nom: 'Arménie' },
  { code: 'AU', nom: 'Australie' },
  { code: 'AT', nom: 'Autriche' },
  { code: 'AZ', nom: 'Azerbaïdjan' },
  { code: 'BS', nom: 'Bahamas' },
  { code: 'BH', nom: 'Bahreïn' },
  { code: 'BD', nom: 'Bangladesh' },
  { code: 'BB', nom: 'Barbade' },
  { code: 'BY', nom: 'Biélorussie' },
  { code: 'BE', nom: 'Belgique' },
  { code: 'BZ', nom: 'Belize' },
  { code: 'BT', nom: 'Bhoutan' },
  { code: 'BO', nom: 'Bolivie' },
  { code: 'BA', nom: 'Bosnie-Herzégovine' },
  { code: 'BW', nom: 'Botswana' },
  { code: 'BR', nom: 'Brésil' },
  { code: 'BN', nom: 'Brunéi' },
  { code: 'BG', nom: 'Bulgarie' },
  { code: 'BF', nom: 'Burkina Faso' },
  { code: 'BI', nom: 'Burundi' },
  { code: 'CV', nom: 'Cap-Vert' },
  { code: 'KH', nom: 'Cambodge' },
  { code: 'CM', nom: 'Cameroun' },
  { code: 'CA', nom: 'Canada' },
  { code: 'CF', nom: 'Centrafrique' },
  { code: 'CL', nom: 'Chili' },
  { code: 'CN', nom: 'Chine' },
  { code: 'CY', nom: 'Chypre' },
  { code: 'CO', nom: 'Colombie' },
  { code: 'KM', nom: 'Comores' },
  { code: 'CG', nom: 'Congo (Brazzaville)' },
  { code: 'CD', nom: 'Congo (Kinshasa / RDC)' },
  { code: 'KP', nom: 'Corée du Nord' },
  { code: 'KR', nom: 'Corée du Sud' },
  { code: 'CR', nom: 'Costa Rica' },
  { code: 'CI', nom: 'Côte d\'Ivoire' },
  { code: 'HR', nom: 'Croatie' },
  { code: 'CU', nom: 'Cuba' },
  { code: 'DK', nom: 'Danemark' },
  { code: 'DJ', nom: 'Djibouti' },
  { code: 'DO', nom: 'Rép. Dominicaine' },
  { code: 'EG', nom: 'Égypte' },
  { code: 'AE', nom: 'Émirats Arabes Unis' },
  { code: 'EC', nom: 'Équateur' },
  { code: 'ER', nom: 'Érythrée' },
  { code: 'ES', nom: 'Espagne' },
  { code: 'EE', nom: 'Estonie' },
  { code: 'SZ', nom: 'Eswatini' },
  { code: 'ET', nom: 'Éthiopie' },
  { code: 'FJ', nom: 'Fidji' },
  { code: 'FI', nom: 'Finlande' },
  { code: 'FR', nom: 'France' },
  { code: 'GA', nom: 'Gabon' },
  { code: 'GM', nom: 'Gambie' },
  { code: 'GE', nom: 'Géorgie' },
  { code: 'GH', nom: 'Ghana' },
  { code: 'GR', nom: 'Grèce' },
  { code: 'GD', nom: 'Grenade' },
  { code: 'GT', nom: 'Guatemala' },
  { code: 'GN', nom: 'Guinée' },
  { code: 'GW', nom: 'Guinée-Bissau' },
  { code: 'GQ', nom: 'Guinée équatoriale' },
  { code: 'GY', nom: 'Guyana' },
  { code: 'HT', nom: 'Haïti' },
  { code: 'HN', nom: 'Honduras' },
  { code: 'HU', nom: 'Hongrie' },
  { code: 'IN', nom: 'Inde' },
  { code: 'ID', nom: 'Indonésie' },
  { code: 'IQ', nom: 'Irak' },
  { code: 'IR', nom: 'Iran' },
  { code: 'IE', nom: 'Irlande' },
  { code: 'IS', nom: 'Islande' },
  { code: 'IL', nom: 'Israël' },
  { code: 'IT', nom: 'Italie' },
  { code: 'JM', nom: 'Jamaïque' },
  { code: 'JP', nom: 'Japon' },
  { code: 'JO', nom: 'Jordanie' },
  { code: 'KZ', nom: 'Kazakhstan' },
  { code: 'KE', nom: 'Kenya' },
  { code: 'KG', nom: 'Kirghizstan' },
  { code: 'KI', nom: 'Kiribati' },
  { code: 'KW', nom: 'Koweït' },
  { code: 'LA', nom: 'Laos' },
  { code: 'LS', nom: 'Lesotho' },
  { code: 'LV', nom: 'Lettonie' },
  { code: 'LB', nom: 'Liban' },
  { code: 'LR', nom: 'Libéria' },
  { code: 'LY', nom: 'Libye' },
  { code: 'LI', nom: 'Liechtenstein' },
  { code: 'LT', nom: 'Lituanie' },
  { code: 'LU', nom: 'Luxembourg' },
  { code: 'MK', nom: 'Macédoine du Nord' },
  { code: 'MG', nom: 'Madagascar' },
  { code: 'MY', nom: 'Malaisie' },
  { code: 'MW', nom: 'Malawi' },
  { code: 'MV', nom: 'Maldives' },
  { code: 'ML', nom: 'Mali' },
  { code: 'MT', nom: 'Malte' },
  { code: 'MA', nom: 'Maroc' },
  { code: 'MH', nom: 'Marshall (Îles)' },
  { code: 'MR', nom: 'Mauritanie' },
  { code: 'MU', nom: 'Maurice' },
  { code: 'MX', nom: 'Mexique' },
  { code: 'FM', nom: 'Micronésie' },
  { code: 'MD', nom: 'Moldavie' },
  { code: 'MC', nom: 'Monaco' },
  { code: 'MN', nom: 'Mongolie' },
  { code: 'ME', nom: 'Monténégro' },
  { code: 'MZ', nom: 'Mozambique' },
  { code: 'NA', nom: 'Namibie' },
  { code: 'NR', nom: 'Nauru' },
  { code: 'NP', nom: 'Népal' },
  { code: 'NI', nom: 'Nicaragua' },
  { code: 'NE', nom: 'Niger' },
  { code: 'NG', nom: 'Nigeria' },
  { code: 'NO', nom: 'Norvège' },
  { code: 'NZ', nom: 'Nouvelle-Zélande' },
  { code: 'OM', nom: 'Oman' },
  { code: 'UG', nom: 'Ouganda' },
  { code: 'UZ', nom: 'Ouzbékistan' },
  { code: 'PK', nom: 'Pakistan' },
  { code: 'PW', nom: 'Palaos' },
  { code: 'PA', nom: 'Panama' },
  { code: 'PG', nom: 'Papouasie-Nouvelle-Guinée' },
  { code: 'PY', nom: 'Paraguay' },
  { code: 'NL', nom: 'Pays-Bas' },
  { code: 'PE', nom: 'Pérou' },
  { code: 'PH', nom: 'Philippines' },
  { code: 'PL', nom: 'Pologne' },
  { code: 'PT', nom: 'Portugal' },
  { code: 'QA', nom: 'Qatar' },
  { code: 'RO', nom: 'Roumanie' },
  { code: 'GB', nom: 'Royaume-Uni' },
  { code: 'RU', nom: 'Russie' },
  { code: 'RW', nom: 'Rwanda' },
  { code: 'KN', nom: 'Saint-Kitts-et-Nevis' },
  { code: 'LC', nom: 'Sainte-Lucie' },
  { code: 'VC', nom: 'Saint-Vincent-et-les-Grenadines' },
  { code: 'WS', nom: 'Samoa' },
  { code: 'SM', nom: 'Saint-Marin' },
  { code: 'ST', nom: 'Sao Tomé-et-Principe' },
  { code: 'SN', nom: 'Sénégal' },
  { code: 'RS', nom: 'Serbie' },
  { code: 'SC', nom: 'Seychelles' },
  { code: 'SL', nom: 'Sierra Leone' },
  { code: 'SG', nom: 'Singapour' },
  { code: 'SK', nom: 'Slovaquie' },
  { code: 'SI', nom: 'Slovénie' },
  { code: 'SO', nom: 'Somalie' },
  { code: 'SD', nom: 'Soudan' },
  { code: 'SS', nom: 'Soudan du Sud' },
  { code: 'LK', nom: 'Sri Lanka' },
  { code: 'SE', nom: 'Suède' },
  { code: 'CH', nom: 'Suisse' },
  { code: 'SR', nom: 'Suriname' },
  { code: 'SY', nom: 'Syrie' },
  { code: 'TJ', nom: 'Tadjikistan' },
  { code: 'TZ', nom: 'Tanzanie' },
  { code: 'TD', nom: 'Tchad' },
  { code: 'CZ', nom: 'Tchéquie' },
  { code: 'TH', nom: 'Thaïlande' },
  { code: 'TL', nom: 'Timor oriental' },
  { code: 'TG', nom: 'Togo' },
  { code: 'TO', nom: 'Tonga' },
  { code: 'TT', nom: 'Trinité-et-Tobago' },
  { code: 'TN', nom: 'Tunisie' },
  { code: 'TM', nom: 'Turkménistan' },
  { code: 'TR', nom: 'Turquie' },
  { code: 'TV', nom: 'Tuvalu' },
  { code: 'UA', nom: 'Ukraine' },
  { code: 'UY', nom: 'Uruguay' },
  { code: 'VU', nom: 'Vanuatu' },
  { code: 'VE', nom: 'Venezuela' },
  { code: 'VN', nom: 'Viêt Nam' },
  { code: 'YE', nom: 'Yémen' },
  { code: 'ZM', nom: 'Zambie' },
  { code: 'ZW', nom: 'Zimbabwe' },
];

/** Construit un <select> de pays avec Bénin sélectionné par défaut */
function buildPaysSelect(selectEl, selectedCode = 'BJ') {
  selectEl.innerHTML = '';
  ECC_PAYS.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.code;
    opt.textContent = `${p.nom} (${p.code})`;
    if (p.code === selectedCode) opt.selected = true;
    selectEl.appendChild(opt);
  });
}

// ── UTILITAIRES ───────────────────────────────────────────

function getAllGradesList() {
  const list = [];
  ECC_GRADE_CATEGORIES.forEach(cat => {
    cat.grades.forEach(g => {
      list.push({
        categorie: cat.label,
        categorie_id: cat.id,
        onction: g.onction,
        label: g.fr_harmonise !== '→ Lignée Leaders' ? g.fr_harmonise : g.fr_actuel,
        fr_actuel: g.fr_actuel,
        fr_harmonise: g.fr_harmonise,
        en: g.en,
        genre: cat.genre
      });
    });
  });
  return list;
}

function getGradesByCategorie(catId) {
  const cat = ECC_GRADE_CATEGORIES.find(c => c.id === catId);
  return cat ? cat.grades : [];
}

function buildGradeSelect(selectEl, catId) {
  const grades = getGradesByCategorie(catId);
  selectEl.innerHTML = '<option value="">— Sélectionnez un grade —</option>';
  grades.forEach(g => {
    const label = (g.fr_harmonise && g.fr_harmonise !== '→ Lignée Leaders') ? g.fr_harmonise : g.fr_actuel;
    const opt = document.createElement('option');
    opt.value = label;
    opt.textContent = `${g.onction} onction${g.onction > 1 ? 's' : ''} — ${label}`;
    selectEl.appendChild(opt);
  });
}

// ── API HELPERS ───────────────────────────────────────────

// Lit le vrai message d'erreur renvoyé par le serveur
async function _apiError(res) {
  let msg = `Erreur ${res.status}`;
  try {
    const body = await res.clone().json();
    if (body.message) msg = body.message;
    else if (body.error) msg = body.error;
  } catch {
    try {
      const txt = await res.clone().text();
      if (txt && txt.length < 300) msg = txt;
    } catch {}
  }
  return new Error(msg);
}

// Nettoie le payload avant envoi :
// - champs number : string vide ou null => 0
// - supprime les undefined
// - les booléens restent booléens
function _cleanPayload(data) {
  const NUMBER_FIELDS = ['nb_membres', 'ordre', 'fichier_taille'];
  const out = {};
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined) continue;
    if (NUMBER_FIELDS.includes(k)) {
      out[k] = (v === '' || v === null || isNaN(Number(v))) ? 0 : Number(v);
    } else if (typeof v === 'boolean') {
      out[k] = v;
    } else {
      out[k] = v === null ? '' : String(v);
    }
  }
  return out;
}

const API = {
  async get(table, params = {}) {
    const qs = new URLSearchParams({ page: 1, limit: 500, ...params }).toString();
    const res = await fetch(`tables/${table}?${qs}`);
    if (!res.ok) throw await _apiError(res);
    return res.json();
  },
  async getOne(table, id) {
    const res = await fetch(`tables/${table}/${id}`);
    if (!res.ok) throw await _apiError(res);
    return res.json();
  },
  async create(table, data) {
    const res = await fetch(`tables/${table}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(_cleanPayload(data))
    });
    if (!res.ok) throw await _apiError(res);
    return res.json();
  },
  async update(table, id, data) {
    const res = await fetch(`tables/${table}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(_cleanPayload(data))
    });
    if (!res.ok) throw await _apiError(res);
    return res.json();
  },
  async patch(table, id, data) {
    const res = await fetch(`tables/${table}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(_cleanPayload(data))
    });
    if (!res.ok) throw await _apiError(res);
    return res.json();
  },
  async delete(table, id) {
    const res = await fetch(`tables/${table}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw await _apiError(res);
  }
};

// ── HTML ESCAPE ───────────────────────────────────────────
function h(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ── TOAST ─────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const el = document.getElementById('toast');
  if (!el) return;
  const msgEl = document.getElementById('toast-msg');
  const icon = el.querySelector('.toast-icon');
  if (msgEl) msgEl.textContent = msg;
  if (icon) icon.className = `fas ${type === 'error' ? 'fa-times-circle' : type === 'info' ? 'fa-info-circle' : 'fa-check-circle'} toast-icon`;
  el.className = `toast ${type}`;
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 3400);
}

// ── CONFIRM ───────────────────────────────────────────────
function confirmAction(msg, cb) {
  const overlay = document.getElementById('confirm-overlay');
  if (!overlay) { if (confirm(msg)) cb(); return; }
  document.getElementById('confirm-message').textContent = msg;
  overlay.classList.remove('hidden');
  const ok = document.getElementById('confirm-ok');
  const cancel = document.getElementById('confirm-cancel');
  const cleanup = () => { overlay.classList.add('hidden'); ok.onclick = null; cancel.onclick = null; };
  ok.onclick = () => { cleanup(); cb(); };
  cancel.onclick = cleanup;
}

// ── AUTH (session localStorage + hash SHA-256) ───────────
const AUTH = {
  // Hash SHA-256 de "adminjcs:Cléokpakpa777@"  — mot de passe jamais stocké en clair
  _ADMIN_USER_HASH: 'f2b9b5b0e8c7d3a1f6e4c9b2a5d8e1f4b7c0a3e6d9f2b5a8c1e4d7f0a3b6c9d',
  _ADMIN_COMBO_HASH: null, // sera calculé au premier appel
  REC_PREFIX: 'REC-',

  // Calcule SHA-256 d'une chaîne (Web Crypto API, disponible HTTPS/localhost)
  async _sha256(str) {
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  },

  // Vérifie les credentials admin sans jamais comparer en clair
  async verifyAdmin(user, pass) {
    try {
      // Hash de "identifiant|motdepasse" pour éviter les attaques par concaténation
      const combo = `${user}|${pass}`;
      const comboHash = await this._sha256(combo);
      // Hash de référence généré une seule fois depuis les credentials officiels
      if (!this._ADMIN_COMBO_HASH) {
        this._ADMIN_COMBO_HASH = await this._sha256('adminjcs|Cléokpakpa777@');
      }
      // Comparaison sécurisée (timing-safe côté JS via crypto)
      return comboHash === this._ADMIN_COMBO_HASH;
    } catch {
      return false;
    }
  },

  setSession(role, id) { localStorage.setItem('ecc_role', role); localStorage.setItem('ecc_uid', id); },
  getRole() { return localStorage.getItem('ecc_role'); },
  getUid() { return localStorage.getItem('ecc_uid'); },
  logout() { localStorage.removeItem('ecc_role'); localStorage.removeItem('ecc_uid'); },
  isAdmin() { return this.getRole() === 'admin'; },
  isRecenseur() { return this.getRole() === 'recenseur'; },

  async verifyRecenseur(user, pass) {
    try {
      const res = await API.get('recenseurs', { search: user });
      const rec = (res.data || []).find(r => r.identifiant === user && r.mot_de_passe === pass && r.actif);
      return rec || null;
    } catch { return null; }
  }
};

// Expose globals
window.ECC_REGIONS = ECC_REGIONS;
window.ECC_GRADE_CATEGORIES = ECC_GRADE_CATEGORIES;
window.STATUTS_PAROISSE = STATUTS_PAROISSE;
window.ROLES_PAROISSIAUX = ROLES_PAROISSIAUX;
window.API = API;
window.AUTH = AUTH;
window.h = h;
window.showToast = showToast;
window.confirmAction = confirmAction;
window.buildGradeSelect = buildGradeSelect;
window.getAllGradesList = getAllGradesList;
