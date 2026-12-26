/*! Copyright (c) 2026 Trinova Studio. Todos los derechos reservados. Ver LICENSE. */
(() => {
  'use strict';
  const base = 'https://www.martinfloressl.es/categoria-producto/';
  const cat = {
    tematicas: ['Fiestas temáticas', 1444, 'fiestas-tematicas'],
    complementos: ['Complementos', 1307, 'complementos'],
    disfraces: ['Disfraces', 1262, 'disfraces'],
    halloween: ['Halloween', 687, 'halloween'],
    navidad: ['Navidad y cabalgatas', 579, 'especial-navidad-y-cabalgatas'],
    decoracion: ['Decoración', 365, 'decoracion'],
    comuniones: ['Comuniones', 361, 'comuniones'],
    golosinas: ['Golosinas', 294, 'golosinas'],
    pinatas: ['Piñatas', 216, 'pinatas'],
    menaje: ['Menaje', 191, 'menaje'],
    photocall: ['Marcos photocall', 82, 'marcos-photocall-y-complementos'],
    bromas: ['Artículos de bromas', 40, 'articulos-de-bromas'],
  };
  const parties = {
    cumple: ['tematicas', 'pinatas', 'golosinas', 'menaje'],
    halloween: ['halloween', 'disfraces', 'complementos'],
    comunion: ['comuniones', 'golosinas', 'decoracion'],
    navidad: ['navidad', 'disfraces', 'golosinas'],
    carnaval: ['disfraces', 'complementos', 'bromas'],
    boda: ['photocall', 'decoracion', 'golosinas'],
  };
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  function setupPicker() {
    const result = document.querySelector('.result');
    const seeAll = document.getElementById('see-all');
    const buttons = [...document.querySelectorAll('.choices button')];
    if (!result) return;
    const show = (key, animate) => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.party === key)));
      result.replaceChildren(...parties[key].map(id => {
        const [name, n, slug] = cat[id];
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = base + slug + '/';
        a.innerHTML = '';
        a.append(name);
        const s = document.createElement('span');
        s.textContent = fmt(n) + ' artículos';
        a.append(s);
        li.append(a);
        return li;
      }));
      const first = cat[parties[key][0]];
      seeAll.href = base + first[2] + '/';
      seeAll.textContent = 'Ver la sección «' + first[0] + '» en la tienda online';
      try { sessionStorage.setItem('mf-party', key); } catch (e) {}
      if (animate && window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.from(result.children, { y: 14, opacity: 0, duration: .35, stagger: .06, ease: 'power2.out' });
      }
    };
    buttons.forEach(b => b.addEventListener('click', () => show(b.dataset.party, true)));
    let start = 'cumple';
    try { const s = sessionStorage.getItem('mf-party'); if (s && parties[s]) start = s; } catch (e) {}
    show(start, false);
  }

  function setupMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Apertura: el año sube cifra a cifra
      gsap.from('.ts-measure .year > span', { yPercent: 105, duration: .9, ease: 'expo.out', stagger: .07, delay: .05 });
      gsap.from('.ts-measure > .title, .ts-measure > .context, .ts-measure > .action', { y: 24, opacity: 0, duration: .8, ease: 'power3.out', stagger: .08, delay: .15 });

      // Catálogo: el título entra desde el borde y las barras crecen
      gsap.from('.piece-2 .heading', { xPercent: -12, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.piece-2', start: 'top 80%' } });
      gsap.from('.bars .bar', { scaleX: 0, duration: 1.1, ease: 'power3.out', stagger: .06, scrollTrigger: { trigger: '.bars', start: 'top 75%' } });

      // Golosinas: el bloque se amplía al entrar
      gsap.from('.sweets', { scale: .94, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.piece-3', start: 'top 80%' } });

      // Tienda y web: entran a la vez desde lados opuestos
      gsap.from('.piece-5 > .view', { y: 30, opacity: 0, duration: .9, ease: 'power3.out', stagger: .12, scrollTrigger: { trigger: '.piece-5', start: 'top 80%' } });
      gsap.from('.seasons li', { y: 30, opacity: 0, duration: .7, ease: 'power3.out', stagger: .1, scrollTrigger: { trigger: '.seasons', start: 'top 80%' } });

      gsap.from('.bubble', { y: 20, opacity: 0, duration: .7, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.piece-6', start: 'top 75%' } });
      gsap.from('.piece-8 .heading', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.piece-8', start: 'top 80%' } });
    });
  }

  setupPicker();
  setupMotion();
})();
