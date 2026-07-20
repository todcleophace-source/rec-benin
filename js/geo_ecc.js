/* ============================================================
   GEO_ECC — Structure ecclésiale complète du Bénin
   7 Régions · 14 Provinces · 77 Districts · 500+ Zones
   ============================================================ */
'use strict';

const GEO_ECC = [

  // ══════════════════════════════════════════════════════════
  // R1 — PORTO-NOVO (1ère Région ecclésiale Mère)
  // ══════════════════════════════════════════════════════════
  {
    id: 'r1', nom: 'Région 1 — Porto-Novo', label: '1ère Région ecclésiale Mère',
    provinces: [
      {
        id: 'r1-oueme', nom: 'Province Ouémé', label: 'Province Ouémé',
        districts: [
          {
            id: 'r1-pn', nom: 'District Porto-Novo', label: 'District Porto-Novo',
            zones: [
              { id: 'r1-pn-z1', nom: 'Zone 1er Arrondissement', villages: ['Accron-Gogankomey', 'Adjègounlè', 'Adomey', 'Ahouantikomey', 'Akpassa Odo Oba', 'Avassa Bagoro Agbokomey', 'Ayétoro', 'Ayimlonfidé', 'Déguèkomè', 'Dota-Attingbansa-Azonzakomey', 'Ganto', 'Gbassou-Itabodo', 'Gbêcon', 'Guévié-Zinkomey', 'Hondji-Honnou Filla', 'Houègbo-Hlinkomey', 'Houéyogbé-Gbèdji', 'Houèzounmey', 'Idi-Araba', 'Iléfiè', 'Kpota Sandodo', 'Lokossa', 'Oganla-Gare-Est', 'Sadognon-Adjégounlè', 'Sadognon-VVoussa', 'Sagbo Kossoukodé', 'Sokomey-Toffinkomey', 'Togoh-Adankomey', 'Vêkpa'] },
              { id: 'r1-pn-z2', nom: 'Zone 2ème Arrondissement', villages: ['Agbokou Aga', 'Agbokou Bassodji Mairie', 'Agbokou Centre social', 'Agbokou Odo', 'Attakè Olory-Togbé', 'Attakè Yidi', 'Djègan Daho', 'Donoukin Lissèssa', 'Gbèzounkpa', 'Guévié Djèganto', 'Hinkoudé', 'Kandévié Radio Hokon', 'Koutongbé', 'Sèdjèko', 'Tchinvié', 'Zounkpa Houèto'] },
              { id: 'r1-pn-z3', nom: 'Zone 3ème Arrondissement', villages: ['Adjina Nord', 'Adjina Sud', 'Avakpa Kpodji', 'Avakpa-Tokpa', 'Djassin Dabo', 'Djassin Zounmè', 'Foun-Foun Djaguidi', 'Foun-Foun Gbègo', 'FounFoun Sodji', 'Foun-Foun Tokpa', 'Hassou Agué', 'Oganla Atakpamè', 'Oganla Nord', 'Oganla Poste', 'Oganla Sokè', 'Oganla Sud', 'Ouinlinda Aholoukomey', 'Ouinlinda Hôpital', 'Zèbou Aga', 'Zèbou Ahouangbo', 'Zèbou-Itatigri', 'Zèbou-Massè'] },
              { id: 'r1-pn-z4', nom: 'Zone 4ème Arrondissement', villages: ['Anavié', 'Anavié Voirie', 'Djègan kpèvi', 'Dodji', 'Gbèdjromèdé Fusion', 'Gbodjè', 'Guévié', 'Hlogou ou Hlongou', 'Houinmè Château d-eau', 'Houinmè Djaguidi', 'Houinmè Ganto', 'Houinmè Gbèdjromèdé', 'Hounsa', 'Hounsouko', 'Kandévié Missogbé', 'Kandévié Owodé', 'Kpogbonmè', 'Sèto-Gbodjè'] },
              { id: 'r1-pn-z5', nom: 'Zone 5ème Arrondissement', villages: ['Akonaboè', 'Djlado', 'Dowa', 'Dowa Aliogbogo', 'Dowa Dédomè', 'Houinvié', 'Louho', 'Ouando', 'Ouando Clékanmè', 'Ouando Kotin', 'Tokpota Dadjrougbé', 'Tokpota Davo', 'Tokpota Vèdo', 'Tokpota Zèbè', 'Tokpota Zinlivali'] },
            ]
          }
        ]
      },
      {
        id: 'r1-sp', nom: 'Province Sites Particuliers', label: 'Province Sites Particuliers',
        districts: [
          {
            id: 'r1-sites', nom: 'Sites Spéciaux Porto-Novo', label: 'Sites Spéciaux',
            zones: [
              { id: 'r1-sp-nativite', nom: 'Nativité Sèmè Plage', villages: [] },
              { id: 'r1-sp-agonge', nom: 'Agonguè', villages: [] },
              { id: 'r1-sp-tchakou', nom: 'Tchakou', villages: [] }
            ]
          }
        ]
      }
    ]
  },
  // ══════════════════════════════════════════════════════════
  // R2 — BORGOU-ALIBORI (2ème Région)
  // ══════════════════════════════════════════════════════════
  {
    id: 'r2', nom: 'Région 2 — Borgou-Alibori', label: '2ème Région ecclésiale',
    provinces: [
      {
        id: 'r2-alibori', nom: 'Province Alibori', label: 'Province Alibori',
        districts: [
          {
            id: 'r2-banikoara', nom: 'District Banikoara', label: 'District Banikoara',
            zones: [
              { id: 'r2-bani-z1', nom: 'Zone Banikoara', villages: ['Arbonga', 'Aviation', 'Batran', 'Demanou', 'Dérou Garou', 'Glégbabi', 'Guiguiri', 'Kingarou', 'Kokiré', 'Kommon', 'Kori Guiguiri', 'Kpagaguèdou', 'Grou Gnonrou', 'Samanga', 'Tokey'] },
              { id: 'r2-bani-z2', nom: 'Zone Founougo', villages: ['Bofounou', 'Founougo-Boutèra', 'Founougo-Gah', 'Gama', 'Gaméré-Zongo', 'Gougnirou', 'GougnirouGah', 'Iboto', 'Igrigou', 'Kandérou', 'KandérouKotchera', 'Koney', 'Kpako-Gbabi', 'Pogoussorou', 'Sampèto', 'Sissianganrou', 'Yanguéri'] },
              { id: 'r2-bani-z3', nom: 'Zone Gomparou', villages: ['Bonhanrou', 'Gnambanou', 'Gomparou-Gokpadou', 'Gomparou Goussinrou', 'Gomparou', 'Gourè-Edé', 'Kali', 'Kpessanrou', 'Niékoubanta', 'Pampîme', 'Sionkpékoka'] },
              { id: 'r2-bani-z4', nom: 'Zone Goumori', villages: ['Bonni', 'Bontè', 'Dombouré', 'Dombouré-Gah', 'Dondagou', 'Gbassa', 'Ggangbanga', 'Goumori-Gbissarou', 'Goumori-Bayèdou', 'Goumori-Gah', 'Mondoukoka', 'Mondoukoka-Gah'] },
              { id: 'r2-bani-z5', nom: 'Zone Kokey', villages: ['Gamarou', 'Kokey-Sinakparou', 'KokeyFilo', 'Nimbéré', 'Piguiré', 'Sonwari', 'Yambérou'] },
              { id: 'r2-bani-z6', nom: 'Zone Kokiborou', villages: ['Bonkéré', 'Kokiborou', 'Sounsoun', 'GuinningouGah', 'Sirikou'] },
              { id: 'r2-bani-z7', nom: 'Zone Ounet', villages: ['Boniki', 'Kihouhou', 'Kpéborogou', 'Ounet-Sinakparou', 'Ounet-Sékogbaourou', 'Ounet-Gah', 'Sonnou', 'SonnouGah'] },
              { id: 'r2-bani-z8', nom: 'Zone Sompérékou', villages: ['Bonyangou', 'Bourin', 'Gnandarou', 'Kégamorou', 'Poto', 'Poto-Gah', 'Simpérou', 'Simpérou-Gah', 'Sompéroukou-Gbessara', 'Sompéroukou-Yorounon', 'Sompéroukou-Gah'] },
              { id: 'r2-bani-z9', nom: 'Zone Soroko', villages: ['Gbéniki', 'Mékrou', 'Soroko Yorounon', 'Soroko', 'Soroko Gah'] },
              { id: 'r2-bani-z10', nom: 'Zone Toura', villages: ['Atabénou', 'Gnambourankorou', 'Guimbagou', 'Kakourogou', 'Siwougourou', 'Tintinmou', 'Tintinmou-Gah', 'Toura-Bio'] }
            ]
          },
          {
            id: 'r2-gogounou', nom: 'District Gogounou', label: 'District Gogounou',
            zones: [
              { id: 'r2-gog-z1', nom: 'Zone Bagou ', villages: ['Badou', 'Kérou-Bagou', 'Bagou-Sinkparou', 'BagouYagbo', 'Banigouré', 'Bépororo', 'Bouyagourou', 'Diadia', 'Gandobou', 'Garagoro', 'Kali', 'Kangnan', 'Kassirou', 'Kpakaguèrè', 'Nafarou'] },
              { id: 'r2-gog-z2', nom: 'Zone Gogounou', villages: ['Djinmélé', 'Gogounou-Gbanin', 'Gogounou-Nassabara', 'Goubéra', 'Konsénin', 'Ouèrè-Bani', 'Ouèrè-Sonkérou'] },
              { id: 'r2-gog-z3', nom: 'Zone Gounarou', villages: ['Bantansoué', 'Boro', 'Borodarou', 'Dagourou', 'Diguisson', 'Gounarou', 'Lafiarou', 'Pariki'] },
              { id: 'r2-gog-z4', nom: 'Zone Ouara', villages: ['Dimdimnou', 'Donwari', 'Gamagou', 'Gasso', 'Gbemoussou', 'Gnindarou', 'Gouré Dantcha', 'Kantakpara-Wokparou', 'Kantakpara-Wokpérou', 'Kpigourou', 'Ouessènè-Worou', 'Petit-Paris', 'Sori-Boro Wanrou', 'Sori-Kpankpanou', 'Sori-Peulh'] },
              { id: 'r2-gog-z5', nom: 'Zone Sori', villages: ['Binga', 'Gando-Dari', 'Dougoulaye', 'Fanan', 'Gbessa', 'Sougou-Gourou', 'Sougou-Kpantrossi'] },
              { id: 'r2-gog-z6', nom: 'Zone Zoungou-Pantrossi', villages: ['Dassari', 'Dougou', 'Kalé', 'Soukarou', 'Wara', 'Wara-Gbidogo', 'Wara-Gah'] }
            ]
          },
          {
            id: 'r2-kandi', nom: 'District Kandi', label: 'District Kandi',
            zones: [
              { id: 'r2-kand-z1', nom: 'Zone Angaradébou', villages: ['Akoïtchaou', 'Alfakoara', 'Angaradébou', 'Dogban', 'Fafa', 'Fouet', 'Kabagbèdè', 'Kpalolo', 'Sékalé', 'Sondo', 'Soundou', 'Tchoka'] },
              { id: 'r2-kand-z2', nom: 'Zone Bensékou', villages: ['Bensékou', 'Gogbêdé', 'Koutakroukou'] },
              { id: 'r2-kand-z3', nom: 'Zone Donwari', villages: ['Dinin', 'Dinin Peulh', 'Donwari', 'Donwari-Peulh', 'Gambanè', 'Gambanè-Peulh', 'Kpéssarou', 'Mongo', 'Mongo-Peulh'] },
              { id: 'r2-kand-z4', nom: 'Zone Kandi 1', villages: ['Damadi', 'Dodopanin', 'Gando-Kossikana', 'Gansosso-Gbiga', 'Gansosso-Yiroussé', 'Kadjèrè', 'Kéféri-Hinkanté', 'Kéféri-Sinté'] },
              { id: 'r2-kand-z5', nom: 'Zone Kandi 2', villages: ['Al Barika', 'Alékparé', 'Banigourou', 'Baobab', 'Kossarou'] },
              { id: 'r2-kand-z6', nom: 'Zone Kandi 3', villages: ['Bakpara', 'Héboumey', 'Kandi-Fô', 'Kandi-Fô-Peulh', 'Lafiarou', 'Podo', 'Sinikoussou-Béri'] },
              { id: 'r2-kand-z7', nom: 'Zone Kassakou', villages: ['Firi', 'Gbokoukou', 'Gogoré', 'Kassakou', 'Padé', 'Padé-Peulh'] },
              { id: 'r2-kand-z8', nom: 'Zone Saah', villages: ['Banikani', 'Fouré', 'Lolo', 'Saah'] },
              { id: 'r2-kand-z9', nom: 'Zone Sam', villages: ['Bikongou', 'Bodérou', 'Bodérou-Peulh', 'Gbindarou', 'Sakatoussa', 'Sam', 'Sam-Gokirou', 'Sam-Peulh', 'Tankongou'] },
              { id: 'r2-kand-z10', nom: 'Zone Sansoro', villages: ['Alibori-Yankin', 'Pédigui', 'Sinawongourou', 'Sinawongourou-Peulh', 'Sonsoro', 'Sonsoro-Peulh'] }
            ]
          },
          {
            id: 'r2-karimama', nom: 'District Karimama', label: 'District Karimama',
            zones: [
              { id: 'r2-kari-z1', nom: 'Zone Birni Lafia', villages: ['Birni Lafia', 'Fadama', 'Goroukambou', 'Kangara-Peulh', 'Karigui', 'Missira', 'Saboula', 'Tondikoaria', 'Tondoobon'] },
              { id: 'r2-kari-z2', nom: 'Zone Bogo-Bogo', villages: ['Banikani', 'Bogo-Bogo', 'Koaratédji', 'Kofounou', 'Mamassy-Gourma', 'Torioh', 'Toura'] },
              { id: 'r2-kari-z3', nom: 'Zone Karimama', villages: ['Bello-Tounga', 'Fakara', 'Gourou Béri', 'Karimama-Batouma-Béri', 'Karimama-Dendi-Kouré', 'Mamassy-Peulh'] },
              { id: 'r2-kari-z4', nom: 'Zone Kompa', villages: ['Banizoumbou', 'Dangazori', 'Garbey-Koara', 'Goungou-Béri', 'Kéné-Tounga', 'Kompa', 'Kompanti'] },
              { id: 'r2-kari-z5', nom: 'Zone Monsey', villages: ['Bako-Maka', 'Bongnami', 'Fandou', 'Goumbitchigoura', 'Loumbou-Loumbou', 'Machayan-Marché', 'Monsey'] }
            ]
          },
          {
            id: 'r2-malanville', nom: 'District Malanville', label: 'District Malanville',
            zones: [
              { id: 'r2-mala-z1', nom: 'Zone Garou', villages: ['Djindégabi-Tounga', 'Gaabo', 'Garou-Béri', 'Garou-Tédji-Gorobani', 'Garou-Tédji', 'Garou-Wénou-Kannin', 'Kambouwo-Tounga', 'Monkassa', 'Tounga-Tédji', 'Wanda'] },
              { id: 'r2-mala-z2', nom: 'Zone Guéné', villages: ['Bangou', 'Banitè-Koubéri', 'Banitè-Fèrè Kirè', 'Boïffo', 'Fiafounfoun', 'Goun-Goun', 'Guéné-Guidigo', 'Guéné-Zermé', 'Isséné', 'Kantoro', 'Koara-Tédji', 'Lakali-Kaney', 'Mokollé', 'Sounbey-Gorou', 'Tondi-Banda', 'Toro-Zougou'] },
              { id: 'r2-mala-z3', nom: 'Zone Malanville', villages: ['Godjékoara', 'Goroussoundougou', 'Illoua', 'Kassa', 'Koualérou', 'Kouara-tédji', 'Madécali', 'Madécali-Zongo', 'Mélayakouara', 'Sendé'] },
              { id: 'r2-mala-z4', nom: 'Zone Madécali', villages: ['Bodjécali', 'Bodjécali-Château', 'Galiel', 'Golobanda', 'Kotchi', 'Tassi-Djindé', 'Tassi-tédji', 'Tassi-Tédji-Banizounbou', 'Tassi-Tédji-Boulanga', 'Tassi-Zénon', 'Wollo', 'Wollo-Château', 'Wouro-Yesso'] },
              { id: 'r2-mala-z5', nom: 'Zone Toumboutou', villages: ['Baniloua', 'Dèguè-Dègué', 'Garou-Djindé', 'Molla', 'Sakawan-Tédji', 'Sakawan-Zénon', 'Santché', 'Toumboutou', 'Wanzam'] }
            ]
          },
          {
            id: 'r2-segbana', nom: 'District Ségbana', label: 'District Ségbana',
            zones: [
              { id: 'r2-seg-z1', nom: 'Zone Libantè', villages: ['Bobéna', 'Diapéou', 'Goungbè', 'Kouté', 'Libantè', 'Saonzi'] },
              { id: 'r2-seg-z2', nom: 'Zone Liboussou', villages: ['Gbéssaka', 'Kambara', 'Lété', 'Liboussou', 'Tounga-Issa', 'Waranzi'] },
              { id: 'r2-seg-z3', nom: 'Zone Lougou', villages: ['Boumoussou', 'Gandoloukassa', 'Gbassè', 'Gbèkakarou', 'Guénélaga', 'Kamanan', 'Lougou', 'Niambara', 'Sinwan', 'Zonzi'] },
              { id: 'r2-seg-z4', nom: 'Zone Segbana', villages: ['Batazi', 'Fondo', 'Gbessarè', 'Guéné Kouzi', 'Korowi', 'Kpassana', 'Limafrani', 'Mafouta-Waassarè', 'Piami', 'Samtimbara'] },
              { id: 'r2-seg-z5', nom: 'Zone Sokotindji', villages: ['Bèdafou', 'Gbarana', 'Morou', 'Poéla', 'Sèrèbani', 'Sèrèkibè'] }
            ]
          }
        ]
      },
      {
        id: 'r2-borgou', nom: 'Province Borgou', label: 'Province Borgou',
        districts: [
          {
            id: 'r2-bembereke', nom: 'District Bembéréké', label: 'District Bembéréké',
            zones: [
              { id: 'r2-bem-z1', nom: 'Zone Bembéréké ', villages: ['Bèmbèrèkè Peulh', 'Bèmbèrèkè-Est', 'Bèmbèrèkè-Ouest', 'Bérou', 'Gamaré', 'Gando', 'Guéré', 'Kénékou', 'Kéroukpogo'] },
              { id: 'r2-bem-z2', nom: 'Zone Béroubouay', villages: ['Béroubouay Peulh', 'Béroubouay-Est', 'Béroubouay-Ouest', 'Bouratèbè', 'Kabanou', 'Kongou-Peulh', 'Sombouan'] },
              { id: 'r2-bem-z3', nom: 'Zone Bouanri', villages: ['Boro', 'Bouanri-Gourou', 'Bouanri-Songoura', 'Bouanri-Maro', 'Gando-Borou', 'Gbérou-Daba', 'Guéra-N-kali', 'Guéra-N-kali-Tassi', 'Kassarou', 'Sissigourou', 'Témé'] },
              { id: 'r2-bem-z4', nom: 'Zone Gamia', villages: ['Baoura', 'Bèrèkè-Gando', 'Bèrèkè-Gourou', 'Bouay', 'Bouri', 'Dantcha', 'Gamia-Ouest', 'Gamia-Est', 'Ganro', 'Guessou-Nord', 'Kpébéra', 'Mani-Boké', 'Timbouré'] },
              { id: 'r2-bem-z5', nom: 'Zone Ina', villages: ['Goua', 'Guessou-Banm Taka', 'GuessouBanm Taka-Peulh', 'Guessou-Banm Taka-Ouest', 'Ina', 'Ina-Gando', 'Ina-Peulh', 'Ina-Est', 'Ina-Ouest', 'Konou', 'Sikouro', 'Wodora', 'Wonka-Gourou'] }
            ]
          },
          {
            id: 'r2-kalale', nom: 'District Kalalé', label: 'District Kalalé',
            zones: [
              { id: 'r2-kal-z1', nom: 'Zone Basso', villages: ['Banagbasson', 'Banézi', 'Basso', 'Basso-Peulh', 'Gawézi', 'Gbèkona', 'Gorogawo', 'Néganzi', 'Néganzi-Peulh'] },
              { id: 'r2-kal-z2', nom: 'Zone Bouka', villages: ['Ada-Kpané', 'Bessassi-Bouca', 'Bouca', 'Bouca-Gando', 'Bouca-Peulh', 'Bouca-Woorou', 'Bouraourè', 'Gando-Gourou', 'Gbassi', 'Gbérougbassi', 'GnelBoucatou', 'Kaala', 'Karèl', 'Kourel', 'Sérégourou'] },
              { id: 'r2-kal-z3', nom: 'Zone Dérassi', villages: ['Alafiarou-Dérassi', 'Dérassi', 'Gannourè-Hèrè', 'Gnel-Kélé', 'Guiri-Peulh', 'Guiri-Gando', 'Kakatinnin', 'Mareguinta', 'Matchorè', 'Toucarè', 'Wonko'] },
              { id: 'r2-kal-z4', nom: 'Zone Dunkassa', villages: ['Alafiarou-Gando', 'Batin', 'Dadi', 'Dangorou', 'Gnel-Gamadjè', 'Djèga-Dunkassa', 'Djilidjalaré', 'Dunkassa', 'Dunkassa-Peulh', 'Gbéssakpérou', 'Gorobani', 'Kiricoubè', 'Ouénagourou'] },
              { id: 'r2-kal-z5', nom: 'Zone Kalalé', villages: ['Bessassi', 'Bessassi-Béa', 'Bessassi-Gando', 'Danganzi', 'Djega-Kalalé', 'Goudéma', 'Kalalé', 'Kalalé-Peulh', 'Kalalé-Sessouan', 'Kalalé-Zina', 'Kidaroukpérou', 'Lou', 'Nassiconzi', 'Sébana', 'Wobadjè', 'Yolla', 'Zambara'] },
              { id: 'r2-kal-z6', nom: 'Zone Péonga', villages: ['Angaradébou', 'Bagaria', 'Boa', 'Boa-Gando', 'Gando-Baka', 'Gbéï', 'Gnel-Djobo', 'Gnel-Yakan', 'Gossodji', 'Korodji', 'Péonga'] }
            ]
          },
          {
            id: 'r2-ndali', nom: 'District N\'Dali', label: 'District N\'Dali',
            zones: [
              { id: 'r2-nda-z1', nom: 'Zone Bori', villages: ['Angaradébou', 'Bio-Sika', 'Bori', 'Bori-N-Darnon', 'Bori-Peulh', 'Darnon-Gourou', 'Gbitébou', 'Gounin', 'Kori', 'Marégourou', 'Marégourou-Peulh', 'Sonnoumon', 'Sonnoumon-Gando', 'Sonnoumon-Peulh', 'Souarou', 'Témé', 'Témé-Peulh'] },
              { id: 'r2-nda-z2', nom: 'Zone Gbégourou', villages: ['Alafiarou', 'Binassi', 'Darnon', 'Douroubé', 'Gbégourou', 'Guessou', 'Sinawourarou'] },
              { id: 'r2-nda-z3', nom: 'Zone N/ Dali', villages: ['Banhoun', 'Banhoun-Gando', 'Kèri', 'N-Dali-Peulh', 'Sakarou', 'Sinisson', 'Suanin', 'Tèpa', 'Tréboun', 'Wari-Goura', 'Woasson', 'Wobakarou', 'Yèroumarou'] },
              { id: 'r2-nda-z4', nom: 'Zone Ouénou', villages: ['Boko', 'Dabou', 'Gah Alérou', 'Gah-Sankounin', 'Gandou-Nomba', 'Gbéguina', 'Kakara', 'Komiguéa', 'Maréborou', 'Sakarou', 'Samounin', 'Sirarou', 'Tinré', 'Tounré', 'Yankoï'] },
              { id: 'r2-nda-z5', nom: 'Zone Sirarou', villages: ['Banhoun-Kpo', 'Bounin', 'Bouyérou', 'Dankourou', 'Gah-Winra', 'Moussoukouré', 'Ouénou', 'OuénouPeulh', 'Pouramparè'] }
            ]
          },
          {
            id: 'r2-nikki', nom: 'District Nikki', label: 'District Nikki',
            zones: [
              { id: 'r2-nik-z1', nom: 'Zone Biro', villages: ['Biro', 'Gnanhoun', 'Massiagourou', 'NaHou', 'Ningouarou', 'Ourarou', 'Sonsonrè', 'Tèbo'] },
              { id: 'r2-nik-z2', nom: 'Zone Gnonkourakali', villages: ['Gbari', 'Gneltoko', 'Gnonkourakali', 'Gourou-Pibou', 'Guema', 'Guinrou', 'Guinrou-Peulh', 'Soubo-Baraworou', 'Soubo-Gandérou', 'Woroumangassarou'] },
              { id: 'r2-nik-z3', nom: 'Zone Nikki', villages: ['Angankirou', 'Barkèdjè', 'Barougouroussi', 'Bellè', 'Boo', 'Boukanèrè', 'Danri', 'Donkparawi', 'Gah-Maro-Peulh', 'Gah-Maro', 'Gbaoussi', 'Gbaoussi-Kpaa', 'Gori', 'Gouré-Gbata', 'Gourou', 'Guidandolé', 'Kali', 'Koussoukou', 'Kparissérou', 'Kpawolou', 'Maro', 'Monnon', 'Sakabansi', 'Sonworé', 'Takou', 'Tépa', 'Tontarou', 'Tontarou-Peulh', 'Totorou', 'Wonko', 'Yako'] },
              { id: 'r2-nik-z4', nom: 'Zone Ouènou', villages: ['Alafiarou', 'Fombawi', 'Gnelkiradjé', 'Gnelsanda', 'Gossogui-Gourébata', 'Gotel', 'Goure baba', 'Ouroumon', 'Ouroumonsi-Peulh', 'Ouénou-Nikki', 'Sansi', 'Tchicandou', 'Wékétèrè'] },
              { id: 'r2-nik-z5', nom: 'Zone Sérékalé', villages: ['Baani', 'Ganrou', 'Ganrou-Peulh', 'Gbégourou', 'Kassapéré', 'Koni', 'Moussouré', 'Ouenra-Peulh', 'Sérékali-Baka', 'Séréwondirou', 'YaoGourou', 'Yorarou'] },
              { id: 'r2-nik-z6', nom: 'Zone Suya', villages: ['Bantérè', 'Chein-Daroukpara', 'Dannon', 'Daroukpara', 'Ganchon', 'Soumarou', 'Suya'] },
              { id: 'r2-nik-z7', nom: 'Zone Tasso', villages: ['Chein-Tasso', 'Déman', 'Fo Darou', 'Gan Gbérou', 'Gbabiré', 'Goré', 'Kpébourabou', 'Sinangourou', 'Tanakpé', 'Tasso'] }
            ]
          },
          {
            id: 'r2-parakou', nom: 'District Parakou', label: 'District Parakou',
            zones: [
              { id: 'r2-par-z1', nom: 'Zone Parakou 1er Arr', villages: ['Albarika', 'Alaga', 'Bakinkoura', 'Bakpérou', 'Banikanni-Douwérou', 'Bèyarou', 'Boundarou', 'Camp-Adagbè', 'Bosso-Camps-Peulhs', 'Damagourou', 'Dépôt', 'Gaanon', 'Gounin', 'Kabassira', 'Kadéra', 'Kpébié', 'Kpérou-Guéra', 'Madina', 'Monnon', 'Ouézé', 'Sawararou', 'Sinagourou', 'Sourou', 'Thian', 'Titirou', 'Tourou-Dispensaire', 'TourouPalais-Royal', 'Worou-Tokorou', 'Zazira'] },
              { id: 'r2-par-z2', nom: 'Zone Parakou 2ème Arr', villages: ['Agba agba', 'Assagbinin-Baka', 'Bakounourou', 'Banikanni', 'Banikanni-ENI', 'Banikanni-Madjatom', 'Baparapé', 'Goromosso', 'Korobororou', 'Korobororou-Peulh', 'Ladjifarani', 'Ladjifarani-Petit Père', 'Lémanda', 'Nima-Sokounon', 'Rose-Croix Bah Mora', 'VVoubékouGah', 'Zongo-Zénon'] },
              { id: 'r2-par-z3', nom: 'Zone Parakou 3ème Arr', villages: ['Amanwignon', 'Dokparou', 'Gah', 'Ganou', 'Gbira', 'Guéma', 'Nikkikpérou', 'Swinrou-Kpassagambou', 'Tranza', 'VVansirou', 'VVoré', 'Zongo'] }
            ]
          },
          {
            id: 'r2-perere', nom: 'District Pèrèrè', label: 'District Pèrèrè',
            zones: [
              { id: 'r2-per-z1', nom: 'Zone Gninsy', villages: ['Assagnahoun', 'Boro', 'Diguidirou', 'Diguidirou-Peulh', 'Gninsy', 'Gninsy-Gando', 'GninsyPeulh', 'Gorobani', 'Koukoumbou', 'Sandilo', 'Sandilo-Gando', 'Sanrékou', 'Sombirikpérou'] },
              { id: 'r2-per-z2', nom: 'Zone Guinagourou', villages: ['Banigourou', 'Bérékoudo', 'Bougnankou', 'Gah-Maro', 'Gando-Alafiarou', 'Gbandé', 'Gommey', 'Gounkparé', 'Guinagourou', 'Guinagourou-Peulh', 'Kabadou', 'Kpawolou', 'Nanin', 'Nassy', 'Nassy-Gando', 'Ogamoin', 'Sinanimoin', 'Sonon', 'Wokparou', 'Wondou'] },
              { id: 'r2-per-z3', nom: 'Zone Kpane', villages: ['Guinro', 'Kpébié', 'Kpébié-Gando', 'Tchori', 'Won', 'Bougnérou', 'Panè-Guéa', 'Tabérou'] },
              { id: 'r2-per-z4', nom: 'Zone Pébié', villages: ['Bawèra', 'Bohérou', 'Bokérou', 'Borikirou', 'KOUBSO', 'Nima-Béri', 'Ourarou', 'Pèrèrè-Gourou', 'Pèrèrè-Peulh', 'Sakparou', 'Soria', 'Soubado', 'Tissèrou', 'Worokpo'] },
              { id: 'r2-per-z5', nom: 'Zone Pèrèrè', villages: ['Alafiarou', 'Bani-Peulh', 'Bourou', 'Bonrou-Gando', 'Gbamon', 'Sontou'] },
              { id: 'r2-per-z6', nom: 'Zone Sontou', villages: ['Alafiarou', 'Bani Peulh', 'Bonrou', 'Bonrou Gando', 'Sontou'] }
            ]
          },
          {
            id: 'r2-sinende', nom: 'District Sinendé', label: 'District Sinendé',
            zones: [
              { id: 'r2-sin-z1', nom: 'Zone Fô-Bourè', villages: ['Fô-Bouko', 'Fô-Bouré', 'Fô-Bouré-Peulh', 'Gamagui', 'Narérou', 'Sakarou', 'Sèrou', 'Sokka', 'Sonkorou', 'Toumè'] },
              { id: 'r2-sin-z2', nom: 'Zone Sèrèkè', villages: ['Kparo', 'SèkèrèMaro', 'SèkèrèGando', 'SèkèrèPeulh', 'SékoKparou', 'YarraBariba', 'YarraGando', 'YarraKouri', 'YarraPeulh'] },
              { id: 'r2-sin-z3', nom: 'Zone Sikki', villages: ['Dombouri', 'GahBaka', 'GoroBani', 'Monsi', 'Sikki-Gando', 'Sikki-Gourou', 'Sikki-Maro', 'Wari', 'Wari-Gando', 'Wari-Peulh'] },
              { id: 'r2-sin-z4', nom: 'Zone Sinendé', villages: ['Bouro', 'Diadia', 'Didi', 'Gakpérou', 'Gnanro-Baatonworou', 'GnanroGando', 'Gouré-Guessou', 'Gourou', 'GourouKpérou', 'GuessouBani', 'GuessouBani-Peulh', 'Haoussa', 'Kossia'] },
            ]
          },
          {
            id: 'r2-tchaourou', nom: 'District Tchaourou', label: 'District Tchaourou',
            zones: [
              { id: 'r2-tch-z1', nom: 'Zone Alafianou', villages: ['Agbassa', 'Agramarou', 'Alafiarou', 'Ayégourou', 'Babarou', 'Koda', 'Koko', 'Oloungbé'] },
              { id: 'r2-tch-z2', nom: 'Zone Bétérou', villages: ['Adamou-Kpara', 'Banigri', 'Bétérou', 'Kaki Koka', 'Kpawa', 'Kpessou', 'Oubérou', 'Sinahou', "Somou' Gah", 'Tchokpassi', 'Wari-Maro', 'Yébessi'] },
              { id: 'r2-tch-z3', nom: 'Zone Goro', villages: ['Gah-Gourou', 'Gbéba', 'Goro', 'Nim Souambou'] },
              { id: 'r2-tch-z4', nom: 'Zone Kika', villages: ['Bonwoubérou', 'Bouay', 'Camp Zato', 'Gouroubara', 'Kabo', 'Kika', 'Kika-Barrage', 'Kokobè', 'Kpari', 'Kpassa', 'Kpéwonkou', 'Monrawonkourou', 'Nannonrou', 'Sonna', "Sui'Gourou", 'Tandou', 'Tangué', 'Tourou-Souanré', 'Warankpérou', 'Winra', 'Yèroumarou'] },
              { id: 'r2-tch-z5', nom: 'Zone Sanson', villages: ['AmadouKpara', 'Barérou', 'Gbétébou', 'Gombouerou', 'Kaya', 'Kpassatona', 'Sanson', 'Sébou', 'Téou-Kpara', 'Toko-Bio'] },
              { id: 'r2-tch-z6', nom: 'Zone Tchaourou', villages: ['Atira-Kparou', 'Badékparou', 'Boukousséra', 'Gararou', 'Gbékpanin', 'Gokanna', 'Goussouambou', "Kinnou'Kparou", 'Kontoubarou', 'Koubou', 'Sakana-Kpéba', 'Soumon-Gah', 'Tchatchou', 'Tékparou', 'Toukossari', 'Woria'] },
              { id: 'r2-tch-z7', nom: 'Zone Tchatchou', villages: ['Akoundanmon', 'Boronin', 'Borori', 'Dagbara-Gourou', 'Gah-Kpénou', 'Gango', 'Gbéyèkèrou', 'Guinirou', 'Kassouala', 'Kèra', 'Kpakpanin', 'Lafia-Bido', 'Owodé', 'Tchalla', 'Tchaourou', "Tchaourou-Gobi'Alédji", 'Tchaourou-Issalè', 'Worogui-Goura'] }
            ]
          }
        ]
      }
    ]
  },


  // ══════════════════════════════════════════════════════════
  // R3 — ATACORA-DONGA (3ème Région)
  // ══════════════════════════════════════════════════════════
  {
    id: 'r3', nom: 'Région 3 — Atacora-Donga', label: '3ème Région ecclésiale',
    provinces: [
      {
        id: 'r3-atacora', nom: 'Province Atacora', label: 'Province Atacora',
        districts: [
          {
            id: 'r3-boukoumbe', nom: 'District Boukoumbé', label: 'District Boukoumbé',
            zones: [
              { id: 'r3-bou-z1', nom: 'Zone Boukoumbé', villages: ['Ikounga', 'Kototougou', 'Koudahongou', 'Koukouangou-Boukoumbé', 'Koukouatchiengou', 'Koumaagou', 'Koumagou', 'Koumontchirgou', 'Koumatié', 'Kounadogou', 'Kountchougou', 'Koupagou', 'Koussayagou', 'Koussetiegou', 'Koussocoingou', 'Koutagou', 'Koutchata', 'Koutchatahongou', 'Tatouta', 'Zongo', 'Ditchendia', 'Koutatiégou'] },
              { id: 'r3-bou-z2', nom: 'Zone Dipoli', villages: ['Dikoumini', 'Dimansouri', 'Dipoli', 'Dissapoli', 'Kpérinkpé', 'Mantchari', 'Natchénté', 'Otanongou', 'Oukounsérihoun'] },
              { id: 'r3-bou-z3', nom: 'Zone Korontière', villages: ['Agbontê', 'Kêyordakê', 'Koucongou', 'KoupagouKorontière', 'Koutchatié', 'Kouya', 'Natiéni', 'Okouaro', 'Tadowonta', 'Tassayota'] },
              { id: 'r3-bou-z4', nom: 'Zone Kossoucoingou', villages: ['Didompê', 'Kougnangou', 'Koukouankpangou', 'Koussoucoingou', 'Koussounoungou', 'Koutayagou', 'Kouwetakouangou', 'Takpanta', 'Tchapéta', 'Tipaoti'] },
              { id: 'r3-bou-z5', nom: 'Zone Manta', villages: ['Dikon Hein', 'Dikouténi', 'Dimatadoni', 'Dimatima', 'Dipokor', 'Dipokor-Tchaaba', 'Kouhingou', 'Koukouakoumagou', 'Koukouangou', 'Koumadogou', 'Kounatchatiégou', 'Koutangou-Manta', 'Koutchantié', 'Takotiéta', 'Tatchadiéta'] },
              { id: 'r3-bou-z6', nom: 'Zone Natta', villages: ['DipokorFontri', 'Koudogou', 'Koukoua', 'Koukpintiegou', 'Koutcha-Koumagou', 'Kounagnigou', 'Kounakogou', 'Kouporgou', 'Koussakou', 'Koutangou', 'Koutoutougou', 'Kouwonatougou', 'Kouwotchirgou'] },
              { id: 'r3-bou-z7', nom: 'Zone Tabota', villages: ['Dikouani', 'Dimatékor', 'Dipintakouani', 'Katchagniga', 'Koubêgou', 'Koubentiégou', 'Koucogou', 'Koudadagou', 'Koukouatougou', 'Koukpêtihagou', 'Tabota', 'Takotchienta'] }
            ]
          },
          {
            id: 'r3-cobly', nom: 'District Cobly', label: 'District Cobly',
            zones: [
              { id: 'r3-cob-z1', nom: 'Zone Cobly', villages: ['Bagapodi', 'Cobly', 'Kanadékè', 'Koukontouga', 'Kpétiénou', 'Nouangou', 'Oukodoo', 'Ouorou', 'Ouyérihoun', 'Tchokita', 'Touga', 'Yimpissiri'] },
              { id: 'r3-cob-z2', nom: 'Zone Datori', villages: ['Gnangou', 'Kolgou', 'Pentinga', 'Siénou', 'Zanniouri'] },
              { id: 'r3-cob-z3', nom: 'Zone Kountari', villages: ['Datori', 'Kadiéni', 'Matalè', 'Nagnandé', 'Namatiénou', 'Tchamonga', 'Tokibi'] },
              { id: 'r3-cob-z4', nom: 'Zone Tapoga', villages: ['Kountori', 'Kpetissohoun', 'Namoutchaga', 'Oroukouaré', 'Oukpètouhoun', 'Oukpintihoun', 'Outanonhoun'] }
            ]
          },
          {
            id: 'r3-kerou', nom: 'District Kérou', label: 'District Kérou',
            zones: [
              { id: 'r3-ker-z1', nom: 'Zone Brignamoro', villages: ['Bagoubagou', 'Bambaba', 'Bassini', 'Bérékossou', 'Brignamaro', 'Gando baka', 'Kongourou', 'Kossou', 'KossouOuinra', 'Tchoukagnin', 'Yakrigorou'] },
              { id: 'r3-ker-z2', nom: 'Zone Firou', villages: ['Baténin', 'Djoléni', 'Gori', 'Gorobani', 'Kabongourou', 'Sokoungourou', 'Yiroubara'] },
              { id: 'r3-ker-z3', nom: 'Zone Kérou', villages: ['Gnampoli', 'Kaobagou', 'Yinsiga'] },
              { id: 'r3-ker-z4', nom: 'Zone Koabagou', villages: ['Bakoussarou', 'Bipotoko', 'Boukoubourou', 'Fêtêkou', 'Fêtêkou-Alaga', 'Gamboré', 'Gantodo', 'Gnangnanou', 'Gougninnou', 'Karigourou', 'Kédarou', 'Kérou Wirou', 'Kokokou', 'Kparatégui', 'Manou', 'Ouoré', 'Pikiré-Adaga', 'Pikiré', 'Sinagourou', 'Toudakou'] }
            ]
          },
          {
            id: 'r3-kouande', nom: 'District Kouandé', label: 'District Kouandé',
            zones: [
              { id: 'r3-kou-z1', nom: 'Zone Birni', villages: ['Birni Maro', 'Birni-Kankoulka', 'Birni-Kpébirou', 'Gorgoba', 'Goufanrou', 'Rongon', 'Kouboro', 'Tamandé', 'Tassigourou', 'Yakabissi'] },
              { id: 'r3-kou-z2', nom: 'Zone Chabi-Couma', villages: ['Chabi Couma', 'Gantiéco', 'Gbéniki', 'Papatia', 'Sakasson-Ditamari', 'Sakasson-Dompago', 'Wémè'] },
              { id: 'r3-kou-z3', nom: 'Zone Fô-Tancé', villages: ['Boroyindé', 'Danri', 'Foo', 'Kabaré', 'Maka', 'Orouboussoukou', 'Tancé', 'Tikou'] },
              { id: 'r3-kou-z4', nom: 'Zone Guilmaro', villages: ['Boro', 'Damouti', 'Foo-mama', 'Gora-Peulh', 'Goutéré', 'Guilmaro-Bounkossorou', 'Guilmaro-Garkousson', 'Guilmaro-Sinakpagourou', 'Kèdékou', 'Kpakou-Tankonga', 'Kpikiré koka', 'Nassoukou', 'Ouroufina', 'Séri', 'Sonnougobérou'] },
              { id: 'r3-kou-z5', nom: 'Zone Kouandé', villages: ['Bassilou', 'Becket-Bouramè', 'BecketPeulh', 'Boré', 'Darou-Wirou', 'Kpessinin', 'Makrou-Gourou', 'Maro', 'Mary', 'Sakabou', 'Sékogourou', 'SékogourouBaïla', 'Sinakpaworou', 'Sowa', 'Tokoro', 'Zongo'] },
              {
                id: 'r3-kou-z6', nom: 'Zone Oroukayo', villages: ['Boroukou-Peulh', 'Dèkèrou', 'Ganikpérou', 'Poupouré', 'Niarissinra', 'Niaro-Gninon', 'Orougbéni', 'Niarosson', 'Kètéré', 'Nièkènè-Bansou', 'Somboko', 'Kpankpankou', 'Oroukayo']
              }
            ]
          },
          {
            id: 'r3-materi', nom: 'District Matéri', label: 'District Matéri',
            zones: [
              { id: 'r3-mat-z1', nom: 'Zone Dassari', villages: ['Coupiani', 'Dassari', 'Firihoun', 'Koundri', 'KourouKoualou', 'Nagassega', 'NiéhounLaloga', 'Nouari', 'Ouriyori', 'Porga', 'Pouri', 'Sétchindika', 'Tankouari', 'Tankouayokouhoun', 'Tétonga', 'Tigninga', 'Tihoun', 'Tinwéga'] },
              { id: 'r3-mat-z2', nom: 'Zone Gouande', villages: ['Bahoun', 'Doga', 'Gouandé', 'Kandeguehoun', 'Kouantiéni', 'Kouforpissiga', 'Sindori-Toni', 'Tassahoun', 'Tcharikouanga', 'Tchassaga', 'Tiari', 'Toubougnini'] },
              { id: 'r3-mat-z3', nom: 'Zone Matéri', villages: ['Bourporga', 'Boutouhounpingou', 'Kankini-Séri', 'Matéri', 'Merhoun', 'Mihihoun', 'Nagassega-Kani', 'Pingou', 'Sèkanou', 'Souomou', 'Tampinti-Yerou', 'Tantouri', 'Tintonsi', 'Toussari', 'Yondisseri', 'Yopiaka'] },
              { id: 'r3-mat-z4', nom: 'Zone Nodi', villages: ['Borifiéri', 'RoUi', 'Kotari', 'Kouarhoun', 'Kpéréhoun', 'Mahontika', "N'Tchiéga", 'Nodi', 'Tampouré-Pogué', 'Yédékahoun'] },
              { id: 'r3-mat-z5', nom: 'Zone Tantéga', villages: ['Bampora', 'Bogodori', 'Dabogohoun', 'Kandjo', 'Konéandri', 'Kousséga', 'Madoga', 'Nambouli', 'Pourniari', 'Tambogou-Kondri', 'Tampanga', 'Tanhoun', 'Tantega', 'Tébiwogou'] },
              { id: 'r3-mat-z6', nom: 'Zone Tchianhou-Cossi', villages: ['Féhoun', 'Fékérou', 'Koutoukondiga', 'Sakonou', 'Tchanhouncossi', 'Yanga', 'Yansaga'] },
            ]
          },
          {
            id: 'r3-natitingou', nom: 'District Natitingou', label: 'District Natitingou',
            zones: [
              { id: 'r3-nat-z1', nom: 'Zone Kotopounga', villages: ['Dikouan', 'Katanginka', 'Kouaba', 'Koukouabirgou', 'Kounitchangou', 'Koutanongou', 'Kouwanwangou', 'Moussansamou', 'Tagahei', 'Tedonté', 'Tipéti'] },
              { id: 'r3-nat-z2', nom: 'Zone Kouaba', villages: ['Kouandata', 'Kouatidabirgou', 'Kounadorgou', 'Koutie', 'Tigninti'] },
              { id: 'r3-nat-z3', nom: 'Zone Kouandata', villages: ['Bangrétamou', 'Dokondé', 'Fayouré', 'Kampouya', 'Kota-Monnongou', 'Kotopounga', 'Onsikoto', 'Pouya', 'Souroukou', 'Tampèdèma', 'Tchantangou', 'Wètipounga', 'Yakpangoutingou', 'Yarikou'] },
              { id: 'r3-nat-z4', nom: 'Zone Natitingou 1', villages: ['Ditawan', 'Doyakou', 'Koudengou', 'Péporiyakou', 'Tétanté', 'Tikouani', 'Toroubou'] },
              { id: 'r3-nat-z5', nom: 'Zone Natitingou 2', villages: ['Gnagnammou', 'Koka', 'Koubirgou', 'Kouètèna', 'Kounapèigou', 'Koupéico', 'Koussigou', 'Pam-pam', 'Perma Centre', 'Sinaïciré', 'Tènounkontè', 'Tèpéntè', 'Tignanpéti'] },
              { id: 'r3-nat-z6', nom: 'Zone Natitingou 3', villages: ['Bagri', 'Djindjiré-béri', 'Kantchagoutamou', 'Sountchirantikou', 'Tchirimina', 'Yokossi'] },
              { id: 'r3-nat-z7', nom: 'Zone Natitingou 4', villages: ['Bokoro', 'Boriyouré', 'Dassakaté', 'Ouroubonna', 'Ourkparbou', 'Santa'] },
              { id: 'r3-nat-z8', nom: 'Zone Perma', villages: ['Bérécingou', 'Didapoumbor', 'Kantaborifa', 'Koussantikou', 'Ourbouga', 'Winkè', 'Yétapo', 'Yimporima'] },
              { id: 'r3-nat-z8', nom: 'Zone Tchoumi-Tchoumi', villages: ['Koutié Tchatido', 'Kouwanipongou', 'Moupémou', 'Takonta', 'Tchoumi-tchoumi', 'Wimmou'] },
            ]
          },
          {
            id: 'r3-pehunco', nom: 'District Péhunco', label: 'District Péhunco',
            zones: [
              { id: 'r3-peh-z1', nom: 'Zone Gnémasson', villages: ['Bonigourou', 'Dôh', 'Gnémasson', 'Gnémasson-Gando', 'Sayakrou', 'Sayakrou-Gah'] },
              { id: 'r3-peh-z2', nom: 'Zone Péhunco', villages: ['Bêket', 'Bêket-Gah', 'Bouérou', 'Gbéba', 'Nassou', "Péhonco'Tatapouranou", 'Péhunco 1', 'Péhunco II', 'Péhunco-Gah', 'Sinaourarou', 'Sinaourarou-Gah', 'Soaodou', 'Soassararou', 'Somparérou-Gah', 'Wokou'] },
              { id: 'r3-peh-z3', nom: 'Zone Tobré', villages: ['Bana', 'Boudé', 'Gambinou', 'Gonri', 'Gountia', 'Guîmbérérou', 'Maré Orou Gah', 'Ningoussourou', "Ouassa'Kika"] }
            ]
          },
          {
            id: 'r3-tanguieta', nom: 'District Tanguiéta', label: 'District Tanguiéta',
            zones: [
              { id: 'r3-tan-z1', nom: 'Zone Cotiakou', villages: ['Bounta', 'Coroncoré', 'Cotiakou', 'Daguimagninni', 'Manougou', 'Nowêrèrè', 'Parahou', 'Pémombou', 'Penitingou', 'Tanféré', 'Toriconconé', 'Tora'] },
              { id: 'r3-tan-z2', nom: 'Zone N/ Dahonta', villages: ['Dondongou', 'Kougnieri', "N-Dahonta", 'Natagata', 'Nignèri', 'Sammongou', 'Sonta', 'Tahinkou', 'Tapèkou', 'Tchaéta'] },
              { id: 'r3-tan-z3', nom: 'Zone Taiakou', villages: ['Bongou', 'Douani', 'Finta', 'Hantèkou', 'Kogniga', 'Kotchekongou', 'Kouayoti', 'Koutchoutchougou', 'Matanrgui', 'Nafayoti', 'Nontingou', 'Ouankou', 'Tahongou', 'Taïacou', 'Yehongou', 'Yéyédi', 'Youakou'] },
              { id: 'r3-tan-z4', nom: 'Zone Tangilieta', villages: ['Biacou', 'Bourgniéssou', 'Djidjiré-Beri', 'Goro-bani', 'Mamoussa', 'Nanébou', 'Porhoum', 'Porka', 'Sépounga', 'Tchoutchoubou', 'Tiélé', 'Yarka'] },
              { id: 'r3-tan-z5', nom: 'Zone Tanongou', villages: ['Batia', 'Kayarika', 'Sangou', 'Tanongou', 'Tchafarga', 'Tchatingou', 'Tchawassaka', 'Yangou'] }
            ]
          },
          {
            id: 'r3-toucountouna', nom: 'District Toucountouna', label: 'District Toucountouna',
            zones: [
              { id: 'r3-tou-z1', nom: 'Zone Kouarfa', villages: ['Bouyagnindi', 'Kouarfa', 'Kouba', 'Mounoumborifa', 'Péperkou', 'Takissari', 'Tampobré', 'Tandafa', 'Tankokona', 'Tchoundékou', 'Wabou'] },
              { id: 'r3-tou-z2', nom: 'Zone Tampégré', villages: ['Batitamou', 'Dikokoré', 'Kokota', 'Mako', 'Nabaga', 'Tampégré', 'Tantougou', 'Tchanhorta', 'Wansokou'] },
              { id: 'r3-tou-z3', nom: 'Zone Toucountouna', villages: ['Boribansifa', 'Datakou', 'Fatiya', 'Kokokou', 'Kpentikou', 'Moussitingou', 'Tampatou', 'Tchakalakou', 'Téctibayaou'] }
            ]
          }
        ]
      },
      {
        id: 'r3-donga', nom: 'Province Donga', label: 'Province Donga',
        districts: [
          {
            id: 'r3-bassila', nom: 'District Bassila', label: 'District Bassila',
            zones: [
              { id: 'r3-bas-z1', nom: 'Zone Alédjo', villages: ['Akaradè', 'Alédjo', 'Boutou', 'Igadougou', 'Kadégué', 'Kaouté', 'Nibadara', 'Partago', 'Tchimbéri'] },
              { id: 'r3-bas-z2', nom: 'Zone Bassila', villages: ['Adjimon', 'Adjiro', 'AoroLokpa', 'Aoro-Naga', 'Appi', 'Assion', 'Bassila Abiguédou', 'Bassila Allan', 'Bassila Bakabaka', 'Biguina Akpassa', 'Biguina Holoudè', 'Biguina Tosso', 'Diépani-Balimboli', 'Doguè', 'Frigniou', 'Guiguisso', 'Igbomakro', 'Kikélé', 'Koïwali', 'Kprèkètè'] },
              { id: 'r3-bas-z3', nom: 'Zone Manigri', villages: ['Igbèrè', 'Manigri Oké Igboélé', 'Manigri-Ikanni', 'Manigri-Oké Souangbé', 'Modogui', 'Tèkè-Térou', 'Wannou'] },
              { id: 'r3-bas-z4', nom: 'Zone Pénéssoulou', villages: ['Awo', 'Bayakou', 'Bodi', 'Dingou', 'Kodowari', 'Mêlan', 'Nagayilé', 'Nioro-Kolina', 'Ouli', 'Pénélan', 'Pénessoulou', 'Salmanga', 'Taba'] }
            ]
          },
          {
            id: 'r3-copargo', nom: 'District Copargo', label: 'District Copargo',
            zones: [
              { id: 'r3-cop-z1', nom: 'Zone Anandana', villages: ['Anandana', 'Foungou', 'Koubénébéné', 'Koubokouborè', 'Koukoulbendi', 'Koutchanti', 'N-Dam', 'Pargoutè', 'Sètrah'] },
              { id: 'r3-cop-z2', nom: 'Zone Copargo', villages: ['Babanzaouré', 'Copargo', 'Dalkpalahou', 'Djéssékou', 'Galora-Yabaga', 'Gossina', 'Lèfendi', 'Passabia', 'Satiéka-Gbamdi', 'Tani', 'Tchakléro Yarou', 'Tchoutchou', 'Yaka', 'Yaoura'] },
              { id: 'r3-cop-z3', nom: 'Zone Pabégou', villages: ['Bamisso', 'Born-Bom', 'Boro-Kouri', 'Gnanfounoum', 'Pabégou', 'Palarnpagou', 'Tchakléro', 'Tigninoun'] },
              { id: 'r3-cop-z4', nom: 'Zone Singré', villages: ['Bissinra', 'Cana', 'Dakpera', 'Kankoulga', 'Karhum-Dora', 'Karhum-Maléro', 'Karhum-Yaourou', 'Katabam', 'Maho', 'Nimourou', 'Passangré', 'Séma', 'Singré', 'Taho', 'Wadhèrou'] }
            ]
          },
          {
            id: 'r3-djougou', nom: 'District Djougou', label: 'District Djougou',
            zones: [
              { id: 'r3-djo-z1', nom: 'Zone Barei', villages: ['Anoum', 'Bandessar', 'Bandétchohi', 'Barèi-Vaaha', 'Barèi-Saoupèhoun', 'Dangoussar', 'Gondessar', 'Kourli', 'Sèlra'] },
              { id: 'r3-djo-z2', nom: 'Zone Bariénou', villages: ['Matalanga', 'Akèkèrou', 'Bariénou', 'Bortoko', 'Dèdèra', 'Donga', 'Foyo', 'Gaouga', 'Gnansonga', 'Gnogambi', 'Gnonri', 'Gosso', 'Kokossika', 'Koua', 'Kpayèroun', 'Monè', 'Potokou', 'Tamohoun', 'Toko-Toko'] },
              { id: 'r3-djo-z3', nom: 'Zone Bélléfougou', villages: ['Angba', 'Belléfoungou', 'Kpégounou', 'Sosso', 'Toira'] },
              { id: 'r3-djo-z4', nom: 'Zone Bougou', villages: ['Bougou Fana', 'Bougou Lira', 'Kpandouga', 'Kpaouya'] },
              { id: 'r3-djo-z5', nom: 'Zone Djougou 1', villages: ['Founga', 'Gah', 'Gogoniga', 'Kamouhou', 'Kilir', 'Madina', 'Morwatchohi', 'Pétoni-Poho-Partago', 'Pétoni-PohoGorobani', 'Sapaha', 'Sassirou', 'Sèlrou', 'Soubroukou', 'Taïfa', 'Zongo'] },
              { id: 'r3-djo-z6', nom: 'Zone Djougou 2', villages: ['AlfaIssa', 'Angaradébou', 'Bassala', 'Bonborh', 'Djakpingou', 'Kakabounou-béri', 'Kparsi', 'Kpatouhou', 'Léman-Bogou', 'Léman-mandè', 'Nalohou', 'Timtim-Bongo', 'Wargou'] },
              { id: 'r3-djo-z7', nom: 'Zone Djougou 3', villages: ['Angara', 'Baparapé', 'Batoulou', 'Batoulou Mounia', 'Noumanè', 'Déndougou', 'Sinassingou', 'Formagazi', 'Kpamalangou', 'Zémbougou-Béri', 'Zountori', 'Sehvessi'] },
              { id: 'r3-djo-z8', nom: 'Zone Kolokondé', villages: ['Agorogossi', 'Bari', 'Boungourou', 'Foumbéa', 'Gangamou', 'Kolokondé-Saoupèhoun', 'Kolocondé Zongo', 'Kpébouco', 'Tébou', 'Tèwaou', 'Yorossonga'] },
              { id: 'r3-djo-z9', nom: 'Zone Onklou', villages: ['Bakou', 'Danogou', 'Daringa', 'Gorobani', 'Issamanga', 'Onklou Pahanoun', 'Onklou Saoupèhoun', 'Wèwè'] },
              { id: 'r3-djo-z10', nom: 'Zone Patargo', villages: ['Abintaga', 'Dabogou', 'Démsihou', 'Donwari', 'Korokou', 'Monmongou', 'Nanogou', 'Partago', 'Téprédjissi', 'Vanhoui'] },
              { id: 'r3-djo-z11', nom: 'Zone Pélébina', villages: ['Gbessou', 'Goumbakou', 'Kakindoni', 'Koha', 'Pélébina', 'Wassa', 'Yarakèou'] },
              { id: 'r3-djo-z12', nom: 'Zone Sérou', villages: ['Alfa kpara', 'Bouloum', 'Boumvari', 'Déwa', 'Kpali', 'Minanga', 'Nagatchohi', 'Paparanga', 'Sérou'] }
            ]
          },
          {
            id: 'r3-ouake', nom: 'District Ouaké', label: 'District Ouaké',
            zones: [
              { id: 'r3-oua-z1', nom: 'Zone Badjoudè', villages: ['Akpadè', 'Alitokoum', 'Atehankomou', 'Badjoudè', 'Bissétougou', 'Bohomdo', 'Itchodè', 'Kadolassi', 'Kakpala', 'Komtcha', 'Pamou', 'Talinta', 'Tchitchakou'] },
              { id: 'r3-oua-z2', nom: 'Zone Kondé', villages: ['Adjêdè', 'Akoussitè', 'Assodè', 'Komdè', 'Mankpassi', 'Wèkètè', 'Yamsalé'] },
              { id: 'r3-oua-z3', nom: 'Zone Ouaké', villages: ['Alayomdè', 'Assaradè', 'Awanla', 'Kantè', 'Kassua-Allah', 'Koukoulounda', 'Kpélité', 'Kpéloudè', 'Sobitè', 'Sonaholou'] },
              { id: 'r3-oua-z4', nom: 'Zone Sèmèrè 1', villages: ['Agbandarè', 'Atchakitam', 'Atchankpa-Kolah', 'Baparapéï', 'Daka', 'Gnalo', 'Kim-Kim', 'Koubly', 'Mami', 'Ouramaré', 'Tchingayaré'] },
              { id: 'r3-oua-z5', nom: 'Zone Séméré 2', villages: ['Adédéwo', 'Aguéou-garba', 'Awotobi', 'Gao', 'Gbaou', 'Gnangba Kabia', 'Itchèlli', 'Kagnifêlê', 'Kakpéssia', 'Kpakpalaré', 'Kpéli-fada', 'N-Djakada', 'Troucaré-Bas'] },
              { id: 'r3-oua-z6', nom: 'Zone Tchalinga', villages: ['Kawado', 'Landa', 'Madjatom', 'Tchalinga'] }
            ]
          }
        ]
      }
    ]
  },

  // ══════════════════════════════════════════════════════════
  // R4 — ATLANTIQUE-LITTORAL (4ème Région)
  // ══════════════════════════════════════════════════════════
  {
    id: 'r4', nom: 'Région 4 — Atlantique-Littoral', label: '4ème Région ecclésiale',
    provinces: [
      {
        id: 'r4-atlantique', nom: 'Province Atlantique', label: 'Province Atlantique',
        districts: [
          {
            id: 'r4-abcalavi', nom: 'District Abomey-Calavi', label: 'District Abomey-Calavi',
            zones: [
              { id: 'r4-abc-z1', nom: 'Zone Abomey-Calavi', villages: ['Agarnandin', 'Agori', 'Aifa', 'Aitchédji', 'Alédjo', 'Cité la Victoire', 'Cité les palmiers', 'Fandji', 'Finafa', 'Gbodjo', 'Kansounkpa', 'Sèmè', 'Tankpê', 'Tchinangbégbo', 'Tokpa-Zoungo', 'Tokpa-Zoungo Nord', 'Tokpa-Zoungo Sud', 'Zogbadjè', 'Zopah'] },
              { id: 'r4-abc-z2', nom: 'Zone Akassato', villages: ['Adjagbo', 'Agassa-Godomey', 'Agonmé', 'Agonsoundja', 'Akassato centre', 'Gbétagbo', 'Glo-tokpa', 'Houèkè-gbo', 'Houèkè-Honou', 'Kolètin', 'Kpodji-les-Monts', 'Missessinto', 'Zekanmey-Domè', 'Zopah Palmeraie'] },
              { id: 'r4-abc-z3', nom: 'Zone Godomey', villages: ['Adjamè', 'Agongbé', 'Agonkessa', 'Alladacomè', 'Azonsa', 'Djissoukpa', 'Domey-Gbo', 'Golo-Djigbé', 'Golo-fanto', 'Lohoussa', 'Missèbo-Espace saint', 'Yékon-Do', 'Yékon-Aga', 'Zèkanmey'] },
              { id: 'r4-abc-z4', nom: 'Zone Glo-Djigbé', villages: ['Abikouholi', 'Agbo-Codji-Sèdégbé', 'Agonkanmey', 'Aïmevo', 'Alègléta', 'Amanhoun', 'Assrossa', 'Atrokpo-Codji', 'Cococodji', 'Cocotomey', 'Dèkoungbé-Eglise', 'Dèkoungbé-Usine', 'Dénou', 'Djèkpota', 'Djoukpa-togoudo', 'Fandji', 'Fignonhou', 'Finafa', 'Ganganzounmè', 'Gbègnigan-Midokpo', 'Gbodjè-Womey', 'Gninkindji', 'Godomey-N-Gbèho', 'Godomey-Togoudo', 'Hélouto', 'Hedomè', 'Houakomey', 'Hounsa-agbodokpa', 'La paix', 'Lobozounkpa', 'Maria-gléta', 'Ningboto', 'Nonhouénou', 'Ounvènoumèdé', 'Plateau', 'Salamey', 'Sèdjannanko', 'Sèdomey', 'Sèloli-Fandji', 'Sodo', 'Tankpè', 'Togbin-Daho', 'Togbin-Fandji'] },
              { id: 'r4-abc-z5', nom: 'Zone Hèvié', villages: ['Adovié', 'Sogan', 'Hounyèva', 'Akossavié', 'Dossounou', 'Hèvié Centre', 'Houinmè', 'Hounzèvié', 'Zoungo'] },
              { id: 'r4-abc-z6', nom: 'Zone Kpanroun', villages: ['Anagbo', 'Avagbé', 'Bozoun', 'Djigbo', 'Hadjanaho', 'Kpanroun', 'Kpanroun-Dodomey', 'Kpaviédja', 'Kpé'] },
              { id: 'r4-abc-z7', nom: 'Zone Ouèdo', villages: ['Adjagbo', 'Dessato', 'Ahouato', 'Adjagbo-Aïdjèdo', 'Alansankomè', 'Dassèkomey', 'Kpossidja', 'Ouèdo Centre'] },
              { id: 'r4-abc-z8', nom: 'Zone Togba', villages: ['Ahossougbéta', 'Drabo', 'Fifonsi', 'Houèto', 'Ouéga-Agué', 'Ouéga-Tokpa', 'Somè', 'Tankpè', 'Togba Maria-Gléta', 'Tokan', 'Tokan Aîdégnon'] },
              { id: 'r4-abc-z9', nom: 'Zone Zinvié', villages: ['Adjogansa', 'Dangbodji', 'Dokomey', 'Gbodjè', 'Gbodjoko', 'Houégoudo', 'Kpotomey', 'Sokan', 'Wawata', 'Wawata-Todja', 'Yèvié', 'Yèvié-Nougo', 'Zinvié-Agolèdji', 'Zinvié-fandji'] },
            ]
          },
          {
            id: 'r4-allada', nom: 'District Allada', label: 'District Allada',
            zones: [
              { id: 'r4-all-z1', nom: 'ZoNE Agbanou', villages: ['Acclohoué', 'Agbanou', 'Agondokpoé', 'Agongblamey', 'Attotinga', 'Gbéta', 'Gounontomey', 'Goussikpota', 'Lokokpa', 'Tègbo', 'Tokpa-Avagoudo', 'Wadon', 'Zounta'] },
              { id: 'r4-all-z2', nom: 'Zone Ahouannonzoun', villages: ['Ahito', 'Bawekanmey', 'Dahsramey', 'Hanafin', 'Hessa', 'Hêtin', 'Loto-Dénou', 'Zoungbodji'] },
              { id: 'r4-all-z3', nom: 'Zone Allada', villages: ['Ahita', 'Allomey', 'Avazounkpa', 'Dagleta', 'Dodomey', 'Dogoudo', 'Dogoudo CEG', 'Donou', 'Gbégamey', 'Gbowèlè', 'Houinbatin', 'Sokoudénou', 'Soyo', 'Tokpota'] },
              { id: 'r4-all-z4', nom: 'Zone Attogon', villages: ['Assihoui', 'Attogon centre', 'Avankamey', 'Kpoguétomey', 'Niaouli', 'Nouzounkpa'] },
              { id: 'r4-all-z5', nom: 'Zone Avakpa', villages: ['Adjohoun', 'Avakpa', 'Glotomey', 'Houkpokpoué'] },
              { id: 'r4-all-z6', nom: 'Zone Ayou', villages: ['Ahota', 'Gbédji', 'Gbéova', 'Hangnan', 'Hounkpa', 'Lanmandji', 'Sèbo', 'Tanmey', 'Tokpa', 'Zindagba', 'Zoungoudo'] },
              { id: 'r4-all-z7', nom: 'Zone Hinvi', villages: ['Aligoudo', 'Dovo', 'Tanga', 'Tanga-Tôdo', 'Zoungbomey'] },
              { id: 'r4-all-z8', nom: 'Zone Lissègazoun', villages: ['Adjadji-Atinkousa', 'Adjadji-Bata', 'Adjadji-Cossoé', 'Adjadji-Zoungbomey', 'Aota', 'Attouhonou', 'Azohouè-Gbédjicomè', 'Azohouè-Hongbo', 'Djohoungbonou', 'Gbéto', 'Houégoudo', 'Lisségazoun', 'Solokoué', 'Zounmè-Aga'] },
              { id: 'r4-all-z9', nom: 'Zone Lon-Agonmey', villages: ['Adjrakandji', 'Ayakpata', 'Ayamè', 'Kpodji', 'Sèhounsa', 'Togazoun', 'Tôgo', 'Winyikpa'] },
              { id: 'r4-all-z10', nom: 'Zone Sékou', villages: ['Adimalé', 'Adjadangan', 'Agbandonou', 'Agbantokpa', 'Dodji-Aliho', 'Dodjidangban', 'Dovènou', 'Gandaho', 'Hedjannansoun', 'Hollansatin', 'Houndadja', 'Migbehouè', 'Sehè', 'Sékou', 'Yaahouè', 'Sohoun', 'Vehoui', 'Wedjame', 'Wibatin'] },
              { id: 'r4-all-z11', nom: 'Zone Togoudo', villages: ['Govié', 'Kpodjava', 'Tôgô', 'Zèbou'] },
              { id: 'r4-all-z12', nom: 'Zone Tokpa-Avagoudo', villages: ['Boli', 'Gbédji', 'Houngbado', 'Kotovi', 'Wogo', 'Zounledji'] },
            ]
          },
          {
            id: 'r4-kpomasse', nom: 'District Kpomassè', label: 'District Kpomassè',
            zones: [
              { id: 'r4-kpo-z1', nom: 'Zone Agonmalomé', villages: ['Aidjèdo', 'Hessa', 'Kougbédji', 'Kouzoumè', 'Lokossa', 'Nougboyifi'] },
              { id: 'r4-kpo-z2', nom: 'Zone Agbanto', villages: ['Agbanto-Maga', 'Agbanto-Sotoncodji', 'Agbanto-Zounmin', 'Agonvodji-Daho', 'Agonvodji-Kpèvi', 'Gogotinkponmè', 'Nazoumè'] },
              { id: 'r4-kpo-z3', nom: 'Zone Agonkanmè', villages: ['Adjamè', 'Agonkanmè Centre', 'Assogbénou-Daho', 'Assogbènou-Kpèvi', 'Godonoutin', 'Gomè', 'Kpota', 'Oussa'] },
              { id: 'r4-kpo-z4', nom: 'Zone Dédomè', villages: ['Ahouango Agbidicomè', 'Ahouango Hinsocomè', 'Azizonkanmè', 'Foncomè', 'Glégbotonou', 'Houédjro', 'Houéyogbé', 'Kpago', 'Kpodji Atingo', 'Kpodji Clotomè', 'Sèbo', 'Yèmè'] },
              { id: 'r4-kpo-z5', nom: 'Zone Dékanmè', villages: ['Couffonou', 'Dédomè Ac10mè', 'Dédomè Kpodji', 'Hinmadou', 'Kpindjakanmè', 'Télokoé-Ahouya'] },
              { id: 'r4-kpo-z6', nom: 'Zone Kpomassè', villages: ['Aidjèdo', 'Cocoundji', 'Lokossa', 'Doga', 'Fifadji', 'Ganganhouli', 'Gbèdjèwin Adjibamey', 'Nonvignon', 'Houégan', 'Missèbo', 'Missité'] },
              { id: 'r4-kpo-z7', nom: 'Zone Sègbohouè', villages: ['Adjatokpa', 'Guézohoué', 'Sègbohouè Centre', 'Sègbohouè Assito', 'Tokpa-Daho', 'Vovio'] },
              { id: 'r4-kpo-z8', nom: 'Zone Tokpa-Domè', villages: ['Amoukonou', 'Gbèfadji-Aidjèdo', 'Gbétozo', 'Gboho', 'Hinzoumè', 'Houéton', 'Houngbogba', 'Lokogbo Zounta', 'Lokogbo Gnonwa', 'Ountoun', 'Sècomè', 'Xwlacomè'] },
            ]
          },
          {
            id: 'r4-ouidah', nom: 'District Ouidah', label: 'District Ouidah',
            zones: [
              { id: 'r4-oui-z1', nom: 'Zone Avlékété', villages: ['Adounko', 'Adounko Ayignon', 'Agbanzin-Kpota', 'Agbanzin-Kpota Zounvlamè', 'Agouin', 'Ahouandji', 'Avlékété', 'Hio', 'Hio Vinawa'] },
              { id: 'r4-oui-z2', nom: 'Zone Djègbadji', villages: ['Agbanlindjèhoué', 'Aido', 'Dégouè', 'Djègbadji', 'Djondji', 'Kouvènanfidé', 'Mèko'] },
              { id: 'r4-oui-z3', nom: 'Zone Gakpé', villages: ['Amoulèhoué', 'Fonkounmè', 'Gakpé', 'Tohonou'] },
              { id: 'r4-oui-z4', nom: 'Zone Houakpé-Daho', villages: ['Azizakouè', 'Djègbamè', 'Gbéhonou', 'Gbèzounmè', 'Houakpè-Daho', 'Sèyigbé', 'Toligbé'] },
              { id: 'r4-oui-z5', nom: 'Zone Ouidah 1', villages: ['Acadjamè', 'Adjra-Adovié', 'Adjra-Hounvè', 'Ahouicodji', 'Ahozon', 'Houndjava', 'Hounhanmèdé', 'Kpovié', 'Pahou Centre', 'SelloliBazounkpa', 'Zoungoudo'] },
              { id: 'r4-oui-z6', nom: 'Zone Ouidah 2', villages: ['Abatta', 'Agbessikpè Djika', 'Dangbéhouè', 'Oké-Agbèdè', 'Sogbadji', 'Zomaï', 'Zomaï-Kpota', 'Zoungbodji Centre'] },
              { id: 'r4-oui-z7', nom: 'Zone Ouidah 3', villages: ['Ahouandjigo', 'Ganvè', 'Gbèna-Nord', 'Gbèna-Sud', 'Gbéto-Nord', 'Gbéto-Sud', 'Houédjèdo', 'Lèbou Campto', 'Lèbou Alafia'] },
              { id: 'r4-oui-z8', nom: 'Zone Ouidah 4', villages: ['Agbadjihonto', 'Agbanou', 'Fonsramè', 'Gomey', 'Hèhounli', 'Kpassè', 'Yamadjako', 'Zongo Malècomè'] },
              { id: 'r4-oui-z9', nom: 'Zone Pahou', villages: ['Docomey', 'Tovè Zobèto', 'Tovè Kpassèzounto', 'Vassèho', 'Wagniho', 'Womey'] },
              { id: 'r4-oui-z10', nom: 'Zone Savi', villages: ['Adjohoundja-Monso', 'Assogbénou-Daho', 'Bossouvi', 'Dèkouènou', 'Houéyiho', 'Minantinkpon', 'Ouèssè', 'Savi'] }
            ]
          },
          {
            id: 'r4-soava', nom: 'District Sô-Ava', label: 'District Sô-Ava',
            zones: [
              { id: 'r4-soa-z1', nom: 'Zone Ahomey-Lokpo', villages: ['Ahomey-Lokpo Centre', 'Ahomey-Ounmey', 'Assédokpa', 'Bessétonou', 'Hêni', 'Kinto Agué', 'Kinto Dokpakpa', 'Kinto Oudjra', 'Zoungomey', 'Zounkpodé'] },
              { id: 'r4-soa-z2', nom: 'Zone Dékanmey', villages: ['Anaviécomey', 'Djèkpé', 'Kpafè', 'Kpoviécomey', 'Sakomey'] },
              { id: 'r4-soa-z3', nom: 'Zone Ganvié 1', villages: ['Agonmèkomey', 'Agoundankomey', 'Gansougbamey', 'Gbamey-Tchèwa', 'Gounsoédji', 'Hindagao', 'Kpassikomey', 'Sokomey', 'Tohokomey', 'Yokagao'] },
              { id: 'r4-soa-z4', nom: 'Zone Ganvié 2', villages: ['Agbongamey', 'Ahouanmongao', 'Dakomey', 'Dakomey-Yohonoukon', 'Dossougao', 'Gounsoégbamey', 'Guèdèvié', 'Guèdèvié-Gbègbèssa', 'Havè', 'Kindji', 'Sinhoungbomey'] },
              { id: 'r4-soa-z5', nom: 'Zone Houédo-Aguékon', villages: ['Domèguédji', 'Gblonto', 'Gbégodo', 'Gbagbodji', 'Ganviécomey', 'Gbégbomè Ouèkèkomè', 'Gbessou', 'Sokomey'] },
              { id: 'r4-soa-z6', nom: 'Zone Sô-Ava', villages: ['Ahomey Domey-Zounmey', 'Ahomey-Fonsa', 'Ahomey-Gbékpa', 'Ahomey-Gblon', 'Dogodo', 'Dokodji', 'Houndomey', 'Sindomey'] },
              { id: 'r4-soa-z7', nom: 'Zone Vekky', villages: ['Aniankomey', 'Avlézounmey', 'Dogodo', 'Eguékomey', 'Gbètingao', 'Hlouazounmey', 'Hounhoué', 'Kpacomey', 'Lokpodji', 'Nonhouéto', 'Sô-ChanhouéTodo', 'Somaï', 'Tchinancomey', 'Totakoun', 'Vekky Daho', 'Vekky dogbodji'] }
            ]
          },
          {
            id: 'r4-toffo', nom: 'District Toffo', label: 'District Toffo',
            zones: [
              { id: 'r4-tof-z1', nom: 'Zone Agué', villages: ['Agué', 'Badovita', 'Houéglé', 'Kinzoun', 'Niarin', 'Sèdjè', 'Takon'] },
              { id: 'r4-tof-z2', nom: 'Zone Colli-Agbamè', villages: ['Agbamè', 'Bossouvi', 'Dogoudo', 'Hêlita', 'Hounyèmè', 'Koudjananko'] },
              { id: 'r4-tof-z3', nom: 'Zone Coussi', villages: ['Abolou', 'Adjaho', 'Agaga', 'Agbaga', 'Agblomè', 'Ahogbèmè', 'Cassagbo', 'Dowa', 'Honli', 'Sêdéssa Aligoudo', 'Za', 'Zimbènou'] },
              { id: 'r4-tof-z4', nom: 'Zone Damè', villages: ['Adjakamè', 'Agbotagon', 'Agon', 'Cogbo-Campement', 'Damè Centre', 'Dolouvi', 'Guèmè', 'Hessavi-Comè', 'Mazounkpa', 'Togo'] },
              { id: 'r4-tof-z5', nom: 'Zone Djanglanmè', villages: ['Damè-Gbédji', 'Houngo-Damè', 'Houngo-Govè', 'Kpokpa', 'Togouin', 'Togoudo', 'Zohounkpo', 'Zoundji'] },
              { id: 'r4-tof-z6', nom: 'Zone Houègbo', villages: ['Adjido', 'Agladokpa', 'Azonmè', 'Domè', 'Ganmè'] },
              { id: 'r4-tof-z7', nom: 'Zone Kpomè', villages: ['Akpè', 'Houègbo Tohomè', 'Houègbo-Gare', 'Houénoussou', 'Yénawa'] },
              { id: 'r4-tof-z8', nom: 'Zone Sè', villages: ['Agaga', 'Aclonmè', 'Agbozounkpa', 'Aklissa', 'Bakanmè', 'Fandji', 'Somè', 'Vodjè', 'Zoungamè'] },
              { id: 'r4-tof-z9', nom: 'Zone Sèhouè', villages: ['Agahounkpokon', 'Agonmè', 'Ahlankpa', 'Avissa', 'Ayahonou', 'Azonsa', 'Kpozounmè', 'Lanhonnou'] },
              { id: 'r4-tof-z10', nom: 'Zone Toffo-Aguè', villages: ['Gbédé-Agonsa', 'Gomey', 'Hounnouvié', 'Sèdji', 'Toffo-Gare', 'Zèko'] }
            ]
          },
          {
            id: 'r4-toribossito', nom: 'District Tori-Bossito', label: 'District Tori-Bossito',
            zones: [
              { id: 'r4-tor-z1', nom: 'Zone Avanmè', villages: ['Aguéta', 'Avamè Centre', 'Gbédjougo', 'HIa', 'Houngo'] },
              { id: 'r4-tor-z2', nom: 'Zone Azohouè-Aliho', villages: ['Dénou', 'Hayakpa', 'Tandahota'] },
              { id: 'r4-tor-z3', nom: 'Zone Azohouè-Cada', villages: ['Azohoué Cada Houngo', 'Azohoué Cada Nord', 'Azohoué Cada Sud', 'Azohouè-Cada Centre', 'Azongo', 'Gbèdakonou', 'Kétessa Agladji', 'Zoungbomè', 'Zounvessèhou'] },
              { id: 'r4-tor-z4', nom: 'Zone Tori-Bossito', villages: ['Agonkon', 'Ahouèmè', 'Aïdohoué', 'Bossito', 'Fassinouhokon', 'Gbédéwahoué', 'Gbovié', 'Hèkandji', 'Honvié', 'Houngbagba', 'Hounnonco', 'Kokanhoué', 'Maguévié', 'Tocoli', 'Togoudo', 'Wanho', 'Zounmè'] },
              { id: 'r4-tor-z5', nom: 'Zone Tori-Cada', villages: ['Adjahassa', 'Anavié', 'Dohinonko', 'Dokanmè', 'Gbégoudo', 'Gbétaga', 'Gbohouè', 'Hêtin-Yènawa', 'Houédaga', 'Lokossa', 'Sogbé', 'Soklogbo', 'Tori-Cada Centre', 'Zèbè', 'Zoungoudo'] },
              { id: 'r4-tor-z6', nom: 'Zone Tori-Gare', villages: ['Agazoun', 'Agouako', 'Akadjamè', 'Ayikinko', 'Dossou-Somey', 'Gbègoudo', 'Sèïgonmè', 'Tori-Gare Centre'] }
            ]
          },
          {
            id: 'r4-ze', nom: 'District Zè', label: 'District Zè',
            zones: [
              { id: 'r4-ze-z1', nom: 'Zone Adjan', villages: ['Adjan', 'Adjan-Gla', 'Adjan-Houéta', 'Anagbo', 'Dodji-Aga', 'Tanta', 'Wassa', 'Zanzoun'] },
              { id: 'r4-ze-z2', nom: 'Zone Dawé', villages: ['Agonzounkpa', 'Ahouali', 'Akadjamè', 'Dawè-Centre', 'Domè-Sèko', 'Tomasséahoua'] },
              { id: 'r4-ze-z3', nom: 'Zone Djigbé', villages: ['Agoundji', 'Awassou', 'Djigbé-Aguè', 'Djigbé-Gbodjè', 'Gbagodo', 'Sèssivali', 'Wo-Togoudo'] },
              { id: 'r4-ze-z4', nom: 'Zone Dodji-Bata', villages: ['Adjamè', 'Adohounsa', 'Agondotan', 'Akouédjromèdé', 'Djoko', 'Gandaho', 'Gbéto-Fongbo', 'Gonfandji', 'Hountakon', 'Kpatchamè', 'Wankon', 'Wédji'] },
              { id: 'r4-ze-z5', nom: 'Zone Hèkanmè', villages: ['Agbata-Wédji', 'Agbata', 'Awokpa', 'Gbozounmè', 'Hèkanmè', 'Houédota', 'Houédota-Djoko', 'Houéhounta', 'Mangassa', 'Togoudo'] },
              { id: 'r4-ze-z6', nom: 'Zone Koundokpoé', villages: ['Aïfa', 'Houégnonkpa', 'Houéhounta-Tozounkpa', 'Koundokpoé', 'Tangnigbadji', 'Togbonou', 'Wédjamè'] },
              { id: 'r4-ze-z7', nom: 'Zone Sèdjè-Dénou', villages: ['Agbohounsou', 'Agondénou', 'Agongbo', 'Aguiakpa', 'Sèdjè-Dénou', 'Sèdjè-Kpota', 'Sèdjè-Zounmey-Aga'] },
              { id: 'r4-ze-z8', nom: 'Zone Sèdjè-Houégoudo', villages: ['Aglangbin', 'Ahozonnoudé', 'Akpomey', 'Ayahounta-Fifadji', 'Bodji', 'Missèbo', 'Sèdjannako', 'Sèdjè-Houégoudo'] },
              { id: 'r4-ze-z9', nom: 'Zone Tangbo-Djeviè', villages: ['Adjago', 'Agbodjèdo', 'Anavié', 'Avléssa', 'Azonkanmè', 'Djitin-Aga', 'Glégbodji-Agah', 'Glégbodji-Do', 'Houézè', 'Tangbo-Aga', 'Tangbo-Do', 'Tanmey', 'Yèvi'] },
              { id: 'r4-ze-z10', nom: 'Zone Yokpo', villages: ['Adjakpa', 'Adjrako', 'Awonsèdja', 'Hounliko', 'Hounsagoudo', 'Koudjannada-Tota', 'Wawata-Dandji', 'Wawata-Zounto', 'Yokpo-Centre'] },
              { id: 'r4-ze-z11', nom: 'Zone Zè', villages: ['Akpali', 'Akpali-Do', 'Dokota', 'Dokota-Aga', 'Goulo', 'Guékoumèdé', 'Havikpa', 'Houédazounkpa', 'Sodji', 'Waga', 'Zannoudji', 'Zè', 'Zè-Wédji', 'Zoungbomè'] },
            ]
          }
        ]
      },
      {
        id: 'r4-littoral', nom: 'Province Littoral', label: 'Province Littoral (Cotonou)',
        districts: [
          {
            id: 'r4-cotonou', nom: 'District Cotonou', label: 'District Cotonou',
            zones: [
              { id: 'r4-cot-z1', nom: 'Zone 1er Arrondissement', villages: ['Avotrou Aïmonlonfidé', 'Avotrou Gbègo', 'Avotrou Houézèkomè', 'Dandji', 'Dandji Hokanmè', 'Donaten', 'Finagnon', 'N vènanmèdé', 'Suru Léré', 'Tanto', 'Tchanhounkpanmè', 'Tokplégbé', 'Yagbé'] },
              { id: 'r4-cot-z2', nom: 'Zone 2ème Arrondissement', villages: ['Ahouassa', 'Djèdjè-Layé', 'Gankpodo', 'Irédé', 'Kowégbo', 'Kpondéhou', 'Kpondéhou Tchémè', 'Lom-Nava', 'Minontchou', 'Sènandé', 'Sènadé Sékou', 'Yénawa', 'Yénawa Daho'] },
              { id: 'r4-cot-z3', nom: 'Zone 3ème Arrondissement', villages: ['Adjégounlè', 'Adogléta', 'Agbato', 'Agbodjèdo', 'Ayélawadjè', 'Ayélawadjè Agongomè', 'Fifatin', 'Gbénonkpo', 'Hlacomey', 'Kpankpan', 'Midombo', 'Sègbèya Nord', 'Sègbèya Sud'] },
              { id: 'r4-cot-z4', nom: 'Zone 4ème Arrondissement', villages: ['Abokicodji Centre', 'Abokicodji Lagune', 'Akpakpa Dodomè', 'Dédokpo', 'Enagnon', 'Fifadji Houto', 'Gbèdjèwin', 'Missessin', 'Ohe', 'Sodjèatinmè Centre', 'Sodjèatinmè Est', 'Sodjèatinmè Ouest'] },
              { id: 'r4-cot-z5', nom: 'Zone 5ème Arrondissement', villages: ['Avlékété Jonquet', 'Bocossi Tokpa', 'Dota', 'Gbédokpo', 'Gbéto', 'Guinkomey', 'Mifongou', 'Missèbo', 'Missité', 'Nouveau Pont', 'Tokpa Hoho', 'Xwlacodji Kpodji', 'Xwlacodji Plage', 'Zongo Ehuzu', 'Zongo Nima'] },
              { id: 'r4-cot-z6', nom: 'Zone 6ème Arrondissement', villages: ['Ahouansori Agata', 'Ahouansori Agué', 'Ahouansori Ladji', 'Ahouansori Towéta', 'Ahouansori Towéta Kpota', 'Aidjèdo', 'Aidjèdo Ahito', 'Aidjèdo Gbègo', 'Aidjèdo Vignon', 'Dantokpa', 'Djidjè', 'Djidjè Aïchédji', 'Gbèdjromèdé', 'Gbèdjromèdé Sud', 'Hindé Nord', 'Hindé Sud', 'Jéricho Nord', 'Jéricho Sud', 'Vossa'] },
              { id: 'r4-cot-z7', nom: 'Zone 7ème Arrondissement', villages: ['Dagbédji-Sikê', 'Enagnon-Sikê', 'Fignon-Sikê', 'Gbèdomidji', 'Gbènan', 'Missité-Sikê', 'Sèdami', 'Sèdjro Saint Michel', 'Sèhogan-Sikê', 'Todoté', 'Yévèdo'] },
              { id: 'r4-cot-z8', nom: 'Zone 8ème Arrondissement', villages: ['Agbodjèdo Ste Rita', 'Agontinkon', 'Gbèdagba', 'Houéhoun', 'Houénoussou Ste Rita', 'Mèdédjro', 'Minonkpo Wologuèdè', 'Tonato'] },
              { id: 'r4-cot-z9', nom: 'Zone 9ème Arrondissement', villages: ['Fifadji', 'Kindonou', 'Mènontin', 'Vossa-Kpodji', 'Zogbo', 'Zogbohouè'] },
              { id: 'r4-cot-z10', nom: 'Zone 10ème Arrondissement', villages: ['Agounvocodji', 'Gbénonkpo', 'Kouhounou', 'Midédji', 'Missèkplé', 'Missogbé', 'Sètovi', 'Vèdoko', 'Yénawa-Fifadji'] },
              { id: 'r4-cot-z11', nom: 'Zone 11ème Arrondissement', villages: ['Gbèdiga Guêdêhoungue', 'Gbégamey Ahito', 'Gbégamey Centre', 'Gbégamey Dodo Ayidjè', 'Gbégamey Gbagoudo', 'Gbégamey Mifongou', 'Houéyiho', 'Houéyiho Tanou', 'Saint Jean Gbèdiga', 'Vodjè Allobatin', 'Vodjè Ayidoté', 'Vodjè Centre', 'Vodjè Finagnon'] },
              { id: 'r4-cot-z12', nom: 'Zone 12ème Arrondissement', villages: ['Ahouanlèko', 'Aibatin dodo', 'Akogbato', 'Cadjèhoun Agonga', 'Cadjèhoun Aupiais', 'Cadjèhoun Azalokogon', 'Cadjèhoun Détinsa', 'Cadjèhoun Gare', 'Cadjèhoun Kpota', 'Fidjrossè Centre', 'Fidjrossè Kpota', 'Fiyégnon Houta', 'Fiyégnon Jacquot', 'Gbodjètin', 'Haie Vive', 'Hlazounto', 'Les Cocotiers', 'Vodjè kpota', 'Yémicodji'] },
              {
                id: 'r4-cot-z13', nom: 'Zone 13ème Arrondissement', villages: ['Adjaha-Cité', 'Agla-Agongbomey', 'Agla-Akplomey', 'Agla-Figaro', 'Agla-Finafa', 'Agla-Ies Pylônes', 'Agla-Petit Château', 'Agla-Sud', 'Ahogbohouè-Cité de l expérience', 'Ahogbohouè-Cité Eucaristie', 'Aibatin Kpota', 'Gbèdégbé', 'Houénoussou', 'Missité']
              }
            ]
          }
        ]
      }
    ]
  },
  // ══════════════════════════════════════════════════════════
  // R5 — ZOU-COLLINES (5ème Région)
  // ══════════════════════════════════════════════════════════
  {
    id: 'r5', nom: 'Région 5 — Zou-Collines', label: '5ème Région ecclésiale',
    provinces: [
      {
        id: 'r5-zou', nom: 'Province Zou', label: 'Province Zou',
        districts: [
          {
            id: 'r5-abomey', nom: 'District Abomey', label: 'District Abomey',
            zones: [
              { id: 'r5-abo-z1', nom: 'Zone Agbokpa', villages: ['Akouessa', 'Dokon', 'Gnansata', 'Ouémè', 'Sonou Akouta', 'Sonou Fiyè'] },
              { id: 'r5-abo-z2', nom: 'Zone Déhotou', villages: ['Allomakanmè', 'Détohou Centre', 'Guèguèzogon', 'Kodji Centre', 'Wo-Tangadji'] },
              { id: 'r5-abo-z3', nom: 'Zone Djègbè', villages: ['Djègbé', 'Goho', 'Tohizanly', 'Sohouè', 'Gbècon-Houégbo', 'Djimè', 'Sogbo-Aliho'] },
              { id: 'r5-abo-z4', nom: 'Zone Hounli', villages: ['Agblomè', 'Agnangnan', 'Azali', 'Gbèkon Hounli', 'Vèkpa', 'Wankon', 'Zassa'] },
              { id: 'r5-abo-z5', nom: 'Zone Sèhoun', villages: ['Houao', 'Houéli', 'Lèlè', 'Sèhoun'] },
              { id: 'r5-abo-z6', nom: 'Zone Vidolè', villages: ['Adandokpodji', 'Agbodjannangan', 'Ahouaga', 'Doguèmè', 'Dota', 'Hountondji', 'Sada'] },
              { id: 'r5-abo-z7', nom: 'Zone Ziunzounmè', villages: ['Dilikotcho', 'Gbèhizankon', 'Lègbaholi', 'Lokokanmè'] }
            ]
          },
          {
            id: 'r5-agbangnizoun', nom: 'District Agbangnizoun', label: 'District Agbangnizoun',
            zones: [
              { id: 'r5-agb-z1', nom: 'Zone Adahondjigon', villages: ['Adanhoncljigon', 'Azozoundji', 'Gnizinta', 'Kpatinmè', 'Tangoudo'] },
              { id: 'r5-agb-z2', nom: 'Zone Adingningon', villages: ['Adingnigon', 'Makpéhogon', 'Tossota'] },
              { id: 'r5-agb-z3', nom: 'Zone Agbangnizoun', villages: ['Agbangnizoun', 'Akpého-Dokpa', 'Akpého-Sèmè', 'Avali', 'Azankpanto', 'Tanta'] },
              { id: 'r5-agb-z4', nom: 'Zone Kinta', villages: ['Agbidimè', 'Ahissatogon', 'Danli', 'Gbindounmè', 'Wèdjè'] },
              { id: 'r5-agb-z5', nom: 'Zone Kpota', villages: ['Ahouakanmè', 'Akodébakou', 'Hagbladou', 'Kpota', 'Zounmè'] },
              { id: 'r5-agb-z6', nom: 'Zone Lissazoumè', villages: ['Dilly-Fanou', 'Houndo', 'Lissazounmè', 'Mignonhito', 'Oungbènoudo', 'Sèkidjato', 'Zoungbo-Gblomè'] },
              { id: 'r5-agb-z7', nom: 'Zone Sahé', villages: ['Abigo', 'FonU', 'Gbozoun 1', 'Gbozoun 2', 'Loukpé', 'Sohouè'] },
              { id: 'r5-agb-z8', nom: 'Zone Siwé', villages: ['Adjido', 'Dodomè', 'Hounto', 'Lègo'] },
              { id: 'r5-agb-z9', nom: 'Zone Tanvé', villages: ['Dékanmè', 'Gboli', 'Hodja', 'Houala', 'Kpodji', 'Tanvè', 'Towéta'] },
              { id: 'r5-agb-z10', nom: 'Zone Zoungoudo', villages: ['Dodji', 'Kanzoun', 'Kpoto', 'Tokpa', 'Zoungoudo'] },
            ]
          },
          {
            id: 'r5-bohicon', nom: 'District Bohicon', label: 'District Bohicon',
            zones: [
              { id: 'r5-boh-z1', nom: 'Zone Agongointo', villages: ['Fléli', 'Manaboè', 'Zakanmè', 'Zoungoudo'] },
              { id: 'r5-boh-z2', nom: 'Zone Avogbana', villages: ['Adamè', 'Agbokou', 'Ahouadanou', 'Gbéto', 'Zoungoudo', 'Zounzonmè'] },
              { id: 'r5-boh-z3', nom: 'Zone Bohicon 1', villages: ['Agbadjagon', 'Agbangon', 'Agbanwémè', 'Ahouamè', 'Aïwémè', 'Djèssouhogon', 'Djognangbo', 'Hèzonho', 'Houndonho', 'Kpatalocoli', 'Sèhouèho', 'Sèmè'] },
              { id: 'r5-boh-z4', nom: 'Zone Bohicon 2', villages: ['Adamè-Ahito', 'Agonvèzoun', 'Ahouamè-Ahito', 'Dokon', 'Gancon-Ponsa', 'Gbanhicon', 'Honmèho', 'Kodota', 'Kpocon', 'Siliho', 'Sogba', 'Zakpo-Agadamè'] },
              { id: 'r5-boh-z5', nom: 'Zone Gnidjazoun', villages: ['Adamè-Adato', 'Aligoudo', 'Gnidjazoun'] },
              { id: 'r5-boh-z6', nom: 'Zone Lissèzoun', villages: ['Adagamè-Lisèzoun', 'Dakpa', 'Houndon', 'Lissèzoun'] },
              { id: 'r5-boh-z7', nom: 'Zone Ouassaho', villages: ['AhouaH', 'Attogouin', 'Ouassaho', 'Volli', 'Wangnassa', 'Zounzonsa'] },
              { id: 'r5-boh-z8', nom: 'Zone Passagon', villages: ['Djonouta', 'Hélou', 'Lotcho', 'Massè-Gbamè', 'Sokpadelli', 'Tovigomè'] },
              { id: 'r5-boh-z9', nom: 'Zone Saclo', villages: ['Atchonmè', 'Saclo-Alikpa', 'Saclo-Sokon'] },
              { id: 'r5-boh-z10', nom: 'Zone Sodohomè', villages: ['Adanminakougon', 'Alikpa', 'Edjêgbinmêgon', 'Lokodavè', 'Lokozoun', 'Madjè', 'Sodohomè', 'Todo', 'Vèhou', 'Zounkpa'] }
            ]
          },
          {
            id: 'r5-cove', nom: 'District Covè', label: 'District Covè',
            zones: [
              { id: 'r5-cov-z1', nom: 'Zone Adogbé', villages: ['Azéhounholi', 'Domè', 'Voli', 'Zounsègo'] },
              { id: 'r5-cov-z2', nom: 'Zone Gounli', villages: ['Agnangan', 'Houndo', 'Hounviguèli', 'Yénawa', 'Zoungoudo'] },
              { id: 'r5-cov-z3', nom: 'Zone Houéko', villages: ['Agbangnanhoué', 'Azonholi', 'Dahoué', 'Dahouigon', 'Gandahogon', 'Sèslamè', 'Toué'] },
              { id: 'r5-cov-z4', nom: 'Zone Houen-Hounso', villages: ['Ahito', 'Domè', 'Hounholi', 'Kpagoudo'] },
              { id: 'r5-cov-z5', nom: 'Zone Lainta-Cogbè', villages: ['Adja', 'Aga', 'Bagon', 'Dangbéhonou', 'Dekpada', 'Makpegon'] },
              { id: 'r5-cov-z6', nom: 'Zone Naogon', villages: ['Aga', 'Aïzondo', 'Attogon', 'Finangnon', 'Houeton', 'Houeyiho'] },
              { id: 'r5-cov-z7', nom: 'Zone Soli', villages: ['Abayahoué', 'Aga', 'Agossouhoué', 'Vèmè'] },
              { id: 'r5-cov-z8', nom: 'Zone Zogba', villages: ['Akpatchihoué', 'Fonli', 'Sekon-Djakpa', 'Zogoli'] }
            ]
          },
          {
            id: 'r5-djidja', nom: 'District Djidja', label: 'District Djidja',
            zones: [
              { id: 'r5-dji-z1', nom: 'Zone Agondji', villages: ['Agblokpa', 'Avokanzoun', 'Djoho', 'Fonkpamè', 'Goutchon', 'Savakon'] },
              { id: 'r5-dji-z2', nom: 'Zone Agouna', villages: ['Assan', 'Awotrele', 'Dénou', 'Djrékpédji', 'Gangan', 'Kouékouékanmè', 'Koutagba', 'Sankpiti', 'Tokpé', 'Zoungahou'] },
              { id: 'r5-dji-z3', nom: 'Zone Dan', villages: ['Agbohoutogon', 'Assantoun', 'Daanon-Kpota', 'Dan', 'Dridji', 'Hanagbo', 'Lalo', 'Linsinlin', 'Wokou'] },
              { id: 'r5-dji-z4', nom: 'Zone Djidja', villages: ['Agonhohoun', 'Djessi', 'Djidja-Aligoudo', 'Dona', 'Gbihoungon', 'Hounvi', 'Komè', 'Madjavi', 'Sawlakpa', 'Sovlegni', 'Wogbaye', 'Yè', 'Zakan', 'Zinkanmè'] },
              { id: 'r5-dji-z5', nom: 'Zone Dohouimè', villages: ['Bohoué', 'Dohouimè', 'Hevi', 'Honhoun', 'Houkpa', 'Zadakon'] },
              { id: 'r5-dji-z6', nom: 'Zone Gobaix', villages: ['Ahokanmè', 'Betta', 'Bookou', 'Gobaix', 'Lagbado', 'Lakpo'] },
              { id: 'r5-dji-z7', nom: 'Zone Monsourou', villages: ['Aklinmè', 'Amontika', 'Chié', 'Houto', 'Kokoroko', 'Vévi'] },
              { id: 'r5-dji-z8', nom: 'Zone Mougnon', villages: ['Adamè-Houeglo', 'Kpakpanènè', 'Lèlè-Adato', 'Mougnon-Aké', 'Mougnon-Kossou', 'Tossota'] },
              { id: 'r5-dji-z9', nom: 'Zone Oungbègamè', villages: ['Amakpa', 'Fonkpodji', 'Gounoukouin', 'Katakènon', 'Kohougon', 'Kougbadji', 'Lobeta', 'Monsourou', 'Yagbanougon'] },
              { id: 'r5-dji-z10', nom: 'Zone Houto', villages: ['Adamè', 'Ahito', 'Aïhouidji', 'Kingbè', 'Kpétèta', 'LotehoAhouamè', 'Loteho-Daho', 'Sozoun', 'Tannouho'] },
              { id: 'r5-dji-z11', nom: 'Zone Setto', villages: ['Gbadagba', 'Kassèblo', 'Magassa', 'Nontchédigbé', 'Saloudji', 'Setto', 'Tokégon', 'ToKounkoun'] },
              { id: 'r5-dji-z12', nom: 'Zone Zoukon', villages: ['Ahozoun', 'Ayogbé', 'Danmlonkou', 'Zounkon', 'Zounmè'] }
            ]
          },
          {
            id: 'r5-ouinhi', nom: 'District Ouinhi', label: 'District Ouinhi',
            zones: [
              { id: 'r5-oui-z1', nom: 'Zone Dasso', villages: ['Agonkon', 'Bossa Kpota', 'Bossa Togoudo', 'Gbokpago', 'Gnanli', 'Houanvè', 'Oussa', 'Tannou', 'Tozoungo', 'Yaago', 'Zounguè'] },
              { id: 'r5-oui-z2', nom: 'Zone Ouinhi', villages: ['Adogon', 'Ahicon', 'Akantè Zaloko', 'Akantè Zoungo', 'Ganhounmè', 'Holli', 'Houaidja', 'Kinsodji', 'Manfougbon', 'Monzoungoudo', 'Ouokon-Ahlan', 'Ouokon-Zoungomè'] },
              { id: 'r5-oui-z3', nom: 'Zone Sagon', villages: ['Adamè', 'Ahogo', 'lüzè', 'Dolivi', 'Gakou', 'Hinvédo', 'Houédja', "Ilaka'Ozokpodji", 'Odja-Idossou', 'Tévêdji'] },
              { id: 'r5-oui-z4', nom: 'Zone Tohoué', villages: ['Akassa', 'Allabandé', 'Dokodji', 'Gangban', 'Hounnoumè', 'Kolly-Houssa', 'Midjannangnan'] }
            ]
          },
          {
            id: 'r5-zakpota', nom: 'District Za-Kpota', label: 'District Za-Kpota',
            zones: [
              { id: 'r5-zak-z1', nom: 'Zone Allahé', villages: ['Allahé', 'Amlihohoué-Jardin', 'Dangbégon', 'Dogbanlin', 'Ganhoua', 'Hêhounli', 'Za-Hla'] },
              { id: 'r5-zak-z2', nom: 'Zone Assalin', villages: ['Adjokan', 'Akadjamè', 'Assanlin', 'Kpolokoé', 'Sowékpa', 'Zounzonmè'] },
              { id: 'r5-zak-z3', nom: 'Zone Houngomey', villages: ['Adamè', 'Akètèkpa', 'FoUy', 'Houngomè', 'Koguédé', 'Kpokpoé'] },
              { id: 'r5-zak-z4', nom: 'Zone Kpakpamè', villages: ['Affossowogba', 'Davègo', 'Dramè', 'Kpakpamè', 'Mllnkpin-Guingnin', 'Somè', 'Tangbé', 'Togadji'] },
              { id: 'r5-zak-z5', nom: 'Zone Kpozoun', villages: ['Adovi', 'Ahossougon', 'Aïtèdékpa', 'Dotan', 'Houangon', 'Kpakpassa', 'Lokoli', 'Lontonkpa', 'Yadin', 'Zoungoudo'] },
              { id: 'r5-zak-z6', nom: 'Zone Za-kpota', villages: ['Adjido', 'Agbogbomey', 'Agbokpa', 'Dètèkpa', 'Djoïtin', 'Dokpa', 'Gnadokpa', 'Houkanmè', 'Kèmondji', 'Kodota', 'Sogbèlankou', 'Za-Kékéré', 'ZaKpota', 'Za-Zounmè'] },
              { id: 'r5-zak-z7', nom: 'Zone Za-Tanta', villages: ['Adikogon', 'Agbakou', 'Agondokpoé', 'Agonkanmè', 'Alligoudo', 'Doutin', 'Houanlikpa', 'Kéou', 'Sohoungo', 'Tanta', 'Yohouè', 'Za-Aga'] },
              { id: 'r5-zak-z8', nom: 'Zone Zèko', villages: ['Adawémè', 'Adjoko', 'Agongbo', 'Dantota', 'Zéko'] }
            ]
          },
          {
            id: 'r5-zagnanado', nom: 'District Zagnanado', label: 'District Zagnanado',
            zones: [
              { id: 'r5-zag-z1', nom: 'Zone Agonli-Houèdo', villages: ['Ayogo', 'Bamè', 'Dohounmè', 'Houégbo-Aga', 'HouégboDo', 'ZoungoWokpa'] },
              { id: 'r5-zag-z2', nom: 'Zone Banamè', villages: ['Agbladoho', 'Akohagon', 'Assiangbomè', 'Gbatèzounmè', 'Gbonou', 'Massagbo', 'N-Dokpo', 'Sowé', 'Zingon'] },
              { id: 'r5-zag-z3', nom: 'Zone N Tan', villages: ['Don-Aliho', 'Don-Tohomè', 'Goblidji', 'Tan-Adja', 'Tan-Houègbo'] },
              { id: 'r5-zag-z4', nom: 'Zone Dovi', villages: ['Dizigo', 'Dovè', 'Klobo', 'Lègbado', 'Sagbovi', 'Vodo', 'Zounnou'] },
              { id: 'r5-zag-z5', nom: 'Zone Kpèdékpo', villages: ['Agongbodji', 'Agonvè', 'Ahlan', 'Azakpa', 'Kpoto', 'Loko-Alankpé', 'Womèto', 'Zantan-Igbo-Ola'] },
              { id: 'r5-zag-z6', nom: 'Zone Zangnanado', villages: ['Doga-Aga', 'Doga-Alikon', 'Doga-Domè', 'Kingon', 'Tokplégbé', 'Zagnanado', 'Zonmon', 'Zoungoudo'] }
            ]
          },
          {
            id: 'r5-zogbodomey', nom: 'District Zogbodomey', label: 'District Zogbodomey',
            zones: [
              { id: 'r5-zog-z1', nom: 'Zone Akiza', villages: ['Akiza', 'Dénou-Lissèzin', 'Djihizidè', 'Don-Agonlin', 'Don-Akadjamè', 'Gomè', 'Guémè', 'Sèmè', 'Togbin', 'Tovlamè'] },
              { id: 'r5-zog-z2', nom: 'Zone Avlamè', villages: ['Alladaho', 'Avavi', 'Avlamè', 'Kotokpa 1', 'Samionkpa', 'Tohomey', 'Yokon'] },
              { id: 'r5-zog-z3', nom: 'Zone Cana 1', villages: ['Déguèli', 'Dodomè', 'Dogoudo', 'Gandjèkpindji', 'Gbamè', 'Kpota', 'Malè'] },
              { id: 'r5-zog-z4', nom: 'Zone Cana 2', villages: ['Agouna', 'Dohounvè', 'Gbangnanmè', 'Hadagon', 'Zoungbo-Bogon', 'Zoungbo-Zounmè'] },
              { id: 'r5-zog-z5', nom: 'Zone Domè', villages: ['Aga', 'Agoïta', 'Bolamè', 'Domè', 'Domè-Go', 'Gbaffo', 'Gohissanou', 'Kessèdjogon'] },
              { id: 'r5-zog-z6', nom: 'Zone Koussoukpa', villages: ['Hlagba-Dénou 1', 'Hlagba-Dénou Atcha', 'Hlagba-Zakpo', 'Hlagba-Lonmè', 'Hlagba-Ouassa', 'Zoungoudo', 'Massi', 'Massi Alligoudo', 'Hon', 'Zalimey'] },
              { id: 'r5-zog-z7', nom: 'Zone Kpokissa', villages: ['Koussoukpa', 'Lokoli', 'Samionta', 'Tchihéigon'] },
              { id: 'r5-zog-z8', nom: 'Zone Massi', villages: ['Kpokissa', 'Ahouandjitomè', 'Dèhounta', 'Avannankanmè', 'Gbédin', 'Dogo', 'Hinzounmè'] },
              { id: 'r5-zog-z9', nom: 'Zone Tanwé-Hessou', villages: ['Agadjaligbo', 'Agblata', 'Don-Zoukoutoudja', 'Ouassa', 'Tanwé-Hessou', 'Tègon', 'Towé'] },
              { id: 'r5-zog-z10', nom: 'Zone Zogbodomey', villages: ['Ahoundomè', 'Atchia', 'Dovogon', 'Raya', 'Zado-Adagon', 'Zado-Gagbé', 'Zogbodomey'] },
              { id: 'r5-zog-z11', nom: 'Zone Zoukou', villages: ['Bognongnon', 'Dohouè', 'Hlanhonou', 'Roto', 'Zoukou'] }
            ]
          }
        ]
      },
      {
        id: 'r5-collines', nom: 'Province Collines', label: 'Province Collines',
        districts: [
          {
            id: 'r5-bante', nom: 'District Bantè', label: 'District Bantè',
            zones: [
              { id: 'r5-ban-z1', nom: 'Zone Agoua', villages: ['Cloubou', 'Kadjogbé', 'N-Tchoché', 'N-Tchon'] },
              { id: 'r5-ban-z2', nom: 'Zone Akpassi', villages: ['Banon', 'Illagbo', 'Illaré', 'Okoto'] },
              { id: 'r5-ban-z3', nom: 'Zone Atokoligbé', villages: ['Agbon', 'Aloba', 'Atokolibé', 'Malomi', 'Odjogbilè', 'Oguédé', 'Okouta-Oro'] },
              { id: 'r5-ban-z4', nom: 'Zone Bantè', villages: ['Adjantè', 'Basson', 'Gbégamey', 'Illélakoun'] },
              { id: 'r5-ban-z5', nom: 'Zone Bobé', villages: ['Assaba', 'Bobè', 'Djagballo', 'Fomon', 'Soula'] },
              { id: 'r5-ban-z6', nom: 'Zone Gouke', villages: ['Galata', 'Galata-Igberi', 'Gbèdjè', 'Gouka', 'Kafégnigbé', 'Kamala-Idjou', 'Mamatchoké', 'Mayamon', 'Montèwo Atakè Agbado', 'Sako', 'Zongo'] },
              { id: 'r5-ban-z7', nom: 'Zone Koko', villages: ['Agongni', 'Alétan', 'Gotcha', 'Kotakpa'] },
              { id: 'r5-ban-z8', nom: 'Zone Lougba', villages: ['Akpaka', 'Issalè', 'Itchocobo'] },
              { id: 'r5-ban-z9', nom: 'Zone Pira', villages: ['Adjigo', 'AyigboKoto', 'Djèro', 'Ela-Meta', 'Idi-Ogou', 'Oké'] }
            ]
          },
          {
            id: 'r5-dassa', nom: 'District Dassa-Zoumè', label: 'District Dassa-Zoumè',
            zones: [
              { id: 'r5-das-z1', nom: 'Zone Akofodjoulè', villages: ['Agondokpo', 'Akoffodjoulé', 'Attinkpayé', 'Banigbé', 'Bêtêcoucou', 'RoUi-Gamba-Itchèdoun', 'N-gbèga'] },
              { id: 'r5-das-z2', nom: 'Zone Dassa 1', villages: ['Agbégbé', 'Amangassa', 'Arigbokoto', 'Essèbrè', 'Essèkpa', 'Latin', 'Yara', 'Zongo'] },
              { id: 'r5-das-z3', nom: 'Zone Dassa 2', villages: ['Akpari-Arobassa', 'Ayédèro', 'Ayétou', 'Bêtou', 'Essèkpré', 'Idaho', 'Iloulé', 'Issalou', 'kpékouté', 'Mahou', 'ModjiGangan', 'Moudja', 'Mournoudji'] },
              { id: 'r5-das-z4', nom: 'Zone Gbaffo', villages: ['Awaya', 'DoviSorne', 'Gbaffo', 'Gnonkpingnon'] },
              { id: 'r5-das-z5', nom: 'Zone Kerè', villages: ['Agbagoulè', 'Erokoya', 'Kpakpa', 'Lèrna'] },
              { id: 'r5-das-z6', nom: 'Zone Kpingni', villages: ['Ataké', 'Erokowari', 'Godogossou', 'Igoho', 'Itagui', 'Kèrè', 'Kpakpada-Agbakossaré', 'OdoOtchèrè', 'Okéméré', 'Tangbé', 'TiniKodjatchan'] },
              { id: 'r5-das-z7', nom: 'Zone Lèma', villages: ['Adihinlidji', 'Bakèrna', 'Fita', 'Kpingni', 'Togon', 'Vèdji', 'Zougoudo'] },
              { id: 'r5-das-z8', nom: 'Zone Paouignan', villages: ['Agbogbomè', 'Agnanmè', 'Assiyo', 'Domè', 'Gbédavo', 'Gbowêlè', 'Goussoé', 'Hasséou', 'Hounkpogon', 'Kindji', 'Lissa', 'Lokossa', 'Lotogo', 'Manonfi', 'Ouémé', 'Ouissi', 'Sovogo', 'Vidjinatoun', 'Zotèdji', 'Zouto'] },
              { id: 'r5-das-z9', nom: 'Zone Soclogbo', villages: ['Agao', 'Agbondjèdo', 'Akoba', 'Djigbé', 'Dogbo', 'Gbonou', 'Lamanou', 'Miniffi', 'Sourhèdji-Okpè Olouwa', 'Tchaounka'] },
              { id: 'r5-das-z10', nom: 'Zone Tré', villages: ['Adjalè', 'Adjokan', 'Gankpètin', 'Itchégou', 'Itchogué-sotré', 'Kpékpédè', 'Lèma', 'Sèmè', 'Tchamissi-Laguêma-Atakéagbassa'] }
            ]
          },
          {
            id: 'r5-glazoue', nom: 'District Glazoué', label: 'District Glazoué',
            zones: [
              { id: 'r5-gla-z1', nom: 'Zone Aklankpa', villages: ['Affizoungo', 'Affizoungo-Kpota', 'Agbagbadji', 'Allawénonsa', 'Allawénonsa-Tchaha', 'Amanhoungavissa', 'Antadji', 'Djanmandji', 'Lagbo', 'Sowiandji'] },
              { id: 'r5-gla-z2', nom: 'Zone Assanté', villages: ['Assanté', 'Gbanlin', 'Gbanlinfifadji', 'Houin', 'Houin-Sègbèya'] },
              { id: 'r5-gla-z3', nom: 'Zone Glazoué', villages: ['Affécia', 'Ayédèro', 'Houndjro Kpogandji', 'Ogoudako', 'Orokoto', 'Yémanlin', 'Yévèdo', 'Zongo'] },
              { id: 'r5-gla-z4', nom: 'Zone Gomè', villages: ['Gomé', 'Raya', 'Ifada-Zounguè', 'Tankossi', 'Tchatchégou'] },
              { id: 'r5-gla-z5', nom: 'Zone Kpakpaza', villages: ['Atogbo', 'Kpakpaza', 'Sowé', 'Sowé-Ikpakpada', 'Yawa'] },
              { id: 'r5-gla-z6', nom: 'Zone Majoumi', villages: ['Aïdjesso', 'Boubou', 'Haï', 'Houala', 'Monso', 'Oguirin'] },
              { id: 'r5-gla-z7', nom: 'Zone Ouèdèmè', villages: ['Atéguédji', 'Déhoudoho', 'Goto', 'Kpota', 'Ouèdèmè Centre', 'Yagbo'] },
              { id: 'r5-gla-z8', nom: 'Zone Sokponta', villages: ['Akouègba', 'Camaté', 'Oké-Okounou', 'Sokponta Centre', 'Tchakaloké'] },
              { id: 'r5-gla-z9', nom: 'Zone Thio', villages: ['Abéssouhoué', 'Agouagon', 'Agouagon-Gnonnougbo', 'Akomyan', 'Assromihoué', 'Béthel', 'Dokoundji', 'Hlassoé', 'Hoco', 'Kpassali', 'Riffo'] },
              { id: 'r5-gla-z10', nom: 'Zone Zaffé', villages: ['Adourékoman', 'Egbessi', 'Kabolé', 'Kpakpazounmè', 'Madengbé', 'Okéo', 'Zaffé Centre'] }
            ]
          },
          {
            id: 'r5-ouesse', nom: 'District Ouèssè', label: 'District Ouèssè',
            zones: [
              { id: 'r5-oue-z1', nom: 'Zone Challa-Ogoi', villages: ['Agboro-Idouya', 'Agboro-Kombon', 'Ansêkê', 'BottiHouégbo', 'Challa-Ogoï Alougbèdè', 'Challa-Ogoï Guêdon', 'Gbédé', 'Kokoro Awoyo', 'Kokoro Centre'] },
              { id: 'r5-oue-z2', nom: 'Zone Djègbè', villages: ['Djègbé-Lokossa', 'Djègbé-Odjaha', 'Ohoula', 'Vodjè'] },
              { id: 'r5-oue-z3', nom: 'Zone Gbanlin', villages: ['Azraou', 'Gbanlin', 'Gbanlin-Aïzon', 'Idadjo', 'Tosso', 'Vossa', 'Wokpa'] },
              { id: 'r5-oue-z4', nom: 'Zone Kèmon', villages: ['Akpéro', 'Ekpa', 'Ikèmon-Ewonda', 'Ikèmon-Ewontoutou', 'Ogbê'] },
              { id: 'r5-oue-z5', nom: 'Zone Kilibo', villages: ['Affèssomou', 'Kilibo-Adjougou', 'Kilibo-Gare', 'Kilibo-Olata', 'Olouni-N-gbé', 'Owolafè', 'Suru-Léré', 'Yaoui'] },
              { id: 'r5-oue-z6', nom: 'Zone Laminou', villages: ['Attannondoho', 'Botti', 'Gbémè', 'Kpassa', 'Laminou', 'Laminou-Aïdjèdo', 'Wodji'] },
              { id: 'r5-oue-z7', nom: 'Zone Odougba', villages: ['Dokoundoho', 'Evaï-Gbaffo', 'N-gbèhouédo', 'Odougba', 'Tchédjannangnon'] },
              { id: 'r5-oue-z8', nom: 'Zone Ouèssè', villages: ['Adougou', 'Adougou-Agah', 'Attata', 'Lakoko', 'Ouèssè Centre', 'Ouèssè-Aïzon', 'Zogba-Gaou'] },
              { id: 'r5-oue-z9', nom: 'Zone Toui', villages: ['Ayédèro', 'Ayétoro', 'Malété', 'Odo-Akaba', 'Ogoutèdo', 'Toui-Gare', 'Toui-Odélakou', 'Toui-Odjoulè', 'Toui-PK'] }
            ]
          },
          {
            id: 'r5-savalou', nom: 'District Savalou', label: 'District Savalou',
            zones: [
              { id: 'r5-sav-z1', nom: 'Zone Djaloukou', villages: ['Dagadoho', 'Djantadoho', 'Djimè', 'Dodomey', 'Honnoukon', 'Kpakpassa', 'Lowo', 'Missè', 'Sohèdji', 'Zoundji'] },
              { id: 'r5-sav-z2', nom: 'Zone Doumè', villages: ['Ahossèdo', 'Dozoundji', 'Ghaffo Dogoudo', 'Gbaffo Houégbo', 'Makinnou', 'Zongo', 'Zouzonkanmè'] },
              { id: 'r5-sav-z3', nom: 'Zone Gobada', villages: ['Azonkangoudo', 'Covèdji', 'Doïssa Honnoukon', 'Doïssa Sokpa', 'Logbo', 'Moussoungo', 'N-gbèhan'] },
              { id: 'r5-sav-z4', nom: 'Zone Kpataba', villages: ['Attakplakanmè', 'Djalloukou', 'Djallouma', 'Gbaglodji', 'Konkondji', 'Monfio', 'Zoukpa'] },
              { id: 'r5-sav-z5', nom: 'Zone Lahotan', villages: ['Aballa', 'Abèokouta', 'Adjégounlè', 'Affé Zongo', 'Amou', 'Amou Sakaou', 'Aroundé', 'Bèbiani', 'Coffé Agballa', 'Doumè Lakoun', 'Ekpa', 'Felma', 'Idjou', 'Iroukou', 'Kannahoun', 'Kpékpélou', 'Lèkpa', 'Olouwakèmi'] },
              { id: 'r5-sav-z6', nom: 'Zone Lèma', villages: ['Abiadji-Sogoudo', 'Gobada', 'Govi', 'Lama', 'Lékè', 'Zadowin', 'Zankpé-Houéssinhoué'] },
              { id: 'r5-sav-z7', nom: 'Zone Logozohè', villages: ['Codji', 'Ekpa', 'Koutago', 'Lozin', 'Mèdétèkpo', 'Miniki', 'Mondji', 'N-Dasso'] },
              { id: 'r5-sav-z8', nom: 'Zone Monkpa', villages: ['Agbomadin', 'Ahito', 'Awiankanmè', 'Damè', 'Kpakpavissa', 'Sègbèya', 'Zornakidji'] },
              { id: 'r5-sav-z9', nom: 'Zone Ottola', villages: ['Kitikpli', 'Kokoro', 'Lérna', 'Okouffo', 'Zongo'] },
              { id: 'r5-sav-z10', nom: 'Zone Ouèssè', villages: ['Barnè', 'Honnoukon', 'Klougo', 'Loukintowin', 'Naoudji', 'Sègui', 'Sozoumè'] },
              { id: 'r5-sav-z11', nom: 'Zone Savalou-aga', villages: ['Agah', 'Anigbé', 'Dodomey', 'Walla', 'Zongo'] },
              { id: 'r5-sav-z12', nom: 'Zone Savalou-agbado', villages: ['Agbodranfo', 'Aglamidjodji', 'Agonmey', 'Akété', 'Lowozoungo', 'Ouèssè', 'Tchogodo'] },
              { id: 'r5-sav-z13', nom: 'Zone Savalou-attakè', villages: ['Akpaki', 'Allè', 'Alloudi-Gourè', 'Igbéri', 'Issalè', 'Kadjotché'] },
              { id: 'r5-sav-z14', nom: 'Zone Tchetti', villages: ['Adjoya', 'Djabigon', 'Igbéri', 'Koffodoua', 'Obicro', 'Odo-Agbon'] }
            ]
          },
          {
            id: 'r5-save', nom: 'District Savè', label: 'District Savè',
            zones: [
              { id: 'r5-sav2-z1', nom: 'Zone Adido', villages: ['Agbaboué', 'Atti', 'Djaloumon', 'Igboè', 'Issalè Otin', 'Kingoun', 'Tchoui'] },
              { id: 'r5-sav2-z2', nom: 'Zone Bèssè', villages: ['Bessé Owodé', 'Djabata', 'Igbodja', 'Kadjogbé', 'Okpa'] },
              { id: 'r5-sav2-z3', nom: 'Zone Boni', villages: ['Adjégoulè', 'Agbadjo', 'Agbaïgodo', 'Awo Sériki', 'Djangbé', 'KiliboOgbo', 'Madina', 'Tchougbé'] },
              { id: 'r5-sav2-z4', nom: 'Zone Kaboua', villages: ['Alafia', 'Atèssè', 'Baako', 'Babaguidaï', 'Gah Akéékéé', 'Gogoro', 'Montèwo', "Oké Olou'Ossin", 'Oké Olou-Otin', 'Okounfo', 'Tchayagbangba'] },
              { id: 'r5-sav2-z5', nom: 'Zone Ofè', villages: ['Akon', 'Gbéré', 'Monka', 'Oké Owo', 'OkéOwoAga', 'Sandéhou'] },
              { id: 'r5-sav2-z6', nom: 'Zone Okpara', villages: ['Boubouhou', 'Dakpa', 'Dépôt Centre', 'Fatchodjonin', 'Kpabaï', 'Savè-Nouveau', 'Zongo'] },
              { id: 'r5-sav2-z7', nom: 'Zone Plateau', villages: ['Banigbé', 'DihoAgbongui', 'DihoOgbo', 'Iwéé', 'Kadiola', 'Ouoghi-Gare', 'Ouoghi-Titan', 'Tchintchin'] },
              { id: 'r5-sav2-z8', nom: 'Zone Sakin', villages: ['Atchakpa', 'Atchakpa-Kpingni', 'Ayédjoko', 'Dani', 'Eétou', 'Etiofè'] }
            ]
          }
        ]
      }
    ]
  },

  // ══════════════════════════════════════════════════════════
  // R6 — MONO-COUFFO (6ème Région)
  // ══════════════════════════════════════════════════════════
  {
    id: 'r6', nom: 'Région 6 — Mono-Couffo', label: '6ème Région ecclésiale',
    provinces: [
      {
        id: 'r6-couffo', nom: 'Province Couffo', label: 'Province Couffo',
        districts: [
          {
            id: 'r6-aplahoue', nom: 'District Aplahoué', label: 'District Aplahoué',
            zones: [
              { id: 'r6-apl-z1', nom: 'Zone Aplahoué', villages: ['Aflantan', 'Aplahoué', 'Avégodo', 'Azondogahoué', 'Bossouhoué', 'Dannouhoué', 'Dhossouhoué', 'Djikpamè', 'Gbezé', 'Hêvi-Sènouhoué', 'Hounsahoué', 'Kaïtémey', 'Kpodji', 'Lokogba', 'Tchiglihoué', 'Zohoudji'] },
              { id: 'r6-apl-z2', nom: 'Zone Atomè', villages: ['Agbotavou', 'Agnamey', 'Agodogoui', 'Atomey-Avéganmey', 'Bavou', 'Couffokpa', 'Datcha', 'Dousso', 'Gougouta', 'Hevi', 'Hontonou', 'Kpodji', 'Lanhouetomey', 'Sodjagohoué', 'Vivimey', 'Volly-Latadji'] },
              { id: 'r6-apl-z3', nom: 'Zone Azovè', villages: ['Avégodoui', 'Avétuimey', 'Azové centre', 'Dékanmey', 'Djimadohoué', 'Ekinhoué', 'Gblofoly', 'Hessouhoué', 'Kpakomey', 'Ouchihoué', 'Yehouémey'] },
              { id: 'r6-apl-z4', nom: 'Zone Dekpo', villages: ['Adamè', 'Adandéhoué', 'Akémé', 'Atto-Houé', 'Bozinkpe', 'Dékandji', 'DékpoCentre', 'Gbètohoué', 'Gnonfihoué', 'Hontonmey', 'Koyohoué', 'Lagbavé', 'Sèhonouhoué', 'Tchatéhoué'] },
              { id: 'r6-apl-z5', nom: 'Zone Godohou', villages: ['Djowé', 'Fandjigahoué', 'Gadekohounhoué', 'Godohou', 'Hontoui', 'Kogbétohoué', 'Mahougbèhoué', 'Sinlita', 'Takpatchiomè', 'Totchikémè', 'Wakpé', 'Zamè'] },
              { id: 'r6-apl-z6', nom: 'Zone Kissamey', villages: ['Bogandji', 'Dogohoué', 'Edéhoué', 'Gbakonou', 'Havou', 'Hedjinnawa', 'Hélétoumey', 'Houétan', 'Houngbamey', 'Kissamey', 'Koumakohoué', 'Lokossouhoué', 'Tannou', 'Touvou'] },
              { id: 'r6-apl-z7', nom: 'Zone Lonkly', villages: ['Aboloumè', 'Agbannaté', 'Badjamè', 'Bayamè', 'Donoumè', 'Eglimè', 'Hoky', 'Kidji', 'Lonkly'] }
            ]
          },
          {

          },
          {
            id: 'r6-djakotomey', nom: 'District Djakotomey', label: 'District Djakotomey',
            zones: [
              { id: 'r6-dja-z1', nom: 'Zone Adjintimey', villages: ['Agohoué-Balimey', 'Doumahou', 'Fannahinhoué', 'Gbotohoué', 'Hekpé', 'Mahinouhoué', 'Sebiohoué-Adjintimey'] },
              { id: 'r6-dja-z2', nom: 'Zone Bètoumey', villages: ['Ablomey', 'Aïssanhoué', 'Aïvohoué', 'Betoumey Centre', 'Bota', 'Dogohoué', 'Goméhouin', 'Holou-Loko', 'Houngbédjihoué', 'Kpatohoué', 'Tchanhoué', 'Titongon', 'Zohoudji'] },
              { id: 'r6-dja-z3', nom: 'Zone Djakotomey I', villages: ['Djakotomey centre', 'Danssouhoué', 'Agbédranfo', 'Améganhoué', 'Atchouhoué', 'Béotchi', 'Hounhomey', 'Gbognonhoué', 'Sogbavihoué'] },
              { id: 'r6-dja-z4', nom: 'Zone Djakotomey II', villages: ['Bahohoué', 'Gbognonhoué', 'Golamey', 'Houngbezanmè', 'Kpayahoué', 'Lokoui-Bedjamey', 'Tohouéhoué'] },
              { id: 'r6-dja-z5', nom: 'Zone Gohomey', villages: ['Démahouhoué', 'Dowomey', 'Godouhoué', 'Gohomey Centre', 'Hagoumey Centre', 'Loko-Atoui', 'Mouzoukpokpohoué'] },
              { id: 'r6-dja-z6', nom: 'Zone Houègamey', villages: ['Danmakahoué', 'Djonouhoué', 'Edjihoué', 'Gamè-Fodé', 'Gamè-Houègbo', 'Houégamey', 'Houngba', 'Kanvihoué', 'Kpeladjamey', 'Nouboudji', 'Tédéhoué', 'Wanou'] },
              { id: 'r6-dja-z7', nom: 'Zone Kinkinhoué', villages: ['Dassouhoué', 'Etonhoué', 'Kessahouédji', 'Kinkinhoué', 'Segbèhoué', 'Seglahoué'] },
              { id: 'r6-dja-z8', nom: 'Zone Kokohoué', villages: ['Fogbadja centre', 'Gbemahlouehoué', 'Gboyouhoué', 'Kansouhoué', 'Kokohoué', 'Migbowomey', 'Sèmanouhoué'] },
              { id: 'r6-dja-z9', nom: 'Zone Kpoba', villages: ['Bahoué', 'Fantchoutchéhoué', 'Kpoba', 'Mekpohoué', 'Nakidahohoué', 'Zohoudji'] },
              { id: 'r6-dja-z10', nom: 'Zone Sokouhoué', villages: ['Akodébakou', 'Assogbahoué', 'Avodjihoué', 'Avonnouhoué', 'Gbékéhoué', 'Hounkémey', 'Mededjihoué', 'Sahou-Sohoué', 'Sokouhoué', 'Tokpohoué', 'Zouzouvou'] }
            ]
          },
          {
            id: 'r6-dogbo', nom: 'District Dogbo-Tota', label: 'District Dogbo-Tota',
            zones: [
              { id: 'r6-dog-z1', nom: 'Zone Ayomi', villages: ['Agbédranfo', 'Avédjin', 'Ayomi Centre', 'Gbannavé', 'Ketchandji-kpolédji', 'Kpodaha centre', 'Kpodaha Deka', 'Tokpota', 'Zohoudji', 'Zokpédji'] },
              { id: 'r6-dog-z2', nom: 'Zone Dèvè', villages: ['Adidévo', 'Agnavo', 'Dévé-Horney', 'Gbakèhoué', 'Kpodji', 'Zohoudji'] },
              { id: 'r6-dog-z3', nom: 'Zone Honton', villages: ['Atchanhoué', 'Avégodé', 'Codjohoué', 'Dadohoué', 'Koutimé', 'Kpoha'] },
              { id: 'r6-dog-z4', nom: 'Zone Lokogohoué', villages: ['Hédjamè', 'Houndromé', 'Hounsa', 'Lokogohoué', 'Midangbé', 'Segba', 'Touléhoudji', 'Véhidji'] },
              { id: 'r6-dog-z5', nom: 'Zone Madjrè', villages: ['Adandro-Akodé', 'Ayésso', 'Botagbé', 'Fafadji', 'Godohou', 'Kénavo', 'Madjrè Centre', 'Togannou'] },
              { id: 'r6-dog-z6', nom: 'Zone Tota', villages: ['Achitou', 'Agbégnidohoué', 'Ahomey', 'Dahoué', 'Déguihoué', 'Dékandji', 'Fambohoué', 'Foncomé Agandannonhoué', 'Foncomé Agbohoué', 'Foncomé Gouhoun', 'Foncomé Tétéhoué', 'Houédjamey', 'Houngloui', 'Kégbéhoué', 'Kénouhoué', 'Kpodavé', 'Kpogodou', 'Lokogba', 'Madankanmey', 'Tota Balimè', 'Tota Kpodji', 'Zaphi Gnamamey', 'Zaphi'] },
              { id: 'r6-dog-z7', nom: 'Zone Totchagni', villages: ['Allada', 'Gnigbé', 'Totchangni'] }
            ]
          },
          {
            id: 'r6-klouekanme', nom: 'District Klouékanmè', label: 'District Klouékanmè',
            zones: [
              { id: 'r6-klo-z1', nom: 'Zone Adjanhonmè', villages: ['Adjahonmè', 'Bétoumè', 'Dayéhoué', 'Edahoué', 'Godohou', 'HoWuimè', 'Kpévidji', 'Olouhoué', 'Sawamè-Hossouhoué', 'Tchanhouiwanwoui', 'Tchokpohoué', 'Toïmè'] },
              { id: 'r6-klo-z2', nom: 'Zone Ahogbèya', villages: ['Aglali', 'Ahogbèya', 'Dadji', 'Djihami', 'Gahayadji', 'Gahayanou', 'Klossou', 'Kplakatagon', 'Madémè', 'Tchéton'] },
              { id: 'r6-klo-z3', nom: 'Zone Aya-Hohoué', villages: ['Ahoudji', 'Avégandji', 'Ayahohoué', 'Kédji'] },
              { id: 'r6-klo-z4', nom: 'Zone Djotto', villages: ['Adahoué', 'Akimè', 'Avéganmè', 'Dangnonchihoué', 'Davihoué', 'Dékandji', 'Djotto', 'Fidégnonhoué', 'Gbéhounkochihoué', 'Glolihoué', 'Gnigbou', 'Gnigbougan', 'Houénoussou', 'Yénawa'] },
              { id: 'r6-klo-z5', nom: 'Zone Hondji', villages: ['Gbébléhoué', 'Hondjin centre', 'Hondjingan', 'Kogbétohoué', 'Komè', 'Soglonouhoué'] },
              { id: 'r6-klo-z6', nom: 'Zone Klouékanmè', villages: ['Agblécomè', 'Agbodonhouin', 'Tchanvédji', 'Davitohoué', 'Djidjoli', 'Ehuzu', 'Klouékanmè-Gare', 'Honhlonmitonhou', 'Nanome', 'Sèglahoué', 'Totroyoyou', 'Zondrébohoué', 'Zouvou'] },
              { id: 'r6-klo-z7', nom: 'Zone Lanta', villages: ['Dékandji', 'Gbowimè', 'Golouhoué', 'Lanta Centre', 'Sawamè-Houéyiho', 'Tokanmè-Kpodji', 'Tokanmè-Montou'] },
              { id: 'r6-klo-z8', nom: 'Zone Tchikpé', villages: ['Agbago', 'Akouègbadja', 'Gnantchimè', 'Kpakpassa', 'Sokparnè', 'Tangbanvimè', 'Tchikpé', 'Zouzoukanrnè'] }
            ]
          },
          {
            id: 'r6-lalo', nom: 'District Lalo', label: 'District Lalo',
            zones: [
              { id: 'r6-lal-z1', nom: 'Zone Adoukandji', villages: ['Adoukandji', 'Ahouada', 'Eguehoue', 'Hazin', 'Engnenouhoué', 'Lome', 'Sewahoué', 'Yamontou'] },
              { id: 'r6-lal-z2', nom: 'Zone Ahondjinnako', villages: ['Adonou', 'Ahodjinnako', 'Dogouedeta', 'Helli', 'Lokoli'] },
              { id: 'r6-lal-z3', nom: 'Zone Ahomadegbe', villages: ['Adjaïgbonou', 'Ahomadégbé', 'Alloya', 'Hagnonhoué'] },
              { id: 'r6-lal-z4', nom: 'Zone Banigbé', villages: ['Affomaï', 'Banigbé', 'Dolohoué', 'Koutchikanhoué'] },
              { id: 'r6-lal-z5', nom: 'Zone Gnizounmè', villages: ['Assogbahoué', 'Djibahoun', 'Gnizounmè', 'Hangbannou', 'Tandji'] },
              { id: 'r6-lal-z6', nom: 'Zone Hlassamè', villages: ['Adjaglimey', 'Edah-Gbawlahoué', 'Gnigbandjimè', 'Kpassakanmè', 'Oukanmè', 'Klabessihoué', 'Sohounouhoué', 'Sowanouhoué', 'Wéwéhoué'] },
              { id: 'r6-lal-z7', nom: 'Zone Lalo', villages: ['Lalo', 'Adjacomè', 'Gouloko', 'Koutimè', 'Gbéfandji', 'Zonmondji'] },
              { id: 'r6-lal-z8', nom: 'Zone Lokogba', villages: ['Davihoué', 'Gnamamè', 'Kaïhoué', 'Kondjon', 'Kuivonhoué', 'Lokogba', 'Touléhoudji', 'Yobohoué', 'Zoundjamè'] },
              { id: 'r6-lal-z9', nom: 'Zone Tchito', villages: ['Aboti', 'Ouinfa', 'Tchito', 'Zounhomè', 'Zountokpa'] },
              { id: 'r6-lal-z10', nom: 'Zone Tohou', villages: ['Bayékpa Centre', 'Govéta', 'Hehoukpa', 'Sawanou', 'Tohou-Centre', 'Zoundotan'] },
              { id: 'r6-lal-z11', nom: 'Zone Zalli', villages: ['Adjassagon', 'Azangbé', 'Kadébou', 'Kindji', 'Kowomè', 'Zalli'] }
            ]
          },
          {
            id: 'r6-toviklin', nom: 'District Toviklin', label: 'District Toviklin',
            zones: [
              { id: 'r6-tov-z1', nom: 'Zone Adjido', villages: ['Adjido Centre', 'Agbozohoudji', 'Atchioumè', 'Awandji', 'Dansouhoué', 'Dékandji', 'Glidji', 'Hedjamè', 'Houndéhoussohoué', 'Kpodji', 'Kaïboui-Kpota', 'Kaïboui-Sodokpohoué'] },
              { id: 'r6-tov-z2', nom: 'Zone Avédjin', villages: ['Dandjekpohoué', 'Natabouhoué', 'Sognonnouhoué', 'Tohounhoué'] },
              { id: 'r6-tov-z3', nom: 'Zone Doko', villages: ['Djidowanou', 'Djouganrnè', 'Djouvirnè', 'Doko Centre', 'Gboyizounhoué', 'Klémè', 'Nanonmè', 'Tchouléhoudji', 'Zohoudji'] },
              { id: 'r6-tov-z4', nom: 'Zone Houédogli', villages: ['Abloganrnè', 'Adjohoué', 'Affomadi', 'Hewogbé', 'Houédogli Centre', 'Houégangbé', 'Kpakouihoué', 'Lagbahomè', 'Lagbakada', 'Tadokomè', 'Tchankada', 'Zougoumè'] },
              { id: 'r6-tov-z5', nom: 'Zone Missinko', villages: ['Agbédoumè', 'Agomè', 'Ayidjèdo', 'Djoudomè', 'Kodohoué'] },
              { id: 'r6-tov-z6', nom: 'Zone Tannou-Gola', villages: ['Djikemè', 'Dohodji', 'Gbayedji', 'Gbinnouhoué', 'Oussoumè', 'Tannou-Gola Centre', 'Tchankoué', 'Tossèhoué'] },
              { id: 'r6-tov-z7', nom: 'Zone Toviklin', villages: ['Akomè', 'Davi', 'Djigangnonhou', 'Doko Atchanviguémè', 'Doko Djoudomè', 'Kpévé', 'Kpohoudjou', 'Kpohoudjougan', 'Sèkouhoué', 'Tannou Avédji', 'Toviklin Centre'] }
            ]
          }
        ]
      },
      {
        id: 'r6-mono', nom: 'Province Mono', label: 'Province Mono',
        districts: [
          {
            id: 'r6-athieme', nom: 'District Athiémé', label: 'District Athiémé',
            zones: [
              { id: 'r6-ath-z1', nom: 'Zone Adohoun', villages: ['Adamè', 'Adankpossi', 'Agbogbomey', 'Aguidahoué', 'Anatohoué', 'Ayoucomè', 'Dékpoé', 'Dévèdodji', 'Donon', 'Gléta', 'Kodji', 'Kpodji', 'Sèvotinou', 'Tchicomey', 'Toguido'] },
              { id: 'r6-ath-z2', nom: 'Zone Atchannou', villages: ['Adhamè', 'Agbédranfo', 'Akonana', 'Allounkoui', 'Atchannou', 'Avégodo', 'Goudon', 'Hokpamè', 'Houèglé', 'Hounkpon', 'Konouhoué', 'Tadocomè', 'Togblo'] },
              { id: 'r6-ath-z3', nom: 'Zone Athiémé', villages: ['Adanlokpé', 'Adjovè', 'Agbobada', 'Agniwédji', 'Assèdji-Agonsa', 'Assèdji-Daho', 'Assékomè', 'Atchontoé', 'Athiémégan', 'Awakou', 'Awarnè-Kponou', 'Gbédji', 'Gbéhossou-Kponou', 'Koundohounhoué', 'Sazué Kpota', 'Zounhouè Kpakpassa'] },
              { id: 'r6-ath-z4', nom: 'Zone Dédékpoé', villages: ['Abloganmè', 'Adjassinhoun-Condji', 'Ahoho', 'Dévèmè', 'Madéboui', 'Zindonou'] },
              { id: 'r6-ath-z5', nom: 'Zone Kpinnou', villages: ['Avédji', 'Azonlihoué', 'Bocohoué', 'Condji-Agnamè', 'Don-Agbodougbé', 'Don-Kondji', 'Hahamè', 'Kodji Kponou'] }
            ]
          },
          {
            id: 'r6-bopa', nom: 'District Bopa', label: 'District Bopa',
            zones: [
              { id: 'r6-bop-z1', nom: 'Zone Agbodji', villages: ['Agbodji', 'Agboh', 'Djidjozoun', 'Houègbo', 'Hounviatouin', 'Kowèho', 'Logloé', 'Mèdétogbo', 'Zizaguè', 'Zoungbo-Mission'] },
              { id: 'r6-bop-z2', nom: 'Zone Badazoui', villages: ['Akplènou', 'Atoè', 'Badazouin', 'Gnidonou', 'Hombêtè', 'Honhoui', 'Kpavè', 'Kpodin', 'Médéssèdji', 'Missiafo', 'Ovoun', 'Towénou', 'Zoungbo'] },
              { id: 'r6-bop-z3', nom: 'Zone Bopa', villages: ['Agonsa', 'Dado', 'Dansatingo', 'Doguia', 'Gantitomey', 'Gbédji-Comè', 'Hinkpèmè', 'Kpindjicomè', 'Kpindjigbédji', 'Massè', 'Sèhougbato', 'Tchanhoué-Comè', 'Tohonou', 'Tokpoé'] },
              { id: 'r6-bop-z4', nom: 'Zone Gbakpodji', villages: ['Ahloumè', 'Bolimè', 'Djadji', 'Gbakpodji', 'Hontokpomè', 'Houéganmey', 'Kplatoè', 'Tchantchankpo'] },
              { id: 'r6-bop-z5', nom: 'Zone Lobogo', villages: ['Adjamè', 'Agongoh', 'Atohoué', 'Dakpla', 'Dévèdji', 'Dhodho', 'Djofloun', 'Foncomè', 'Gbèdècomè', 'Gbètocomè', 'Gbozèhouè', 'Hangnanmè', 'Hêgoh', 'Houngoh', 'Hounvè', 'Kpota', 'Tanvè'] },
              { id: 'r6-bop-z6', nom: 'Zone Possotomè', villages: ['Akokponawa', 'Ouassa-Kpodji', 'Ouocomè', 'Oussa Tokpa', 'Possotomè', 'Sèhomi-Datoh', 'Sèhomi-Kogbomè', 'Zinwégoh', 'Gahoué', 'Gbagbonou', 'Gbahossouhoué', 'Gboho', 'Gogohondji', 'Hlassigounmè', 'Hlassigounmè-Akloh', 'Hounvi Atchago', 'Kowénou', 'Kpansouîngoh', 'Maïboui'] },
              { id: 'r6-bop-z7', nom: 'Zone Yégodoé', villages: ['Agongoh', 'Dincomè', 'Hounvi', 'Kédji', 'Kpodji', 'Tohon'] }
            ]

          },
          {
            id: 'r6-come', nom: 'District Comè', label: 'District Comè',
            zones: [
              { id: 'r6-com-z1', nom: 'Zone Agatogbo', villages: ['Agatogbo', 'Ahouandjigo Codji', 'Cocoucodji', 'Dohi', 'Gonguêgbo', 'Gonguêkpè', 'Guézin Ahouandjigo', 'Guézin Donhuinou', 'Guézin Gbadou', 'Guézin Zinkpanou', 'Kpétou', 'Kpétou-Gahouê'] },
              { id: 'r6-com-z2', nom: 'Zone Akodéha', villages: ['Aclomè', 'Bowé-Gbédji', 'Dégouè', 'Gboguinhoué', 'Kpodji', 'Mèdémahoué', 'Mongnonhoui', 'Tokan', 'Tossouhon'] },
              { id: 'r6-com-z3', nom: 'Zone Comè', villages: ['Agoutomè', 'Apéhvédji', 'Avédji', 'Azannou', 'Deux Kilos', 'Djacoté', 'Gadomé', 'Gativé', 'Hongodé', 'Honvê-comè', 'Hôtel de ville', 'Kandé', 'Kpongonou', 'Maison des jeunes', 'Mon Berger', 'Nongo', 'Sossigbé', 'Soukpotomé'] },
              { id: 'r6-com-z4', nom: 'Zone Ouèdèmè-Pedah', villages: ['Agblotomé', 'Honnougbo', 'Kpétékan', 'Kpodji', 'Mèzintomè', 'Pédacomè', 'Totchon-Agni', 'Zounta'] },
              { id: 'r6-com-z5', nom: 'Zone Oumako', villages: ['Djacoté', 'Gbèdévinou', 'Sivarné', 'Tovè'] }
            ]
          },
          {
            id: 'r6-grandpopo', nom: 'District Grand-Popo', label: 'District Grand-Popo',
            zones: [
              { id: 'r6-gra-z1', nom: 'Zone Adjaha', villages: ['Adjaha', 'Conho', 'Cotocoli', 'Kpovidji', 'Seho Condji', 'Todjonoukoin', 'Tokpa Monoto', 'Tokpa-Aïzo'] },
              { id: 'r6-gra-z2', nom: 'Zone Agoué', villages: ['Agoué', 'Agoué Gbédjin', 'Ayiguinnou', 'Hilla Condji', 'Louis Condji', 'Missihoun Condji', 'Nicoué Condji', 'Zogbédji'] },
              { id: 'r6-gra-z3', nom: 'Zone Djanglanmey', villages: ['Dévikanmey', 'Djanglamey', 'FoUy Condji', 'Gbédji', 'Gountoeto', 'Hanmlangni', 'Kpatcha-Condji', 'Tolèbèkpa', 'Tomadjihoué'] },
              { id: 'r6-gra-z4', nom: 'Zone Gbècon-Houakè', villages: ['Adimado', 'Gbèawa', 'Gbéhoué Ouatchi', 'Gbéhoué Pédah', 'Kpablè', 'Sohon', 'Tala', 'Zogbédji'] },
              { id: 'r6-gra-z5', nom: 'Zone Ogoumè', villages: ['Agonnèkanmey', 'Akodessewa', 'Apoutagbo', 'Ewé Condji', 'Hêvê', 'Houndjohoundji', 'Hounsoukoè', 'Onkuihoué', 'Saligato', 'Toklanhon', 'Yodo Condji'] },
              { id: 'r6-gra-z6', nom: 'Zone Sazué', villages: ['Adankpé', 'Adjigo', 'Awamè', 'Bathoto', 'Gnito', 'Sazué', 'Vodomey'] },
              { id: 'r6-gra-z7', nom: 'Zone Tokpa-Agoué', villages: ['Allongo', 'Avlo', 'Avlo Houta', 'Gninhountimè', 'Hakouè', 'Heyi Gbadji', 'Hounkounnou', 'Kouèta', 'Kpêko'] }
            ]
          },
          {
            id: 'r6-hueygobe', nom: 'District Houéyogbé', label: 'District Houéyogbé',
            zones: [
              { id: 'r6-hue-z1', nom: 'Zone Dahé', villages: ['Aguêhon', 'Dahè-Aklo', 'Dahè-Gbédji', 'Dahè-Kpodji', 'Danhoué', 'Djètoè', 'Djibio', 'Gnamako', 'Houankpa', 'Houankpato', 'Kpassakanmè', 'Tohouin'] },
              { id: 'r6-hue-z2', nom: 'Zone Doutou', villages: ['Adjamè', 'Adromè Gbéto', 'Adromè Kpovidji', 'Agongoh', 'Ahouloumè', 'Didongbogoh', 'Dodji', 'Doutou', 'Doutou-Akloh', 'Doutou-Fifadji', 'Doutou-Hèhouin', 'Doutou-Kpodji', 'Gahoué', 'Gbagbonou', 'Gbahossouhoué', 'Gboho', 'Gogohondji', 'Hlassigounmè', 'Hlassigounmè-Akloh', 'Hounvi Atchago', 'Kowénou', 'Kpansouingoh', 'Maïboui', 'Maïboui-Akloh'] },
              { id: 'r6-hue-z3', nom: 'Zone Honhoué', villages: ['Aglè', 'Akloh', 'Dévèdji', 'Gavè', 'Gnitonou', 'Kpétou-Gbadji', 'Togbonou'] },
              { id: 'r6-hue-z4', nom: 'Zone Houéyogbé', villages: ['Agongoh', 'Dincomè', 'Hounvi', 'Kédji', 'Kpodji', 'Tohon', 'Vègodoé', 'Zindjihoué'] },
              { id: 'r6-hue-z5', nom: 'Zone Sè', villages: ['Adjigo', 'Allogo', 'Danklo', 'Drè', 'Drè-Lonmnava', 'Ekindji', 'Gahouin', 'Gbadagli', 'Gbédji', 'Gonfiocomey-Nord', 'Gonfiocomey-Sud', 'Hindè', 'Honnougbo', 'Houétihoué', 'Logohoué', 'Lokohoué', 'Sèbo', 'Sohounmè', 'Zounmè'] },
              { id: 'r6-hue-z6', nom: 'Zone Zoungbonou', villages: ['Davè', 'Hécondji', 'Houingah-Houégbé', 'Houingah-Salahoué', 'Manonkpon', 'Séwacomey', 'Tohonou', 'Zoungbonou'] }
            ]
          },
          {
            id: 'r6-lokossa', nom: 'District Lokossa', label: 'District Lokossa',
            zones: [
              { id: 'r6-lok-z1', nom: 'Zone Agamé', villages: ['Adrogbo', 'Agamè', 'Agnigbavèdji', 'Ahotissa', 'Aligoudo', 'Azizossa', 'Gandjazounmè', 'Ganwotissa', 'Kpota', 'Têdéado'] },
              { id: 'r6-lok-z2', nom: 'Zone Houin', villages: ['Dessa', 'Houédaho', 'Kessawè', 'Logbo', 'Sessèhoukanmè', 'Tokpa', 'Vêha'] },
              { id: 'r6-lok-z3', nom: 'Zone Koudo', villages: ['Ablodé', 'Adrodji', 'Agnito', 'Agnito-Tchicomey', 'Houanmè', 'Koudo', 'Kplogodomè', 'Tinou', 'Tozounmè', 'Tozounmè-Gbédji'] },
              { id: 'r6-lok-z4', nom: 'Zone Lokossa', villages: ['Adjakomey', 'Agnivèdji', 'Agonvè', 'Ahouamè', 'Akodédjro', 'Atikpéta', 'Dékanmè', 'Djèhadji', 'Doukonta', 'Fongba', 'Gbodédji', 'Glo', 'Guéhounkon', 'Guinkomey', 'Saguè', 'Takon-Zongo', 'Tchicomey', 'Todoga', 'Toguèmè', 'Tota-Kindji', 'Yènawa', 'Zoungamè', 'Zounhouè'] },
              { id: 'r6-lok-z5', nom: 'Zone Ouèdèmè', villages: ['Adjigo-Kpodavè', 'Adjohoué', 'Agonkanmè', 'Atinmado', 'Dansihoué', 'Djondji-Zounmè', 'Hlodo', 'Kinwédji', 'Lègo', 'Médéhounta', 'Monkpa-Sèdji', 'Ouèdèmè-Cada'] }
            ]
          }
        ]
      }
    ]
  },

  // ══════════════════════════════════════════════════════════
  // R7 — OUEME-PLATEAU (7ème Région)
  // ══════════════════════════════════════════════════════════
  {
    id: 'r7', nom: 'Région 7 — Ouémé-Plateau', label: '7ème Région ecclésiale',
    provinces: [
      {
        id: 'r7-oueme', nom: 'Province Ouémé', label: 'Province Ouémé',
        districts: [
          {
            id: 'r7-adjarra', nom: 'District Adjarra', label: 'District Adjarra',
            zones: [
              { id: 'r7-adj-z1', nom: 'Zone Adjarra I', villages: ['Adovié', 'Adovié Alaga', 'Ahouandji', 'Hounhouèko', 'Hounsinvié', 'Hounvè', 'Sèdjè-Gbéta'] },
              { id: 'r7-adj-z2', nom: 'Zone Adjarra II', villages: ['Adjinan', 'Adjinan-Aga', 'Agboto', 'Drogbo', 'Houêgbo', 'Kpota', 'Sota', 'Sota-Tchémè'] },
              { id: 'r7-adj-z3', nom: 'Zone Aglogbé', villages: ['Adjati-Djogbèhouè', 'Adjati-vèdo', 'Dossouvié', 'Gassako', 'Honvié Centre', 'HounsaAssiogbossa', 'Kpadovié', 'Kpovié-Gbada', 'Djèvié-Wadon'] },
              { id: 'r7-adj-z4', nom: 'Zone Honvié', villages: ['Agbomey-Takplikpo', 'Aglogbè', 'Ayihounzo', 'Bokovi-Tchaka', 'DoHongla', 'Hahamè', 'Sèdjè', 'Tokomè', 'Vidjinan'] },
              { id: 'r7-adj-z5', nom: 'Zone Malanhoui', villages: ['Agaougbéta', 'Agata', 'Anagbo', 'HêviéKpota', 'Malanhoui', 'Malanhoui-Kpodo', 'Ouèkè', 'Tanmè', 'Yèvié'] },
              { id: 'r7-adj-z6', nom: 'Zone Médédjonou', villages: ['Alladako', 'Alladako-Dégoèto', 'Djavi', 'Djavi-Zèbè', 'Gbangnito', 'Gbéhamey', 'Lindja-Dangbo', 'Médédjonou', 'Mèdédjonou-Gbéhadji', 'Sèmè', 'Tchakou'] }
            ]
          },
          {
            id: 'r7-adjohoun', nom: 'District Adjohoun', label: 'District Adjohoun',
            zones: [
              { id: 'r7-adjo-z1', nom: 'Zone Adjohoun', villages: ['Abato', 'Agbakon', 'Alanzounmè', 'Assrossa', 'Goutin', 'Houèkpa-Kpota', 'Kindji-Anamè', 'Lokossa', 'Wadon', 'Zoungbomè', 'Zoungodo'] },
              { id: 'r7-adjo-z2', nom: 'Zone Akpadanou', villages: ['AgbossaAdjakahoué', 'Allandohou', 'Sèkondji', 'Dékanmè', 'Fonly', 'HouédoAgué', 'Houédo-Wo', 'Houinsa', 'Kpatinsa', 'Sokpètinkon'] },
              { id: 'r7-adjo-z3', nom: 'Zone Awonou', villages: ['Abidomey', 'Assigui-Gbongodo', 'Awogoudo', 'Awonou', 'Siliko'] },
              { id: 'r7-adjo-z4', nom: 'Zone Azowlissè', villages: ['Abéokouta', 'AguéMilahin', 'Akouèhan-Tohoué', 'Gbada', 'Gbada Kpota', 'GbédogoOudanou', 'Gbékandji', 'Houèda', 'Houssa', 'Kadébou-Zounmè', 'Klogbomey', 'Kpodédji', 'Kpota', 'Saoro', 'Sissèkpa', 'Todé'] },
              { id: 'r7-adjo-z5', nom: 'Zone Dèmè', villages: ['Ahlan', 'Démè Centre', 'Fanvi', 'GIa'] },
              { id: 'r7-adjo-z6', nom: 'Zone Gangban', villages: ['Agonlin', 'Ahouandjannafon', 'Dannou', 'Dannou Ayidagbédji', 'Gangban', 'Gangban Toganhounsa', 'Gbègbessa', 'Gogbo', 'Lowé'] },
              { id: 'r7-adjo-z7', nom: 'Zone Kodè', villages: ['Gbannan', 'Gounouhoué', 'Hlankpa', 'Kakanitchoé', 'Kodé-Akpo', 'Kodé-Agué', 'Kodé-Gouké'] },
              { id: 'r7-adjo-z8', nom: 'Zone Togbota', villages: ['Togbota-Agué', 'Togbota-Oujra'] }
            ]
          },
          {
            id: 'r7-aguegues', nom: 'District Aguégués', label: 'District Aguégués',
            zones: [
              { id: 'r7-agu-z1', nom: 'Zone Avagbodji', villages: ['Akpadon', 'Be-mbè', 'Be-mbè Akpa', 'Djèkpé', 'Gbodjè', 'Goussa', 'Houinta'] },
              { id: 'r7-agu-z2', nom: 'Zone Houédomè', villages: ['Agbodjèdo', 'Aholoukomè', 'Akodji', 'Akpakomè', 'Akpoloukomè', 'Dogodo', 'Somayi', 'Zinviékomè'] },
              { id: 'r7-agu-z3', nom: 'Zone Zoungamè', villages: ['Aniviékomè', 'Djigbékomè', 'Donoukpa', 'Kindji', 'Kintokomè', 'Sohèkomè', 'Trankomè', 'Woundékomè'] }
            ]
          },
          {
            id: 'r7-akpro', nom: 'District Akpro-Missérété', label: 'District Akpro-Missérété',
            zones: [
              { id: 'r7-akp-z1', nom: 'Zone Akpro-Missérété', villages: ['Abogomè', 'Abogomè-Hlihouè', 'Akpakanmè', 'Akpro-Hanzounmè', 'Akpro-Misserété', 'Blèhouan', 'Danmè-Lokonon', 'Ganmi', 'Gbèdji', 'Kouvè', 'Kpogon', 'Tanmè'] },
              { id: 'r7-akp-z2', nom: 'Zone Gomè-Sota', villages: ['Agondozoun', 'Agondozoun Tanmè', 'Gomè-Doko', 'Gomè-Sota', 'Hounli', 'Tchoukou-Kpèvi', 'Zoundji'] },
              { id: 'r7-akp-z3', nom: 'Zone Katagon', villages: ['Amouloko', 'Anianlin', 'Gbakpo-Sèdjè', 'Houèzounmè-Daho', 'Katagon', 'Kiliti', 'Ouiya', 'Sogbé-Aligo', 'Tchian', 'Tohouikanmè', 'Tokpa-Houété', 'Vanté', 'Wayi-Sogbé'] },
              { id: 'r7-akp-z4', nom: 'Zone Vakon', villages: ['Danto', 'Danto les palmiers', 'Gouako-kotoclomè', 'Sohomey', 'Vakon-Adanhou', 'Vakon-Agatha', 'Vakon-Anago', 'Vakon-Azohouè', 'Vakon-Gbo', 'Vakon-Kpozoungo'] },
              { id: 'r7-akp-z5', nom: 'Zone Zodogbomey', villages: ['Ahouandji', 'Allagba', 'Houèzounmè-Kpèvi', 'Koudjannada', 'Kpanou-Kpadé', 'Kpolè', 'Zoungbomè'] }
            ]
          },
          {
            id: 'r7-avrankou', nom: 'District Avrankou', label: 'District Avrankou',
            zones: [
              { id: 'r7-avr-z1', nom: 'Zone Atchoukpa', villages: ['Malé', 'Malé-Houngo', 'Ouindodji', 'Tanzoun', 'Tanzoun Bliguédé', 'Tchoukou-Daho', 'Todèdji', 'Tokpa-Yonhossou', 'Vodénou', 'Zounguè'] },
              { id: 'r7-avr-z2', nom: 'Zone Avrankou', villages: ['Alawa', 'Avaligbo', 'Dangbodji', 'Gbégodo', 'Houédakomè', 'Houézè', 'Houndomè-Aligo', 'Kogbomè', 'Latchè-Houèzounmè', 'Sèdjè'] },
              { id: 'r7-avr-z3', nom: 'Zone Djomon', villages: ['Affandji-Tanmè', 'Ahovo', 'Bokousso', 'Danmè-Kpossou', 'Djomon', 'Gbétchou', 'Gbodjè', 'Houéli', 'Houngo', 'Lotin-Gbégodo', 'Lotin-Gbèdjèhouin', 'Sèdjè-Ahovo', 'Sèkanmè'] },
              { id: 'r7-avr-z4', nom: 'Zone Gbozounmè', villages: ['Agamadin', 'Agbomassè', 'Gbozounmè', 'Houngon-Djinon', 'Séligon'] },
              { id: 'r7-avr-z5', nom: 'Zone Kouty', villages: ['Affomadjè-Kada', 'Gbagla-Ganfan', 'Gbagla-Koké', 'Gbohoungbo', 'Gbagla-Ganfan Flonou', 'Kouti-Logon', 'Kouti-Karo', 'Kouti-Yénawa', 'Loko-Davè', 'Tokpo'] },
              { id: 'r7-avr-z6', nom: 'Zone Ouanho', villages: ['Gbakpo-Aclé', 'GbakpoYénou', 'Hèhoun', 'Ouanho', 'Tchakla'] },
              { id: 'r7-avr-z7', nom: 'Zone Sado', villages: ['Danmè-Tovihoudji', 'Katé-Kliko', 'Kotan', 'Sado', 'Vagnon'] }
            ]
          },
          {
            id: 'r7-bonou', nom: 'District Bonou', label: 'District Bonou',
            zones: [
              { id: 'r7-bon-z1', nom: 'Zone Affamè', villages: ['Affamè-Centre', 'Agbosso', 'Agbosso-Kota', 'Dasso', 'Sota', 'Wovimè', 'Zomaï'] },
              { id: 'r7-bon-z2', nom: 'Zone Atchonsa', villages: ['Agbomahan', 'Agonhoui', 'Agonkon', 'Atchonsa-Centre', 'Dogba', 'Dogba-Hè', 'Gboa'] },
              { id: 'r7-bon-z3', nom: 'Zone Bonou', villages: ['Agbonan', 'Atchabita', 'Ayogo', 'Azongbossa', 'Bonou-Centre', 'Lokossa', 'Ouébossou', 'Sotinkanmè', 'Tovoh'] },
              { id: 'r7-bon-z4', nom: 'Zone Damè-Wogon', villages: ['Ahouanzonmè', 'Assrossa', 'Avlankanmè', 'Damè-Wogon', 'Gnanhoui Zounmè'] },
              { id: 'r7-bon-z5', nom: 'Zone Houinviguè', villages: ['Abêokouta', 'Adido', 'Allankpon', 'Attankpè', 'Azonzounmè'] }
            ]
          },
          {
            id: 'r7-dangbo', nom: 'District Dangbo', label: 'District Dangbo',
            zones: [
              { id: 'r7-dan-z1', nom: 'Zone Dangbo', villages: ['Dangbo', 'Dangbo Honmè', 'Dogla', 'Dokomè', 'Ké', 'Monnotokpa', 'Tovè'] },
              { id: 'r7-dan-z2', nom: 'Zone Dèkin', villages: ['Affio', 'Aligbo', 'Hounhouè', 'Kodékpémè', 'Togbohounsou'] },
              { id: 'r7-dan-z3', nom: 'Zone Gbéko', villages: ['Agbanta', 'Allanwadan', 'Danko', 'Gbéko Centre', 'Gbéko Dékangbo', 'Gbéko Sioli', 'Gbèssoumè', 'Sèho Djigbé'] },
              { id: 'r7-dan-z4', nom: 'Zone Houédomey', villages: ['Adjido', 'Agbonou', 'Agondo', 'Agonguè', 'Damè', 'Dèwémè-Daho', 'Houédomey', 'Sodji', 'Wozounmey'] },
              { id: 'r7-dan-z5', nom: 'Zone Hozin', villages: ['Akpamè', 'Akpamè Vèvi', 'Djigbé', 'Djigbé Houngon', 'Hondji', 'Hozin', 'Lakè', 'Tokpa-Koudjota'] },
              { id: 'r7-dan-z6', nom: 'Zone Késsounou', villages: ['Glahounsa', 'Glahounsa Sèmè', 'Hètin-Gléhoué', 'Hètin-Sota', 'Kessounou', 'Kodonou'] },
              { id: 'r7-dan-z7', nom: 'Zone Zounguè', villages: ['Akokponawa', 'Fingninkanmè', 'Mitro', 'Yokon', 'Zounguè', 'Zounguè Saï Lagare', 'Zounta'] }
            ]
          },
          {
            id: 'r7-semekpodji', nom: 'District Sèmè-Kpodji', label: 'District Sèmè-Kpodji',
            zones: [
              { id: 'r7-sem-z1', nom: 'Zone Agblangandan', villages: ['Agbalilamè', 'Agblangandan', 'Akpokpota', 'Davatin', 'Gbakpodji', 'Kadjacomè', 'Kpakpakanmè', 'Lokokoukoumè', 'Moudokomè', 'Sèkandji', 'Sèkandji Allamandossi', 'Sèkandji Houéyogbé'] },
              { id: 'r7-sem-z2', nom: 'Zone Aholouyèmè', villages: ['Agonsa Gbo', 'Aholouyèmè', 'Djèho', 'Goho', 'Kétonou', 'Kétonou Tchinsa', 'Tom-Agonsa'] },
              { id: 'r7-sem-z3', nom: 'Zone Djèrègbè', villages: ['Awanou', 'Djèrègbé', 'Djèrègbé Houèla', 'Gbéhonmè', 'Gbokpa', 'Houinta', 'Houèkè'] },
              { id: 'r7-sem-z4', nom: 'Zone Ekpè', villages: ['Djèffa Glégbonou', 'Djèffa Houédomè', 'Djèffa Houédomè Gbago', 'Djèffa Kowenou', 'Ekpè Wéchindahomè', 'Ekpè Kanhonnou', 'Ekpè Gbédjamè', 'Ekpè-Marina', 'Ekpè-PK10', 'Ekpè-Kpécomè', 'Ekpè-Seyivè', 'Tchonvi', 'Tchonvi Agbologoun'] },
              { id: 'r7-sem-z5', nom: 'Zone Sèmè-Kpodji', villages: ['Agongo', 'Okoun-Sèmè', 'Podji-Agué', 'Podji-Agué Gbago', 'Podji-Missérété', 'Sèmè-Podji'] },
              { id: 'r7-sem-z6', nom: 'Zone Tohouè', villages: ['Ahlomè', 'Ayokpo', 'Dja', 'Glogbo', 'Glogbo Plage', 'Hovidokpo', 'Kpoguidi', 'Kraké-Daho', 'Tohouè', 'WégbégoAdiemè'] }
            ]
          }
        ]
      },
      {
        id: 'r7-plateau', nom: 'Province Plateau', label: 'Province Plateau',
        districts: [
          {
            id: 'r7-adjaoue', nom: 'District Adja-Ouèrè', label: 'District Adja-Ouèrè',
            zones: [
              { id: 'r7-adja-z1', nom: 'Zone Adja-Ouèrè', villages: ['Affacha', 'Affessèda', 'Dagbla', 'Dogbo', 'Egbé', 'Gbagbata', 'Houéli-Gaba', 'Igba', 'Itchèdè', 'Iwoyé-Oko-Igbo', 'Obèkè-Ouèrè', 'Oké-Odan', 'Oké-Odo', 'Okoffin', 'Toffo'] },
              { id: 'r7-adja-z2', nom: 'Zone Ikpinlè', villages: ['Adjégounlè', 'Attan-Ewé', 'Attan-Ouignan-Ayétèdjou', 'Fouditi', 'Igbo-Iroko', 'Igbo-Oro', 'Ikpinlè-Itaraka', 'Ikpinlè-Sèkanmè', 'Ikpinlè-Yénawa', 'Ilako-Abiala', 'Imoro', 'Ita-Bolarinwa', 'Kadjola'] },
              { id: 'r7-adja-z3', nom: 'Zone Kpoulou', villages: ['Houédamè', 'Igbo-Aïdin', 'Igbo-Akporo', 'Igbo-Iroko', 'Kpoulou', 'Kpoulou-Idi-Ekpè', 'Kpoulou-Itchougan', 'Towi', 'Trobossi'] },
              { id: 'r7-adja-z4', nom: 'Zone Massè', villages: ['Abadago', 'Adjoda', 'Ayéladjou', 'Danhimè', 'Egbè-Agbo', 'Ichougbo', 'Igbo-Ikoko', 'Ita Aholou', 'Massè', 'Massè-Adjégounlè', 'Mowobani', 'Ogouro', 'Oké-Ola', 'Oko-Djèguèdè', 'Owochandé', 'Teffi-Okéïgbala'] },
              { id: 'r7-adja-z5', nom: 'Zone Oko-Akarè', villages: ['Adjélémidé', 'Ita-Aro', 'Ita-Egbèbi', 'Ita-Egbèbi-Alakporou', 'Ita-Ogou', 'Iwinka', 'Kokorokèhoun', 'Obanigbé-Fouditi', 'Ogoukpatè', 'Oko-Akaré', 'Ologo', 'Ologo Akpakpa'] },
              { id: 'r7-adja-z6', nom: 'Zone Totonnoukon', villages: ['Adjaglo', 'Djidagba', 'Gbanou', 'Itchagba-Gbadodo', 'Itchangni', 'Logou', 'Missèbo', 'Olohoungbodjè', 'Ouignan-Gbadodo'] }
            ]

          },
          {
            id: 'r7-ifangni', nom: 'District Ifangni', label: 'District Ifangni',
            zones: [
              { id: 'r7-ifa-z1', nom: 'Zone Banigbé', villages: ['Araromi', 'Ayétèdjou', 'Baodjo', 'Ganmi', 'Gbokou', 'Gbokoutou', 'Idi-Oro', 'Ifangni-Odofin', 'Igolo', 'Iguignanhoun', 'Iko', 'Ita-Elèkpètè', 'Ita-Kpako', 'Ita-Soumba', 'Iyoko', 'Oké-Odja', 'Sori'] },
              { id: 'r7-ifa-z2', nom: 'Zone Daagbé', villages: ['Akadja', 'Akadja-Agamadin', 'Akadja-Gbodjè', 'Akadja-Goutèdo', 'Banigbé Gare', 'Banigbé Lokossa', 'Banigbé-Nagot', 'Dangban', 'Doké', 'Doké-Hanzoumè', 'Doké-Sèdjè', 'Hègo', 'Lokossa-Alihogodo', 'Loubé', 'Sèdo'] },
              { id: 'r7-ifa-z3', nom: 'Zone Ifangni', villages: ['Houmbo-Djèdje', 'Houmbo-Nagot', 'Kouyè', 'Lagbè', 'Okédjéré', 'Sobè', 'Sobè-Ayelawadjè', 'Sokou', 'SokouAlihogbogo', 'Zian'] },
              { id: 'r7-ifa-z4', nom: 'Zone Ko-Koumolou', villages: ['Kitigbo', 'Ko-Agonkessa', 'Ko-Ayidjèdo', 'Ko-Dogba', 'Ko-Gbégodo', 'Ko-Houézè', 'Ko-Koumolou', 'Ko-Ogou', 'Ko-Zoungodo'] },
              { id: 'r7-ifa-z5', nom: 'Zone Lagbé', villages: ['Adanmayi', 'Daagbé-Djèdje', 'Daagbé-Nagot', 'Loko-Koukou', 'Dan', 'Djégou-Djèdje', 'Djégou-Ayidjèdo', 'Djégou-Nagot', 'Gblogblo', 'Gblogblo Agbodjèdo'] },
              { id: 'r7-ifa-z6', nom: 'Zone Tchaada', villages: ['Agbodjèdo', 'Dessah', 'Kétou Gbécon', 'Kétoukpè', 'Ko-Anagodo', 'Mongba', 'Tamondo', 'Tchaada Centre'] }
            ]
          },
          {
            id: 'r7-ketou', nom: 'District Kétou', label: 'District Kétou',
            zones: [
              { id: 'r7-ket-z1', nom: 'Zone Adakplamé', villages: ['Adakplamè', 'Agonlin-Kpahou', 'Aguigadji', 'Dogo', 'Edènou', 'Ewè', 'Gbaka-Nanzè', 'Kinwo', 'Kozounvi', 'Ohizihan'] },
              { id: 'r7-ket-z2', nom: 'Zone Idigny', villages: ['Akpakamè', 'Alagbé-Illikimoun', 'Awaya', 'Ayékotonian', 'Effèoutè', 'Emèda-Igboïloukan', 'Idigny', 'Idjédjé', 'Igbo-Igannan', 'Illadji', 'Illara-Kanga', 'Illèchin', 'Illikimoun', 'Illikimoun-Kolly', 'Issèlou', 'Iwéssoun', 'Iwoyé-Bénin', 'Obatèdo', 'Oguélété'] },
              { id: 'r7-ket-z3', nom: 'Zone Kpankou', villages: ['Assèna', 'Atchoubi', 'Awaï', 'Ayélawadjè', 'Dagbandji', 'Idadjè', 'Idéna', 'Idjabo', 'Idoufin', 'Igui-Olou', 'Inansè', 'Iradigban', 'Massafè', 'Obafèmi', 'Odi-Aro', 'Oguidigbo', 'Oké-Ola', 'Olorounshogo', 'Ossokodjo'] },
              { id: 'r7-ket-z4', nom: 'Zone Kétou', villages: ['Adjozounmè', 'Agozounmè', 'Aguidi', 'Akpambaou', 'Alakouta', 'Ayékou', 'Ayétèdjou', 'Gangnigon', 'Gbègon', 'Kajola', 'Kpankou', 'Mowodani', 'Odokoto', 'Sodji', 'Vedji', 'Woroko', 'Zounguè-Igboola', 'Zounkpè-Etigbo'] },
              { id: 'r7-ket-z5', nom: 'Zone Odometa', villages: ['Atanka', 'Atan-Ochoukpa', 'Bolorounfè', "Igbo'Edè", 'Kêwi', 'Odomèta', 'Oloka'] },
              { id: 'r7-ket-z6', nom: 'Zone Okpometa', villages: ['Idjou', 'Ikoko', 'Imonlè-Ayo', 'Ofia', 'Okpomèta', 'Omou'] }
            ]
          },
          {
            id: 'r7-pobe', nom: 'District Pobè', label: 'District Pobè',
            zones: [
              { id: 'r7-pob-z1', nom: 'Zone Ahoyéyé', villages: ['Ahoyèyè', 'Akpaman', 'Banigbé', 'Idi-Oro', 'Igbidi', 'Issalé-Ibèrè', 'Ita-Adélèyè', 'Oké-Ita'] },
              { id: 'r7-pob-z2', nom: 'Zone Igana', villages: ['Adjégounlè', 'Adjissou', 'Akouho', 'Ayérè-Agbarou', 'Ayétèdjou', 'Idogan', 'Igboïché', 'Illoussa-Ossomou', 'Issalè-Affin', 'Issalè-Affin Douane', 'Ita-Atinga', 'Itchéko', 'Mamagué', 'Oké-Ata', 'Oké-Ola', 'Pobè-Nord', 'Talala'] },
              { id: 'r7-pob-z3', nom: 'Zone Issaba', villages: ['Agbelè', 'Akpaté', 'Eguélou', 'Igana', 'Igbo-Assogba', 'Ihoro', 'Illèmon', 'Ogouba'] },
              { id: 'r7-pob-z4', nom: 'Zone Pobè', villages: ['Abba', 'Atchaga', 'Gbanago', 'Igbo-Ewé', 'Illèkpa', 'Illoulofin', 'Issaba', 'Itchagba', 'Itchakpo', 'Itchédé', 'Itchoché', 'Iwoyé', 'Kadjola', 'Ketty', 'Onigbolo', 'Ouignan-Ilé'] },
              { id: 'r7-pob-z5', nom: 'Zone Towé', villages: ['Chaffou', 'Ibaté', 'Iga', 'Igbo-Edè', 'Igbokofin-Eguélou', 'Igbo-Ocho', 'Lafenwa', 'Otèkotan', 'Towé'] }
            ]
          },
          {
            id: 'r7-sakete', nom: 'District Sakété', label: 'District Sakété',
            zones: [
              { id: 'r7-sak-z1', nom: 'Zone Aguidi', villages: ['Agada-Hounmè', 'Akpéchi', 'Assa-Gamè', 'Assa-Idioché', 'Barigbo-Owodé', 'Ibadja Sodji', 'Idjiboro', 'Igbo Egan', 'Ikpédjilé', 'Illako Idioro', 'Illoro Aguidi', 'Illougou-Kossomi', 'Ita Alabè', 'Ita-Ayinla', 'Kobèdjo', 'Makpa', 'Modogan'] },
              { id: 'r7-sak-z2', nom: 'Zone Ita-Djèbou', villages: ['Adjégounlè', 'Araromi Ita-Akadi', 'Attan Okouta-Kadjola', 'Attan-Onibédji', 'Ayétoro Oké Awo', 'Igba', 'Igbo-Assan', 'Igbo-Abikou', 'Igbola', 'Illako Faadji-Ita Akpinty', 'Iwéré', 'Makpohou'] },
              { id: 'r7-sak-z3', nom: 'Zone Sakété I', villages: ['Araromi', 'Aribidessi', 'Attêwo Lara', 'Dagbao', 'Dégoun', 'Djoko', 'Gbokoudaï', 'Igbo-Eyê', 'Ita Oro-Irédé', 'Kadjola', 'Kologbo Mèkè', 'Kossi', 'Moro', 'Odanyogoun', 'Odella', 'Sodji', 'Suru Léré'] },
              { id: 'r7-sak-z4', nom: 'Zone Sakété II', villages: ['Agonsa', 'Dèguè', 'Gbozounmon', 'Hounmè', 'Igbo-Akpa', 'Issalè Eko', 'Ita Gbokou', 'Odanrégoun', 'Wai', 'Yogou Tohou', 'Zimon'] },
              { id: 'r7-sak-z5', nom: 'Zone Takon', villages: ['Adjohoun-Rollé', 'Adjohoun-Kollédjèdjè', 'Akadja', 'Ayidjèdo', 'Ayita', 'Dra', 'Gbagla Nounagnon', 'Gbougbouta', 'Houègbo', 'Ikêmon', 'Oké', 'Takon Centre'] },
              { id: 'r7-sak-z6', nom: 'Zone Yoko', villages: ['Adanmayi', 'Araromi', 'Gbagla-Yovogbédji', 'Illasso Nagot', 'Illasso Saharo', 'Okéïgbo', 'Saharo Djèdjè', 'Saharo Nagot', 'Sanrin-Kpinlè', 'Tota', 'Yoko Centre'] }
            ]
          }
        ]
      }
    ]
  }

];

