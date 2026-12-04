#!/usr/bin/env python3
"""AK Design — exporte TOUTE la bibliothèque en fichiers texte à plat, lisibles par n'importe quelle IA sans terminal.
Usage (racine du dépôt) :  python3 -I ak-export-code.py [index.html] [dossier_sortie]
Produit (tout à la racine, aucun dossier) :
  catalogue.txt                      index général (sites flash / composants / mes sites / icônes)
  catalogue-flash.txt                TOUS les sites flash (sites complets prêts à l'emploi)
  catalogue-composants-<famille>.txt TOUS les composants de chaque famille
  catalogue-mes-sites.txt            projets en production et réalisations de Brice
  catalogue-accueil.txt              sélection mise en avant sur l'accueil
  flash-<id>.txt                     code COMPLET d'un site flash (+ prompt)
  comp-<id>.txt                      code COMPLET d'un composant (+ prompt)
  icones-<catégorie>.txt             une icône <svg> prête à coller par ligne
"""
import sys, os, re, json, gzip, base64, html, unicodedata, collections, importlib.util

SRC = sys.argv[1] if len(sys.argv) > 1 else "index.html"
OUT = sys.argv[2] if len(sys.argv) > 2 else "."
SITE = "https://alphakorner.github.io/akdesign/"
SIG = "@ By Brice Jct · Alpha OS · Groupe Alpha Nex Strasbourg"
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("ak", os.path.join(here, "akdesign.py"))
ak = importlib.util.module_from_spec(spec); spec.loader.exec_module(ak)

slug = lambda s: re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()).strip("-")
s = open(SRC, encoding="utf-8").read()
m = re.search(r'<script id="akx-pens-gz"[^>]*>(.*?)</script>', s, re.S)
pens = json.loads(gzip.decompress(base64.b64decode(m.group(1).strip())))
m = re.search(r'<script id="akx-icons-data"[^>]*>(.*?)</script>', s, re.S)
icons = json.loads(m.group(1)) if m else {}
s = re.sub(r'<script id="akx-(pens-gz|icons-data)".*?</script>', "", s, flags=re.S)
s = re.sub(r'(src|href)="data:[^"]*"', r'\1=""', s)
p = ak.Cards(); p.feed(s)
cards = p.cards
for c in cards:
    c["name"] = html.unescape(c["name"]); c["desc"] = " ".join(c["desc"].split())
    c["key"] = ak.pen_key(c.get("demo-code") or c.get("demo"))
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):  # nettoie l'export précédent
    if re.match(r"(comp|flash|c)-.*\.txt$|catalogue.*\.txt$|icones-.*\.txt$", f): os.remove(os.path.join(OUT, f))

KIND = {
    "flash": ("SITE FLASH", "Site complet PRÊT À L'EMPLOI. Reprends-le À L'IDENTIQUE comme base du site (structure, effets, animations, style) "
              "et modifie uniquement les contenus du client : textes, images, logo, couleurs de marque, liens, sections à retirer ou dupliquer."),
    "comp": ("COMPOSANT", "Brique à AJOUTER dans un site (une section = un composant). Copie le code À L'IDENTIQUE, isole son CSS/JS "
             "(voir AGENTS.md), puis adapte textes, images et couleurs. Ne recrée jamais l'effet de mémoire."),
}
written = {}
def write(kind, c):
    if not c["key"] or c["key"] not in pens: return None
    fn = f"{kind}-{slug(c['key'].replace('/', '--'))}.txt"
    if fn in written: return fn
    pen = pens[c["key"]]; doc = ak.doc_of(pen, c["name"])
    cdn = sorted(set(re.findall(r'(?:src|href)="(https?://[^"]+)"', doc)))
    label, usage = KIND[kind]
    t = (f"# AK DESIGN — {label} : {c['name']}\n# id : {c['key']}\n# catégorie : {c.get('fam') or '-'}\n# description : {c['desc'] or '-'}\n"
         f"# dépendances CDN : {', '.join(cdn) or 'aucune'}\n# USAGE IA : {usage}\n# Le bloc CODE est un fichier .html autonome qui fonctionne tel quel.\n"
         f"# Source : {SITE} · {SIG}\n\n===== CODE (fichier .html complet) =====\n{doc}\n===== FIN DU CODE =====\n")
    if pen.get("prompt"):
        t += f"\n===== PROMPT DÉTAILLÉ (description visuelle et cahier des charges de l'effet) =====\n{pen['prompt']}\n===== FIN DU PROMPT =====\n"
    open(os.path.join(OUT, fn), "w", encoding="utf-8").write(t)
    written[fn] = c["key"]; return fn

