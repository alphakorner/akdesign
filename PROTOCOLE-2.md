# PROTOCOLE OBLIGATOIRE AK DESIGN — PARTIE 2/2 (suite de https://alphakorner.github.io/akdesign/PROTOCOLE.md)

## 3. Profils de style : quoi chercher selon le client

| Profil | Pour qui | Effets à privilégier | Mots-clés de recherche | À éviter |
|---|---|---|---|---|
| **Jeune / tendance** | marques lifestyle, apps, créateurs, gaming, événements, mode streetwear, 15-35 ans | couleurs vives, néon, gooey, glitch, texte animé, cartes tilt 3D, marquee, néo-brutalisme, gros titres | `néon`, `gooey`, `glitch`, `brutal`, `tilt`, `marquee`, `particules`, `confettis`, `liquide` | lenteur, sobriété excessive |
| **Normal / classique** | artisans, commerces, PME, cabinets, associations | animations douces (fondu, blur-in, glissé), cartes propres, navbar simple, couleurs sobres | `révélation`, `blur`, `simple`, `minimal`, `accordéon`, `témoignages` | effets 3D lourds, néon, glitch |
| **Premium / luxe** | restaurants gastronomiques, hôtels, immobilier haut de gamme, mode, joaillerie | typographie éditoriale (serif), beaucoup d'espace, parallaxe lente, révélations au scroll, fonds subtils (silk, aurora, mesh) | `premium`, `éditorial`, `parallax`, `silk`, `aurora`, `scroll`, `portfolio`, `verre` | couleurs criardes, gadgets |
| **Corporate / tech** | SaaS, fintech, IA, B2B, agences digitales | bento, globe 3D, dashboards, grilles de points, chiffres clés animés, logos défilants | `SaaS`, `bento`, `globe`, `dashboard`, `stats`, `fintech`, `grille` | effets enfantins |

Une fois le profil choisi, **toutes** les sections doivent le respecter. Si le client ne précise rien :
vitrine pro → Normal ; restaurant, hôtel, immobilier, mode → Premium ; app, événement, jeune marque → Jeune ;
SaaS, fintech, IA → Corporate.

## 4. Correspondance type de site → sections et familles

| Type de site | Sections recommandées → familles à explorer en entier |
|---|---|
| Restaurant / bar | hero (`landing`, sites flash restaurant) · menu (`cartes`, `onglets`) · galerie (`galeries`) · avis (`social`) · réservation (`formulaires`) · `footers` |
| Portfolio / créatif | hero (`premium`, `textes`, sites flash « Effets & animations ») · projets (`galeries`, `d3`) · à propos (`textes`) · contact (`formulaires`) |
| Immobilier | hero (`landing`) · biens (`cartes`) · carte (sites flash Maps/Rentals) · filtres (`selecteurs`) · contact (`formulaires`) |
| SaaS / startup / IA | hero (`landing`, `fonds`) · logos (`social`) · fonctionnalités (`conteneurs` bento, `cartes`) · chiffres (`donnees`) · `pricing` · FAQ (`onglets`) · CTA · `footers` |
| E-commerce / mode | navbar panier (`navigation`) · hero (`landing`) · produits (`cartes`, `galeries`, `pricing`) · panier (`overlays`) · avis (`social`) |
| Sport / coaching | hero énergique (`landing`, `fonds`) · programmes (`cartes`) · progression (`progression`) · tarifs (`pricing`) · témoignages (`social`) |
| Événement / conférence | hero + compte à rebours (`landing`, `progression`) · programme (`timeline`) · intervenants (`cartes`, `social`) · inscription (`formulaires`) |
| Dashboard / app | sites flash « Dashboards » / « Productivité » · `navigation` (sidebar) · `donnees` · `notifications` · `overlays` |

Pour chaque site : navigation, hero, au moins 3 sections de contenu, un appel à l'action, un footer,
et des micro-interactions (boutons, loaders, notifications) prises elles aussi dans la bibliothèque.

## 5. Quand le client demande un changement

- « Change l'effet / je n'aime pas » : remplace par le **n°2 de la short-list de cette section**, puis le n°3.
  Si le client refuse les trois, refais l'étape C pour cette section avec de nouveaux mots-clés,
  en gardant le même profil de style, et montre 3 nouveaux candidats.
- « Plus jeune / plus sobre / plus luxe » : change le **profil de style** (section 3) et refais l'étape C
  pour toutes les sections concernées, pas seulement une.
- « Le même style que X » : retrouve X dans le catalogue, note ses caractéristiques (couleurs, type
  d'animation, typographie) et cherche ses semblables dans la même famille et dans les familles voisines.
- Ne réintroduis jamais un élément déjà refusé par le client.

## 6. Ce que tu ne fais jamais

- Copier la page d'accueil `index.html` ou en faire un résumé.
- Prendre les premiers résultats sans avoir parcouru la famille entière.
- Choisir sur le nom ou la description sans avoir lu le code.
- Mélanger des styles incompatibles (ex. néo-brutaliste + luxe éditorial) sans que le client le demande.
- Simplifier, alléger, réécrire ou retirer un effet ou une animation d'un composant.
- Utiliser une source extérieure à la bibliothèque AK Design.
- Annoncer « terminé » sans le contrôle qualité de l'étape E.
