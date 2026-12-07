# Knowns UI — source de la page « New effet : thème complet »

Page publiée : `knowns-ui/` (https://alphakorner.github.io/akdesign/knowns-ui/), ouverte depuis la tuile « New effet : thème complet » du menu Composants.

- `registry/` : code source officiel de Knowns UI (tier gratuit), recopié à l'identique depuis https://github.com/knowns-dev/knowns-ui (commit e0f3590). Licence MIT : voir `LICENSE`.
- `src/demos/` : exemples d'utilisation de chaque variante (écrits pour AK Design ; le code des composants n'est pas modifié).
- `src/App.tsx`, `src/app.css` : la page vitrine (onglets de variantes, copier l'exemple, code source complet + dépendances, commande `npx shadcn`).

Reconstruire :

```bash
cd knowns-ui-src
npm ci
OUT_DIR=../knowns-ui npx vite build && cp LICENSE ../knowns-ui/LICENSE.txt
```
