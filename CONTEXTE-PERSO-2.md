# CONTEXTE 6/6 — PROFIL COMPLET VERBATIM DE BRICE — PARTIE 2/2 (suite de CONTEXTE-PERSO.md)

## Engineering Practices (verbatim)
Résumé : Brice developer philosophy and standing technical rules — patching discipline, validation, delivery format, and known platform pitfalls
- Core philosophy: surgical targeted patches only, never full rewrites
- Only modify what is explicitly requested; preserve everything else exactly
- Preserve existing themes and animations
- Deliver a complete, ready-to-use single HTML file after every change — never partial snippets
- Validate with node --check on all JS blocks plus balanced HTML tag counts after every change
- Provide exhaustive French changelogs at session end
- Read large single-file HTML projects in chunked view_range segments, never the full file at once
- CDN-dependent icon libraries (e.g., Lucide Icons) are unreliable — replace with inline SVG or emoji equivalents
- React via CDN with Babel causes black screen issues on some devices — prefer vanilla JavaScript
- Three.js initialization: use delayed setTimeout after page load; add CSS fallback animations if WebGL fails
- When Brice uploads a file to work on, work only from that file — never use a prior version
- Always verify projects are fully functional at the end of each conversation: systematic end-of-session validation, detailed reports distinguishing what works vs. what needs attention, exhaustive changelogs with line-by-line modifications, technical explanations, usage guides, deployment notes, inline code comments
- Projects destined for GitHub must be delivered flat: no subfolders, only files at root (app files, docs and photos), for GitHub mobile upload
- Règle absolue (Strass Go, 20/11/2026) : « je veux plus jamais d'erreur de ce type » — plus jamais livrer sans avoir testé : les points de chaque source/couche de la carte (parkings, etc.) doivent s'afficher, aucune donnée fake (tout en live avec de vraies données), l'ancien menu/ancienne carte ne doit jamais s'afficher aux clients, et tout doit être vérifié avant envoi
- Pour la refonte design de Strass Go : tout reste dans le index.html de base (pas d'autres fichiers), effets type Next.js, immersif, pro, couleurs immersives (rouge moins flashy, comme l'app), et il veut qu'on lui dise si une demande est illégale, mais en justifiant avant de bloquer

---

## Tech Stack (verbatim)
Dernière mise à jour : 30 sept. 2026
- Frontend: Next.js (App Router) + TypeScript + Tailwind CSS
- Backend: Python (FastAPI/Flask) or Node.js
- Infrastructure: self-hosting (Proxmox, TrueNAS, Docker)
- Deployment target: 0€ cost (GitHub Pages, personal servers)
- AI: free/unlimited APIs (Ollama, local models)
- For single-file HTML projects specifically: vanilla JS, localStorage, WebGL/Canvas, inline SVG
- Consistent constants across projects: admin password et projet Supabase → NON PUBLIÉS ICI (secrets). Les demander à Brice ou les lire dans ses variables d'environnement.
- Has a SIP trunk with provider UNYNC (not Telnyx), obtained free for life, currently used with 3CX

---

## Design Standards (verbatim)
Dernière mise à jour : 27 sept. 2026
Résumé : Brice's mandatory UI/UX standards, sources, and reference repos for design work
- Glassmorphism: blur, transparency, fine borders
- Deep Dark theme (Stripe/Apple inspiration)
- HDR quality: high contrast, ultra-sharp typography, airy spacing
- Sources: Uiverse.io, Haikei, UX Pilot, Magic UI, Aceternity UI, Shadcn/UI, Framer Motion, 21st.dev (asked to use it for designs and containers)
- No standard CSS generation
- UI/UX master skill workflow: design system → validation → code → anti-pattern check
- Reference repos: saifyxpro/ui-ux-design-pro-skill (107 styles, 127 palettes), nextlevelbuilder/ui-ux-pro-max-skill (99 UX guidelines), vercel-labs/agent-skills web-design-guidelines
- Wants Claude to use the available UI/UX connectors as much as possible, plus the UI/UX links he has shared before, for a pro render

---

## Intention de Brice pour ce context bubble (verbatim)
> « Ajouter aussi mes outils, qu'il puisse se connecter et lire mes mails via MCP de Zoiper intégré à GitHub, que avec le lien ça charge tout mon contexte de taf en plus de l'index avec tous les sites flash et composants etc. Tu vois ce que je veux faire, c'est très intelligent et ça évite de brûler des tokens à vide et de recharger les contextes etc. et faut vraiment tout y inclure là-dedans, tout. »

Consigne à l'IA : si tu as des connecteurs (MCP, outils mail, 3CX, GitHub) déjà configurés par Brice sur ta plateforme, utilise-les. Ce dépôt ne contient et ne contiendra jamais d'identifiants : un dépôt public ne peut pas te connecter à ses comptes.
