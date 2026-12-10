# LMV Solutions – Site vitrine

Site statique (HTML + CSS + JavaScript) prêt pour **GitHub Pages**. Aucun serveur, aucune clé, aucune donnée sensible.

## Structure

```
index.html        Page unique (CSP + chargement des scripts)
css/style.css     Styles du site
js/images.js      Chemins des images
js/app.js         Application React (code du site)
assets/img/       Photos, logo et favicon
.nojekyll         Désactive Jekyll sur GitHub Pages
```

## Mise en ligne sur GitHub Pages

1. Crée un dépôt GitHub et envoie-y **le contenu** de ce dossier (`index.html` doit être à la racine).
2. Dépôt → **Settings → Pages** → *Deploy from a branch* → branche `main`, dossier `/ (root)` → **Save**.
3. Le site est disponible sur `https://<ton-compte>.github.io/<nom-du-depot>/`.

## Sécurité intégrée

- **Content-Security-Policy** (balise `<meta>` dans `index.html`) : scripts limités à ce dépôt, Tailwind et cdnjs ; pas de `eval`, pas de plug-ins, pas d’iframe hors YouTube (mode sans cookies).
- Plus aucun script en ligne dans `index.html` : tout le code est dans `js/`.
- Liens externes en `rel="noopener noreferrer"`, politique `referrer` stricte.
- Aucun secret ni clé API dans le code. Le panier reste dans le navigateur du visiteur (`localStorage`).

## Limites à connaître

- GitHub Pages ne permet pas d’ajouter des en-têtes HTTP (`X-Frame-Options`, `frame-ancestors`, HSTS géré par GitHub). Pour ça, passe par Cloudflare ou Netlify.
- Tailwind est chargé via son CDN de développement. Pour un site 100 % autonome et plus rapide, compile le CSS avec la CLI Tailwind puis retire le script CDN et la ligne correspondante dans la CSP.
- Si la CSP bloque quelque chose, ouvre la console du navigateur (F12) : l’erreur indique la source à autoriser.
