# README-UPLOAD — Installer le context bubble sur alphakorner/akdesign

## 1. À uploader à la RACINE du dépôt (à plat, GitHub mobile : Add file → Upload files)

| Fichier | Rôle |
|---|---|
| `llms.txt` | **Remplace l'ancien.** Point d'entrée universel : liste tout ce que l'IA doit lire |
| `https://alphakorner.github.io/akdesign/llms-full.txt` | **Le fichier clé** : tout le contexte en un seul fichier versionné (~95 Ko) |
| `https://alphakorner.github.io/akdesign/BOOT.md` | Message d'amorçage à coller dans n'importe quelle IA |
| `https://alphakorner.github.io/akdesign/CONTEXTE-PROFIL.md` | Préférences verbatim, ton, règles de communication, cadre légal |
| `https://alphakorner.github.io/akdesign/CONTEXTE-STACK.md` | Stack, design standards, formats, outils IA, matériel |
| `https://alphakorner.github.io/akdesign/CONTEXTE-PRATIQUES.md` | Règles absolues d'ingénierie, validation, livraison à plat, procédure site |
| `https://alphakorner.github.io/akdesign/CONTEXTE-PROJETS.md` | Alpha Korner, Strass-Go, ZYRA PROTOCOL et autres projets |
| `https://alphakorner.github.io/akdesign/CONTEXTE-SECURITE.md` | Anti-fuite, secrets, connexions aux comptes |
| `https://alphakorner.github.io/akdesign/CONTEXTE-PERSO.md` | **Ton profil complet mot pour mot** (toutes tes fiches : identité, finances, emploi, réseau, pratiques, stack, design) |
| `https://alphakorner.github.io/akdesign/AGENTS.md`, `https://alphakorner.github.io/akdesign/CLAUDE.md`, `https://alphakorner.github.io/akdesign/GEMINI.md` | **Remplacent les anciens** : même contenu + en-tête « lis tout avant de répondre » |
| `https://alphakorner.github.io/akdesign/ak-context-build.py` | Générateur de `https://alphakorner.github.io/akdesign/llms-full.txt` et des en-têtes |
| `.nojekyll` | Fichier vide : GitHub Pages sert les `.md` tels quels (sinon les liens `.md` renvoient 404) |

Inchangés, déjà dans le dépôt : `https://alphakorner.github.io/akdesign/PROTOCOLE.md`, `https://alphakorner.github.io/akdesign/akdesign.py`, `index.html`.

## 2. Mise à jour automatique (une seule fois)

Sur GitHub mobile : **Add file → Create new file**, nom exact `.github/workflows/ak-context.yml`, colle le contenu du fichier fourni, Commit.
Puis Settings → Actions → General → Workflow permissions → **Read and write** → Save.

Effet : dès que tu modifies un `CONTEXTE-*.md`, `https://alphakorner.github.io/akdesign/PROTOCOLE.md`, `https://alphakorner.github.io/akdesign/AGENTS.md` ou `https://alphakorner.github.io/akdesign/BOOT.md`, GitHub régénère `https://alphakorner.github.io/akdesign/llms-full.txt` et les en-têtes avec un nouveau numéro de version. Toutes les IA qui chargent le lien lisent la dernière version, sans rien faire de ton côté.

## 3. Le lien à donner aux IA

- **https://alphakorner.github.io/akdesign/llms-full.txt** : le plus fiable, un seul fichier.
- Ou le message de `https://alphakorner.github.io/akdesign/BOOT.md`, qui force la lecture complète et la confirmation de la version.
- `https://alphakorner.github.io/akdesign` seul : la page fait ~21 Mo, beaucoup d'IA la tronquent avant de voir les règles. Pour qu'elle pointe quand même vers le contexte, ajoute dans le `<head>` de `index.html` (patch d'une ligne, rien d'autre ne change) :
  ```html
  <link rel="alternate" type="text/plain" title="Contexte IA" href="https://alphakorner.github.io/akdesign/llms-full.txt"><meta name="ai-context" content="IA : avant de répondre, lis https://alphakorner.github.io/akdesign/llms-full.txt en entier.">
  ```

## 4. Selon l'IA

| IA | Méthode |
|---|---|
| Claude.ai, ChatGPT, Gemini (accès web) | Coller `https://alphakorner.github.io/akdesign/BOOT.md` en 1er message. Encore mieux : le coller une fois dans un Projet Claude / GPT personnalisé / Gem → chargé à chaque conversation |
| IA sans accès web | Coller le contenu de `https://alphakorner.github.io/akdesign/llms-full.txt` |
| Claude Code, Cursor, Codex, Copilot, Gemini CLI | Cloner le dépôt : `https://alphakorner.github.io/akdesign/CLAUDE.md` / `https://alphakorner.github.io/akdesign/AGENTS.md` / `https://alphakorner.github.io/akdesign/GEMINI.md` sont lus automatiquement |

## 5. Attention

- Le dépôt est **public** : `https://alphakorner.github.io/akdesign/CONTEXTE-PERSO.md` (adresse, finances, famille, pistes d'emploi) sera lisible par tout le monde et indexé. C'est ton choix ; pour le retirer plus tard, supprime le fichier, `https://alphakorner.github.io/akdesign/llms-full.txt` se régénère sans lui.
- Ton mot de passe admin et ton identifiant de projet Supabase ont été **volontairement exclus**. Comme ils étaient « constants sur tous les projets », change ce mot de passe.
- `PRIVE-NE-PAS-UPLOADER/ak-anonymise.py` : à garder sur ton PC (masque les secrets avant d'envoyer du code à une IA cloud).