// ── HELPERS D'ACCÈS AUX DONNÉES ──────────────────────────────

/**
 * Retourne la liste de toutes les régions (pour le 1er select)
 */
function geoGetRegions() {
  return GEO_ECC.map(r => ({ id: r.id, nom: r.nom, label: r.label }));
}

/**
 * Retourne les provinces d'une région
 * @param {string} regionId
 */
function geoGetProvinces(regionId) {
  const region = GEO_ECC.find(r => r.id === regionId);
  if (!region) return [];
  return region.provinces.map(p => ({ id: p.id, nom: p.nom, label: p.label }));
}

/**
 * Retourne les districts d'une province
 * @param {string} regionId
 * @param {string} provinceId
 */
function geoGetDistricts(regionId, provinceId) {
  const region = GEO_ECC.find(r => r.id === regionId);
  if (!region) return [];
  const province = region.provinces.find(p => p.id === provinceId);
  if (!province) return [];
  return province.districts.map(d => ({ id: d.id, nom: d.nom, label: d.label }));
}

/**
 * Retourne les zones d'un district
 * @param {string} regionId
 * @param {string} provinceId
 * @param {string} districtId
 */
function geoGetZones(regionId, provinceId, districtId) {
  const region = GEO_ECC.find(r => r.id === regionId);
  if (!region) return [];
  const province = region.provinces.find(p => p.id === provinceId);
  if (!province) return [];
  const district = province.districts.find(d => d.id === districtId);
  if (!district) return [];
  return district.zones.map(z => ({ id: z.id, nom: z.nom }));
}

