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
│  └─ style.css    mise en page responsive (mobile first)
└─ README.md
```

Pas de dossier `js/` ni `img/` : la page n'a besoin d'aucun script ni d'aucune image, ce qui la rend plus légère et plus rapide.

## Choix techniques

- **HTML sémantique** : un seul `<h1>`, puis `<h2>` pour chaque section et `<h3>` pour les éléments ; balises `header`, `nav`, `main`, `section`, `article`, `footer`.
- **Responsive** : CSS mobile first, grille CSS (`grid`) et `flexbox`, deux media queries (640 px et 900 px), aucun défilement horizontal.
- **Accessibilité** : police ≥ 16 px, contrastes élevés (texte foncé sur fond clair, blanc sur bleu foncé), focus clavier bien visible, lien « Aller au contenu principal », liens explicites.
- **SEO** : `<title>` descriptif, `<meta name="description">`, `lang="fr"`, ancres lisibles (`#competences`, `#projets`…).
- **Performance** : une seule feuille CSS d'environ 4 ko, police système (aucune police web), pas de Bootstrap ni de JavaScript.

## Publication (GitHub Pages)

1. Settings → Pages.
2. Source : « Deploy from a branch » → branche `main` → dossier `/ (root)`.
3. Enregistrer, attendre 1 à 2 minutes, puis ouvrir l'URL du site sur ordinateur et sur téléphone.

## Auto-évaluation

| Outil | Résultat |
|---|---|
| W3C (https://validator.w3.org/) | … erreur(s) / … avertissement(s) |
| Outiref (https://www.outiref.fr/) | H1 unique : … ; hiérarchie H2–H3 : … |
| PageSpeed mobile (https://pagespeed.web.dev/?hl=fr) | Performance … · Accessibilité … · Bonnes pratiques … · SEO … |

### Améliorations entre la V1 et la version finale

- V1 : CV Word transformé en page HTML (contenu repris de `cv.md`).
- Suppression des données personnelles du CV papier (téléphone, adresse, e-mail, date de naissance, situation familiale) pour respecter la consigne de confidentialité.
- Bootstrap retiré au profit d'une petite feuille CSS : moins de fichiers à charger, meilleur score de performance.
- Ajout de la `meta description`, d'un `<title>` précis et de la navigation par ancres.
- Ajout d'un lien d'évitement et d'un focus visible pour la navigation au clavier.
- … (à compléter avec les corrections demandées par les validateurs)
