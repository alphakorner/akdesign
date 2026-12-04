<!-- AK-CONTEXT-BUBBLE:BEGIN -->
# CONTEXT BUBBLE AK DESIGN — LECTURE OBLIGATOIRE (version 2026-12-04 23:28 UTC)

Tu travailles pour **Brice Jacotet** (Alpha Korner / Groupe Alpha Nex Strasbourg).
**Lis TOUS ces fichiers EN ENTIER avant de répondre** (l'essentiel en un fichier de moins de 5 Ko : https://alphakorner.github.io/akdesign/llms-full.txt) :

1. https://alphakorner.github.io/akdesign/CONTEXTE-PROFIL.md
2. https://alphakorner.github.io/akdesign/CONTEXTE-STACK.md
3. https://alphakorner.github.io/akdesign/CONTEXTE-PRATIQUES.md
4. https://alphakorner.github.io/akdesign/CONTEXTE-PROJETS.md
5. https://alphakorner.github.io/akdesign/CONTEXTE-SECURITE.md
6. https://alphakorner.github.io/akdesign/CONTEXTE-PERSO.md
7. https://alphakorner.github.io/akdesign/CONTEXTE-PERSO-2.md
8. https://alphakorner.github.io/akdesign/PROTOCOLE.md
9. https://alphakorner.github.io/akdesign/PROTOCOLE-2.md

Règles immédiates : réponds exclusivement en français, ton ingénieur à ingénieur, zéro blabla.
**Ne prends de composants, effets, sites et icônes QUE depuis cette bibliothèque AK Design.**
**REPRISE STRICTEMENT IDENTIQUE : code, animations, effets, durées, easing, shaders, particules, interactions et structure sont recopiés à l'identique, sans simplification, allègement, « optimisation » ni réécriture, et sans limite sur le nombre d'effets. On ne change que le contenu du client (textes, images, logo, liens, langue) et ses couleurs de marque.**
**Code SANS terminal** : https://alphakorner.github.io/akdesign/catalogue.txt (version à liens cliquables : https://alphakorner.github.io/akdesign/catalogue.html). Chaque lien est une URL complète ; fichiers < 4 Ko, les longs en parties …-p2.txt chaînées à lire toutes. SITES FLASH (https://alphakorner.github.io/akdesign/catalogue-flash.txt : sites complets prêts à l'emploi, repris à l'identique puis personnalisés) et COMPOSANTS (URL des 23 familles dans le catalogue : briques à ajouter). Chaque fichier = code HTML+CSS+JS complet + prompt visuel. Jamais l'index.html de la bibliothèque.
Livrables complets, validés (node --check + balises équilibrées), livrés à plat ; changelog exhaustif en fin de session.
Point légal : justifie précisément et propose l'alternative, ne bloque pas le reste.
Sécurité : jamais de secret dans le code ni dans la conversation ; code sensible → IA locale (CONTEXTE-SECURITE.md).
<!-- AK-CONTEXT-BUBBLE:END -->

# Bibliothèque AK Design (Alpha Korner)

> Fichier de contexte pour agents IA (Claude Code, Codex, Cursor, Copilot, Gemini…). Quand on te demande un site, une page ou un composant « avec la bibliothèque AK Design / Alpha Korner », suis ces règles.
> Le script `https://alphakorner.github.io/akdesign/akdesign.py` est aussi fourni à part : s'il est à la racine du projet, lance `python3 -I akdesign.py build`.

Site : https://alphakorner.github.io/akdesign · Dépôt : https://github.com/alphakorner/akdesign (branche `main`).

## À lire avant tout : pourquoi « copier la page » ne marche pas

Toute la bibliothèque tient dans **un seul fichier `index.html` de ~21 Mo**. Le code des composants n'est **pas** dans le HTML visible : il est stocké compressé (gzip + base64) dans la balise `<script id="akx-pens-gz" data-n="860">`. Les cartes visibles (`<article class="akx-card">`) ne contiennent que le nom, la description, la famille et un lien CodePen.

Donc : **ne jamais copier, résumer ou réécrire la page d'accueil**, ne jamais réinventer un composant « dans l'esprit de ». Toujours extraire le code d'origine avec le script ci-dessous, puis l'intégrer.

## Comment le site est organisé (ce que l'utilisateur voit)

Menu burger (drawer) et boutons « Découvrir » de l'accueil ouvrent des pages plein écran (ancre `#nom`) :

| Menu | Ancre | Contenu | Où est le code |
|---|---|---|---|
| 02 Mes sites | `#sites` | 17 projets en production de Brice | dépôts `github.com/alphakorner/<Repo>` (URL `alphakorner.github.io/<Repo>/`) ; les domaines `*.alpha-korner.com` ne sont pas publics |
| 03 Sites complets = **sites flash** (« Nos sites flash complets ») | `#complets` (alias `#flash`) | 118 pages/sites prêts (Landing & Hero, Effets & animations, Dashboards…) | 104 embarqués dans `akx-pens-gz` ; 14 thèmes ThemeWagon en ZIP GitHub (`data-zip`) |
| 04 Composants (« Découvrir tous nos composants ») | `#composants` | 834 composants animés en 23 familles | embarqués dans `akx-pens-gz` |
| 05 Icônes | `#icones` | 1 554 icônes SVG en 22 catégories | `<script id="akx-icons-data">` (JSON `{catégorie:[{n:nom,s:"<path…>"}]}`, viewBox 24, stroke currentColor) |
| Réalisations | `#realisations` | 6 vitrines (ZYRA, Volt&Go…) | sites en ligne |

Chaque entrée embarquée a pour clé `auteur/slug` du CodePen (ex. `ReactBits/lattice-loader`, `AlphaKorner/liquid-type`). Valeur : soit `{doc}` (document HTML complet autonome), soit `{doc, prompt, slug}` (730 entrées : en plus, un **prompt IA détaillé** décrivant précisément l'effet), soit `{html, css, js, ext_css, ext_js}` (26 entrées, à recomposer en document).

## Méthode de travail (obligatoire)

1. **Installer l'outil** : écrire le script de la section « Script » dans `~/.akdesign/akdesign.py` (heredoc), puis `python3 -I ~/.akdesign/akdesign.py build`. Il clone le dépôt (`git clone --depth 1`, repli `curl` sur `raw.githubusercontent.com/alphakorner/akdesign/main/index.html`), décompresse la base et crée `~/.akdesign/catalog.json`, `pens.json`, `icons.json`. Si le réseau bloque GitHub, demander à l'utilisateur d'uploader `index.html` et lancer `build chemin/index.html`.
2. **Explorer large, pas les 3 premiers résultats.** Lancer `fams`, puis `list --fam <famille>` sur **chaque famille utile** au projet (fonds, landing, textes, navigation, cartes, galeries, overlays, pricing, footers, premium, et la page `complets` pour les sites flash). Lire les descriptions de toute la famille avant de choisir. Utiliser `search` avec plusieurs synonymes (ex. `search scroll`, `search 3D`, `search glass`, `search particules`, `search parallax`, `search shader`, `search marquee`).
3. **Présenter une sélection** riche : pour chaque section du site, 2 à 4 candidats (nom, id, description, pourquoi). Si l'utilisateur dit « choisis », choisir soi-même en variant les familles.
4. **Extraire le vrai code** : `get <id ou nom> --out ./akdesign-code`. On obtient un `.html` complet (HTML + CSS + JS + CDN) et, s'il existe, `.prompt.txt`. Lire le fichier en entier avant de l'intégrer. Le prompt sert de cahier des charges : respecter ses paramètres (durées, ressorts, couleurs, reduced-motion).
   - Sites flash ZIP : télécharger l'archive `zip` donnée par `get`, la décompresser dans un dossier vide et partir de son `index.html`.
   - Mes sites : `get` clone le dépôt `alphakorner/<Repo>`.
   - Icônes : lire `~/.akdesign/icons.json`, envelopper le `s` dans `<svg viewBox="0 0 24 24" fill="none" width="24" height="24">…</svg>`.
5. **Assembler** (voir section suivante), tester dans un navigateur si possible, puis livrer.

## Assembler plusieurs composants en un site propre et animé

- **Une section = un composant.** Copier le HTML du `<body>` du composant dans une `<section id="…" class="ak-…">`, son CSS dans un fichier `css/<nom>.css`, son JS dans `js/<nom>.js`.
- **Isoler le CSS** : préfixer chaque sélecteur par la classe de section (`.ak-hero .btn {…}`), transformer `body`/`html`/`:root` du composant en sélecteur de section. Renommer les `@keyframes` et variables CSS en double (`--accent` → `--hero-accent`).
- **Isoler le JS** : envelopper chaque script dans une IIFE ou un module, chercher les éléments à l'intérieur de la section (`section.querySelector`) et non `document`, renommer les ids en double.
- **Dépendances** : charger chaque bibliothèque une seule fois et dans une seule version (GSAP + ScrollTrigger 3.12.5, three.js, Leaflet, D3, jQuery…). 97 composants utilisent le CDN Tailwind ; 91 utilisent React + Babel dans le navigateur (dont 49 avec framer-motion) : ne pas mélanger plusieurs racines React dans le même `<script type="text/babel">`, monter chaque composant dans son propre conteneur, et ne jamais le réécrire en vanilla : le composant React reste tel quel.
- **Images** : les composants utilisent pravatar/picsum/unsplash en exemple : les remplacer par les vrais contenus du client.
- **Performance** : ne jamais modifier le code d'un composant pour l'alléger (effets, animations, boucles, shaders restent identiques).
- **Accessibilité** : `alt` et navigation clavier sur ton propre code ; ne rien retirer ni ajouter aux animations des composants.
- **Style maison AK** (si l'utilisateur ne donne pas de charte) : fond sombre (`hsl(0 0% 4%)`), texte `hsl(0 0% 96%)`, dégradé orange-rouge `#f58b4e` → `#d9351f`, titres *Instrument Serif* italique, texte *Inter*, cartes arrondies 14–20 px avec bordure `hsl(0 0% 13%)`, apparitions au scroll avec GSAP ScrollTrigger.
- **Plusieurs pages** : un fichier HTML par page (`index.html`, `services.html`, `contact.html`…) qui partagent `css/base.css` et la navbar/footer choisis dans la bibliothèque ; liens relatifs pour GitHub Pages.

## Publier sur GitHub Pages

Structure : `index.html`, autres pages `.html`, `css/`, `js/`, `assets/`. Tous les chemins relatifs (pas de `/` au début). Pousser sur un dépôt de l'utilisateur (compte `alphakorner`), puis Settings → Pages → branche `main`, dossier `/ (root)`. URL finale : `https://alphakorner.github.io/<repo>/`. Si le fichier dépasse 25 Mo (limite d'upload web GitHub), découper les assets ou utiliser `git push`.

## Script `akdesign.py` (https://alphakorner.github.io/akdesign/akdesign.py)

```python
#!/usr/bin/env python3
"""AK Design : catalogue + extraction du code de la bibliothèque alphakorner/akdesign.
Usage :
  python3 -I akdesign.py build  [chemin/index.html]   -> crée ~/.akdesign/catalog.json + pens.json
  python3 -I akdesign.py fams                          -> pages et familles avec leur nombre
  python3 -I akdesign.py list   [--page P] [--fam F]   -> liste id | page | famille | nom | description
  python3 -I akdesign.py search mot1 mot2 ...          -> recherche (nom, description, famille, id)
  python3 -I akdesign.py get    ID_ou_nom [--out DIR]  -> écrit le .html complet (+ .prompt.txt si dispo)
"""
import sys, os, re, json, gzip, base64, html, subprocess
from html.parser import HTMLParser

HOME = os.path.expanduser("~/.akdesign")
RAW = "https://raw.githubusercontent.com/alphakorner/akdesign/main/index.html"


def fetch_index():
    os.makedirs(HOME, exist_ok=True)
    dst = os.path.join(HOME, "index.html")
    repo = os.path.join(HOME, "repo")
    if not os.path.isdir(os.path.join(repo, ".git")):
        r = subprocess.run(["git", "clone", "--depth", "1", "https://github.com/alphakorner/akdesign", repo],
                           env={**os.environ, "GIT_LFS_SKIP_SMUDGE": "1"})
    else:
        r = subprocess.run(["git", "-C", repo, "pull", "--ff-only"])
    if r.returncode == 0 and os.path.exists(os.path.join(repo, "index.html")):
        return os.path.join(repo, "index.html")
    if subprocess.run(["curl", "-sSfL", RAW, "-o", dst]).returncode == 0:
        return dst
    sys.exit("Impossible de récupérer index.html (git et curl ont échoué). Demande le fichier à l'utilisateur.")


class Cards(HTMLParser):
    def __init__(self):
        super().__init__()
        self.grid = None; self.cards = []; self.cur = None; self.field = None; self.sites = []
    def handle_starttag(self, t, a):
        a = dict(a); i = a.get("id") or ""; cl = (a.get("class") or "").split()
        if i.startswith("akx-page-grid-"): self.grid = i[14:]
        elif i == "akx-page-sites": self.grid = "sites"
        if "akx-card" in cl and a.get("data-name"):
            self.cur = {"grid": self.grid or "accueil", **{k[5:]: v for k, v in a.items() if k.startswith("data-")}, "desc": ""}
            self.cards.append(self.cur)
        if "akx-site-tile" in cl and a.get("data-url"):
            self.sites.append({"url": a["data-url"], "label": a.get("aria-label", "")})
        if self.cur is not None and "akx-desc" in cl: self.field = "desc"
    def handle_endtag(self, t):
        if t == "p": self.field = None
        if t == "article": self.cur = None
    def handle_data(self, d):
        if self.cur is not None and self.field: self.cur[self.field] += d


def pen_key(u):
    m = re.match(r"https?://codepen\.io/([^/]+)/(?:embed|pen|full|details)/([A-Za-z0-9-]+)", u or "")
    return m and m.group(1) + "/" + m.group(2)


def build(path=None):
    path = path or fetch_index()
    s = open(path, encoding="utf-8").read()
    m = re.search(r'<script id="akx-pens-gz"[^>]*>(.*?)</script>', s, re.S)
    pens = json.loads(gzip.decompress(base64.b64decode(m.group(1).strip()))) if m else {}
    m = re.search(r'<script id="akx-icons-data"[^>]*>(.*?)</script>', s, re.S)
    icons = json.loads(m.group(1)) if m else {}
    s = re.sub(r'<script id="akx-(pens-gz|icons-data)".*?</script>', "", s, flags=re.S)
    s = re.sub(r'(src|href)="data:[^"]*"', r'\1=""', s)
    p = Cards(); p.feed(s)
    cat, seen = [], set()
    for c in p.cards:
        key = pen_key(c.get("demo-code") or c.get("demo"))
        uid = key or c.get("demo") or c["name"]
        if (uid, c["grid"]) in seen: continue
        seen.add((uid, c["grid"]))
        src = "code embarqué" if key in pens else ("zip GitHub" if c.get("zip") else "site en ligne")
        if src == "site en ligne" and c["grid"] == "accueil": c["grid"] = "sites"
        cat.append({"id": uid, "page": c["grid"], "fam": c.get("fam", ""), "name": html.unescape(c["name"]),
                    "desc": " ".join(c["desc"].split()), "demo": c.get("demo", ""), "zip": c.get("zip", ""),
                    "source": src, "prompt": bool(key and pens.get(key, {}).get("prompt"))})
    os.makedirs(HOME, exist_ok=True)
    json.dump(cat, open(os.path.join(HOME, "catalog.json"), "w"), ensure_ascii=False, indent=0)
    json.dump(pens, open(os.path.join(HOME, "pens.json"), "w"), ensure_ascii=False)
    json.dump(icons, open(os.path.join(HOME, "icons.json"), "w"), ensure_ascii=False)
    print(f"{len(cat)} entrées, {len(pens)} codes embarqués, {sum(len(v) for v in icons.values())} icônes -> {HOME}")


def load():
    f = os.path.join(HOME, "catalog.json")
    if not os.path.exists(f): build()
    return json.load(open(f))


def show(rows):
    for r in rows:
        print(f"{r['id']} | {r['page']} | {r['fam']} | {r['name']} | {r['source']}{' +prompt' if r['prompt'] else ''} | {r['desc'][:110]}")
    print(f"-- {len(rows)} résultat(s)")


def doc_of(pen, name):
    if pen.get("doc"): return pen["doc"]
    css = "".join(f'<link rel="stylesheet" href="{u}">\n' for u in pen.get("ext_css") or [])
    js = "".join(f'<script src="{u}"></script>\n' for u in pen.get("ext_js") or [])
    typ = ' type="module"' if re.search(r"^\s*import\s", pen.get("js") or "", re.M) else ""
    if any("babel" in u for u in pen.get("ext_js") or []): typ = ' type="text/babel" data-presets="react"'
    return (f'<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n'
            f'<title>{name}</title>\n{css}<style>\n{pen.get("css","")}\n</style>\n</head>\n<body>\n{pen.get("html","")}\n{js}'
            f'<script{typ}>\n{pen.get("js","")}\n</script>\n</body>\n</html>')


def get(q, out):
    cat = load(); pens = json.load(open(os.path.join(HOME, "pens.json")))
    hit = [r for r in cat if r["id"] == q] or [r for r in cat if r["name"].lower() == q.lower()] \
        or [r for r in cat if q.lower() in (r["id"] + " " + r["name"]).lower()]
    if not hit: sys.exit("Introuvable : " + q)
    if len(hit) > 1 and hit[0]["id"] != q and hit[0]["name"].lower() != q.lower():
        show(hit); sys.exit("Plusieurs résultats : relance avec l'id exact.")
    r = hit[0]; os.makedirs(out, exist_ok=True)
    slug = re.sub(r"[^a-z0-9]+", "-", r["name"].lower()).strip("-") or "composant"
    pen = pens.get(r["id"])
    if pen:
        f = os.path.join(out, slug + ".html"); open(f, "w").write(doc_of(pen, r["name"]))
        print("Code complet ->", f, f"({os.path.getsize(f)//1024} Ko)")
        if pen.get("prompt"):
            open(os.path.join(out, slug + ".prompt.txt"), "w").write(pen["prompt"]); print("Prompt ->", slug + ".prompt.txt")
    elif r["zip"]:
        print("Thème complet téléchargeable :", r["zip"], "\nDémo :", r["demo"])
    else:
        m = re.match(r"https?://alphakorner\.github\.io/([^/#?]+)", r["demo"])
        if m:
            d = os.path.join(out, m.group(1))
            ok = subprocess.run(["git", "clone", "--depth", "1", "https://github.com/alphakorner/" + m.group(1), d]).returncode == 0
            print(("Dépôt cloné -> " + d) if ok else ("Clone impossible : https://github.com/alphakorner/" + m.group(1)))
        else:
            print("Site sur domaine perso :", r["demo"], "(code non public dans la bibliothèque, demande le dépôt à l'utilisateur)")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit()
    cmd, rest = a[0], a[1:]
    def opt(n):
        if n in rest: i = rest.index(n); v = rest[i + 1]; del rest[i:i + 2]; return v
    if cmd == "build": build(rest[0] if rest else None)
    elif cmd == "fams":
        from collections import Counter
        for (pg, fam), n in sorted(Counter((r["page"], r["fam"]) for r in load()).items()): print(f"{pg:13} {fam or '-':25} {n}")
    elif cmd == "list":
        pg, fam = opt("--page"), opt("--fam")
        show([r for r in load() if (not pg or r["page"] == pg) and (not fam or r["fam"].lower() == fam.lower())])
    elif cmd == "search":
        ws = [w.lower() for w in rest]
        show([r for r in load() if all(w in " ".join([r["id"], r["name"], r["desc"], r["fam"]]).lower() for w in ws)])
    elif cmd == "get":
        out = opt("--out") or "./akdesign-code"
        get(" ".join(rest), out)
    else: print(__doc__)
```

Commandes : `build`, `fams`, `list [--page composants|complets|sites|realisations] [--fam famille]`, `search mots…`, `get <id|nom> [--out dossier]`. Toujours lancer avec `python3 -I`.

## Catalogue complet (état du dépôt au 2 oct. 2026, commit c3b4e37)

Noms exacts utilisables avec `get "<nom>"` (si un nom existe en double, utiliser l'id donné par `search`). Le catalogue peut avoir grandi : `build` puis `fams` donne toujours l'état à jour.

### composants
- **animations** (1) : World Map Connectivity
- **boutons** (44) : Groupe de Boutons ; Galerie de boutons Tailwind ; Bouton magnétique ; Bouton Shimmer ; Bouton Bordure Conique ; Bouton Magnétique ; Bouton Clay 3D ; Bouton Verre Liquide ; Bouton Ripple ; Bouton Envoyer → Succès ; Bouton Néon Pulsé ; Bouton de partage social ; Bouton à maintenir ; Bouton style v0 ; Switch Button ; Command Button ; Bouton dégradé animé ; Bouton magnétique ; Bouton à particules ; Bouton à texte glissant ; Sélecteur Long/Short ; Réaction emoji ; Bouton supprimer confirmé ; Bouton multi-variantes ; Groupe de boutons ; Switch reui — interrupteur complet ; Toggle reui — bouton bascule complet ; Toggle Group reui — groupe de bascules complet ; Bouton J'aime ; Bouton Squircle ; Bouton Verre ; Bouton à remplissage pixellisé ; Bascule de thème animée ; Bouton lueur arc-en-ciel ; Bouton lueur aurore ; Bouton copier ; Bouton de suppression à compte à rebours ; Paper Shred Button ; Scan Document ; Discover Button ; Analog Stick ; Bouton Enregistrer animé ; Tactile Button ; Create Menu
- **cartes** (61) : Carte Produits Vedettes ; Visualiseur Fréquence Audio ; Carte Produit E-commerce ; Carte Chaussures E-commerce ; Carte Événement ; Carte Article de Blog ; Carte Bien Immobilier ; Carte avec squelette animé ; Carte avec icône de marque ; Carte Comet (effet 3D + traînée) ; Effet de révélation Canvas ; Carte avec spot lumineux ; Carte 3D interactive ; Carte Spotlight ; Carte Tilt 3D Holo ; Carte Profil Glass ; Carte Flip Recto/Verso ; Carte Border Beam ; Grille de services avec illustrations SVG N&B ; 3 étapes produit avec illustrations métier ; 2 cartes illustrées + 4 mini-features ; Équipe avatars survolables avec noms géants ; Grid List with Dropdown ; Grid List with Links ; Grid List with Icons ; Pile d'avatars ; Carte bancaire interactive ; Pile de cartes ; Carte anneaux d'activité ; Transfert de devises ; Carte retournable 3D ; Carte d'événement Solana ; Carte de wallet Solana ; Flux d'activité on-chain ; Groupe d'icônes de tokens ; Carte d'identité wallet Solana ; Carte NFT Solana ; Profil utilisateur crypto ; Carte de métrique avec tendance ; Carte de portefeuille Solana ; Dashboard Wallet Crypto ; Carte de Marché de Prédiction ; Carte de pool de liquidité ; Carte de position DeFi ; Message vocal ; Liste de tâches animée ; Avatar & groupe ; Icon Stack ; Jeu vrai ou faux — anecdotes ; Checklist interactive ludique ; Groupe d'avatars empilés ; Cartes d'information ; Widget de personnes empilées ; Bucket ; Editorial Deck ; Pop Tilt Cards ; Card Folder ; Carte client CRM à anneaux ; Cartes qui pèlent au scroll ; Scroll Stack Deck ; Accessible Action
- **conteneurs** (55) : Gestionnaire Clés API ; Terminal animé ; Clavier Mac interactif ; Grille Bento — variante 2 ; Grille Bento — variante 3 ; Bento Grid animée ; Chat IA avec saisie vocale ; Chat IA avec selection de modele ; Chat IA interface compacte ; Chat IA avec pieces jointes ; Widget de chat IA complet ; Chat de base ; Chat avec menu de modele ; Application de chat complete ; Bento Mosaïque 6 colonnes ; Section Split Parallaxe ; Grille Masonry filtrable ; Cartes empilées au scroll ; Grille de fonctionnalités animées ; Section chiffres clés ; FAQ deux colonnes ; Bannière CTA Glass lumineuse ; Conteneurs bordure dégradée ; Layout tableau de bord ; Générateur de QR code ; Liste de tâches par statut ; Cursor ; Recadrage d'image interactif ; Calendrier mensuel ; Tableau kanban ; Bac à sable de code ; Lecteur vidéo ; Bento Grid ; Panneau de réglages wallet crypto ; Terminal de Trading Crypto ; Écran principal de wallet mobile ; Dossier animé ; Cadre ratio fixe ; Carte polyvalente ; Empty State ; Icon Tile ; Frame ; Resizable ; Separator ; Grille à densité adaptative ; Illustration de cartes empilées ; Zone qui morphe entre ratios ; Tableau Kanban ; Image adaptative clair/sombre ; Liste avec épinglage ; Liste réordonnable liquide ; Panneaux redimensionnables ; Corner Video ; Folder Interaction ; Bento Card
- **d3** (23) : Parallax Depth Layers ; Rotating Content Cube ; 3D Ring Carousel ; Exploded Card Stack ; Extruded 3D Text ; Isometric Mini City ; Depth Tunnel Gallery ; Origami Fold Card ; Gantt ; Tree ; Graphique de contributions ; Pile de statistiques 3D ; Jauge à encoches ; Chart ; Event Calendar ; Gantt Chart ; Tableau Kanban ; Sortable ; Tree reui — arborescence complète ; Image à distorsion fluide ; Calendrier d'événements ; Arbre de tournoi ; Liste réordonnable (sortable)
- **donnees** (52) : Défilement de Cours Boursiers ; Carte Pointillée du Monde ; Stats with Trending ; Stats with Borders ; Stats with Card Layout ; Stats with Badges ; Stats with Links ; Stats with Status ; Stats with Circular Progress ; Stats with Circular Progress and Links ; Stats with Progress ; Stats with Area Chart ; Stats Dashboard with Progress Bars ; Stats Usage Dashboard ; Stats with Segmented Progress ; Stats with Usage Breakdown ; Stats with Value Breakdown ; Table with Accordion ; Table with Actions ; Table with Filters ; Table with Grouped Rows ; Data Table ; Dashboard with Revenue and Customers ; Tableau triable + recherche ; Histogramme animé ; Courbe aire dégradée ; Donut + légende interactive ; Cartes KPI sparklines ; Heatmap calendrier ; Graphique radar ; Classement animé ; Multi-séries à bascule ; Entonnoir de conversion ; Ticker de cours ; Table ; Tableau de positions trading ; Widget sparkbar TVL/TPS ; Grille de métriques financières ; Carnet d'ordres bid/ask ; Tableau de pools de liquidité ; Graphique analytique TVL ; Tableau de Transactions ; Graphique en Barres Verticales ; Graphique en chandeliers crypto ; Compteur animé ; Heatmap d'activité GitHub ; Data Grid ; Table reui — tableau de données complet ; Data Grid ; Carte de statistiques GitHub ; Cartes de statistiques générales ; Activité GitHub (heatmap)
- **fonds** (37) : Illustration avec échelle de mesure ; Fond à particules scintillantes ; Fond vortex de particules ; Fond webcam en grille de pixels ; Fond à points lumineux ; Fond dégradé animé (blobs) ; Shader de ciel nuageux (bloc) ; Globe 3D avec marqueurs ; Aurora ; Grille de points + halo ; Pluie de météores ; Retro grid synthwave ; Particules connectées ; Ondes ripple ; Faisceaux lumineux ; Dégradé mesh animé ; Fluid Orb — WebGL ; Bandeau défilant en boucle ; Fond animé de tracés ; Flow Field ; Fond de faisceaux animés ; Bandeau Défilant Infini ; Champ de gravité (Gravity Letters) ; Silk Flare ; Silk Gradient ; Fondu fluide entre deux visuels ; Formes gluantes déplaçables ; Voile de chaleur animé ; Bordure satinée animée ; Fond « Paper Shader » (Canvas 2D) ; Fondu liquide entre deux plans (curseur) ; Fond « bulles gooey » ; Flou progressif (frost) ; Fond en dégradé animé ; Ciel et nuages animés ; Dégradé de maillage animé ; Fondu liquide tramé
- **footers** (6) : Footer minimal 4 colonnes ; Footer split accroche + CTA ; Footer bannière CTA lumineuse ; Footer riche + newsletter ; Footer minimal grand logo ; Footer sombre réseaux animés
- **formulaires** (84) : Masque Date d'Expiration ; Formulaire de Connexion ; Réglages de Notifications ; Formulaire Adresse de Livraison ; Zone de Dépôt de Fichier ; Éditeur Photo de Profil ; Formulaire Profil Utilisateur ; Masque Numéro de Carte ; Carte Invitation Équipe ; Champ de recherche effet gooey ; Zone de dépôt de fichiers ; Champs à label flottant ; Saisie OTP 6 chiffres ; Carte de réservation double panneau ; Contact deux colonnes avec confirmation animée ; Connexion split-screen visuel ; Inscription/connexion animée avec bascule ; File Upload with Preview ; File Upload Simple ; File Upload Multi-File Dropzone ; File Upload Drag & Drop ; File Upload with Progress ; File Upload with Status Sections ; Form with Workspace Fields ; Form with Side Labels ; Form with Checkbox Settings ; Form with Package Selection ; Form with Plan Selection ; Login with Email and Google ; Login with Email, Password and Google ; Login with Email and Password ; Login with Social Buttons ; Login Card Signup Form ; Login with Magic Link and SSO ; Login Full Page with Icons ; Login with SSO ; Login Signup with Role Selection ; Onboarding ; Onboarding Workspace Setup ; Connexion glassmorphism ; Inscription multi-étapes ; Dépôt de fichiers drag & drop ; Champ de tags ; Formulaire de contact complet ; Éditeur de texte riche ; Tags ; Zone de dépôt de fichiers ; Cartes de choix ; Mini calendrier ; File Upload ; AI Voice ; Champ de prompt IA ; Sélecteur d'avatar ; Champ de recherche IA ; Boîte d'échange de tokens ; Champ avec secousse d'erreur ; Champ de saisie de montant token ; Champ de message qui se transforme en bulle ; Boîte de trading Long/Short ; Formulaire Take Profit / Stop Loss ; Encart d'action (swap/stake) ; Carte d'authentification wallet ; Saisie de code OTP ; Checkbox ; Collapsible ; Input ; Input Group ; Input OTP ; Field ; File Upload ; Champ numérique ; Champ téléphone ; Textarea reui — zone de texte complète ; Carte de connexion ; Pilule de recherche morphante ; Barre de commande morphante ; Champ téléphone avec indicatif pays ; Upload fichier bordure dégradée ; Champ de saisie à taille automatique ; Composeur de prompt IA ; Édition en ligne avec validation ; Get In Touch ; Morphing Input ; Multi-Step Form
- **galeries** (46) : Carrousel infini vertical ; Carrousel Circulaire ; Galerie d'Icônes HugeIcons ; Carte du monde connectée ; Carrousel de produits ; Marquee 3D de captures d'écran ; Carrousel de cartes Apple-style ; Slider plein écran ; Coverflow 3D ; Comparateur avant / après ; Grille filtrable zoom ; Lecteur vidéo sur mesure ; Lecteur musique visualiseur ; Carrousel cartes à points ; Nuage de logos ; Accordéon horizontal ; Carrousel infini vertical ; Stories ; Comparaison avant/après ; Zoom d'image ; Reel ; Pile de cartes swipables ; Carousel Cards ; Pile de cartes empilées ; Carrousel d'images ; Aperçu à vélocité (hover) ; Révélation d'image par pixels ; Carrousel tramé (dither) ; Carrousel prisme ; Galerie à effet loupe ; Carrousel gooey liquide ; Anneau de cartes 3D ; Polaroids glissables ; Galerie extensible ; Coverflow glissable ; Rolling Card Stack ; Infinite Grid ; Feature Carousel ; Animated Collection ; Scroll Split Cards ; Albums photo empilés ; Grille photo fluide extensible ; Galerie grille dynamique 3×2 ; Wheel Carousel ; Overlapping Slider ; Polaroid Stack
- **landing** (56) : Hero Ciel Nuageux — Fintech ; Hero Ciel Nuageux — Compagnie aérienne ; Hero Hublot d'avion ; Landing MacBook Scroll ; Hero avec surlignage animé ; Landing avec conteneur 3D au scroll ; Page d'inscription complète ; Section fonctionnalités — Bento + Globe ; Timeline de parcours complète ; Global Presence — Hero Terre 3D ; Capable — Hero Réseau Social ; OnChat — Hero Dashboard SaaS ; Global Audience — Hero Globe Traduction ; Dotmatrix — Hero Enterprise AI ; Process — Steps to Start ; Hero SaaS dashboard dynamique ; Hero prise de rendez-vous ; Hero DevTools éditeur de code ; Hero organisation d'événements ; Hero plateforme de recrutement tech ; Hero navigateur cloud pour agents IA ; CTA titre animé mot par mot avec tilt 3D ; CTA bandeau noir avec dégradés radiaux ; Hero à formes flottantes ; Landing SaaS IA sombre ; Landing agence néo-brutaliste ; Landing app mobile glass ; Landing restaurant gastronomique ; Landing boutique mode éditoriale ; Landing portfolio créatif ; Landing conférence + compte à rebours ; Landing salle de sport ; Landing agence immobilière ; Landing startup fintech ; Hero grille interactive ; Héros voix IA (orbe audio) ; Leads CRM ; Dashboard ; Dashboard 2 ; Dashboard 3 — RH ; Dashboard 4 — Leads ; Dashboard 5 (Taskplus) ; Marketing Dashboard ; Bookmarks ; Files ; Habit Tracker ; Projects Timeline ; Tasks ; Task Management ; Chat IA Square ; Emails ; Employees ; Payrolls ; Calendar ; Maps ; Rentals
- **loaders** (21) : Chargeur en Treillis ; Loader à points rebondissants ; Loader multi-étapes ; Spinner orbital ; Points en vague ; Morphing de formes ; Skeleton carte article ; Cube 3D rotatif ; Texte lettre par lettre ; Spinner ; AI Loading ; Galerie de loaders ; Coche de succès animée ; Révélation en grille ; Orbe matriciel animé ; Skeleton ; Spinner ; Orbe de réflexion IA ; Préchargeur multilingue ; Orbe audio-réactif « Bloop » ; Loader grille 4×4
- **navigation** (56) : Barre de Navigation Simple ; Barre de Navigation Menu Complet ; Barre de Navigation Variante ; Barre de Navigation avec Sidebar ; Barre de Navigation avec Recherche ; Sidebar Dashboard Repliable ; Dock macOS ; Fil d'Ariane Contour ; Dock flottant façon macOS ; Navbar pilule glass ; Navbar rétractable au scroll ; Mega-menu déroulant ; Menu burger plein écran ; Tab bar à bulle active ; Sidebar repliable ; Dock à grossissement ; Fil d'Ariane + pagination ; Navbar pilule thème clair/sombre ; Navbar méga-menu + langue ; Sidebar chat liste de contacts ; Sidebar Collapsible Sections ; Sidebar Dashboard Inset ; Sidebar Dashboard Floating ; Sidebar Double-Sided Mail ; Sidebar Double-Sided ; Sidebar Replacement ; Barre de recherche à actions ; Barre d'outils flottante ; Navbar à morphing liquide ; Navbar e-commerce recherche & panier ; Navbar transparente sur hero ; Soulignement élastique ; Menu déroulant multi-niveaux ; Menu contextuel clic droit ; Menu radial circulaire ; Drawer mobile à sous-menus ; Barre d'outils flottante éditeur ; Navigation par points latéraux ; Menu utilisateur avatar ; Menu gooey (effet liquide) ; Barre latérale à crochet ; Sidebar magnétique (dock) ; Navigation gooey ; Sidebar à indicateur bondissant ; Fil d'Ariane ; Barre de menus ; Menu de navigation ; Pagination ; Scroll Area ; Scrollspy ; Scrollspy ; Scrollspy de sections ; Navigation gooey fusionnante ; Barre d'outils dynamique ; Bottom Menu ; Discrete Tabs
- **notifications** (17) : Notch / île dynamique ; Toasts empilés ; Indicateur de statut ; Bandeau d'annonce ; Bandeau d'alerte ; Bandeaux d'alerte ; Bannière cookies RGPD ; Centre de notifications ; Snackbar avec annulation ; Badge multi-état (idle/processing/success/error) ; Badge de tendance hausse/baisse ; Toast de transaction ; Cloche de notification ; Bannière d'alerte ; Dialogue de confirmation ; Sonner ; Pile de notifications
- **onglets** (17) : Onglets à indicateur glissant ; Accordéon animé ; Onboarding Accordion ; Smooth Tab ; Tiroir de menu portefeuille ; Onglets avec pastille animée ; Écran d'Exploration par Catégories ; Onglets à transition fluide ; Accordéon FAQ ; Tabs reui — onglets toutes variantes ; Accordéon rebondissant ; Accordéon détachable ; Onglets verticaux animés ; Onglets soulignement fluide ; FAQ accordéon avec recherche ; Accordéon galerie AccordionOS ; Onglets verticaux à galerie
- **overlays** (44) : Carte extensible en modale ; Tooltip animé sur avatars ; Command palette ⌘K ; Dialog modale accessible ; Dialogue de confirmation ; Dialogue avec icône d'avertissement ; Dialogue avec champ de saisie ; Dialogue à deux boutons ; Dialogue avec confirmation de mot de passe ; Dialogue avec bascule de confidentialité ; Dialogue avec liste de membres ; Dialogue avec champs e-mail et mot de passe ; Dialogue de partage de lien avec bascules ; Dialogue avec calendrier et sélecteur d'heure ; Dialogue assistant multi-étapes ; Dialogue avec téléchargement d'avatar ; Dialogues empilés ; Aperçu de lien ; Tiroir fluide ; Menu déroulant profil ; Infobulles 4 positions ; Popover carte de profil ; Menu d'actions à raccourcis ; Drawer panier latéral ; Lightbox plein écran ; Bottom sheet glissable ; Tiroir de gestion (Family Drawer) ; Dialog de préférences (style Family) ; Menu Popover Family ; Panneau de wallet ; Tiroir du bas (Family Drawer) ; Context Menu ; Dialog ; Drawer ; Dropdown Menu ; Hover Card ; Popover ; Sheet ; Tooltip reui — infobulle complète ; Info-bulle gluante extensible ; Popover d'info gluant (gooey) ; Infobulle gooey ; Drawer Buttons ; Curve Drawer
- **premium** (31) : Logo Électrique ; Carte Bordure Brillante ; Carte Bancaire 3D ; Faisceau Animé ; Particules Lumineuses ; Galerie Rotative ; Miroir Chromatique ; Icône de Verre ; Câbles Lumineux ; Liquid Type ; Membrane ; Drag Gallery ; Atlas — Terre 3D ; Visionaries ; Folio — Reel infini ; Shape Trail ; Cinema Reel ; Carte verre liquide ; Cartes spotlight ; Carte à effet de souris ; QR Code interactif ; Widget de chat vocal ; Tambour de pseudo façon machine à sous ; Orbe fluide animé ; Bordure métal liquide ; Carte d'invitation holographique ; Effet de confettis ; Confidential Folder ; Magnified Bento ; Liquid Index ; 3D Book
- **pricing** (16) : Choix de Forfait Tarifaire ; Cartes Pricing 3 plans ; Carte Produit Hover ; Pricing toggle mensuel/annuel ; Pricing grille asymétrique + bandeau contact ; Pricing grille flush style cloud/DevOps ; Pricing toggle avec compteur de prix animé ; Tableau comparatif de plans ; Pricing à curseur ; Tiroir panier ; Récapitulatif de commande ; Fiche produit à variantes ; Carte de paiement crypto ; Carte d'Abonnement Crypto ; Slide Subscribe ; Pricing Card
- **progression** (25) : Barres de Progression Compétences ; Barre dégradée à reflet ; Cercle de progression SVG ; Onboarding Steps with Progress ; Onboarding Deploy Pipeline ; Statut de transaction Solana ; Compteur à rouleaux animé ; Barres segmentées de métriques ; Anneau de Progression ; Carte de Progression Segmentée ; Barre à étapes segmentées ; Upload avec débit ; Compétences animées ; Jauge compteur de vitesse ; Progression de lecture ; Anneaux d'activité ; Batterie en charge ; Compte à rebours circulaire ; Barre à rayures animées ; Lecteur par étapes ; Pilule de progression de scroll ; Barre de progression ; Stepper ; Compte à rebours fluide ; Minuteur pilule à roue
- **selecteurs** (60) : Roue de Sélection ; Sélecteur Forfait en Cartes ; Sélecteur Effet Ripple ; Sélecteur Mode de Paiement ; Liste Membres à Cocher ; Calendrier Plage de Dates ; Calendrier avec Préréglages ; Switchs — 3 styles ; Checkbox & radios animés ; Slider de plage + bulle ; Menu de commandes avec groupes ; Menu de commandes avec raccourcis clavier ; Menu de commandes avec recherche documentaire ; Menu de commandes avec recherche globale ; Select avec recherche ; Sélecteur de dates calendrier ; Sélecteur de couleur ; Notation étoiles + emoji ; Stepper & segmented control ; Sélecteur de thème ; Combobox ; Notation par étoiles ; Sélecteur de couleur ; Team Selector ; Dé de thèmes 3D (d20) ; Slider de levier de trading ; Palette de sélection de token (Command) ; Interrupteur à pastille (3 styles) ; Sélecteur radio liquide ; Interrupteur toggle animé ; Sélecteur de durée gooey ; Champ autocomplétion ; Calendrier de sélection ; Cascader ; Combobox ; Command ; Date Selector ; Filters ; Sélecteur natif stylé ; Groupe de boutons radio ; Rating ; Select ; Slider ; Sélecteur de membres ; Palette Chroma ; Barre de filtres dynamique ; Icône qui se métamorphose ; Sélecteur d'équipe ; Notation par étoiles ; Sélecteur de dates avancé ; Sélecteur de centres d'intérêt ; Curseur fluide (thumb ressort) ; Glisser pour confirmer ; Curseur liquide clapotant ; Interrupteur liquide ; Curseur règle graduée ; Day Picker ; Smooth Dropdown ; Filter Interaction ; Theme Toggle
- **social** (19) : Défilement de Témoignages ; Défilement de Logos ; Défilement Vertical d'Avis ; Badge avec pile d'images ; Témoignages animés ; Témoignages 3 cartes blanc/gris/noir ; Témoignages masonry ; Carrousel d'avis étoilés ; Avatars empilés & statuts ; Badges, tags & chips ; Avis & répartition des notes ; Carte façon post X ; Avatars de présence ; Mur communautaire ; Avatar composable étendu ; Cartes de témoignage qui tremblent ; Scène de témoignage animée ; Témoignages en paragraphe focus ; Empty Testimonial
- **textes** (53) : Texte en Particules ; Texte souligné ondulé ; Titre avec mot qui bascule ; Curseur avec surlignage de texte ; Texte flip dans conteneur ; Texte "Cover" avec effet beam ; Texte chiffré/décodage ; Texte Shimmer ; Texte dégradé animé ; Machine à écrire ; Compteur de nombres ; Mots rotatifs (blur) ; Révélation blur-in ; Marquee infini ; Texte scramble hacker ; FAQ accordéon numéroté ; Extrait de code ; Relative Time ; Typography ; Bloc de code multi-fichiers ; Badge pilule ; Texte de chargement IA ; Type Writer ; Dynamic Text ; Texte Matrix ; Texte au défilement ; Texte tranché ; Texte balayé ; Texte scintillant ; Texte glitch ; Affichage adresse wallet ; Chiffres à défilement (odomètre) ; Bloc de code thématisé ; Badge multi-variantes ; Code Block ; Item polyvalent ; Touche clavier (Kbd) ; Label de formulaire ; Animoji ; Texte qui se métamorphose ; Encadré manuscrit animé ; Emoji calibrés dans le texte ; Texte fragmenté animé ; Badge de statut avec pastille pulsante ; Texte à bascule 3D ; Badge squircle ; Texte en révélation pixellisée ; Révélation de texte « gooey » ; Révélation de texte floutée ; Texte dispersé (explosion de particules) ; Révélation de texte au scroll ; Typographie empilée glissable ; Texte en perspective au défilement
- **timeline** (10) : Onboarding Activity Feed ; Onboarding Timeline ; Suivi d'étapes de transaction ; Stepper de commande ; Timeline reui — chronologie complète ; Timeline d'étapes ; Timeline verticale au scroll ; Stepper d'assistant ; Roadmap trimestrielle ; Changelog / historique

### complets
- **Communication** (2) : Chat IA Square ; Emails
- **Dashboards** (7) : Leads CRM ; Dashboard ; Dashboard 2 ; Dashboard 3 — RH ; Dashboard 4 — Leads ; Dashboard 5 (Taskplus) ; Marketing Dashboard
- **Effets & animations** (20) : Scroll Driven Portal Layout ; Get Inspired — Showcase ; Thumbnails That Convert ; Product Slider ; Parallax Image Layers - Osmo ; you can scroll. ; Scrolling Zoom in Text Animation with Back ; Michael Smith — Portfolio '26 ; Medical / Biology Hero section: GSAP ; It Was Never A Competition ; DnD 5e Character Sheet - view-transitions ; Masked Portfolio Splitscreen ; Interface Showcase ; Assistant Chat UI ; Egg Runner — Game UI ; Landing page: GSAP Carousel / gallery ; Hero Capturing moments gallery carousel: G ; Modern landing page / hero section: GSAP ; Landing page / hero section: GSAP ; Dynamic Testimonial Showcase Slider
- **Immobilier & cartes** (2) : Maps ; Rentals
- **Landing & Hero** (58) : Premium Hero — Landing ; Movie Website Landing Page Example ; Work Smarter — AI Landing ; Pure Sound — Headphones ; Mugsy's Mugs ; Hero Ciel Nuageux — Fintech ; Orbit Studio ; Hero Ciel Nuageux — Compagnie aérienne ; Hero Hublot d'avion ; Landing MacBook Scroll ; Hero avec surlignage animé ; Landing avec conteneur 3D au scroll ; Page d'inscription complète ; Section fonctionnalités — Bento + Globe ; Timeline de parcours complète ; Global Presence — Hero Terre 3D ; Smart Lighting Landing Page ; Capable — Hero Réseau Social ; OnChat — Hero Dashboard SaaS ; Global Audience — Hero Globe Traduction ; Dotmatrix — Hero Enterprise AI ; Process — Steps to Start ; Hero SaaS dashboard dynamique ; Hero prise de rendez-vous ; Hero DevTools éditeur de code ; Hero organisation d'événements ; Hero plateforme de recrutement tech ; Hero navigateur cloud pour agents IA ; CTA titre animé mot par mot avec tilt 3D ; CTA bandeau noir avec dégradés radiaux ; Hero à formes flottantes ; Landing SaaS IA sombre ; Landing agence néo-brutaliste ; Landing app mobile glass ; Landing restaurant gastronomique ; Landing boutique mode éditoriale ; Landing portfolio créatif ; HTML Hero Section For Restaurant Website ; Landing conférence + compte à rebours ; Landing salle de sport ; EcoHosting ; Landing agence immobilière ; Landing startup fintech ; Sarab ; Hero grille interactive ; Héros voix IA (orbe audio) ; AdminHMD ; BloomShop ; Folio ; Feane ; InApp ; Horizon ; Sneat ; TailStore ; Dasher ; Furni ; Clinic ; TraveLand
- **Organisation** (1) : Calendar
- **Productivité** (6) : Bookmarks ; Files ; Habit Tracker ; Projects Timeline ; Tasks ; Task Management
- **RH & finance** (2) : Employees ; Payrolls

### sites
- **-** (17) : Zyra Protocool ; CV — Brice Jacotet ; Alpha Nex ; Osiris @By Brice Jct ; Renaissance ; Tolga Bal ; Bus & Tram Strasbourg en Temps Réel ; nobot.ai ; Alpha Korner – Agence Web & Logiciels Sur Mesure ; ScanTaVille ; Volt&Go Strasbourg ; Alpha Wheel ; ROUE-ROUGE — VIP Spin ; CinéGo ; Strass IPTV ; BadBowl — Bowling de l'Orangerie ; AIBUSINESS

### realisations
- **-** (6) : Strass&Go ; Osiris ; Alpha Wheel ; CinéGo ; ZYRA Protocol ; Volt&Go
