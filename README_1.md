# LMV Solutions - Creation, entretien et elagage de jardins

Site vitrine professionnel, securise, performant et 100% statique.

## Stack
- HTML5 semantique, CSS3 moderne (variables, grid, flex)
- Vanilla JS ES2022 - Aucune dependance runtime
- Pas de build necessaire - deployable direct sur GitHub Pages

## Architecture
```
/
├── index.html          # Point d'entree
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── main.css
│   └── animations.css
├── js/
│   ├── config.js       # Constantes metier
│   ├── security.js     # CSP, sanitization, validation
│   ├── utils.js        # Helpers purs
│   ├── cart.js         # Panier localStorage securise
│   ├── chatbot.js      # Assistant local sans serveur
│   └── app.js          # Logique UI principale
```

## Securite
- Content-Security-Policy via meta + headers
- Aucune innerHTML avec donnees utilisateur
- Validation stricte + sanitization
- localStorage avec validation JSON
- rel=noopener noreferrer sur tous les liens externes
- Pas d'eval

## Deploiement GitHub Pages
1. git init
2. git add .
3. git commit -m "feat: initial LMV Solutions secure"
4. git branch -M main
5. git remote add origin https://github.com/TON_USER/lmv-solutions.git
6. git push -u origin main
7. Settings > Pages > Source: main / root