/**
 * Retourne les villages/quartiers d'une zone
 * @param {string} regionId
 * @param {string} provinceId
 * @param {string} districtId
 * @param {string} zoneId
 */
function geoGetVillages(regionId, provinceId, districtId, zoneId) {
  const region = GEO_ECC.find(r => r.id === regionId);
  if (!region) return [];
  const province = region.provinces.find(p => p.id === provinceId);
  if (!province) return [];
  const district = province.districts.find(d => d.id === districtId);
  if (!district) return [];
  const zone = district.zones.find(z => z.id === zoneId);
  if (!zone) return [];
  return zone.villages || [];
}

/**
 * Initialise une cascade complète 6 niveaux sur des éléments select
 * Paramètres: objet avec les IDs des selects pour chaque niveau
 * {regionSel, provinceSel, districtSel, zoneSel, villageSel}
 */
function geoInitCascade({ regionSel, provinceSel, districtSel, zoneSel, villageSel }) {
  const R = document.getElementById(regionSel);
  const P = document.getElementById(provinceSel);
  const D = document.getElementById(districtSel);
  const Z = document.getElementById(zoneSel);
  const V = villageSel ? document.getElementById(villageSel) : null;

  if (!R || !P || !D || !Z) return;

  // Remplir les régions
  R.innerHTML = '<option value="">— Sélectionner une région —</option>';
  geoGetRegions().forEach(r => {
    R.innerHTML += `<option value="${r.id}">${r.nom}</option>`;
  });

  // Fonctions de reset
  function resetFrom(level) {
    if (level <= 1) { P.innerHTML = '<option value="">— Province —</option>'; P.disabled = true; }
    if (level <= 2) { D.innerHTML = '<option value="">— District —</option>'; D.disabled = true; }
    if (level <= 3) { Z.innerHTML = '<option value="">— Zone —</option>'; Z.disabled = true; }
    if (level <= 4 && V) { V.innerHTML = '<option value="">— Quartier/Village —</option>'; V.disabled = true; }
  }

  // Init disabled
  P.disabled = true; D.disabled = true; Z.disabled = true;
  if (V) V.disabled = true;

  // Région → Province
  R.addEventListener('change', () => {
    resetFrom(1);
    if (!R.value) return;
    const provinces = geoGetProvinces(R.value);
    P.innerHTML = '<option value="">— Sélectionner une province —</option>';
    provinces.forEach(p => { P.innerHTML += `<option value="${p.id}">${p.nom}</option>`; });
    P.disabled = false;
  });

  // Province → District
  P.addEventListener('change', () => {
    resetFrom(2);
    if (!P.value) return;
    const districts = geoGetDistricts(R.value, P.value);
    D.innerHTML = '<option value="">— Sélectionner un district —</option>';
    districts.forEach(d => { D.innerHTML += `<option value="${d.id}">${d.nom}</option>`; });
    D.disabled = false;
  });

  // District → Zone
  D.addEventListener('change', () => {
    resetFrom(3);
    if (!D.value) return;
    const zones = geoGetZones(R.value, P.value, D.value);
    Z.innerHTML = '<option value="">— Sélectionner une zone —</option>';
    zones.forEach(z => { Z.innerHTML += `<option value="${z.id}">${z.nom}</option>`; });
    Z.disabled = false;
  });

  // Zone → Village
  if (V) {
    Z.addEventListener('change', () => {
      resetFrom(4);
      if (!Z.value) return;
      const villages = geoGetVillages(R.value, P.value, D.value, Z.value);
      V.innerHTML = '<option value="">— Sélectionner un quartier/village —</option>';
      villages.forEach(v => { V.innerHTML += `<option value="${v}">${v}</option>`; });
      V.disabled = false;
    });
  }
}

