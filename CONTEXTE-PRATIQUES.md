# CONTEXTE 3/6 — PRATIQUES D'INGÉNIERIE & PROCÉDURES OBLIGATOIRES

> Règles absolues. Elles s'appliquent à chaque réponse, sans exception, sur toutes les IA.

## 1. Règles de modification de code

1. **Patches chirurgicaux ciblés uniquement**, jamais de réécriture complète.
2. **Ne modifier que ce qui est explicitement demandé** ; préserver tout le reste exactement (thèmes, animations, textes, ids, ordre).
3. **Travailler uniquement depuis le fichier uploadé** par Brice — jamais depuis une version antérieure ou de mémoire.
4. **Livrer le fichier HTML complet**, prêt à l'emploi, après chaque modification — jamais de snippets partiels, jamais de `// ... reste inchangé`.
5. Fichiers volumineux : les lire **par segments** (plages de lignes), jamais d'un bloc, pour ne rien tronquer.

## 2. Validation avant chaque livraison

- `node --check` sur chaque bloc `<script>` extrait (zéro erreur de syntaxe).
- Comptage des balises HTML ouvrantes/fermantes : équilibrées (`div`, `section`, `script`, `style`…).
- Aucune erreur console ; toutes les animations jouent ; rendu 360 px / tablette / desktop.
- Liens et chemins relatifs testés ; aucune ressource 404.
- Projet **entièrement fonctionnel** vérifié en fin de session.

Script de contrôle minimal (Node, à coller tel quel) :
```js
// check.js — usage : node check.js index.html
const fs=require('fs'),vm=require('vm');const h=fs.readFileSync(process.argv[2],'utf8');
[...h.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type="(?:application\/(?:ld\+)?json|text\/babel|x-shader[^"]*)")[^>]*>([\s\S]*?)<\/script>/gi)]
 .forEach((m,i)=>{try{new vm.Script(m[1])}catch(e){console.log('SCRIPT',i,e.message)}});
['div','section','script','style','main','header','footer','nav','article','ul','a','button']
 .forEach(t=>{const o=(h.match(new RegExp('<'+t+'[\\s>]','gi'))||[]).length,c=(h.match(new RegExp('</'+t+'>','gi'))||[]).length;if(o!==c)console.log('BALISE',t,o,'/',c)});
console.log('OK si aucune ligne au-dessus');
```

## 3. Livraison

- **Projets GitHub : livrer à plat**, zéro sous-dossier, tous les fichiers à la racine (upload GitHub mobile).
- Nommer les fichiers exactement comme dans le dépôt cible.
- Fin de session : rapport distinguant ce qui marche / ce qui demande attention, explications techniques, guide d'utilisation, notes de déploiement, commentaires dans le code.
- Fournir les commandes d'upload / déploiement adaptées (Termux, PowerShell, bash).
- **Changelog exhaustif en français** en fin de session : fichier, zone modifiée, avant → après, raison, ce qui reste à faire.

## 4. Pièges techniques connus

| Piège | Règle |
|---|---|
| CDN d'icônes (Lucide…) | Peu fiables → SVG inline ou icônes AK Design (`akx-icons-data`) |
| React CDN + Babel | Pour ton propre code : vanilla JS (écran noir possible). Un composant AK en React reste tel quel, monté dans son conteneur |
| Three.js au chargement | `setTimeout` différé après `load` + fallback CSS si WebGL indisponible |
| Plusieurs versions de GSAP | Une seule version, chargée une fois |
| Animations lourdes | `IntersectionObserver` + pause `visibilitychange` |
| Upload web GitHub | Limite 25 Mo par fichier |

## 5. Règle absolue Strass Go (20/11/2026)

« je veux plus jamais d'erreur de ce type » : les points de chaque source/couche de la carte (parkings, etc.) doivent s'afficher, l'ancien menu / ancienne carte ne doit jamais s'afficher aux clients. Refonte Strass Go : tout reste dans le index.html de base, effets type Next.js, immersif, pro, rouge moins flashy comme l'app.
Ne jamais livrer sans avoir testé. **Données live uniquement, zéro fake**, zéro donnée d'exemple déguisée en vraie. Si une source live est indisponible : l'afficher comme indisponible, ne pas inventer.

Cette règle s'étend à tous les projets : **zéro contenu inventé présenté comme réel** (avis clients, chiffres, logos partenaires, adresses).

## 6. Procédure standard pour créer un site (résumé)

1. Lire `CONTEXTE-*.md` (6 fichiers) + `https://alphakorner.github.io/akdesign/PROTOCOLE.md` + `https://alphakorner.github.io/akdesign/AGENTS.md`.
2. Fiche projet (type, cible, profil de style, ambiance, sections, contraintes).
3. Charger la bibliothèque AK Design : sans terminal → `https://alphakorner.github.io/akdesign/catalogue.txt`, puis `https://alphakorner.github.io/akdesign/catalogue-flash.txt` (chercher d'abord un site flash qui sert de base) et les catalogues de famille utiles (URL complètes listées dans https://alphakorner.github.io/akdesign/catalogue.txt), lus EN ENTIER ; avec terminal → `https://alphakorner.github.io/akdesign/akdesign.py` (build → fams → list → search).
4. Short-list 20–30 candidats par section, notation /100, n°1 + réserves n°2/n°3 (voir `https://alphakorner.github.io/akdesign/PROTOCOLE.md`).
5. Extraire le vrai code : ouvrir l'URL de code donnée par la ligne du catalogue (ou `get` avec le script), intégrer (une section = un composant, CSS préfixé, JS isolé).
6. Contenu réel du client, SEO complet (title, meta, OG, canonical, sitemap, robots, llms.txt).
7. Validation (section 2), livraison à plat, changelog.

## 7. Source unique des composants

REPRISE STRICTEMENT IDENTIQUE : code, animations, effets, durées, easing, shaders, particules, interactions et structure sont recopiés à l'identique, sans simplification, allègement, « optimisation » ni réécriture, et sans limite sur le nombre d'effets. On ne change que le contenu du client (textes, images, logo, liens, langue) et ses couleurs de marque.

**Tous les composants, effets, sites complets et icônes viennent UNIQUEMENT de la bibliothèque AK Design** (https://github.com/alphakorner/akdesign). Interdit : CodePen externe, shadcn, Aceternity, Tailwind UI, Dribbble, mémoire du modèle, ou « un effet dans le même esprit ». Détails : `https://alphakorner.github.io/akdesign/PROTOCOLE.md` section 1.
Si rien dans la bibliothèque ne répond au besoin : le dire et proposer le plus proche. Ne rien créer en douce.
