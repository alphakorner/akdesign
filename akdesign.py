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