def line(c, fn):
    if fn: link = "code " + SITE + fn
    elif c.get("zip"): link = "thème complet ZIP " + c["zip"] + " · démo " + (c.get("demo") or "-")
    else: link = "démo " + (c.get("demo") or "-")
    return f"- {c['name']} | {c['desc'] or '-'} | {'prompt' if c['key'] and pens.get(c['key'], {}).get('prompt') else '-'} | {link}\n"

head = lambda title, n, intro: f"# AK DESIGN — {title} ({n} entrées, TOUTES listées)\n# {intro}\n# Format : nom | description | prompt dispo | lien\n\n"
idx = {"flash": [], "comp": collections.OrderedDict(), "acc": []}
# 1. sites flash (page complets) — toutes les cartes
flash = [c for c in cards if c["grid"] == "complets"]
bycat = collections.OrderedDict()
for c in flash: bycat.setdefault(c.get("fam") or "Divers", []).append(c)
body = head("SITES FLASH", len(flash), KIND["flash"][1])
for cat, lst in bycat.items():
    body += f"\n## {cat} ({len(lst)})\n" + "".join(line(c, write("flash", c)) for c in lst)
open(os.path.join(OUT, "catalogue-flash.txt"), "w", encoding="utf-8").write(body)
# 2. composants par famille — toutes les cartes
comps = [c for c in cards if c["grid"] == "composants"]
byfam = collections.OrderedDict()
for c in comps: byfam.setdefault(c.get("fam") or "divers", []).append(c)
for fam, lst in byfam.items():
    fn = f"catalogue-composants-{slug(fam)}.txt"
    open(os.path.join(OUT, fn), "w", encoding="utf-8").write(head(f"COMPOSANTS · {fam}", len(lst), KIND["comp"][1]) + "".join(line(c, write("comp", c)) for c in lst))
    idx["comp"][fam] = (fn, len(lst))
# 3. accueil (sélection) — pointe vers les fichiers existants ou en crée
acc = [c for c in cards if c["grid"] == "accueil"]
open(os.path.join(OUT, "catalogue-accueil.txt"), "w", encoding="utf-8").write(
    head("SÉLECTION DE L'ACCUEIL", len(acc), "Éléments mis en avant sur la page d'accueil (aussi présents dans leurs catalogues).")
    + "".join(line(c, next((f for f, k in written.items() if k == c["key"]), None) or write("comp", c)) for c in acc))
# 4. mes sites + réalisations
sites, seen = [], set()
for t in p.sites:
    if t["url"] not in seen: seen.add(t["url"]); sites.append(t)
real = [c for c in cards if c["grid"] == "realisations"]
def repo(u):
    m = re.match(r"https?://alphakorner\.github\.io/([^/#?]+)", u or ""); return ("dépôt https://github.com/alphakorner/" + m.group(1)) if m else "code non public (domaine perso)"
