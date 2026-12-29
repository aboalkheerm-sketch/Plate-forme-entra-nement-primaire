# Entraînement CE2-CM1

Site d’entraînement pour un enfant de CE2-CM1 et ses copains, dans un univers de football.

- `site/` : le site (HTML, CSS, JavaScript, sans étape de construction). `compte.js` gère la connexion et la sauvegarde en ligne.
- `serveur/` : le serveur Cloudflare (comptes, invitations, progression). Les données sont dans un Durable Object SQLite placé en Europe.
- `wrangler.jsonc` : la configuration Cloudflare. Le nom du projet doit rester `entrainement-primaire`.

## Mise en ligne

Dans Cloudflare : Workers & Pages, Create application, GitHub, choisir ce dépôt, nom `entrainement-primaire`, commande de déploiement `npx wrangler deploy`.
Ouvrir ensuite le site aussitôt : la première personne qui l’ouvre crée le compte du parent.

Correction automatique de l’atelier d’écriture (facultatif) : ajouter le secret `ANTHROPIC_API_KEY` dans les réglages du projet. Sans elle, les textes sont gardés pour être lus par un adulte.

## Essai en local

`npm install` puis `npx wrangler dev --var LOCAL:1`

Ne jamais mettre dans ce dépôt une sauvegarde contenant les réponses d’un enfant : il est public.
