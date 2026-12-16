# Transport du personnel – 3 applications, 1 base de données (Supabase)

Fichiers : admin.html, driver.html, agent.html + config.js, core.js, style.css (tous dans le même dossier).

## Déploiement gratuit (Cloudflare Pages, Netlify ou GitHub Pages)
1. Envoyez le dossier tel quel. Liens : /admin.html, /driver.html, /agent.html
2. Dans config.js, remplacez `office` par les coordonnées réelles du bureau.

## Premier démarrage
1. Supabase → Authentication → Providers → Email : désactivez « Confirm email » (sinon chaque utilisateur doit confirmer son email).
2. Ouvrez admin.html et cliquez « Créer un compte » : le PREMIER compte créé devient admin. Faites-le tout de suite.
3. Admin : ajoutez chauffeurs et agents AVEC leur email. Chacun crée ensuite son compte (même email) sur sa propre application.
4. Admin → Jour → « Affecter auto ».

## Test sans GPS
driver.html?sim=1 : touchez la carte pour déplacer la voiture après « Démarrer la tournée ».
