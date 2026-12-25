/* Page de modification : lit contenu.js, montre l'aperçu, puis enregistre un nouveau contenu.js. */
{
  const DESSINS = ['salade', 'soupe', 'poisson', 'poulet', 'pondu', 'jardin', 'fruits', 'bissap', 'ananas'];
  const ICONES = ['reception', 'accueil', 'table', 'livraison', 'nettoyage', 'securite', 'mariage', 'anniversaire', 'entreprise', 'autre'];
  const nomTexte = [['nom', 'Nom'], ['texte', 'Texte', 'long']];
  // [clé, étiquette, type, aide ou choix]
  const RUBRIQUES = [
    { cle: 'contact', titre: 'Contact', champs: [['adresse', 'Adresse complète'], ['telephone', 'Téléphone', 'text', 'Avec l’indicatif du pays, par exemple +243 ou +33'], ['whatsapp', 'Numéro WhatsApp', 'text', 'Avec l’indicatif. Il reçoit les commandes et les réservations'], ['email', 'E-mail'], ['facebook', 'Lien Facebook'], ['instagram', 'Lien Instagram'], ['tiktok', 'Lien TikTok']] },
    { cle: 'horaires', titre: 'Horaires', liste: 'jour', nouveau: { jour: '', heures: '' }, champs: [['jour', 'Jour'], ['heures', 'Heures', 'text', 'Par exemple 11 h – 22 h, ou Fermé']] },
    { cle: 'plats', titre: 'Carte', liste: 'plat', nouveau: { nom: '', description: '', categorie: 'Plats', prix: '', photo: '', dessin: 'jardin', bio: false, allergenes: '', disponible: true }, champs: [['nom', 'Nom du plat'], ['description', 'Description', 'long'], ['categorie', 'Catégorie', 'text', 'Une nouvelle catégorie crée un nouveau filtre'], ['prix', 'Prix', 'text', 'Le nombre seulement. Vide : « sur demande »'], ['photo', 'Photo', 'photo'], ['dessin', 'Dessin si pas de photo', 'choix', DESSINS], ['allergenes', 'Allergènes'], ['bio', 'Plat bio', 'case'], ['disponible', 'Disponible aujourd’hui', 'case']] },
    { cle: 'offres', titre: 'Offres', liste: 'offre', nouveau: { titre: '', texte: '', prix: '', debut: '', fin: '', actif: true }, champs: [['titre', 'Titre', 'text', 'Par exemple Plat du jour, ou Promotion du week-end'], ['texte', 'Texte', 'long'], ['prix', 'Prix', 'text', 'Le nombre seulement, ou vide'], ['debut', 'Premier jour', 'date', 'Vide : tout de suite'], ['fin', 'Dernier jour', 'date', 'Vide : sans fin. Après ce jour, l’offre disparaît toute seule'], ['actif', 'Montrer cette offre', 'case']] },
    { cle: 'galerie', titre: 'Photos', liste: 'photo', nouveau: { legende: '', photo: '' }, champs: [['legende', 'Légende'], ['photo', 'Photo', 'photo']] },
    { cle: 'avis', titre: 'Avis', liste: 'avis', aide: 'Recopiez ici seulement de vrais avis, reçus de clients qui ont accepté leur publication.', nouveau: { nom: '', note: '5', texte: '', date: '' }, champs: [['nom', 'Prénom du client'], ['note', 'Note sur 5', 'choix', ['5', '4', '3', '2', '1']], ['texte', 'Avis', 'long'], ['date', 'Date', 'date']] },
    { cle: 'evenements', titre: 'Événements', liste: 'événement', nouveau: { nom: '', texte: '', icone: 'autre' }, champs: [...nomTexte, ['icone', 'Dessin', 'choix', ICONES]] },
    { cle: 'legal', titre: 'Mentions légales', aide: 'Ces informations apparaissent sur la page Mentions légales, avec l’adresse, le téléphone et l’e-mail de la rubrique Contact.', champs: [['editeur', 'Propriétaire ou société'], ['responsable', 'Responsable de la publication'], ['immatriculation', 'Numéro d’immatriculation', 'text', 'RCCM en RDC, SIRET en France'], ['hebergeur', 'Hébergeur : nom, adresse, téléphone', 'long']] },
    { cle: 'reglages', titre: 'Prix et couleurs', champs: [['adresseSite', 'Adresse du site en ligne', 'text', 'Sert au partage et au QR code. À remplir après la mise en ligne'],['devise', 'Monnaie', 'text', '$, €, FC…'], ['fraisLivraison', 'Frais de livraison', 'text', 'Le nombre seulement'], ['zoneLivraison', 'Zone de livraison'], ['paiement', 'Moyens de paiement'], ['noteCarte', 'Note au-dessus de la carte', 'text', 'À effacer quand la carte est la vôtre'], ['couleurTexte', 'Couleur foncée', 'color'], ['couleurCiel', 'Couleur du ciel', 'color'], ['couleurOr', 'Couleur dorée', 'color']] },
    { cle: 'restaurant', titre: 'Accueil', champs: [['nom', 'Nom du restaurant'], ['titreGoogle', 'Titre pour Google', 'text', 'Le nom, le quartier et la ville. Il s’affiche dans l’onglet et peut apparaître dans Google'], ['titre', 'Grand titre'], ['intro', 'Phrase sous le titre', 'long'], ['logo', 'Logo', 'photo']] },
    { cle: 'services', titre: 'Services', liste: 'service', nouveau: { nom: '', texte: '', icone: 'autre' }, champs: [...nomTexte, ['icone', 'Dessin', 'choix', ICONES]] },
    { cle: 'equipe', titre: 'Équipe', liste: 'personne', aide: 'Ces noms apparaissent sur la page Notre équipe. N’écrivez pas de numéro de téléphone ici.', nouveau: { nom: '', fonction: '' }, champs: [['nom', 'Nom'], ['fonction', 'Fonction']] },
    { cle: 'cuisine', titre: 'Cuisine', champs: [['titre', 'Titre'], ['texte', 'Texte', 'long']] },
    { cle: 'etapes', titre: 'Étapes', liste: 'étape', nouveau: { nom: '', texte: '' }, champs: nomTexte },
    { cle: 'vaisselle', titre: 'Vaisselle', liste: 'objet', nouveau: { nom: '', texte: '' }, champs: nomTexte },
    { cle: 'sections', titre: 'Autres sections', liste: 'section', nouveau: { titre: '', texte: '', photo: '' }, champs: [['titre', 'Titre'], ['texte', 'Texte', 'long'], ['photo', 'Photo', 'photo']] }
  ];
  const CLE = 'marina-brouillon', $ = id => document.getElementById(id), origine = JSON.stringify(window.SITE);
  let site = JSON.parse(origine), rubrique = RUBRIQUES[0], modifie = false, fichier = null, minuterie;
  const el = (t, props = {}, ...enfants) => { const x = Object.assign(document.createElement(t), props); x.append(...enfants); return x; };

  const apercu = () => $('apercu').contentWindow.postMessage({ type: 'apercu', site }, '*');
  $('apercu').addEventListener('load', apercu);
  function change() {
    modifie = true; $('etat').textContent = 'Changements non enregistrés';
    clearTimeout(minuterie);
    minuterie = setTimeout(() => { apercu(); try { localStorage.setItem(CLE, JSON.stringify(site)); } catch { /* photos trop lourdes : pas de brouillon */ } }, 250);
  }

  // Réduit la photo pour que le site reste rapide
  async function reduire(f) {
    const img = await createImageBitmap(f), k = Math.min(1, 1000 / Math.max(img.width, img.height));
    const c = el('canvas', { width: Math.round(img.width * k), height: Math.round(img.height * k) }), g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', .8);
  }

  function champ(objet, [cle, nom, type = 'text', plus]) {
    if (type === 'case') return el('label', { className: 'case' }, el('input', { type: 'checkbox', checked: objet[cle], onchange: ev => { objet[cle] = ev.target.checked; change(); } }), nom);
    const l = el('label', {}, nom);
    if (type === 'photo') {
      const vue = el('img', { className: 'vue', alt: '', src: objet[cle] || '', hidden: !objet[cle] }), erreur = el('small');
      const oter = el('button', { type: 'button', textContent: 'Retirer la photo', hidden: !objet[cle], onclick: () => { objet[cle] = ''; vue.hidden = oter.hidden = true; change(); } });
      l.append(el('input', { type: 'file', accept: 'image/*', onchange: async ev => {
        const f = ev.target.files[0]; if (!f) return;
        try { objet[cle] = vue.src = await reduire(f); vue.hidden = oter.hidden = false; erreur.textContent = ''; change(); }
        catch { erreur.textContent = 'Cette image ne peut pas être lue. Essayez un fichier JPG ou PNG.'; }
      } }), erreur);
      return el('div', {}, l, vue, oter);
    }
    if (type === 'choix') {
      const s = el('select', { onchange: ev => { objet[cle] = ev.target.value; change(); } }, ...plus.map(v => el('option', { value: v, textContent: v })));
      s.value = objet[cle]; l.append(s); return l;
    }
    if (plus) l.append(el('small', { textContent: plus }));
    const i = el(type === 'long' ? 'textarea' : 'input', { value: objet[cle] ?? '', oninput: ev => { objet[cle] = ev.target.value; change(); } });
    if (type === 'long') i.rows = 3; else i.type = type;
    l.append(i); return l;
  }

  function dessiner(ouvert = -1) {
    $('onglets').replaceChildren(...RUBRIQUES.map(r => { const b = el('button', { type: 'button', textContent: r.titre, onclick: () => { rubrique = r; dessiner(); } }); b.setAttribute('aria-pressed', r === rubrique); return b; }));
    const z = $('champs'), r = rubrique, d = site[r.cle];
    z.replaceChildren(el('h2', { textContent: r.titre }));
    if (r.aide) z.append(el('p', { textContent: r.aide }));
    if (!r.liste) { z.append(...r.champs.map(c => champ(d, c))); return; }
    d.forEach((x, i) => {
      const titre = () => x[r.champs[0][0]] || 'Sans nom';
      const s = el('summary', { textContent: titre() }), boite = el('details', { open: i === ouvert }, s, ...r.champs.map(c => champ(x, c)));
      boite.addEventListener('input', () => { s.textContent = titre(); });
      const bouge = pas => { d.splice(i + pas, 0, d.splice(i, 1)[0]); change(); dessiner(i + pas); };
      const sup = el('button', { type: 'button', textContent: 'Supprimer', onclick: () => { if (sup.dataset.sur) { d.splice(i, 1); change(); dessiner(); } else { sup.dataset.sur = 1; sup.textContent = 'Confirmer la suppression'; } } });
      boite.append(el('div', { className: 'outils' }, el('button', { type: 'button', textContent: 'Monter', disabled: !i, onclick: () => bouge(-1) }), el('button', { type: 'button', textContent: 'Descendre', disabled: i === d.length - 1, onclick: () => bouge(1) }), sup));
      z.append(boite);
    });
    z.append(el('div', { className: 'outils' }, el('button', { type: 'button', className: 'fort', textContent: `Ajouter : ${r.liste}`, onclick: () => { d.push({ ...r.nouveau }); change(); dessiner(d.length - 1); z.querySelector('details[open] input')?.focus(); } })));
  }

  $('enregistrer').onclick = async () => {
    const texte = '/* Tout le contenu du site est ici. Le plus simple : ouvrir admin.html pour le modifier. */\nwindow.SITE = ' + JSON.stringify(site, null, 2) + ';\n';
    try {
      if (window.showSaveFilePicker) {
        fichier ||= await showSaveFilePicker({ suggestedName: 'contenu.js', types: [{ description: 'Contenu du site', accept: { 'text/javascript': ['.js'] } }] });
        const w = await fichier.createWritable(); await w.write(texte); await w.close();
        $('etat').textContent = `Enregistré dans ${fichier.name}`;
      } else {
        const a = el('a', { href: URL.createObjectURL(new Blob([texte], { type: 'text/javascript' })), download: 'contenu.js' });
        a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        $('etat').textContent = 'contenu.js téléchargé : remplacez l’ancien dans le dossier du site';
      }
      modifie = false; clearTimeout(minuterie); apercu();
      try { localStorage.removeItem(CLE); } catch { /* sans importance */ }
    } catch (err) {
      if (err.name !== 'AbortError') { fichier = null; $('etat').textContent = 'Échec de l’enregistrement. Réessayez.'; }
    }
  };
  addEventListener('beforeunload', ev => { if (modifie) ev.preventDefault(); });

  let brouillon = null;
  try { brouillon = localStorage.getItem(CLE); if (brouillon) JSON.parse(brouillon); } catch { brouillon = null; }
  if (brouillon && brouillon !== origine) {
    const ferme = () => { $('avis').hidden = true; };
    $('avis').append('Des changements non enregistrés ont été retrouvés.',
      el('button', { textContent: 'Les reprendre', onclick: () => { site = { ...JSON.parse(origine), ...JSON.parse(brouillon) }; ferme(); change(); dessiner(); } }),
      el('button', { textContent: 'Les oublier', onclick: () => { try { localStorage.removeItem(CLE); } catch { /* sans importance */ } ferme(); } }));
    $('avis').hidden = false;
  }
  dessiner();
}
