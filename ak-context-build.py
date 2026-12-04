#!/usr/bin/env python3
"""AK Design — générateur du context bubble.
Usage (à la racine du dépôt akdesign) :  python3 -I ak-context-build.py [dossier]
Produit / met à jour :
  - llms-full.txt   : l'ESSENTIEL (< 10 Ko, généré depuis ESSENTIEL.txt) ; contexte-complet.txt : tout concaténé
  - en-tête « CONTEXT BUBBLE » en haut de AGENTS.md, CLAUDE.md, GEMINI.md (idempotent)
Lancé automatiquement par la GitHub Action .github/workflows/ak-context.yml à chaque push.
"""
import os, sys, subprocess, datetime, re

ROOT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else ".")
SITE = "https://alphakorner.github.io/akdesign"
RAW = "https://raw.githubusercontent.com/alphakorner/akdesign/main"
CONTEXTE = ["CONTEXTE-PROFIL.md", "CONTEXTE-STACK.md", "CONTEXTE-PRATIQUES.md",
            "CONTEXTE-PROJETS.md", "CONTEXTE-SECURITE.md", "CONTEXTE-PERSO.md", "CONTEXTE-PERSO-2.md"]
FULL_ORDER = ["BOOT.md"] + CONTEXTE + ["PROTOCOLE.md", "PROTOCOLE-2.md", "catalogue.txt", "AGENTS.md"]
AGENT_FILES = ["AGENTS.md", "CLAUDE.md", "GEMINI.md"]
BEGIN, END = "<!-- AK-CONTEXT-BUBBLE:BEGIN -->", "<!-- AK-CONTEXT-BUBBLE:END -->"


def read(name):
    p = os.path.join(ROOT, name)
    return open(p, encoding="utf-8").read() if os.path.exists(p) else None


def version():
    if os.environ.get("AK_VERSION"): return os.environ["AK_VERSION"]
    d = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")
    try:
        sha = subprocess.run(["git", "-C", ROOT, "rev-parse", "--short", "HEAD"],
                             capture_output=True, text=True).stdout.strip()
    except OSError:
        sha = ""
    return f"{d}" + (f"+{sha}" if sha else "")


def strip_bubble(txt):
    return re.sub(re.escape(BEGIN) + r".*?" + re.escape(END) + r"\n*", "", txt, flags=re.S)


def header_block(v):
    links = "\n".join(f"{i}. {SITE}/{f}" for i, f in enumerate(CONTEXTE + ["PROTOCOLE.md", "PROTOCOLE-2.md"], 1))
    return f"""{BEGIN}
# CONTEXT BUBBLE AK DESIGN — LECTURE OBLIGATOIRE (version {v})

Tu travailles pour **Brice Jacotet** (Alpha Korner / Groupe Alpha Nex Strasbourg).
**Lis TOUS ces fichiers EN ENTIER avant de répondre** (l'essentiel en un fichier de moins de 5 Ko : {SITE}/llms-full.txt) :

{links}

Règles immédiates : réponds exclusivement en français, ton ingénieur à ingénieur, zéro blabla.
**Ne prends de composants, effets, sites et icônes QUE depuis cette bibliothèque AK Design.**
**REPRISE STRICTEMENT IDENTIQUE : code, animations, effets, durées, easing, shaders, particules, interactions et structure sont recopiés à l'identique, sans simplification, allègement, « optimisation » ni réécriture, et sans limite sur le nombre d'effets. On ne change que le contenu du client (textes, images, logo, liens, langue) et ses couleurs de marque.**
**Code SANS terminal** : {SITE}/catalogue.txt (version à liens cliquables : {SITE}/catalogue.html). Chaque lien est une URL complète ; fichiers < 4 Ko, les longs en parties …-p2.txt chaînées à lire toutes. SITES FLASH ({SITE}/catalogue-flash.txt : sites complets prêts à l'emploi, repris à l'identique puis personnalisés) et COMPOSANTS (URL des 23 familles dans le catalogue : briques à ajouter). Chaque fichier = code HTML+CSS+JS complet + prompt visuel. Jamais l'index.html de la bibliothèque.
Livrables complets, validés (node --check + balises équilibrées), livrés à plat ; changelog exhaustif en fin de session.
Point légal : justifie précisément et propose l'alternative, ne bloque pas le reste.
Sécurité : jamais de secret dans le code ni dans la conversation ; code sensible → IA locale (CONTEXTE-SECURITE.md).
{END}

"""


def main():
    v = version()
    missing = [f for f in FULL_ORDER if read(f) is None]
    # 1. en-tête dans les fichiers agents
    for f in AGENT_FILES:
        t = read(f)
        if t is None:
            continue
        new = header_block(v) + strip_bubble(t).lstrip("\n")
        if new != t:
            open(os.path.join(ROOT, f), "w", encoding="utf-8").write(new)
    # 2. llms-full.txt
    parts = [f"# AK DESIGN — CONTEXT BUBBLE COMPLET\n# VERSION : {v}\n# Source : {SITE}\n"
             f"# Fichiers inclus : {', '.join(f for f in FULL_ORDER if f not in missing)}\n"
             "# Instruction : lis ce fichier EN ENTIER avant de répondre, puis applique-le à 100 %.\n"]
    for f in FULL_ORDER:
        t = read(f)
        if t is None:
            continue
        parts.append(f"\n\n{'=' * 78}\n# FICHIER : {f}  ({SITE}/{f})\n{'=' * 78}\n\n{strip_bubble(t).strip()}\n")
    parts.append(f"\n\n# FIN DU CONTEXTE — VERSION {v}\n")
    open(os.path.join(ROOT, "contexte-complet.txt"), "w", encoding="utf-8").write("".join(parts).replace("CONTEXT BUBBLE COMPLET", "CONTEXTE INTÉGRAL (agents avec terminal ; les IA web lisent llms-full.txt)"))
    # llms-full.txt = essentiel < 10 Ko, lisible sans troncature par les outils web (Gemini coupe vers 14 Ko)
    ess = read("ESSENTIEL.txt")
    if ess:
        open(os.path.join(ROOT, "llms-full.txt"), "w", encoding="utf-8").write(ess.replace("{V}", v).replace("{S}", SITE + "/"))
    size = os.path.getsize(os.path.join(ROOT, "llms-full.txt")) * 1024 // 1024
    print(f"OK version {v} — llms-full.txt {size // 1024} Ko — manquants : {missing or 'aucun'}")


if __name__ == "__main__":
    main()