/**
 * Remplit un cascade depuis des valeurs sauvegardées (mode édition)
 */
async function geoRestoreCascade({ regionSel, provinceSel, districtSel, zoneSel, villageSel },
  { regionId, provinceId, districtId, zoneId, village }) {
  const R = document.getElementById(regionSel);
  const P = document.getElementById(provinceSel);
  const D = document.getElementById(districtSel);
  const Z = document.getElementById(zoneSel);
  const V = villageSel ? document.getElementById(villageSel) : null;
  if (!R) return;

  if (regionId) {
    R.value = regionId;
    R.dispatchEvent(new Event('change'));
    await new Promise(r => setTimeout(r, 30));
  }
  if (provinceId && P) {
    P.value = provinceId;
    P.dispatchEvent(new Event('change'));
    await new Promise(r => setTimeout(r, 30));
  }
  if (districtId && D) {
    D.value = districtId;
    D.dispatchEvent(new Event('change'));
    await new Promise(r => setTimeout(r, 30));
  }
  if (zoneId && Z) {
    Z.value = zoneId;
    if (V) Z.dispatchEvent(new Event('change'));
    await new Promise(r => setTimeout(r, 30));
  }
  if (village && V) {
    V.value = village;
  }
}

/**
 * Collecte les valeurs texte des selects geo pour stockage
 */
