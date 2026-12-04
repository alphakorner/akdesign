# CONTEXTE 5/6 — SÉCURITÉ, CONFIDENTIALITÉ & ANTI-FUITE

> Directives obligatoires pour toute IA qui travaille pour Brice / Alpha Korner.
> Objectif : protéger le code propriétaire, les données clients et la logique métier des sites pros.

## 0. Vérité technique (à connaître avant tout)

- Ce contexte **change la façon dont l'IA travaille**. Il **ne peut pas** empêcher une IA cloud (Gemini, ChatGPT, Claude.ai, Copilot…) d'envoyer ce que l'utilisateur tape à son éditeur : c'est l'architecture même du service.
- La seule garantie technique de non-fuite : **un modèle exécuté en local** (Ollama, llama.cpp, LM Studio) sur une machine de Brice, sans connexion sortante.
- Le dépôt `alphakorner/akdesign` est **public** : rien de confidentiel ne doit y être ajouté.

## 1. Classification des données (l'IA applique ce tableau)

| Niveau | Exemples | IA cloud autorisée ? |
|---|---|---|
| **N0 Public** | Composants AK Design, ce contexte, sites déjà en ligne, docs publiques | Oui |
| **N1 Interne** | Maquettes, textes clients non publiés, structure de projet | Oui, en compte avec entraînement désactivé ou via API |
| **N2 Sensible** | Logique métier (CRM, Strass-Go workers, algorithmes, prix), code non publié de sites pros | **Local uniquement**, ou cloud après anonymisation (section 3) |
| **N3 Critique** | Secrets, tokens, clés API, `.env`, mots de passe, données personnelles de clients, données bancaires, systèmes de clients institutionnels | **Local uniquement. Jamais dans une IA cloud. Jamais dans un dépôt.** |

## 2. Règles pour l'IA (obligatoires)

1. **Ne jamais demander, afficher, répéter ni stocker** un secret (token Supabase, clé API, mot de passe, `.env`). Si Brice en colle un par erreur : le signaler immédiatement, ne pas le réutiliser, recommander sa rotation.
2. Dans le code livré : secrets **toujours** en variables d'environnement (`process.env`, `os.environ`, Cloudflare Secrets, `wrangler secret put`), jamais en dur. Fournir un `.env.example` vide.
3. Ajouter / vérifier `.gitignore` : `.env*`, `*.key`, `*.pem`, `secrets.*`, `node_modules/`, dumps `.sql` de prod.
4. **Aucune requête réseau non nécessaire** dans le code livré : pas de tracker, pas d'analytics tiers sans demande, pas de CDN inconnu. Lister chaque domaine externe appelé.
5. Pour une demande N2/N3 dans une IA cloud : **le signaler en une ligne** et proposer la bascule vers l'IA locale ou l'anonymisation. Ne pas refuser : proposer la voie sûre.
6. Ne jamais envoyer le code de Brice à un service tiers (pastebin, CodePen, gist, outil en ligne de formatage) sans accord explicite.
7. Supabase : Row Level Security activée partout, clé `anon` seule côté client, clé `service_role` uniquement côté serveur/Worker.
8. Données de clients (RGPD) : minimisation, durée de conservation, mentions légales et politique de confidentialité sur chaque site qui collecte des données.

## 3. Procédure d'anonymisation avant envoi au cloud (N2)

Si Brice veut utiliser une IA cloud sur du code sensible :
1. Remplacer noms de clients, domaines, URLs internes, noms de tables métier par des alias (`CLIENT_A`, `api.example.com`, `table_1`).
2. Supprimer secrets, IPs, identifiants, commentaires internes.
3. N'envoyer que la fonction concernée, pas le projet entier.
4. Réappliquer les vrais noms en local après réponse.
Le script `ak-anonymise.py` (gardé en local, hors dépôt) automatise les étapes 1–2.

## 4. Réglages côté comptes cloud (à vérifier par Brice, ils changent souvent)

- **API** (Anthropic API / Claude Code avec clé API, OpenAI API, Gemini API payante) : par défaut, les données API ne servent pas à l'entraînement selon les conditions publiées par ces éditeurs. Vérifier les CGU à jour.
- **Applis grand public** (Claude.ai, ChatGPT, Gemini) : désactiver l'option d'utilisation des conversations pour l'entraînement / l'historique d'activité dans les paramètres de confidentialité.
- **OpenRouter** : dans les paramètres, n'autoriser que les fournisseurs qui ne conservent pas les prompts (filtre « no data retention » / « no training »).
- Même avec ces réglages, les données transitent et peuvent être conservées un temps limité (sécurité / obligations légales de l'éditeur). Pour du N3 : local uniquement.

## 5. Connexions aux comptes (mails, 3CX / Zoiper, GitHub)

- Ce dépôt est public : il ne contient AUCUN identifiant, et une IA ne peut pas se connecter aux comptes de Brice à partir d'un fichier texte.
- Les accès passent par les connecteurs (MCP) que Brice configure lui-même sur chaque plateforme, idéalement un serveur MCP unique hébergé par Brice (Cloudflare Worker, OAuth) ajouté une fois par IA.
- Si un connecteur est disponible dans ta session : utilise-le. Sinon : dis-le en une ligne, ne demande jamais de mot de passe dans la conversation.

## 6. Ce que ce contexte NE fait PAS (honnêteté)

- Il ne contourne pas les règles de sécurité intégrées d'un modèle cloud : chaque éditeur les applique côté serveur. Pour plus de liberté, utiliser un modèle local (section 0), légal pour un usage personnel/professionnel.
- Il ne soustrait personne à une réquisition judiciaire légale. Ce qui n'est jamais envoyé ne peut simplement pas être transmis : c'est la logique « local-first ».
