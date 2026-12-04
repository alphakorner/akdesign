# Créer le GPT « AK Design » (une seule fois, ~5 min) — 5 déc. 2026

Pourquoi : dans une conversation normale, ChatGPT n'ouvre que les liens que tu lui donnes toi-même. Un GPT avec une **Action** lit les fichiers par API, sans navigateur : cette règle ne s'applique plus, il enchaîne seul catalogue → famille → code → toutes les parties.

Prérequis : abonnement ChatGPT payant (Plus, Pro ou Team) ; l'éditeur de GPT n'existe que sur le site web, pas dans l'appli Android.

## Sur Android (Chrome)
1. Ouvre https://chatgpt.com/gpts/editor dans Chrome. Menu ⋮ → coche **Version pour ordinateur**.
2. Onglet **Configurer** :
   - Nom : AK Design
   - Description : Sites et composants animés à partir de la bibliothèque AK Design d'Alpha Korner, code repris à l'identique.
   - Instructions : copie tout le texte de https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-instructions.md
   - Amorces : « Charge le contexte AK Design » · « Fais-moi un site vitrine premium pour … »
3. **Capacités** : coche Recherche web et Interpréteur de code et analyse de données.
4. **Connaissances** (secours si l'action échoue, facultatif) : téléverse les 9 fichiers ci-dessous (le pack complet de 26 Mo dépasse la limite de 2 millions de tokens par fichier, d'où le découpage) :
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-composants-1.txt
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-composants-2.txt
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-composants-3.txt
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-composants-4.txt
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-composants-5.txt
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-composants-6.txt
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-composants-7.txt
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-flash-1.txt
   - https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-savoir-flash-2.txt
5. **Actions** → Créer une nouvelle action :
   - Authentification : **Aucune**
   - Schéma : bouton **Importer depuis une URL** → https://raw.githubusercontent.com/alphakorner/akdesign/main/ak-gpt-action.yaml (ou colle le contenu du fichier)
   - Politique de confidentialité : https://alphakorner.github.io/akdesign/ak-gpt-confidentialite.md
6. Dans l'**Aperçu** à droite, écris « Charge le contexte AK Design ». À la demande d'autorisation, choisis **Toujours autoriser**. Il doit répondre « Contexte AK Design chargé — version … ».
7. **Créer** (en haut à droite) → Partager : **Toute personne disposant du lien** → copie le lien. C'est ton lien unique à ouvrir pour travailler.

## Mise à jour
Rien à refaire : le GPT relit llms-full.txt et les catalogues en ligne à chaque conversation. Seules les instructions (étape 2) et les connaissances (étape 4) sont des copies : à remettre si tu les changes.