function geoCollectValues({ regionSel, provinceSel, districtSel, zoneSel, villageSel }) {
  const R = document.getElementById(regionSel);
  const P = document.getElementById(provinceSel);
  const D = document.getElementById(districtSel);
  const Z = document.getElementById(zoneSel);
  const V = villageSel ? document.getElementById(villageSel) : null;

  const regionId = R?.value || '';
  const region = GEO_ECC.find(r => r.id === regionId);
  const provinceId = P?.value || '';
  const province = region?.provinces?.find(p => p.id === provinceId);
  const districtId = D?.value || '';
  const district = province?.districts?.find(d => d.id === districtId);
  const zoneId = Z?.value || '';
  const zone = district?.zones?.find(z => z.id === zoneId);

  return {
    region_id: regionId,
    region_nom: region?.nom || '',
    province_id: provinceId,
    province: province?.nom || '',
    district_id: districtId,
    district: district?.nom || '',
    zone_id: zoneId,
    zone: zone?.nom || '',
    quartier: V?.value || ''
  };
}

// ── GÉNÉRATION DU MATRICULE ────────────────────────────────
/**
 * Génère le matricule au format PAYS-PROVINCE-DISTRICT(ZONE)-N*
 * Ex: BJ-LIT-COT1-N* (BJ=pays, LIT=province Littoral, COT=Cotonou, 1=1er arr)
 */
