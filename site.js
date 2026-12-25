/* Affiche le contenu de contenu.js. Rien à modifier ici pour changer un texte, un prix ou une adresse. */
{
  let S = window.SITE;
  let categorie = 'Tout', commandeVisible = false;
  const panier = new Map(); // nom du plat -> quantité
  const $ = id => document.getElementById(id);
  const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nombre = v => { const t = String(v ?? '').replace(/\s/g, '').replace(',', '.'); return t !== '' && isFinite(t) ? Number(t) : null; };
  const argent = n => n.toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' ' + S.reglages.devise;
  const lien = u => /^https?:\/\//i.test(u) ? u : 'https://' + u;

  const jour = () => { const d = new Date(); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
  const dateFr = d => e(String(d).split('-').reverse().join('/'));

  /* Horaires pour Google : « 8h00 à 22h30 » devient 08:00 et 22:30. Un texte sans heures, comme « Fermé », est ignoré. */
  const JOURS = { lundi: 'Monday', mardi: 'Tuesday', mercredi: 'Wednesday', jeudi: 'Thursday', vendredi: 'Friday', samedi: 'Saturday', dimanche: 'Sunday' };
  const plages = (nomJour, heures) => {
    const j = JOURS[String(nomJour).trim().toLowerCase()];
    if (!j) return [];
    return [...String(heures).matchAll(/(\d{1,2})\s*[h:]\s*(\d{2})?\s*(?:à|-|–)\s*(\d{1,2})\s*[h:]\s*(\d{2})?/gi)]
      .filter(m => m[1] < 24 && m[3] < 24 && (m[2] || 0) < 60 && (m[4] || 0) < 60)
      .map(m => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/' + j, opens: `${m[1].padStart(2, '0')}:${m[2] || '00'}`, closes: `${m[3].padStart(2, '0')}:${m[4] || '00'}` }));
  };

  /* Dessins affichés tant qu'un plat n'a pas de photo */
  const feuille = (x, y, r, c = '#4f9e4c') => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0C-16-18-14-42 0-58 14-42 16-18 0 0Z" fill="${c}"/>`;
  const rond = (x, y, r, a, b) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><circle cx="${x}" cy="${y}" r="${r * .68}" fill="${b}"/>`;
  const riz = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="46" ry="38" fill="#fff"/><ellipse cx="${x}" cy="${y}" rx="46" ry="38" fill="none" stroke="#d9e3ea" stroke-width="5" stroke-dasharray="7 9"/><ellipse cx="${x}" cy="${y}" rx="26" ry="20" fill="none" stroke="#d9e3ea" stroke-width="5" stroke-dasharray="7 9"/>`;
  const verre = (a, b, extra) => `<ellipse cx="206" cy="262" rx="70" ry="12" fill="#5eabd8"/><path d="M142 60h116l-14 200h-88z" fill="#ffffffaa"/><path d="M147 104h106l-11 150h-84z" fill="${a}"/><path d="M215 104h38l-11 150h-32z" fill="${b}"/><path d="M222 104 246 24" stroke="#fff" stroke-width="9"/>${extra}`;
  const DESSINS = {
    salade: feuille(150, 170, -50) + feuille(180, 140, -10, '#69b85a') + feuille(260, 180, 60) + feuille(230, 210, 140, '#69b85a') + feuille(160, 200, 220) + rond(185, 165, 32, '#5a8f3a', '#e4e79a') + rond(230, 145, 24, '#d63b32', '#f07a62') + rond(215, 190, 22, '#d63b32', '#f07a62') + rond(165, 125, 15, '#8d2f63', '#f1d3e4'),
    soupe: `<circle cx="200" cy="150" r="82" fill="#e98a25"/><path d="M200 68a82 82 0 0 1 0 164 110 110 0 0 0 0-164z" fill="#d87614"/><path d="M160 150q20-34 44-6t38-10" fill="none" stroke="#fff3d6" stroke-width="9" stroke-linecap="round"/>` + feuille(200, 200, 30) + feuille(190, 200, -30, '#69b85a'),
    poisson: `<path d="M106 150Q180 84 262 146L304 112 294 152 304 192 262 156Q180 214 106 150Z" fill="#7fa3b8"/><path d="M106 150Q180 214 262 156L304 192 294 152Z" fill="#5d8197"/><circle cx="134" cy="143" r="6" fill="#0f2a5f"/><path d="M172 122l12 52M200 118l12 58M228 126l8 42" stroke="#3b586b" stroke-width="5"/>` + rond(170, 212, 22, '#f4cf3b', '#fff3ae') + rond(216, 220, 18, '#f4cf3b', '#fff3ae') + feuille(250, 226, 80) + feuille(180, 96, 60, '#69b85a'),
    poulet: riz(244, 176) + `<path d="M122 170c-8-52 40-84 82-62 34 20 20 74-22 84-26 6-54 2-60-22z" fill="#c9742a"/><path d="M182 192c42-10 56-64 22-84 6 40-20 68-76 78 12 10 34 10 54 6z" fill="#a4561a"/><path d="M130 182 104 208" stroke="#f5e6cf" stroke-width="14" stroke-linecap="round"/><path d="M150 140q18-20 40-14" stroke="#eba45c" stroke-width="7" fill="none" stroke-linecap="round"/>` + rond(200, 220, 17, '#d63b32', '#f07a62') + feuille(170, 226, -70),
    pondu: riz(160, 130) + `<path d="M190 176c10-46 84-50 92-6 6 40-40 62-70 50-16-6-26-22-22-44z" fill="#2f6a38"/><path d="M206 180q20-24 40-6t26-8M212 200q20-12 40 0" stroke="#5a9a4f" stroke-width="7" fill="none" stroke-linecap="round"/>` + [[224, 104], [256, 124], [140, 196], [168, 214]].map(p => rond(p[0], p[1], 19, '#d9901f', '#f8cc56')).join(''),
    jardin: riz(200, 152) + [[140, 120, '#e98a25', '#f7b765'], [150, 190, '#8d2f63', '#c76a9d'], [246, 110, '#d63b32', '#f07a62'], [262, 180, '#e98a25', '#f7b765'], [200, 90, '#5a8f3a', '#cfe08d'], [206, 216, '#5a8f3a', '#cfe08d']].map(a => rond(a[0], a[1], 23, a[2], a[3])).join('') + feuille(180, 150, -40),
    fruits: [[150, 120, '#f29a1f'], [240, 120, '#f4cf3b'], [196, 176, '#ef6a3a'], [140, 184, '#f4cf3b'], [256, 184, '#f29a1f'], [196, 112, '#ef6a3a']].map((a, i) => `<rect x="${a[0] - 23}" y="${a[1] - 23}" width="46" height="46" rx="9" fill="${a[2]}" transform="rotate(${i * 23} ${a[0]} ${a[1]})"/>`).join('') + rond(222, 210, 15, '#8d2f63', '#c76a9d') + feuille(206, 160, 20, '#69b85a') + feuille(200, 160, -40),
    bissap: verre('#b3274a', '#8c1738', feuille(160, 104, -30) + feuille(174, 104, 20, '#69b85a')),
    ananas: verre('#f6c93c', '#e2a81e', rond(150, 72, 30, '#d9901f', '#ffe27a'))
  };
  const dessin = nom => {
    const boisson = nom === 'bissap' || nom === 'ananas';
    const assiette = boisson ? '' : '<circle cx="207" cy="158" r="132" fill="#5eabd8"/><circle cx="200" cy="150" r="132" fill="#fff"/><circle cx="200" cy="150" r="103" fill="#eef6fb"/>';
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${assiette}${DESSINS[nom] || DESSINS.jardin}</svg>`;
  };

  const ICONES = {
    reception: '<path d="M8 44h44M12 40a18 18 0 0 1 36 0zM30 22v-6M25 14h10"/>',
    accueil: '<path d="M14 52V10h26v42M8 52h44M33 30v4M40 16l10 4v32"/>',
    table: '<path d="M10 44h40M14 38a16 16 0 0 1 32 0zM30 22v-4M20 52h20M22 34a9 9 0 0 1 6-6"/>',
    livraison: '<circle cx="16" cy="44" r="6"/><circle cx="46" cy="44" r="6"/><path d="M22 44h18l-6-20h8M6 38c2-8 8-10 20-10M8 14h16v14H8z"/>',
    nettoyage: '<path d="M38 8 28 30M20 30h18l4 22H12zM22 52l2-10M32 52l-1-10M48 14v8M44 18h8"/>',
    securite: '<path d="M30 8l18 7v13c0 12-8 20-18 24-10-4-18-12-18-24V15zM22 30l6 6 11-13"/>',
    mariage: '<circle cx="22" cy="36" r="14"/><circle cx="38" cy="36" r="14"/><path d="M17 12h10l3 4-8 7-8-7z"/>',
    anniversaire: '<path d="M10 52V34h40v18zM6 52h48M10 42c5 5 8 5 13 0 5 5 9 5 14 0 5 5 8 5 13 0M20 34V22M30 34V22M40 34V22M20 14v1M30 14v1M40 14v1"/>',
    entreprise: '<path d="M8 20h44v30H8zM22 20v-8h16v8M8 33h44M30 30v6"/>',
    autre: '<path d="M30 8l6 15 16 1-12 10 4 16-14-9-14 9 4-16L8 24l16-1z"/>'
  };

  const quantite = (nom, n) => `<span class="quantite"><button type="button" data-plat="${e(nom)}" data-pas="-1" aria-label="Retirer un ${e(nom)}">−</button><span>${n}</span><button type="button" data-plat="${e(nom)}" data-pas="1" aria-label="Ajouter un ${e(nom)}">+</button></span>`;

  function afficherPlats() {
    const cats = ['Tout', ...new Set(S.plats.map(p => p.categorie).filter(Boolean))];
    if (!cats.includes(categorie)) categorie = 'Tout';
    $('filtres').innerHTML = cats.map(c => `<button type="button" data-cat="${e(c)}" aria-pressed="${c === categorie}">${e(c)}</button>`).join('');
    $('plats').innerHTML = S.plats.filter(p => categorie === 'Tout' || p.categorie === categorie).map(p => {
      const prix = nombre(p.prix), n = panier.get(p.nom) || 0;
      return `<article class="plat${p.disponible ? '' : ' epuise'}">
        <div class="image">${p.photo ? `<img src="${e(p.photo)}" alt="${e(p.nom)}" loading="lazy">` : dessin(p.dessin)}</div>
        <div class="ligne"><h3>${e(p.nom)} ${p.bio ? '<span class="bio">bio</span>' : ''}</h3><span class="prix">${prix === null ? 'Sur demande' : e(argent(prix))}</span></div>
        <p>${e(p.description)}</p>${p.allergenes ? `<p class="petit">Allergènes : ${e(p.allergenes)}</p>` : ''}
        <div class="bas">${!p.disponible ? '<b>Épuisé aujourd’hui</b>' : n ? quantite(p.nom, n) : `<button type="button" class="bouton" data-plat="${e(p.nom)}" data-pas="1">Ajouter</button>`}</div>
      </article>`;
    }).join('') || '<p>La carte arrive bientôt.</p>';
  }

  const lignes = () => S.plats.filter(p => p.disponible && panier.get(p.nom)).map(p => ({ nom: p.nom, n: panier.get(p.nom), prix: nombre(p.prix) }));
  function calcul() {
    const l = lignes(), livraison = $('c-mode').selectedIndex === 0, frais = livraison ? nombre(S.reglages.fraisLivraison) : null;
    const plats = l.reduce((t, x) => t + (x.prix || 0) * x.n, 0);
    // sansPrix : aucun plat choisi n'a de prix. horsLivraison : le prix de la livraison n'est pas encore connu.
    return { l, frais, total: plats + (frais || 0), incomplet: l.some(x => x.prix === null), sansPrix: l.every(x => x.prix === null), horsLivraison: livraison && frais === null, nb: l.reduce((t, x) => t + x.n, 0) };
  }
  function afficherPanier() {
    const c = calcul();
    $('panier').innerHTML = c.l.length
      ? c.l.map(x => `<div class="ligne-panier"><b>${e(x.nom)}</b>${quantite(x.nom, x.n)}<span>${x.prix === null ? 'Sur demande' : e(argent(x.prix * x.n))}</span></div>`).join('')
        + (c.frais !== null ? `<div class="ligne-panier"><b>Livraison</b><span>${e(argent(c.frais))}</span></div>` : c.horsLivraison ? '<div class="ligne-panier"><b>Livraison</b><span>Selon le quartier</span></div>' : '')
        + `<div class="total"><span>Total${c.horsLivraison ? ' hors livraison' : ''}</span><span>${c.sansPrix ? 'À confirmer' : e(argent(c.total))}</span></div>` + (c.incomplet ? '<p>Le prix des plats « sur demande » sera ajouté par le restaurant.</p>' : '')
      : '<p>Votre commande est vide. Choisissez vos plats sur la carte.</p><p class="actions"><a class="bouton" href="#carte">Voir la carte</a></p>';
    $('barre').hidden = !c.nb || commandeVisible;
    $('barre').textContent = `Voir ma commande (${c.nb})${c.sansPrix ? '' : ` · ${c.incomplet ? 'dès ' : ''}${argent(c.total)}`}`;
  }

  function afficher() {
    const r = S.restaurant, c = S.contact, g = S.reglages, css = document.documentElement.style;
    [['--texte', g.couleurTexte], ['--ciel', g.couleurCiel], ['--or', g.couleurOr]].forEach(([k, v]) => /^#[0-9a-f]{6}$/i.test(v) && css.setProperty(k, v));
    document.title = r.titreGoogle || r.nom;
    const [mot, ...suite] = r.nom.trim().split(/\s+/);
    $('nom').innerHTML = `<b>${e(mot)}</b>${suite.length ? ` <i>${e(suite.join(' '))}</i>` : ''}`;
    $('titre').textContent = r.titre; $('adresse-accueil').hidden = !c.adresse; $('adresse-accueil').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.adresse); $('adresse-accueil-texte').textContent = c.adresse; $('intro').textContent = r.intro;
    $('logo').src = r.logo || 'images/icone.svg';
    $('note-carte').textContent = g.noteCarte; $('note-carte').hidden = !g.noteCarte;
    $('infos-livraison').textContent = [g.zoneLivraison && 'Zone de livraison : ' + g.zoneLivraison, g.paiement && 'Paiement : ' + g.paiement].filter(Boolean).join('\n');
    const ligneIcone = s => `<li><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[s.icone] || ICONES.autre}</svg><div><h3>${e(s.nom)}</h3><p>${e(s.texte)}</p></div></li>`;
    $('liste-services').innerHTML = S.services.map(ligneIcone).join('');
    $('cuisine-titre').textContent = S.cuisine.titre; $('cuisine-texte').textContent = S.cuisine.texte;
    $('etapes').innerHTML = S.etapes.map(x => `<li><h3>${e(x.nom)}</h3><p>${e(x.texte)}</p></li>`).join('');
    $('vaisselle').innerHTML = S.vaisselle.map(x => `<dt>${e(x.nom)}</dt><dd>${e(x.texte)}</dd>`).join('');
    $('sections').innerHTML = S.sections.map(x => `<section class="bande extra"><div class="${x.photo ? 'deux' : ''}"><div><h2>${e(x.titre)}</h2><p>${e(x.texte)}</p></div>${x.photo ? `<img src="${e(x.photo)}" alt="">` : ''}</div></section>`).join('');

    const bloc = (t, h) => `<div class="coord"><span>${t}</span>${h}</div>`, vide = '<b>À compléter</b>';
    const reseaux = [['Facebook', c.facebook], ['Instagram', c.instagram], ['TikTok', c.tiktok]].filter(x => x[1]);
    $('coordonnees').innerHTML =
      bloc('Adresse', c.adresse ? `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.adresse)}" target="_blank" rel="noopener">${e(c.adresse)}</a>` : vide)
      + bloc('Téléphone', c.telephone ? `<a href="tel:${e(c.telephone.replace(/[^\d+]/g, ''))}">${e(c.telephone)}</a>` : vide)
      + (c.whatsapp ? bloc('WhatsApp', `<a href="https://wa.me/${c.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener">${e(c.whatsapp)}</a>`) : '')
      + (c.email ? bloc('E-mail', `<a href="mailto:${e(c.email)}">${e(c.email)}</a>`) : '')
      + (reseaux.length ? `<p class="reseaux">${reseaux.map(x => `<a href="${e(lien(x[1]))}" target="_blank" rel="noopener">${x[0]}</a>`).join('')}</p>` : '');
    const h = S.horaires.filter(x => x.heures);
    $('horaires').innerHTML = h.length ? `<table>${h.map(x => `<tr><td>${e(x.jour)}</td><td>${e(x.heures)}</td></tr>`).join('')}</table>` : '<p>À compléter</p>';
    $('pied').textContent = `© ${new Date().getFullYear()} ${r.nom}`;
    // Bas de page : adresse, puis les jours qui se suivent avec les mêmes heures sur une seule ligne
    const groupes = [];
    h.forEach(x => { const g = groupes[groupes.length - 1]; if (g && g.heures === x.heures) { g.fin = x.jour; g.nb++; } else groupes.push({ debut: x.jour, fin: x.jour, nb: 1, heures: x.heures }); });
    $('pied-infos').innerHTML = [
      e(c.adresse),
      c.telephone && `Téléphone : <a href="tel:${e(c.telephone.replace(/[^\d+]/g, ''))}">${e(c.telephone)}</a>`,
      c.whatsapp && `WhatsApp : <a href="https://wa.me/${c.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener">${e(c.whatsapp)}</a>`,
      ...groupes.map(g => e(`${g.debut}${g.nb === 1 ? '' : (g.nb === 2 ? ' et ' : ' au ') + g.fin.toLowerCase()} : ${g.heures}`))
    ].filter(Boolean).join('<br>');
    // Offres : seulement celles qui sont actives et valables aujourd'hui
    const auj = jour(), offres = S.offres.filter(o => o.actif && o.titre && (!o.debut || o.debut <= auj) && (!o.fin || o.fin >= auj));
    $('offres').hidden = !offres.length;
    $('offres').innerHTML = offres.map(o => {
      const prix = nombre(o.prix);
      return `<div class="offre"><div><h2>${e(o.titre)}</h2><p>${e(o.texte)}${o.fin ? ` Jusqu’au ${dateFr(o.fin)}.` : ''}</p></div>${prix === null ? '' : `<strong>${e(argent(prix))}</strong>`}<a class="bouton" href="#carte">Voir la carte</a></div>`;
    }).join('');

    const photos = S.galerie.filter(x => x.photo);
    $('galerie-note').hidden = photos.length > 0;
    $('photos').innerHTML = photos.length
      ? photos.map((x, i) => `<button type="button" data-photo="${i}" aria-label="Agrandir : ${e(x.legende || 'photo ' + (i + 1))}"><img src="${e(x.photo)}" alt="${e(x.legende)}" loading="lazy">${x.legende ? `<span>${e(x.legende)}</span>` : ''}</button>`).join('')
      : ['jardin', 'poulet', 'fruits', 'pondu'].map(d => `<div>${dessin(d)}</div>`).join('');

    $('liste-evenements').innerHTML = S.evenements.map(ligneIcone).join('');
    const choisi = $('e-type').value;
    $('e-type').innerHTML = [...S.evenements.map(x => x.nom), 'Autre'].map(n => `<option>${e(n)}</option>`).join('');
    if ([...$('e-type').options].some(o => o.value === choisi)) $('e-type').value = choisi;

    const avis = S.avis.filter(x => x.nom && x.texte);
    $('liste-avis').innerHTML = avis.length
      ? avis.map(x => { const n = Math.min(5, Math.max(1, Math.round(nombre(x.note) || 5))); return `<figure class="avis"><div class="etoiles" role="img" aria-label="${n} sur 5">${'★'.repeat(n)}${'☆'.repeat(5 - n)}</div><blockquote>${e(x.texte)}</blockquote><figcaption>${e(x.nom)}${x.date ? `, ${dateFr(x.date)}` : ''}</figcaption></figure>`; }).join('')
      : '<p class="chapeau">Aucun avis publié pour le moment. Vous avez mangé chez nous ? Donnez le premier.</p>';

    // Fiche lue par Google : seulement ce qui est rempli
    const fiche = { '@context': 'https://schema.org', '@type': 'Restaurant', name: r.nom, description: r.intro };
    if (c.adresse) fiche.address = c.adresse;
    if (c.telephone) fiche.telephone = c.telephone;
    if (c.email) fiche.email = c.email;
    if (reseaux.length) fiche.sameAs = reseaux.map(x => lien(x[1]));
    const ouvert = S.horaires.flatMap(x => plages(x.jour, x.heures));
    if (ouvert.length) fiche.openingHoursSpecification = ouvert;
    if (g.adresseSite) try {
      const site = new URL(lien(g.adresseSite));
      fiche.url = site.href; fiche.image = new URL('images/partage.png', site).href;
    } catch { /* adresse du site incomplète */ }
    let f = $('fiche-google');
    if (!f) { f = document.createElement('script'); f.id = 'fiche-google'; f.type = 'application/ld+json'; document.head.append(f); }
    f.textContent = JSON.stringify(fiche);
    afficherPlats(); afficherPanier();
  }

  /* Le message part par WhatsApp ou e-mail : c'est le client qui appuie sur « envoyer ». */
  function proposer(form, sujet, texte) {
    const c = S.contact, wa = c.whatsapp.replace(/\D/g, ''), z = form.querySelector('.retour'), t = encodeURIComponent(texte);
    z.innerHTML = `<p><b>${wa || c.email ? 'Votre message est prêt. Il reste à l’envoyer :' : 'Votre message est prêt, mais le restaurant n’a pas encore indiqué son numéro WhatsApp ni son e-mail.'}</b></p><pre>${e(texte)}</pre>`
      + (wa ? `<a class="bouton" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${t}">Envoyer par WhatsApp</a>` : '')
      + (c.email ? `<a class="bouton" href="mailto:${e(c.email)}?subject=${encodeURIComponent(sujet)}&body=${t}">Envoyer par e-mail</a>` : '');
    z.scrollIntoView({ block: 'nearest' });
    return wa && `https://wa.me/${wa}?text=${t}`;
  }

  document.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-cat],button[data-plat]');
    if (!b) return;
    if (b.dataset.cat) { categorie = b.dataset.cat; afficherPlats(); [...$('filtres').children].find(x => x.dataset.cat === categorie)?.focus(); return; }
    const nom = b.dataset.plat, pas = b.dataset.pas, zone = b.closest('#panier') ? $('panier') : $('plats');
    panier.set(nom, Math.max(0, (panier.get(nom) || 0) + Number(pas)));
    if (!panier.get(nom)) panier.delete(nom);
    document.querySelector('#form-commande .retour').innerHTML = '';
    afficherPlats(); afficherPanier();
    const memes = [...zone.querySelectorAll('button[data-plat]')].filter(x => x.dataset.plat === nom);
    (memes.find(x => x.dataset.pas === pas) || memes[0])?.focus({ preventScroll: true });
  });
  const reglerMode = () => {
    const liv = $('c-mode').selectedIndex === 0;
    $('bloc-adresse').hidden = !liv; $('c-adresse').required = liv; afficherPanier();
  };
  $('c-mode').addEventListener('change', reglerMode);
  addEventListener('pageshow', reglerMode); // après un rechargement, le navigateur peut remettre l'ancien choix
  document.querySelectorAll('form').forEach(f => f.addEventListener('input', () => { f.querySelector('.retour').innerHTML = ''; }));
  $('form-commande').addEventListener('submit', ev => {
    ev.preventDefault();
    const f = ev.target, d = new FormData(f), c = calcul();
    if (!c.nb) { f.querySelector('.retour').innerHTML = '<p><b>Ajoutez d’abord un plat depuis la carte.</b></p><a class="bouton" href="#carte">Voir la carte</a>'; return; }
    proposer(f, 'Commande', [`Bonjour ${S.restaurant.nom}, je voudrais commander :`, ...c.l.map(x => `- ${x.n} x ${x.nom}${x.prix === null ? ' (prix sur demande)' : ' : ' + argent(x.prix * x.n)}`), c.frais !== null && `Livraison : ${argent(c.frais)}`, c.horsLivraison && 'Livraison : prix à confirmer selon le quartier', `Total${c.horsLivraison ? ' hors livraison' : ''} : ${c.sansPrix ? 'à confirmer' : argent(c.total) + (c.incomplet ? ' (hors plats sur demande)' : '')}`, `Mode : ${d.get('mode')}`, $('c-mode').selectedIndex === 0 && `Adresse : ${d.get('adresse')}`, `Nom : ${d.get('nom')}`, `Téléphone : ${d.get('tel')}`, d.get('note') && `Remarque : ${d.get('note')}`].filter(Boolean).join('\n'));
  });
  $('form-resa').addEventListener('submit', ev => {
    ev.preventDefault();
    const d = new FormData(ev.target), [a, m, j] = d.get('date').split('-');
    const wa = proposer(ev.target, 'Réservation', [`Bonjour ${S.restaurant.nom}, je voudrais réserver une table :`, `Date : ${j}/${m}/${a} à ${d.get('heure')}`, `Personnes : ${d.get('personnes')}`, `Nom : ${d.get('nom')}`, `Téléphone : ${d.get('tel')}`, d.get('note') && `Remarque : ${d.get('note')}`].filter(Boolean).join('\n'));
    if (wa) window.open(wa, '_blank', 'noopener'); // si le navigateur bloque la fenêtre, le bouton « Envoyer par WhatsApp » reste affiché
  });
  $('r-date').min = $('e-date').min = jour();
  $('form-evenement').addEventListener('submit', ev => {
    ev.preventDefault();
    const d = new FormData(ev.target);
    proposer(ev.target, 'Événement', [`Bonjour ${S.restaurant.nom}, je voudrais organiser un événement :`, `Type : ${d.get('type')}`, `Date : ${dateFr(d.get('date'))}`, `Invités : ${d.get('personnes')}`, `Nom : ${d.get('nom')}`, `Téléphone : ${d.get('tel')}`, d.get('note') && `Souhaits : ${d.get('note')}`].filter(Boolean).join('\n'));
  });
  $('form-avis').addEventListener('submit', ev => {
    ev.preventDefault();
    const d = new FormData(ev.target);
    proposer(ev.target, 'Avis client', [`Bonjour ${S.restaurant.nom}, voici mon avis :`, `Note : ${d.get('note')} sur 5`, d.get('texte'), `Prénom : ${d.get('nom')}`, 'J’accepte que mon prénom et mon avis soient publiés sur le site.'].join('\n'));
  });

  /* Partage. TikTok et Instagram n'acceptent pas de lien direct depuis un site : on ouvre le partage du téléphone, sinon on copie le lien. */
  const local = /^(localhost|\[::1\]|(127|10)(\.\d+){3}|(192\.168|169\.254|172\.(1[6-9]|2\d|3[01]))(\.\d+){2})$/.test(location.hostname) || location.protocol === 'file:';
  document.querySelector('.partage').addEventListener('click', async ev => {
    const ou = ev.target.closest('[data-partage]')?.dataset.partage;
    if (!ou) return;
    const url = S.reglages.adresseSite ? lien(S.reglages.adresseSite) : location.href.split('#')[0], etat = $('partage-etat');
    const alerte = local && !S.reglages.adresseSite ? ' Attention : ce lien marchera pour les autres après la mise en ligne du site.' : '';
    const texte = `${S.restaurant.nom} : ${S.restaurant.titre}`;
    if (ou === 'whatsapp' || ou === 'facebook') {
      window.open(ou === 'whatsapp' ? `https://wa.me/?text=${encodeURIComponent(texte + ' ' + url)}` : `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'noopener');
      etat.textContent = alerte.trim(); return;
    }
    const nom = { tiktok: 'TikTok', instagram: 'Instagram' }[ou];
    if (nom && navigator.share && matchMedia('(pointer:coarse)').matches) {
      try { await navigator.share({ title: S.restaurant.nom, text: texte, url }); etat.textContent = alerte.trim(); return; }
      catch (err) { if (err.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); etat.textContent = (nom ? `Lien copié. Collez-le dans un message, votre profil ou une story ${nom}.` : 'Lien copié.') + alerte; }
    catch { etat.textContent = `Copiez ce lien : ${url}.${alerte}`; }
  });

  /* Photos agrandies */
  const boite = $('grande-photo'); let indice = 0;
  const montrer = i => {
    const p = S.galerie.filter(x => x.photo); if (!p.length) return;
    indice = (i + p.length) % p.length;
    boite.querySelector('img').src = p[indice].photo; boite.querySelector('img').alt = p[indice].legende || '';
    boite.querySelector('p').textContent = p[indice].legende || '';
    if (!boite.open) boite.showModal();
  };
  $('photos').addEventListener('click', ev => { const b = ev.target.closest('[data-photo]'); if (b) montrer(Number(b.dataset.photo)); });
  boite.addEventListener('click', ev => {
    const pas = ev.target.closest('[data-photo-pas]')?.dataset.photoPas;
    if (pas === '0' || ev.target === boite) boite.close(); else if (pas) montrer(indice + Number(pas));
  });
  boite.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') montrer(indice + 1); if (ev.key === 'ArrowLeft') montrer(indice - 1); });

  // La barre « Voir ma commande » ne doit pas cacher les formulaires
  const visibles = new Set();
  const guetteur = new IntersectionObserver(es => {
    es.forEach(x => x.isIntersecting ? visibles.add(x.target) : visibles.delete(x.target));
    commandeVisible = visibles.size > 0; $('barre').hidden = commandeVisible || !calcul().nb;
  });
  ['commander', 'reserver', 'evenements', 'avis'].forEach(id => guetteur.observe($(id)));

  const nav = $('nav'), bm = $('ouvrir-menu');
  const menu = o => { nav.classList.toggle('ouvert', o); bm.setAttribute('aria-expanded', o); };
  bm.addEventListener('click', () => menu(!nav.classList.contains('ouvert')));
  nav.addEventListener('click', ev => ev.target.closest('a') && menu(false));

  /* Aperçu en direct depuis admin.html */
  if (window.parent !== window) addEventListener('message', ev => {
    const local = ev.origin === location.origin || (location.protocol === 'file:' && (ev.origin === 'null' || ev.origin === 'file://'));
    if (ev.source === window.parent && local && ev.data?.type === 'apercu') { S = ev.data.site; afficher(); }
  });
  afficher();
}