body = head("MES SITES (projets en production de Brice)", len(sites), "Sites réels de Brice : références de style et de qualité ; code dans le dépôt indiqué.")
body += "".join(f"- {re.sub(r'^Ouvrir ', '', t['label'])} | {t['url']} | {repo(t['url'])}\n" for t in sites)
body += f"\n## Réalisations mises en avant ({len(real)})\n" + "".join(f"- {c['name']} | {c['desc'] or '-'} | {c.get('demo')} | {repo(c.get('demo'))}\n" for c in real)
open(os.path.join(OUT, "catalogue-mes-sites.txt"), "w", encoding="utf-8").write(body)
# 5. icônes
icn = []
for cat, lst in icons.items():
    fn = f"icones-{slug(cat)}.txt"; icn.append((cat, fn, len(lst)))
    open(os.path.join(OUT, fn), "w", encoding="utf-8").write(f"# AK DESIGN — ICÔNES : {cat} ({len(lst)}, toutes)\n# viewBox 24, trait currentColor : change la couleur avec CSS color, la taille avec width/height.\n\n" + "".join(
        f'{i["n"]} : <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{i["s"]}</svg>\n' for i in lst))
# 6. index général
nflash_code = sum(1 for f in written if f.startswith("flash-")); ncomp_code = sum(1 for f in written if f.startswith("comp-"))
missing = [k for k in pens if k not in set(written.values())]
I = [f"# AK DESIGN — CATALOGUE GÉNÉRAL\n# Bibliothèque de Brice Jacotet · {SITE}\n"
     f"# {len(flash)} sites flash · {len(comps)} composants · {len(sites)} sites en production · {sum(n for *_, n in icn)} icônes · {len(written)} fichiers de code complet\n"
     f"# Contrôle : {len(pens)} codes embarqués dans la bibliothèque, {len(pens) - len(missing)} exportés, {len(missing)} manquant(s).\n\n"
     "# COMMENT TRAVAILLER (toute IA, même sans terminal)\n"
     "# 1. Pour un site : commence par les SITES FLASH. S'il en existe un proche du besoin, il sert de BASE, repris à l'identique puis personnalisé.\n"
     "# 2. Pour enrichir ou construire section par section : les COMPOSANTS, à ajouter dans le site.\n"
     "# 3. Lis le catalogue concerné EN ENTIER (toutes les lignes), applique PROTOCOLE.md (short-list, notation /100, n°1 + réserves).\n"
     "# 4. Ouvre le fichier « code » choisi : code HTML+CSS+JS complet + prompt qui décrit le rendu visuel. Copie à l'identique.\n"
     "# 5. Jamais index.html (21 Mo compressé), jamais un effet recréé de mémoire, jamais une source externe.\n\n",
     f"## A. SITES FLASH — sites complets prêts à l'emploi, à reprendre à l'identique et personnaliser ({len(flash)})\n",
     f"- Tous les sites flash, par catégorie : {SITE}catalogue-flash.txt\n"]
I += [f"  - {cat} : {len(l)}\n" for cat, l in bycat.items()]
I.append(f"\n## B. COMPOSANTS — briques à ajouter dans un site ({len(comps)}, {len(byfam)} familles)\n")
I += [f"- {fam} ({n}) : {SITE}{fn}\n" for fam, (fn, n) in idx["comp"].items()]
I.append(f"\n## C. MES SITES — projets en production et réalisations de Brice ({len(sites)} + {len(real)})\n- {SITE}catalogue-mes-sites.txt\n")
I.append(f"\n## D. SÉLECTION DE L'ACCUEIL ({len(acc)})\n- {SITE}catalogue-accueil.txt\n")
I.append(f"\n## E. ICÔNES SVG ({sum(n for *_, n in icn)}, {len(icn)} catégories)\n")
I += [f"- {cat} ({n}) : {SITE}{fn}\n" for cat, fn, n in icn]
open(os.path.join(OUT, "catalogue.txt"), "w", encoding="utf-8").write("".join(I))
print(f"flash {len(flash)} cartes / {nflash_code} codes · composants {len(comps)} cartes / {ncomp_code} codes · accueil {len(acc)} · sites {len(sites)} · réalisations {len(real)} · icônes {sum(n for *_, n in icn)} · codes manquants {len(missing)}")
