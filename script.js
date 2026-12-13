{
  // Données du site : modifier ici les prix et textes répétés.
  const sky = [
    { stars: '250 à 300 étoiles', n: 300, price: 300 },
    { stars: '450 étoiles', n: 450, price: 400 },
    { stars: '600 étoiles', n: 600, price: 500 },
    { stars: '800 étoiles', n: 800, price: 600 }
  ];
  const led = [
    { name: 'Pack avant', detail: 'Tableau de bord et console', price: 90 },
    { name: 'Pack ambiance', detail: 'Avant et portières', price: 190 },
    { name: 'Pack intégral', detail: 'Tableau de bord, portières et pieds', price: 290 },
    { name: 'Pack premium', detail: 'Avec aérateurs turbine lumineux', price: 390 }
  ];
  const included = [
    ['Déplacement et conseil sur place gratuits', 'pour analyser votre véhicule'],
    ['Prise en charge gratuite et disponible', 'on vient chercher votre voiture'],
    ['Planification 1 à 3 semaines à l\'avance', 'uniquement en cas d\'indisponibilité de stock'],
    ['Installation soignée', 'selon vos disponibilités'],
    ['Test complet et réglage personnalisé sur application', ''],
    ['1 an de garantie', 'possibilité d\'un accord signé']
  ];
  const steps = [
    ['Message', 'Vous nous écrivez sur Instagram avec le modèle de votre voiture.'],
    ['Visite conseil', 'Nous analysons le plafond et fixons formule et prix.'],
    ['Prise en charge', 'Nous récupérons la voiture au moment convenu.'],
    ['Installation', 'Selon vos disponibilités.'],
    ['Restitution', 'Remise des clés et du véhicule.']
  ];
  const gallery = [
    ['led-bmw-2', 'LED ambiance, tableau de bord et portière'],
    ['led-bmw-3', 'Bande LED sur toute la largeur du tableau de bord'],
    ['led-bmw-4', 'Intérieur vu de la portière passager']
  ];
  const faq = [
    ['Combien de temps dure la pose ?', 'Selon le modèle de véhicule et le nombre d\'étoiles. Avec le travail de nuit, la voiture est parfois prête le lendemain.'],
    ['Est-ce compatible avec un toit ouvrant ?', 'Dans la plupart des cas, avec moins de surface disponible. Nous le vérifions lors de la visite conseil.'],
    ['Est-ce que ça vide la batterie ?', 'Les LED consomment peu. Le branchement exact est choisi pour chaque véhicule.'],
    ['Peut-on combiner ciel étoilé et LED ambiance ?', 'Oui, les deux se règlent depuis l\'application.'],
    ['Comment payer ?', 'En espèces, en main propre, une fois le service terminé.']
  ];

  // Messages Instagram : Instagram ne permet pas de préremplir un DM par lien,
  // donc le message est copié au clic et le visiteur n'a plus qu'à le coller.
  const IG = 'https://ig.me/m/skyledauto.ch';
  const hello = 'Bonjour, comment allez-vous ? ';
  const msgDefault = hello + 'J\'aimerais un devis pour ma voiture. Modèle et année : ';
  const msgFor = what => `${hello}J'aimerais prendre ${what}. Modèle et année de ma voiture : `;
  const pick = (msg, label) => `<a class="pick" href="${IG}" target="_blank" rel="noopener" data-msg="${msg.replace(/"/g, '&quot;')}" aria-label="${label}"></a>`;

  const chf = p => `${p}.-<small> CHF</small>`;
  const max = Math.max(...sky.map(t => t.n));
  document.getElementById('sky-prices').innerHTML = sky.map(t => `
    <li><b>${t.from ? '<small>dès </small>' : ''}${chf(t.price)}</b><span>${t.stars}</span>
    <div class="bar" aria-hidden="true"><i style="width:${Math.round(t.n / max * 100)}%"></i></div>
    ${pick(msgFor(`le ciel étoilé ${t.stars} (${t.price} CHF)`), `Choisir le ciel étoilé ${t.stars} en DM`)}</li>`).join('');

  document.getElementById('led-prices').innerHTML = led.map(l => `
    <article class="pack"><h3>${l.name}</h3><p>${l.detail}</p><b><small>dès </small>${chf(l.price)}</b><em>Choisir ›</em>
    ${pick(msgFor(`le ${l.name.toLowerCase()} LED (dès ${l.price} CHF)`), `Choisir le ${l.name} en DM`)}</article>`).join('');

  document.getElementById('included').innerHTML = included.map(([t, d]) => `<li>${t}${d ? `<small>${d}</small>` : ''}</li>`).join('');
  document.getElementById('steps').innerHTML = steps.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('');
  document.getElementById('gallery').innerHTML = gallery.map(([f, t]) => f
    ? `<figure class="shot"><img src="img/${f}.jpg" alt="${t}" width="800" height="1000" loading="lazy"></figure>`
    : `<div class="ph">${t}</div>`).join('');
  document.getElementById('faq-list').innerHTML = faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

  // Ciel étoilé du haut de page, dessiné à la résolution de l'écran :
  // fond noir, étoiles fines et serrées comme un vrai plafond en fibre optique.
  const cv = document.getElementById('sky');
  const draw = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const x = cv.getContext('2d');
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    let seed = 11;
    const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    x.fillStyle = '#020306'; x.fillRect(0, 0, w, h);
    const cell = 13;
    for (let gy = 0; gy < h; gy += cell) {
      for (let gx = 0; gx < w; gx += cell) {
        if (r() < 0.18) continue;
        const sx = gx + r() * cell, sy = gy + r() * cell, t = r();
        const c = r() < 0.65 ? '255,255,255' : '205,225,255';
        if (t > 0.95) {
          const rad = 0.9 + r() * 0.7;
          const gl = x.createRadialGradient(sx, sy, 0, sx, sy, rad * 4);
          gl.addColorStop(0, `rgba(${c},.4)`); gl.addColorStop(1, `rgba(${c},0)`);
          x.fillStyle = gl; x.beginPath(); x.arc(sx, sy, rad * 4, 0, 7); x.fill();
          x.fillStyle = `rgba(${c},1)`; x.beginPath(); x.arc(sx, sy, rad, 0, 7); x.fill();
        } else {
          x.fillStyle = `rgba(${c},${(0.35 + t * 0.6).toFixed(2)})`;
          x.beginPath(); x.arc(sx, sy, 0.45 + t * 0.7, 0, 7); x.fill();
        }
      }
    }
  };
  const skyObs = new ResizeObserver(draw);
  skyObs.observe(cv);

  // Tous les boutons Instagram ouvrent la discussion et copient un message de départ.
  document.querySelectorAll('a[href*="instagram.com/skyledauto.ch"]').forEach(a => {
    a.href = IG;
    if (!a.dataset.msg) a.dataset.msg = msgDefault;
  });
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  let toastT;
  const copy = txt => {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(txt).catch(() => {});
    const ta = document.createElement('textarea');
    ta.value = txt; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-msg]');
    if (!a) return;
    copy(a.dataset.msg);
    toast.textContent = 'Message copié : collez-le dans la discussion Instagram';
    toast.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 4500);
  });

  // Bouton « rendez-vous » fixé en bas sur téléphone, visible seulement tout en bas de la page.
  const dock = document.querySelector('.dock');
  if (dock) {
    const dockUpdate = () => {
      const left = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      dock.classList.toggle('on', left < 160);
    };
    addEventListener('scroll', dockUpdate, { passive: true });
    addEventListener('resize', dockUpdate);
    dockUpdate();
  }

  // Liens du menu : défilement fiable vers la section (le décalage sous l'en-tête vient de scroll-padding-top en CSS).
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id === 'top' ? document.body : document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    // scrollIntoView fait aussi défiler la page qui contient le site quand il est affiché dans un cadre (téléphone).
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    try { history.replaceState(null, '', '#' + id); } catch (_) {}
  });

  // Galerie : glisser au doigt, ou flèches (et touches gauche/droite).
  const gal = document.getElementById('gallery'), gp = document.getElementById('gprev'), gn = document.getElementById('gnext');
  const step = () => (gal.firstElementChild ? gal.firstElementChild.getBoundingClientRect().width + 14 : gal.clientWidth);
  const go = dir => gal.scrollBy({ left: dir * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const upd = () => { gp.disabled = gal.scrollLeft < 4; gn.disabled = gal.scrollLeft + gal.clientWidth > gal.scrollWidth - 4; };
  gp.addEventListener('click', () => go(-1));
  gn.addEventListener('click', () => go(1));
  gal.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } });
  gal.addEventListener('scroll', upd, { passive: true });
  const galObs = new ResizeObserver(upd);
  galObs.observe(gal);
}
