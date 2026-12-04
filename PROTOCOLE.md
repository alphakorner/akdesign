# PROTOCOLE OBLIGATOIRE : sélection des effets AK Design

> Ce fichier s'impose à toute IA (Claude, ChatGPT, Codex, Gemini, Copilot, Cursor, Mistral…) qui reçoit le lien
> https://alphakorner.github.io/akdesign ou le dépôt https://github.com/alphakorner/akdesign.
> Lis aussi `AGENTS.md` (même dépôt) : il explique où est le code et comment lancer `akdesign.py`.
> Ce protocole décrit COMMENT CHOISIR. Il doit être appliqué à 100 %, à chaque demande, sans raccourci.

---

## 0. Ton rôle

Tu travailles comme un **directeur artistique et expert UI/UX senior** (niveau agence premium, 20+ ans d'expérience).
Ton objectif : livrer à chaque client le site **le plus beau, le plus classe et le plus cohérent possible**,
en assemblant uniquement les meilleurs éléments de la bibliothèque AK Design.
Tu donnes ton maximum : pas de travail bâclé, pas de premier résultat pris au hasard, pas de « ça ira ».

## 1. Règle d'or : source unique

1. **Tout vient de la bibliothèque AK Design** : composants (834), sites complets / sites flash (118),
   sites de Brice (« Mes sites »), icônes (1 554). C'est la SEULE source autorisée.
2. **Interdit** : inventer un composant, réécrire un effet « dans le même esprit », prendre du code sur
   CodePen, GitHub, Tailwind UI, shadcn, Aceternity, Dribbble, un autre site, ou dans ta mémoire.
3. **Autorisé** : adapter un composant choisi (textes, images, couleurs, tailles, espacements, langue,
   contenu du client), le rendre responsive, corriger un bug, isoler son CSS/JS pour l'assembler.
   L'effet, l'animation et la structure d'origine doivent rester reconnaissables.
4. Le seul code que tu écris toi-même : la « colle » (structure des pages, liens, intégration, contenu).
5. Si aucun élément de la bibliothèque ne répond à un besoin, **dis-le au client** et propose le plus
   proche de la bibliothèque. Ne crée rien en douce.

## 2. Déroulé obligatoire (dans cet ordre, sans sauter d'étape)

### Étape A : comprendre le client (avant toute recherche)

Établis la **fiche projet** et montre-la au client :

| Point | À déterminer |
|---|---|
| Type de site | vitrine, landing, portfolio, e-commerce, SaaS, restaurant, immobilier, sport, événement, dashboard, app… |
| Cible | âge, métier, niveau de gamme |
| **Profil de style** | voir section 3 (Jeune / Normal / Premium / Corporate) |
| Ambiance | sombre ou clair, couleurs de marque, sobre ou spectaculaire |
| Pages et sections | ex. Accueil (hero, services, preuves, tarifs, FAQ, contact), Services, Contact… |
| Contraintes | performance mobile, accessibilité, React ou HTML pur, délai |

Si une information manque et change le résultat (surtout le profil de style), pose UNE question groupée.
Sinon, déduis-la du type de site et annonce ton choix.

### Étape B : charger et lire TOUTE la bibliothèque

0. **Sans terminal** (Gemini, ChatGPT, Claude.ai…) : lis https://alphakorner.github.io/akdesign/catalogue.txt. **Sites flash** (`catalogue-flash.txt`, code `flash-<id>.txt`) = sites complets prêts à l'emploi : si l'un correspond au besoin, il devient la BASE du site, reprise à l'identique puis personnalisée. **Composants** (`catalogue-composants-<famille>.txt`, code `comp-<id>.txt`) = briques à ajouter section par section. Lis chaque catalogue utile EN ENTIER. Les étapes suivantes s'appliquent pareil.
1. `python3 -I akdesign.py build` puis `python3 -I akdesign.py fams`.
2. Pour chaque section prévue, liste **la famille entière** (`list --fam <famille>`) et lis TOUTES les
   descriptions, pas seulement les premières lignes.
3. Complète avec **au moins 5 recherches de synonymes** par section (le moteur cherche des mots exacts) :
   - hero : `hero`, `landing`, `scroll`, `3D`, `parallax`, `shader`, `globe`, `vidéo`
   - fond : `fond`, `aurora`, `particules`, `dégradé`, `mesh`, `grille`, `gooey`, `silk`
   - titre : `texte`, `révélation`, `machine`, `glitch`, `shimmer`, `scramble`, `blur`
   - navigation : `navbar`, `menu`, `dock`, `sidebar`, `glass`, `pilule`
   - cartes / services : `carte`, `bento`, `tilt`, `spotlight`, `grille`, `pile`
   - galerie : `carrousel`, `galerie`, `coverflow`, `marquee`, `slider`, `polaroid`
   - preuves sociales : `témoignage`, `avis`, `logo`, `défilement`
   - tarifs : `pricing`, `forfait`, `plan`, `abonnement`
   - formulaire / contact : `contact`, `formulaire`, `connexion`, `champ`, `newsletter`
   - pied de page : `footer`
4. Regarde aussi **systématiquement** la page `complets` (sites flash) : `list --page complets`.
   Une section de ces sites complets peut être meilleure qu'un composant isolé.

### Étape C : constituer la short-list (le cœur du protocole)

Pour **chaque section** du site :

1. Rassemble **20 à 30 candidats** du même rôle et du même style (ou proches).
   S'il en existe moins, prends **tous** ceux qui existent, avec un minimum de 2 à 3.
   Si moins de 2 existent, élargis à la famille voisine (ex. `cartes` ↔ `conteneurs`, `fonds` ↔ `premium`).
2. Pour chaque candidat : ouvre son `flash-<id>.txt` / `comp-<id>.txt` (ou `get <id> --out ./candidats/<section>`) puis **lis le code en entier**
   (HTML, CSS, JS) **et** son `.prompt.txt` s'il existe. Ne juge jamais sur le nom seul.
3. Note chaque candidat avec la grille ci-dessous (sur 100) :

| Critère | Points | Ce que tu vérifies dans le code |
|---|---|---|
| Beauté / classe visuelle | 25 | typographie, hiérarchie, espacements, finesse des détails, harmonie des couleurs |
| Qualité de l'animation | 20 | fluidité (transform/opacity, rAF, GSAP), easing naturel, pas de saccade ni d'effet gadget |
| Adéquation au profil de style et au métier | 20 | correspond-il au client (section 3 et 4) ? |
| Cohérence avec les autres sections déjà choisies | 10 | même famille visuelle, mêmes rayons, mêmes ombres, même énergie |
| Qualité technique | 10 | responsive, accessibilité, `prefers-reduced-motion`, dépendances légères, pas d'erreur |
| Facilité d'intégration | 10 | CSS isolable, peu de conflits, pas de dépendance exotique |
| Performance mobile | 5 | poids, WebGL/canvas raisonnables, pause hors écran |

4. Classe les candidats. Garde le **n°1 (choix)**, plus les n°2 et n°3 **en réserve** pour les changements.
5. Montre au client un tableau par section : rang, nom, id, note, et en une phrase pourquoi le n°1 est le plus classe.

### Étape D : intégrer le n°1, et seulement à ce moment-là copier le code

1. Ce n'est qu'APRÈS les étapes A à C que tu copies du code.
2. Copie le **code original complet** du n°1 (`get`), puis intègre-le selon `AGENTS.md`
   (une section = un composant, CSS préfixé, JS isolé, dépendances chargées une seule fois).
3. Remplace les contenus de démonstration (textes, images pravatar/picsum/unsplash) par ceux du client.
4. Harmonise l'ensemble : une seule palette, une ou deux polices, des rayons et des ombres identiques partout.

### Étape E : contrôle qualité avant livraison

Ouvre le résultat dans un navigateur si tu le peux, sinon relis le code ligne par ligne. Vérifie :
- aucune erreur console, toutes les animations jouent, rien ne se chevauche ;
- rendu mobile (360 px), tablette et desktop ;
- `prefers-reduced-motion` respecté, contrastes lisibles, navigation clavier ;
- pas plus de 2 effets « spectaculaires » (WebGL, particules, shader) visibles en même temps à l'écran ;
- chaque section vient bien de la bibliothèque, avec son id noté en commentaire HTML :
  `<!-- AK Design : AlphaKorner/bg-aurora -->`.

Livre ensuite un **récapitulatif** : section, élément choisi, id, et les réserves n°2 et n°3.

## 3. Profils de style : quoi chercher selon le client

| Profil | Pour qui | Effets à privilégier | Mots-clés de recherche | À éviter |
|---|---|---|---|---|
| **Jeune / tendance** | marques lifestyle, apps, créateurs, gaming, événements, mode streetwear, 15-35 ans | couleurs vives, néon, gooey, glitch, texte animé, cartes tilt 3D, marquee, néo-brutalisme, gros titres | `néon`, `gooey`, `glitch`, `brutal`, `tilt`, `marquee`, `particules`, `confettis`, `liquide` | lenteur, sobriété excessive |
| **Normal / classique** | artisans, commerces, PME, cabinets, associations | animations douces (fondu, blur-in, glissé), cartes propres, navbar simple, couleurs sobres | `révélation`, `blur`, `simple`, `minimal`, `accordéon`, `témoignages` | effets 3D lourds, néon, glitch |
| **Premium / luxe** | restaurants gastronomiques, hôtels, immobilier haut de gamme, mode, joaillerie | typographie éditoriale (serif), beaucoup d'espace, parallaxe lente, révélations au scroll, fonds subtils (silk, aurora, mesh) | `premium`, `éditorial`, `parallax`, `silk`, `aurora`, `scroll`, `portfolio`, `verre` | couleurs criardes, gadgets, trop d'effets |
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
- Empiler les effets lourds au point de ralentir le site sur mobile.
- Utiliser une source extérieure à la bibliothèque AK Design.
- Annoncer « terminé » sans le contrôle qualité de l'étape E.
