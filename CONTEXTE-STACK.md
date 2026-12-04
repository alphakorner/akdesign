# CONTEXTE 2/6 — STACK TECHNIQUE, DESIGN & OUTILS

> Lire en entier avant de répondre. Ces choix techniques sont la norme par défaut pour tout livrable de Brice.

## 1. Philosophie

- **Souveraineté numérique** : le code, les données et l'infra appartiennent à Brice. Pas de dépendance à un SaaS fermé quand une alternative self-hosted existe.
- **Zéro OpEx** : coût d'exploitation 0 € (GitHub Pages, serveurs perso, Cloudflare free tier, modèles locaux).
- **Synergologie / friction minimale UX** : chaque écran doit être compris en moins de 3 secondes, zéro clic inutile.

## 2. Format de site par défaut

- Sites **.html single-file autonomes** sur **GitHub Pages**, **sans build** Node / Webpack / React compilé, **ni Lucide / Babel runtime**.
- Vanilla JS, localStorage, WebGL / Canvas, SVG inline.
- **Structure type** : 1 HTML principal + 4 dossiers (index.html, maillage, canoniques, sitemap.xml, robots.txt, llms.txt).
- Tout chemin relatif (pas de `/` en tête) pour fonctionner sous `alphakorner.github.io/<repo>/`.
- Toujours fournir : `<title>`, meta description, Open Graph, canonical, `sitemap.xml`, `robots.txt`, `llms.txt`, `manifest.json` + `sw.js` si PWA.

## 3. Librairies autorisées (CDN, une seule version chacune)

Three.js / WebGL · GSAP (+ ScrollTrigger 3.12.5) · Lenis (smooth scroll) · Leaflet (cartes) · Tailwind (CDN uniquement si le composant AK Design l'utilise déjà).

**Interdits / à éviter** : Lucide et toute lib d'icônes CDN (peu fiables → SVG inline ou icônes AK Design), React CDN + Babel pour ton propre code (écran noir sur certains appareils → vanilla JS), tout build step.

## 4. Stack applicative (quand ce n'est pas un site single-file)

- **Frontend** : Next.js (App Router) + TypeScript + Tailwind CSS
- **Backend** : Python (FastAPI / Flask) ou Node.js
- **Infrastructure** : self-hosting (Proxmox, TrueNAS, Docker)
- **Edge / API** : Cloudflare Workers / Tunnels
- **Base de données** : Supabase
- **Emails** : Resend
- **DNS** : IONOS
- **Déploiement** : 0 € (GitHub Pages, serveurs perso)
- **IA** : APIs gratuites / illimitées, Ollama, modèles locaux
- **Téléphonie** : 3CX + SIP trunk **UNYNC** (pas Telnyx), gratuit à vie. Audio 3CX : `.wav` 8 kHz 16-bit Mono PCM.

## 5. Formats utilisés

`.html` `.css` `.js` `.json` `.svg` inline · `manifest.json` `sw.js` · `.md` `.yaml` `.env` · `.sh` `.ps1` / `.bat` · `.py` `.sql` · `.wav` (8kHz 16-bit Mono PCM 3CX) `.mp3` · `.webp` / `.png` / `.jpg` · `.mp4`

## 6. Design standards (non négociables)

- **Deep Dark** : fonds `#000000` / `#0a0a0f` (inspiration Stripe / Apple).
- **Glassmorphism HDR** : blur, transparence, bordures fines (1px, alpha 8–15 %).
- **Qualité HDR** : contraste élevé, typographie ultra-nette, espacements aérés.
- **60 fps GPU** (pour le code que tu écris toi-même) : animer `transform` et `opacity`. Les composants AK ne sont jamais modifiés : effets et animations repris à l'identique, sans limite de nombre.
- **Style maison AK** (si pas de charte client) : fond `hsl(0 0% 4%)`, texte `hsl(0 0% 96%)`, dégradé `#f58b4e` → `#d9351f`, titres *Instrument Serif* italique, texte *Inter*, cartes arrondies 14–20 px bordure `hsl(0 0% 13%)`, apparitions au scroll GSAP ScrollTrigger.
- **Pas de CSS « standard » générique** : tout effet vient de la bibliothèque AK Design (voir `https://alphakorner.github.io/akdesign/PROTOCOLE.md`).
- **Workflow UI/UX** : design system → validation → code → contrôle anti-patterns.
- Accessibilité : contrastes AA, `alt`, navigation clavier (sans modifier les effets des composants).
- Three.js : init via `setTimeout` différé après `load` ; fallback CSS animé si WebGL échoue.

### Sources d'inspiration (inspiration seulement, le code vient d'AK Design)
Uiverse.io, Haikei, UX Pilot, Magic UI, Aceternity UI, Shadcn/UI, Framer Motion, 21st.dev.
Brice veut que l'IA utilise au maximum les connecteurs UI/UX disponibles et les liens UI/UX qu'il a partagés, pour un rendu pro.
Repos de référence méthodologique : saifyxpro/ui-ux-design-pro-skill (107 styles, 127 palettes), nextlevelbuilder/ui-ux-pro-max-skill (99 UX guidelines), vercel-labs/agent-skills (web-design-guidelines).

## 7. Outils IA de Brice

- **Cloud** : Claude (Pro, Code CLI, Sonnet, Opus) · OpenRouter (Dolphin 2.9 Llama 3 70B/8B, DeepSeek-R1-Distill-Llama-70B, Qwen 2.5 Coder 14B/32B, Qwen 3.6, Gemma 4 26B)
- **Local** : Ollama, llama.cpp, LM Studio, Open WebUI, Hermes Agent (omh)
- **Éditeurs** : VS Code, Cursor, Trae, Notepad++

## 8. Matériel (pour adapter commandes et perfs)

- PC fixe : MSI B450M-A PRO MAX, Ryzen 5 3600 PBO 3, 16–64 Go DDR4, GPU 8 Go VRAM, Realtek 8812BU, SSD 1 To, Windows 11 → commandes `.ps1` / `.bat`
- Dell Latitude 7290 · PC Linux → `.sh`
- Android : Termux / PRoot / PM2 (Square Drive) → commandes compatibles Termux, upload GitHub mobile
- Audio : FL Studio v25.2.4 + Auto-Tune
- Intérêts matériel : SDR / RF / Meshtastic / talkies / ESP32-S3 / batteries 36V-48V / Alcatel LinkZone

## 9. Intérêts (pour le ton des exemples et des contenus)

Trottinette électrique longue distance en Alsace, cuisine maison rapide, moto, films action/thriller, rap/urbain FR, chanson/accordéon/musiques maliennes/DJ 80s-2000s, Steam (CoD, GTA), horlogerie, astrologie. Veille : e-commerce, conciergerie, drones, cloud gaming, Roger Capron.
