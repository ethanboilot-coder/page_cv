/* CV Ethan Boilot – easter egg du trou noir
   Clic sur le trou noir : toute la page est aspirée en spirale,
   l'écran reste vide 5 secondes, puis tout réapparaît dans une explosion.

   Combo cosmique : si on clique pendant que le petit système solaire explose,
   l'effet change (la page est étirée en « spaghettis », le trou noir devient
   un trou blanc, et tout ressort depuis l'explosion du système solaire).

   Clic sur le crocodile : il se met à danser tout en continuant son trajet.

   Ambiance thermique : la page se réchauffe ou se refroidit selon la planète
   de la section affichée (clic dans le menu ou défilement).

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

  const centreDe = (el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };
  const attendre = (ms) => new Promise((ok) => setTimeout(ok, ms));

  // Le système solaire explose-t-il en ce moment ?
  // (son animation CSS dure 40 s et l'explosion a lieu entre 72 % et 90 % du cycle)
  const systeme = document.querySelector('.systeme-solaire');
  const onde = document.querySelector('.systeme-solaire .onde');
  const explosionEnCours = () => {
    if (!onde || !onde.getAnimations) return false;
    const anim = onde.getAnimations()[0];
    if (!anim || anim.currentTime == null) return false;
    const progression = (anim.currentTime % 40000) / 40000;
    return progression > 0.72 && progression < 0.9;
  };

  bouton.addEventListener('click', async () => {
    if (enCours) return;
    enCours = true;
    bouton.disabled = true;
    document.body.classList.add('aspiration');

    const combo = explosionEnCours();
    if (combo) document.body.classList.add('combo');

    const c = centreDe(trou);
    const elements = [...document.querySelectorAll('.site-header, main, .site-footer, .cosmos .decor')];
    elements.forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.transformOrigin = `${c.x - r.left}px ${c.y - r.top}px`;
    });

    /* ---------- 1. Aspiration ---------- */
    let imagesAspiration;
    if (reduit) {
      imagesAspiration = [{ opacity: 1 }, { opacity: 0 }];
    } else if (combo) {
      // Spaghettification : la page tremble, s'étire, change de couleur puis est avalée
      imagesAspiration = [
        { transform: 'translate(0, 0) scale(1, 1) skewX(0deg)', filter: 'hue-rotate(0deg)', opacity: 1 },
        { transform: 'translate(-6px, 4px) scale(1, 1)', offset: 0.05 },
        { transform: 'translate(6px, -4px) scale(1, 1)', offset: 0.1 },
        { transform: 'translate(-5px, -3px) scale(1.05, .95)', offset: 0.15 },
        { transform: 'translate(0, 0) scale(1.5, .35) skewX(-25deg)', filter: 'hue-rotate(180deg)', opacity: 1, offset: 0.55 },
        { transform: 'translate(0, 0) scale(2.2, .05) skewX(-40deg)', filter: 'hue-rotate(320deg)', opacity: .8, offset: 0.8 },
        { transform: 'translate(0, 0) scale(0, 0) skewX(-40deg)', filter: 'hue-rotate(360deg)', opacity: 0 }
      ];
    } else {
      imagesAspiration = [
        { transform: 'scale(1) rotate(0deg)', opacity: 1 },
        { transform: 'scale(.65) rotate(110deg)', opacity: 1, offset: 0.4 },
        { transform: 'scale(0) rotate(540deg)', opacity: 0 }
      ];
    }
    const aspirations = elements.map((el, i) =>
      el.animate(imagesAspiration, {
        duration: reduit ? 600 : combo ? 3000 : 2600,
        delay: reduit ? 0 : i * 120,
        easing: combo ? 'cubic-bezier(.5, 0, .9, .5)' : 'cubic-bezier(.6, 0, .9, .4)',
        fill: 'forwards'
      })
    );

    // Trou noir : il avale tout (normal) ou devient un trou blanc instable (combo)
    let imagesTrou;
    if (reduit) {
      imagesTrou = [{ opacity: 1 }, { opacity: 0 }];
    } else if (combo) {
      imagesTrou = [
        { transform: 'scale(1)', filter: 'invert(0)' },
        { transform: 'scale(1.6)', filter: 'invert(0)', offset: 0.3 },
        { transform: 'scale(1.4)', filter: 'invert(1)', offset: 0.35 },
        { transform: 'scale(2.6)', filter: 'invert(1)', offset: 0.85 },
        { transform: 'scale(0)', filter: 'invert(1)' }
      ];
    } else {
      imagesTrou = [
        { transform: 'scale(1)' },
        { transform: 'scale(1.9)', offset: 0.8 },
        { transform: 'scale(0)' }
      ];
    }
    const trouAvale = trou.animate(imagesTrou, {
      duration: reduit ? 600 : combo ? 3700 : 3300,
      easing: 'ease-in',
      fill: 'forwards'
    });

    await Promise.all(aspirations.map((a) => a.finished));
    await trouAvale.finished;

    /* ---------- 2. Cinq secondes de vide ---------- */
    await attendre(5000);

    /* ---------- 3. Explosion et retour ---------- */
    // En combo, tout ressort depuis le système solaire qui a explosé
    const source = combo && systeme ? centreDe(systeme) : c;
    if (combo) {
      elements.forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.transformOrigin = `${source.x - r.left}px ${source.y - r.top}px`;
      });
    }

    const flash = document.createElement('div');
    flash.className = combo ? 'explosion-page arc-en-ciel' : 'explosion-page';
    flash.style.setProperty('--x', source.x + 'px');
    flash.style.setProperty('--y', source.y + 'px');
    document.body.append(flash);
    flash.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 0 }], {
      duration: reduit ? 400 : combo ? 1800 : 1300,
      easing: 'ease-out'
    });

    const ondes = [];
    if (!reduit) {
      const nombre = combo ? 3 : 1;
      for (let i = 0; i < nombre; i++) {
        const o = document.createElement('div');
        o.className = combo ? 'onde-page onde-combo' : 'onde-page';
        o.style.left = source.x + 'px';
        o.style.top = source.y + 'px';
        document.body.append(o);
        o.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: 'translate(-50%, -50%) scale(50)', opacity: 0 }
          ],
          { duration: 1400, delay: i * 220, easing: 'cubic-bezier(.1, .8, .3, 1)', fill: 'backwards' }
        );
        ondes.push(o);
      }
    }

    aspirations.forEach((a) => a.cancel());
    trouAvale.cancel();

    let imagesRetour;
    if (reduit) {
      imagesRetour = [{ opacity: 0 }, { opacity: 1 }];
    } else if (combo) {
      imagesRetour = [
        { transform: 'scale(0) rotate(360deg)', filter: 'hue-rotate(180deg)', opacity: 0 },
        { transform: 'scale(1.15) rotate(-6deg)', filter: 'hue-rotate(60deg)', opacity: 1, offset: 0.6 },
        { transform: 'scale(.97) rotate(2deg)', filter: 'hue-rotate(0deg)', offset: 0.8 },
        { transform: 'scale(1) rotate(0deg)', filter: 'hue-rotate(0deg)', opacity: 1 }
      ];
    } else {
      imagesRetour = [
        { transform: 'scale(0) rotate(-220deg)', opacity: 0 },
        { transform: 'scale(1.07) rotate(4deg)', opacity: 1, offset: 0.65 },
        { transform: 'scale(1) rotate(0deg)', opacity: 1 }
      ];
    }
    const retours = elements.map((el) =>
      el.animate(imagesRetour, {
        duration: reduit ? 400 : combo ? 1200 : 850,
        easing: 'cubic-bezier(.2, .9, .3, 1)'
      })
    );
    trou.animate(
      [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: 900, delay: combo ? 600 : 0, easing: 'ease-out', fill: 'backwards' }
    );

    await Promise.all(retours.map((a) => a.finished));
    await attendre(combo ? 900 : 500);

    elements.forEach((el) => (el.style.transformOrigin = ''));
    flash.remove();
    ondes.forEach((o) => o.remove());
    document.body.classList.remove('aspiration', 'combo');
    bouton.disabled = false;
    enCours = false;
  });

  /* ---------- Le crocodile danseur ---------- */
  const croco = document.querySelector('.crocodile');
  const boutonCroco = document.querySelector('.bouton-croco');
  if (croco && boutonCroco && !reduit) {
    boutonCroco.addEventListener('click', () => croco.classList.add('danse'));

    // Le bouton invisible suit le crocodile pendant qu'il traverse l'écran
    const suivreCroco = () => {
      const opacite = parseFloat(getComputedStyle(croco).opacity);
      const visible = opacite > 0.2 && !document.body.classList.contains('aspiration');
      if (visible) {
        const r = croco.getBoundingClientRect();
        boutonCroco.style.left = r.left - 8 + 'px';
        boutonCroco.style.top = r.top - 8 + 'px';
        boutonCroco.style.width = r.width + 16 + 'px';
        boutonCroco.style.height = r.height + 16 + 'px';
        if (boutonCroco.hidden) boutonCroco.hidden = false;
      } else {
        if (!boutonCroco.hidden) boutonCroco.hidden = true;
        // Il a disparu (aspiré ou soufflé par l'explosion) : fin de la danse
        if (opacite < 0.02) croco.classList.remove('danse');
      }
      requestAnimationFrame(suivreCroco);
    };
    requestAnimationFrame(suivreCroco);
  }

  /* ---------- Ambiance thermique selon la planète affichée ---------- */
  // Températures moyennes à la surface (ou au sommet des nuages pour les géantes)
  const climats = {
    profil:      { planete: 'mercure', nom: 'Mercure', temperature: '167 °C' },
    competences: { planete: 'venus',   nom: 'Vénus',   temperature: '464 °C' },
    formation:   { planete: 'terre',   nom: 'Terre',   temperature: '15 °C' },
    experiences: { planete: 'mars',    nom: 'Mars',    temperature: '−63 °C' },
    projets:     { planete: 'jupiter', nom: 'Jupiter', temperature: '−110 °C' },
    interets:    { planete: 'saturne', nom: 'Saturne', temperature: '−140 °C' },
    contact:     { planete: 'uranus',  nom: 'Uranus',  temperature: '−195 °C' }
  };
  const sections = [...document.querySelectorAll('main section[id]')].filter((s) => climats[s.id]);
  const texteThermo = document.querySelector('.thermo-texte');
  let climatActuel = null;

  const appliquerClimat = (id) => {
    if (id === climatActuel) return;
    climatActuel = id;
    const c = id && climats[id];
    if (c) {
      document.documentElement.dataset.climat = c.planete;
      if (texteThermo) texteThermo.textContent = `${c.nom} · ${c.temperature}`;
    } else {
      delete document.documentElement.dataset.climat;
    }
  };

  // La section « active » est la dernière dont le haut a dépassé le milieu de l'écran
  const sectionActive = () => {
    if (document.body.classList.contains('aspiration')) return climatActuel;
    const bas = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    if (bas && sections.length) return sections[sections.length - 1].id;
    let active = null;
    for (const s of sections) {
      if (s.getBoundingClientRect().top <= window.innerHeight * 0.45) active = s.id;
    }
    return active;
  };

  let enAttente = false;
  let verrouJusqua = 0; // pendant le défilement automatique après un clic, on garde le climat choisi
  const surDefilement = () => {
    if (enAttente || performance.now() < verrouJusqua) return;
    enAttente = true;
    requestAnimationFrame(() => {
      enAttente = false;
      appliquerClimat(sectionActive());
    });
  };
  window.addEventListener('scroll', surDefilement, { passive: true });
  window.addEventListener('resize', surDefilement);

  // Clic sur une planète du menu : le climat change tout de suite
  document.querySelectorAll('.nav-list a.planete').forEach((lien) => {
    lien.addEventListener('click', () => {
      const id = lien.getAttribute('href').slice(1);
      if (!climats[id]) return;
      appliquerClimat(id);
      verrouJusqua = performance.now() + 1500;
      setTimeout(surDefilement, 1550);
    });
  });

  appliquerClimat(sectionActive());
})();
