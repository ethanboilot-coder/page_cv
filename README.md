# page_cv – CV en ligne d'Ethan Boilot

CV web statique (HTML + CSS, sans framework) réalisé pour le TP « CV Web – page HTML statique » (BTS SIO), publié avec GitHub Pages.

- **Dépôt GitHub :** https://github.com/ethanboilot-coder/page_cv
- **Site en ligne :** https://ethanboilot-coder.github.io/page_cv/

> Confidentialité : aucune donnée personnelle sensible (ni téléphone, ni adresse, ni e-mail). Le seul moyen de contact est le profil GitHub.

## Arborescence

```
.
├─ index.html      page du CV
├─ cv.md           contenu du CV rédigé en Markdown (étape 1 du TP)
├─ css/
│  └─ style.css    mise en page responsive (mobile first) et décor spatial
├─ js/
│  └─ app.js       petit script de l'animation du trou noir (chargé avec defer)
└─ README.md
```

Pas de dossier `img/` : la page n'utilise aucune image (tout le décor est en CSS et en SVG intégré), ce qui la rend plus légère et plus rapide.

## Choix techniques

- **HTML sémantique** : un seul `<h1>`, puis `<h2>` pour chaque section et `<h3>` pour les éléments ; balises `header`, `nav`, `main`, `section`, `article`, `footer`.
- **Responsive** : CSS mobile first, grille CSS (`grid`) et `flexbox`, deux media queries (640 px et 900 px), aucun défilement horizontal.
- **Accessibilité** : police ≥ 16 px, contrastes élevés (texte foncé sur fond clair, blanc sur bleu foncé), focus clavier bien visible, lien « Aller au contenu principal », liens explicites.
- **SEO** : `<title>` descriptif, `<meta name="description">`, `lang="fr"`, ancres lisibles (`#competences`, `#projets`…).
- **Performance** : une seule feuille CSS (environ 25 ko), police système (aucune police web), pas de Bootstrap ; un seul petit script, chargé avec `defer`.

## Publication (GitHub Pages)

1. Settings → Pages.
2. Source : « Deploy from a branch » → branche `main` → dossier `/ (root)`.
3. Enregistrer, attendre 1 à 2 minutes, puis ouvrir l'URL du site sur ordinateur et sur téléphone.

## Auto-évaluation

Tests faits le 14/12/2026 sur https://ethanboilot-coder.github.io/page_cv/

| Outil | Résultat |
|---|---|
| W3C (https://validator.w3.org/) | **0 erreur, 0 avertissement** |
| Outiref (https://www.outiref.fr/) | **H1 unique** (« Ethan Boilot ») ; hiérarchie **H2 → H3 correcte**, sans niveau sauté ; title de 67 caractères (12 mots, affiché en entier par Google) |
| PageSpeed mobile (https://pagespeed.web.dev/?hl=fr) | Performance **100** · Accessibilité **100** · Bonnes pratiques **100** · SEO **100** |

### Analyse

- Les très bons scores PageSpeed viennent du choix de ne pas utiliser Bootstrap ni JavaScript : la page charge un seul fichier CSS d'environ 4 ko et la police du système.
- L'accessibilité à 100 s'explique par les contrastes forts, la taille de police de 16 px, le lien d'évitement et le focus visible au clavier.
- Remarque d'Outiref non corrigée : l'URL contient un tiret bas (`page_cv`). C'est le nom de dépôt imposé par le TP, je l'ai donc gardé.

### Améliorations entre la V1 et la version finale

- V1 : CV Word transformé en page HTML (contenu d'abord rédigé dans `cv.md`).
- Suppression des données personnelles du CV papier (téléphone, adresse, e-mail, date de naissance, situation familiale) pour respecter la consigne de confidentialité ; contact uniquement par le profil GitHub.
- Bootstrap retiré au profit d'une petite feuille CSS : moins de fichiers à charger, meilleur score de performance.
- Ajout d'un `<title>` précis, de la `meta description` et de la navigation par ancres.
- Ajout d'un lien d'évitement et d'un focus visible pour la navigation au clavier.
- Nouveau thème « galaxie » : fond étoilé et nébuleuses dessinés uniquement en CSS (dégradés, aucune image), cartes en verre dépoli, chronologie façon constellation ; animation coupée si l'utilisateur a demandé moins de mouvements (`prefers-reduced-motion`).
- Menu de navigation transformé en planètes du système solaire (de Mercure à Uranus), dessinées en CSS ; le texte de chaque lien reste le nom de la section pour l'accessibilité.
- La même planète est affichée devant le titre de chaque section, pour faire le lien visuel avec le menu.
- Décor spatial animé en arrière-plan : galaxies spirales qui tournent, trou noir avec disque d'accrétion, étoiles qui scintillent, étoiles filantes, comète, satellite, petites fusées et voiture volante rouge à réacteurs pilotée par un astronaute qui passent de temps en temps, et un petit système solaire qui explose en supernova puis se reforme. Un crocodile intergalactique en armure futuriste sort du trou noir, traverse l'espace et se fait souffler par l'explosion (les deux animations partagent le même cycle de 40 s pour rester synchronisées). Tout est en CSS et en petits SVG intégrés (aucune image), seules `transform` et `opacity` sont animées, le décor est masqué pour les lecteurs d'écran (`aria-hidden`) et figé si l'utilisateur demande moins d'animations.
- Easter egg : un clic sur le trou noir aspire toute la page en spirale ; 5 secondes plus tard, tout réapparaît dans une explosion. Petit script `js/app.js` chargé avec `defer`, API Web Animations, bouton accessible au clavier avec un libellé (`aria-label`), version simplifiée (fondu) si l'utilisateur demande moins d'animations.
- « Combo cosmique » : si l'on clique sur le trou noir pendant l'explosion du système solaire, le script le détecte (en lisant la progression de l'animation CSS avec `getAnimations()`) et joue un autre effet : la page tremble et s'étire en « spaghettis » en changeant de couleur, le trou noir devient un trou blanc, puis tout ressort depuis le système solaire dans une explosion arc-en-ciel.
- Un clic sur le crocodile le fait danser (avec des notes de musique) tout en continuant son trajet : un bouton invisible suit sa position avec `requestAnimationFrame`.
- Ajout d'un numéro de version au fichier CSS (`style.css?v=11`) pour que les navigateurs chargent tout de suite le nouveau style.
- Après l'audit Outiref : `meta description` allongée de 163 à plus de 200 caractères, comme conseillé (200 à 300 signes), avec des mots-clés utiles (Saint-Étienne, réseau, stages).
