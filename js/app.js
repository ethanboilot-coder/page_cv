/* CV Ethan Boilot – easter egg du trou noir
   Clic sur le trou noir : toute la page est aspirée en spirale,
   l'écran reste vide 5 secondes, puis tout réapparaît dans une explosion.
   Utilise l'API Web Animations (aucune bibliothèque). */
(() => {
  const bouton = document.querySelector('.bouton-trou-noir');
  const trou = document.querySelector('.trou-noir');
  if (!bouton || !trou || !Element.prototype.animate) return;

  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let enCours = false;

  // Le bouton invisible suit la position du trou noir (qui change sur mobile)
  const placerBouton = () => {
    const r = trou.getBoundingClientRect();
    const taille = Math.max(r.width, 48); // zone de clic d'au moins 48 px
    bouton.style.width = taille + 'px';
    bouton.style.height = taille + 'px';
    bouton.style.left = (r.left + r.width / 2 - taille / 2) + 'px';
    bouton.style.top = (r.top + r.height / 2 - taille / 2) + 'px';
  };
  placerBouton();
  bouton.hidden = false;
  window.addEventListener('resize', placerBouton);

  const centreDuTrou = () => {
    const r = trou.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));

  bouton.addEventListener('click', async () => {
    if (enCours) return;
    enCours = true;
    bouton.disabled = true;
    document.body.classList.add('aspiration');

    const c = centreDuTrou();
    const elements = [...document.querySelectorAll('.site-header, main, .site-footer, .cosmos .decor')];

    // Chaque bloc tourne et rétrécit vers le centre du trou noir
    elements.forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.transformOrigin = `${c.x - r.left}px ${c.y - r.top}px`;
    });

    const imagesAspiration = reduit
      ? [{ opacity: 1 }, { opacity: 0 }]
      : [
          { transform: 'scale(1) rotate(0deg)', opacity: 1 },
          { transform: 'scale(.65) rotate(110deg)', opacity: 1, offset: 0.4 },
          { transform: 'scale(0) rotate(540deg)', opacity: 0 }
        ];
    const aspirations = elements.map((el, i) =>
      el.animate(imagesAspiration, {
        duration: reduit ? 600 : 2600,
        delay: reduit ? 0 : i * 120,
        easing: 'cubic-bezier(.6, 0, .9, .4)',
        fill: 'forwards'
      })
    );

    // Le trou noir grossit en avalant tout, puis se referme
    const trouAvale = trou.animate(
      reduit
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [
            { transform: 'scale(1)' },
            { transform: 'scale(1.9)', offset: 0.8 },
            { transform: 'scale(0)' }
          ],
      { duration: reduit ? 600 : 3300, easing: 'ease-in', fill: 'forwards' }
    );

    await Promise.all(aspirations.map((a) => a.finished));
    await trouAvale.finished;

    // Tout a été aspiré : 5 secondes de vide
    await attendre(5000);

    // Explosion : flash, onde de choc, et tout revient d'un coup
    const flash = document.createElement('div');
    flash.className = 'explosion-page';
    flash.style.setProperty('--x', c.x + 'px');
    flash.style.setProperty('--y', c.y + 'px');
    const onde = document.createElement('div');
    onde.className = 'onde-page';
    onde.style.left = c.x + 'px';
    onde.style.top = c.y + 'px';
    document.body.append(flash, onde);

    flash.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 0 }], {
      duration: reduit ? 400 : 1300,
      easing: 'ease-out'
    });
    if (!reduit) {
      onde.animate(
        [
          { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
          { transform: 'translate(-50%, -50%) scale(45)', opacity: 0 }
        ],
        { duration: 1300, easing: 'cubic-bezier(.1, .8, .3, 1)' }
      );
    }

    aspirations.forEach((a) => a.cancel());
    trouAvale.cancel();

    const imagesRetour = reduit
      ? [{ opacity: 0 }, { opacity: 1 }]
      : [
          { transform: 'scale(0) rotate(-220deg)', opacity: 0 },
          { transform: 'scale(1.07) rotate(4deg)', opacity: 1, offset: 0.65 },
          { transform: 'scale(1) rotate(0deg)', opacity: 1 }
        ];
    const retours = elements.map((el) =>
      el.animate(imagesRetour, {
        duration: reduit ? 400 : 850,
        easing: 'cubic-bezier(.2, .9, .3, 1)'
      })
    );
    trou.animate(
      [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: 900, easing: 'ease-out' }
    );

    await Promise.all(retours.map((a) => a.finished));
    await attendre(500);

    elements.forEach((el) => (el.style.transformOrigin = ''));
    flash.remove();
    onde.remove();
    document.body.classList.remove('aspiration');
    bouton.disabled = false;
    enCours = false;
  });
})();
