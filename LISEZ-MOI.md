# Site Marina Restaurant

## Voir le site
Double-cliquez sur `demarrer.cmd`. Le site s'ouvre sur http://localhost:3000. Gardez la fenêtre noire ouverte ; fermez-la pour arrêter le site.

Cette adresse marche seulement sur cet ordinateur. Pour vos clients, il faut mettre le site en ligne (voir plus bas).

## Logos (dossier `images`)
- `icone.svg`, `icone-192.png`, `icone-512.png` : l'icône seule
- `logo-clair.png` : pour un fond clair
- `logo-sombre.png` : pour un fond foncé
- `partage.png` : pour WhatsApp, Facebook et les publicités

## Langages
HTML, CSS et JavaScript pour le site. PowerShell, déjà présent dans Windows, pour le serveur local.

## Modifier le site
1. Ouvrez `admin.html` avec Chrome ou Edge, sur un ordinateur.
2. Choisissez une rubrique (Contact, Carte, Horaires…) et changez ce que vous voulez. L'aperçu suit.
3. Cliquez sur **Enregistrer** et choisissez le fichier `contenu.js` de ce dossier. Acceptez de le remplacer.
4. Si le site est déjà en ligne, envoyez le nouveau `contenu.js` à votre hébergeur.

## Offres, avis, photos, partage et QR code
- **Offres** : une offre avec un dernier jour disparaît toute seule après ce jour.
- **Avis** : le client vous envoie son avis par WhatsApp ou e-mail, et vous le recopiez dans la rubrique Avis. N'inventez jamais d'avis : en France, c'est interdit.
- **Photos** : ajoutez-les dans la rubrique Photos. Restez autour de vingt photos pour garder un site rapide.
- **Partage** : TikTok et Instagram n'ont pas de lien de partage direct. Sur téléphone, le menu de partage s'ouvre ; sur ordinateur, le lien est copié.
- **QR code** : après la mise en ligne, ouvrez `affiche.html`, écrivez l'adresse du site et imprimez. Il faut Internet.

## À remplir avant de publier
- Offre du moment : celle qui s'affiche est un exemple
- Mentions légales, à faire relire par une personne compétente dans votre pays
- Adresse, téléphone, WhatsApp et e-mail (rubrique Contact)
- Horaires
- Vos vrais plats, prix, allergènes et photos : la carte actuelle est un exemple
- Monnaie, frais et zone de livraison, moyens de paiement
- Mention « bio » : gardez-la seulement pour les plats dont vous pouvez prouver l'origine bio. En France, ce mot est réglementé.
- Textes des services : vérifiez qu'ils décrivent bien ce que vous faites

## Comment arrivent les commandes
Le client prépare sa commande ou sa réservation, puis l'envoie lui-même par WhatsApp ou par e-mail. Il n'y a pas de paiement en ligne ni de liste des commandes sur le site.

## Mettre en ligne
Envoyez chez un hébergeur **seulement** ces fichiers : `index.html`, `equipe.html`, `mentions.html`, `technologie.html`, `style.css`, `site.js`, `contenu.js` et le dossier `images`.

N'envoyez rien d'autre. Tout le reste, dont `CLAUDE.md`, le dossier `.claude`, `admin.html` et les fichiers `.ps1`, reste sur votre ordinateur : sinon n'importe qui pourrait le lire.

## Être trouvé sur Google
Toutes les étapes pour avoir plus de visiteurs sont dans [GUIDE-TRAFIC.md](GUIDE-TRAFIC.md).

Le site donne déjà à Google son titre, sa description et une fiche restaurant, qui se complète avec vos coordonnées. Après la mise en ligne, il restera à créer la fiche Google du restaurant, déclarer le site dans Google Search Console et relier l'image `partage.png` à l'adresse définitive.

## Comparaison avec trois sites connus
Pages d'accueil lues le 24 décembre 2026. « Non » veut dire : non vu sur la page d'accueil.

| Sur la page d'accueil | Septime (Paris) | Sweetgreen (États-Unis) | Big Mamma (Europe) | Marina |
|---|---|---|---|---|
| Plats en texte | Oui | Oui | Non, lien | Oui |
| Prix | Oui | Non | Non | Oui (exemples) |
| Réservation | Oui | Non | Oui | Oui, à confirmer par le restaurant |
| Livraison | Non | Oui | Oui | Oui |
| Téléphone | Non | Non | Non | À remplir |
| Adresse | Oui | Non | Oui | À remplir |
| Horaires | Oui | Non | Non | À remplir |

Sources : [Septime](https://www.septime-charonne.fr/), [Sweetgreen](https://www.sweetgreen.com/), [Big Mamma](https://www.bigmammagroup.com/fr/accueil).

Ces sites gardent des avantages : de vraies photos et, pour la réservation de Septime et Big Mamma, un service spécialisé en ligne.
