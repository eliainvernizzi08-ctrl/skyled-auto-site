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
    ['Visite conseil gratuite dans le canton de Neuchâtel', 'pour analyser votre véhicule, en dehors frais de déplacement'],
    ['Prise en charge gratuite dans le canton de Neuchâtel', 'on vient chercher votre voiture, en dehors frais de déplacement'],
    ['Planification 1 à 3 semaines à l\'avance', 'uniquement en cas d\'indisponibilité de stock'],
    ['Installation soignée', 'selon vos disponibilités'],
    ['Test complet et réglage personnalisé sur application', ''],
    ['3 mois de garantie', 'possibilité d\'un accord signé']
  ];
  const steps = [
    ['Demande', 'Vous remplissez le formulaire de devis ou nous écrivez sur Instagram.'],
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
    ['Vous vous déplacez partout ?', 'Oui. La visite conseil et la prise en charge de la voiture sont gratuites dans tout le canton de Neuchâtel. En dehors du canton, des frais de déplacement s\'ajoutent et sont indiqués dans votre devis.'],
    ['Comment payer ?', 'En espèces, en main propre, une fois le service terminé.']
  ];

  const chf = p => `${p}.-<small> CHF</small>`;
  const max = Math.max(...sky.map(t => t.n));
  document.getElementById('sky-prices').innerHTML = sky.map((t, i) => `
    <li class="pickable" data-pick="ciel" data-i="${i}" role="button" tabindex="0" aria-label="Choisir ${t.stars}, ${t.price} CHF"><b>${t.from ? '<small>dès </small>' : ''}${chf(t.price)}</b><span>${t.stars}<em class="go">Choisir</em></span>
    <div class="bar" aria-hidden="true"><i style="width:${Math.round(t.n / max * 100)}%"></i></div></li>`).join('');

  document.getElementById('led-prices').innerHTML = led.map((l, i) => `
    <article class="pack pickable" data-pick="led" data-i="${i}" role="button" tabindex="0" aria-label="Choisir ${l.name}, dès ${l.price} CHF"><h3>${l.name}</h3><p>${l.detail}</p><b><small>dès </small>${chf(l.price)}</b><em class="go">Choisir</em></article>`).join('');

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

  // Formulaire de demande : envoyé par e-mail via Web3Forms (gratuit) vers skyledauto.ch@gmail.com.
  // Clé d'accès créée sur web3forms.com avec cette adresse (elle est faite pour être visible dans le site).
  const MAIL = 'skyledauto.ch@gmail.com';
  const WEB3FORMS_KEY = '72ba0c94-545b-4e50-b1af-b16f3b256a4d';
  const form = document.getElementById('demande');
  const status = document.getElementById('status');
  // Choix des services : cartes coulissantes, une formule par ligne (ciel étoilé, LED), une ou les deux.
  const cards = (id, name, items) => {
    document.getElementById(id).innerHTML = items.map(([title, sub, price]) => `
      <label class="card"><input type="checkbox" name="${name}" value="${title}${price ? ` (${price})` : ''}">
      <span>${price ? `<b>${price.replace(/^dès /, '<small>dès</small>')}</b>` : '<b class="q">?</b>'}<i>${title}</i>${sub ? `<em>${sub}</em>` : ''}</span></label>`).join('');
  };
  cards('pick-sky', 'ciel', [...sky.map(t => [t.stars, '', `${t.price} CHF`]), ['Je ne sais pas encore', 'On vous conseille', '']]);
  cards('pick-led', 'led', [...led.map(l => [l.name, l.detail, `dès ${l.price} CHF`]), ['Je ne sais pas encore', 'On vous conseille', '']]);
  const services = [...form.querySelectorAll('.slide input')];
  services.forEach(c => c.addEventListener('change', () => {
    if (c.checked) services.forEach(o => { if (o !== c && o.name === c.name) o.checked = false; });
    document.getElementById('e-service').hidden = true;
  }));

  const collect = () => {
    const f = new FormData(form);
    const ciel = f.get('ciel') || '', ledPick = f.get('led') || '';
    const d = {
      'Service': [ciel && 'Ciel étoilé', ledPick && 'LED ambiance'].filter(Boolean).join(' + '),
      'Formule ciel étoilé': ciel,
      'Pack LED': ledPick,
      'Voiture': f.get('voiture').trim(),
      'Année': f.get('annee').trim(),
      'Toit ouvrant': f.get('toit_ouvrant'),
      'Déplacement': f.get('deplacement') || '',
      'Prénom': f.get('prenom').trim(),
      'E-mail': f.get('email').trim(),
      'Localité': f.get('localite').trim(),
      'Message': f.get('message').trim()
    };
    Object.keys(d).forEach(k => { if (!d[k]) delete d[k]; });
    return d;
  };
  const mailto = d => `mailto:${MAIL}?subject=${encodeURIComponent('Demande de devis ' + (d['Service'] || ''))}&body=${encodeURIComponent(Object.entries(d).map(([k, v]) => `${k} : ${v}`).join('\n'))}`;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const noService = !services.some(c => c.checked);
    document.getElementById('e-service').hidden = !noService;
    if (noService) { services[0].focus(); return; }
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (form._honey.value) return;
    const d = collect();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; status.className = 'status'; status.textContent = 'Envoi en cours…';
    // Jamais bloqué sur « Envoi en cours » : on abandonne après 15 secondes et on propose l'e-mail ou le DM.
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      if (!WEB3FORMS_KEY) throw new Error('clé manquante');
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nouvelle demande : ${d['Service']} · ${d['Voiture']}`,
          from_name: 'Site Skyled Auto',
          replyto: d['E-mail'],
          ...d
        })
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || String(out.success) !== 'true') throw new Error(out.message || res.status);
      form.reset();
      status.className = 'status ok';
      status.textContent = `Merci ${d['Prénom']} ! Votre demande est envoyée, on vous répond rapidement.`;
    } catch (err) {
      status.className = 'status ko';
      status.innerHTML = `${err.name === 'AbortError' ? 'Le serveur ne répond pas.' : 'L\'envoi n\'a pas marché.'} <a href="${mailto(d)}">Envoyer par e-mail</a> (déjà rempli) ou <a href="https://www.instagram.com/skyledauto.ch/">écrivez-nous en DM</a>.`;
    } finally { clearTimeout(timer); btn.disabled = false; }
  });

  // Prix du haut cliquables : pré-sélectionnent la formule dans le formulaire et y descendent.
  const pickFromPrice = el => {
    const box = form.querySelectorAll(`.slide input[name="${el.dataset.pick}"]`)[+el.dataset.i];
    if (!box) return;
    if (!box.checked) { box.checked = true; box.dispatchEvent(new Event('change')); }
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.closest('fieldset').scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    const card = box.closest('.card'), slide = card.parentElement;
    slide.scrollTo({ left: card.offsetLeft - slide.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
    card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash');
  };
  document.querySelectorAll('.pickable').forEach(el => {
    el.addEventListener('click', () => pickFromPrice(el));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickFromPrice(el); } });
  });
}