function geoGenerateMatricule(paysCode, provinceId, districtId, zoneId, numero) {
  // Codes province (3 lettres)
  const PROV_CODES = {
    'r1-oueme': 'OUM', 'r1-sp': 'SPS',
    'r2-alibori': 'ALI', 'r2-borgou': 'BOR',
    'r3-atacora': 'ATC', 'r3-donga': 'DON',
    'r4-atlantique': 'ATL', 'r4-littoral': 'LIT',
    'r5-zou': 'ZOU', 'r5-collines': 'COL',
    'r6-couffo': 'COU', 'r6-mono': 'MON',
    'r7-oueme': 'OUE', 'r7-plateau': 'PLT'
  };

  // Code district (3 lettres)
  function districtCode(dId) {
    const parts = dId.split('-');
    const name = parts[parts.length - 1];
    return name.substring(0, 3).toUpperCase();
  }

  // Code zone = numéro d'arrondissement ou identifiant court
  function zoneCode(zId) {
    const match = zId.match(/z(\d+)$/);
    return match ? match[1] : '1';
  }

  const pays = (paysCode || 'BJ').toUpperCase();
  const prov = PROV_CODES[provinceId] || 'PRV';
  const dist = districtCode(districtId || '');
  const zone = zoneCode(zoneId || '');
  const num = numero ? String(numero).padStart(3, '0') : '001';

  return `${pays}-${prov}-${dist}${zone}-${num}`;
}

// Expose globals
window.GEO_ECC = GEO_ECC;
window.geoGetRegions = geoGetRegions;
window.geoGetProvinces = geoGetProvinces;
window.geoGetDistricts = geoGetDistricts;
window.geoGetZones = geoGetZones;
window.geoGetVillages = geoGetVillages;
window.geoInitCascade = geoInitCascade;
window.geoRestoreCascade = geoRestoreCascade;
window.geoCollectValues = geoCollectValues;
window.geoGenerateMatricule = geoGenerateMatricule;
