/* Tout le contenu du site est ici. Le plus simple : ouvrir admin.html pour le modifier. */
window.SITE = {
  "restaurant": {
    "nom": "MARINA RESTAURANT",
    "titreGoogle": "Marina Restaurant à Barumbu, Kinshasa : repas, livraison, réservation",
    "logo": "images/icone.svg",
    "titre": "Le goût de Kinshasa, servi à Barumbu",
    "intro": "Mangez chez nous, emportez votre repas ou faites-vous livrer à la maison."
  },
  "contact": {
    "telephone": "+243 900 356 931",
    "whatsapp": "+243 897 969 669",
    "email": "ambuenimarina@gmail.com",
    "adresse": "Barumbu, avenue Joli n°15, Quartier Parc, Kinshasa",
    "facebook": "",
    "instagram": "",
    "tiktok": ""
  },
  "reglages": {
    "adresseSite": "",
    "devise": "$",
    "fraisLivraison": "",
    "zoneLivraison": "tout Kinshasa. Le prix de la livraison dépend du quartier et vous est donné au moment de la commande.",
    "paiement": "espèces, Mobile Money (+243 900 356 931) et autres",
    "noteCarte": "Les prix peuvent changer. Le restaurant confirme le prix à la commande.",
    "couleurTexte": "#0f2a5f",
    "couleurCiel": "#82c8f0",
    "couleurOr": "#f0b429"
  },
  "horaires": [
    { "jour": "Lundi", "heures": "8h00 à 22h30" },
    { "jour": "Mardi", "heures": "8h00 à 22h30" },
    { "jour": "Mercredi", "heures": "8h00 à 22h30" },
    { "jour": "Jeudi", "heures": "8h00 à 22h30" },
    { "jour": "Vendredi", "heures": "8h00 à 22h30" },
    { "jour": "Samedi", "heures": "9h30 à 22h45" },
    { "jour": "Dimanche", "heures": "9h30 à 22h45" }
  ],
  "plats": [
    { "nom": "Salade d'avocat", "description": "Avocat, tomates, oignon rouge, fromage, citron vert.", "categorie": "Entrées", "prix": "6", "photo": "images/plat-salade.jpg", "dessin": "salade", "bio": true, "allergenes": "Lait", "disponible": true },
    { "nom": "Soupe de légumes", "description": "Carottes, courge, crème et herbes fraîches, mixées le jour même.", "categorie": "Entrées", "prix": "5", "photo": "images/plat-soupe.webp", "dessin": "soupe", "bio": true, "allergenes": "Lait", "disponible": true },
    { "nom": "Poisson grillé", "description": "Poisson entier, citron, frites.", "categorie": "Plats", "prix": "15", "photo": "images/plat-poisson.jpg", "dessin": "poisson", "bio": false, "allergenes": "Poisson", "disponible": true },
    { "nom": "Poulet rôti aux herbes", "description": "Poulet doré au four, riz blanc, sauce tomate maison.", "categorie": "Plats", "prix": "12", "photo": "images/plat-poulet.jpg", "dessin": "poulet", "bio": false, "allergenes": "", "disponible": true },
    { "nom": "Pondu, riz et plantain", "description": "Feuilles de manioc mijotées, riz, banane plantain.", "categorie": "Plats", "prix": "10", "photo": "images/plat-pondu.jpg", "dessin": "pondu", "bio": true, "allergenes": "", "disponible": true },
    { "nom": "Assiette du jardin", "description": "Légumes de saison rôtis, riz et graines.", "categorie": "Plats", "prix": "9", "photo": "images/plat-jardin.jpg", "dessin": "jardin", "bio": true, "allergenes": "Sésame", "disponible": true },
    { "nom": "Poulet moambe", "description": "Poulet mijoté dans la sauce moambe.", "categorie": "Plats", "prix": "12", "photo": "images/plat-poulet-moambe.jpg", "dessin": "poulet", "bio": false, "allergenes": "", "disponible": true },
    { "nom": "Poisson braisé", "description": "Poisson cuit à la braise.", "categorie": "Plats", "prix": "10", "photo": "images/plat-poisson-braise.jpg", "dessin": "poisson", "bio": false, "allergenes": "Poisson", "disponible": true },
    { "nom": "Salade de fruits frais", "description": "Mangue, ananas, papaye, coupés à la commande.", "categorie": "Desserts", "prix": "5", "photo": "images/plat-fruits.jpg", "dessin": "fruits", "bio": true, "allergenes": "", "disponible": true },
    { "nom": "Beignets", "description": "Beignets dorés et moelleux.", "categorie": "Desserts", "prix": "2", "photo": "images/plat-beignets.jpg", "dessin": "fruits", "bio": false, "allergenes": "Gluten, œufs, lait", "disponible": true },
    { "nom": "Crêpe aux fruits rouges", "description": "Crêpe, sucre glace et coulis de fruits rouges.", "categorie": "Desserts", "prix": "8", "photo": "images/plat-crepe.jpg", "dessin": "fruits", "bio": false, "allergenes": "Gluten, œufs, lait", "disponible": true },
    { "nom": "Gâteau au chocolat", "description": "Une part de gâteau au chocolat.", "categorie": "Desserts", "prix": "5", "photo": "images/plat-gateau.jpg", "dessin": "fruits", "bio": false, "allergenes": "Gluten, œufs, lait", "disponible": true },
    { "nom": "Gâteau d'anniversaire", "description": "Gâteau entier, préparé sur commande.", "categorie": "Desserts", "prix": "25", "photo": "images/plat-gateau-anniversaire.jpg", "dessin": "fruits", "bio": false, "allergenes": "Gluten, œufs, lait", "disponible": true },
    { "nom": "Jus de bissap", "description": "Fleurs d'hibiscus infusées, menthe, servi frais.", "categorie": "Boissons", "prix": "3", "photo": "images/plat-bissap.jpg", "dessin": "bissap", "bio": true, "allergenes": "", "disponible": true },
    { "nom": "Jus d'ananas et gingembre", "description": "Fruits pressés, sans sucre ajouté.", "categorie": "Boissons", "prix": "3", "photo": "images/plat-ananas.jpg", "dessin": "ananas", "bio": true, "allergenes": "", "disponible": true },
    { "nom": "Jus de gingembre", "description": "Boisson au gingembre, servie fraîche.", "categorie": "Boissons", "prix": "5", "photo": "images/plat-gingembre.jpg", "dessin": "ananas", "bio": false, "allergenes": "", "disponible": true },
    { "nom": "Bière locale", "description": "Bière locale, servie fraîche.", "categorie": "Boissons", "prix": "2,5", "photo": "images/plat-biere.jpg", "dessin": "ananas", "bio": false, "allergenes": "Gluten", "disponible": true },
    { "nom": "Jus d'orange", "description": "Jus d'orange servi frais.", "categorie": "Boissons", "prix": "2", "photo": "images/plat-orange.webp", "dessin": "ananas", "bio": false, "allergenes": "", "disponible": true },
    { "nom": "Citronnade à la menthe", "description": "Citron vert, menthe et glaçons.", "categorie": "Boissons", "prix": "4", "photo": "images/plat-citronnade.webp", "dessin": "ananas", "bio": false, "allergenes": "", "disponible": true },
    { "nom": "Café", "description": "Noir ou au lait.", "categorie": "Boissons", "prix": "4", "photo": "images/plat-cafe.webp", "dessin": "ananas", "bio": false, "allergenes": "Lait", "disponible": true }
  ],
  "services": [
    { "nom": "Réception", "texte": "Une personne répond à vos appels, prend vos réservations et note vos demandes.", "icone": "reception" },
    { "nom": "Accueil", "texte": "On vous reçoit à l'entrée et on vous accompagne jusqu'à votre table.", "icone": "accueil" },
    { "nom": "Service à table", "texte": "L'équipe présente la carte, conseille et vous sert du début à la fin du repas.", "icone": "table" },
    { "nom": "Livraison à la maison", "texte": "Vos plats partent de la cuisine bien fermés et arrivent à votre porte.", "icone": "livraison" },
    { "nom": "Nettoyage", "texte": "Salle, cuisine, tables et toilettes sont nettoyées tout au long du service.", "icone": "nettoyage" },
    { "nom": "Sécurité", "texte": "Un agent veille sur l'entrée et sur les clients pendant l'ouverture.", "icone": "securite" }
  ],
  "equipe": [
    { "nom": "Pathy", "fonction": "Gérant" },
    { "nom": "Koffi", "fonction": "Maître de cuisine" },
    { "nom": "Guelord", "fonction": "Cuisine" },
    { "nom": "Marie", "fonction": "Serveuse" },
    { "nom": "Charlotte", "fonction": "Réceptionniste" },
    { "nom": "Glodi", "fonction": "Sécurité" }
  ],
  "cuisine": {
    "titre": "Du marché à votre assiette",
    "texte": "Nous partons de produits frais et naturels, et nous cuisinons sur place. Les plats faits avec des produits bio portent la mention « bio » sur la carte."
  },
  "etapes": [
    { "nom": "Choisir", "texte": "Des fruits, légumes, viandes et poissons frais." },
    { "nom": "Laver", "texte": "Chaque produit est lavé et trié avant la préparation." },
    { "nom": "Cuisiner", "texte": "Les plats sont préparés sur place, sans attendre des jours." },
    { "nom": "Servir", "texte": "À table, à emporter ou chez vous." }
  ],
  "vaisselle": [
    { "nom": "Assiettes", "texte": "Lavées, séchées et contrôlées avant chaque service." },
    { "nom": "Couverts", "texte": "Fourchettes, couteaux et cuillères posés propres, juste avant votre repas." },
    { "nom": "Verres", "texte": "Un verre pour l'eau et un autre pour votre boisson." },
    { "nom": "Serviettes", "texte": "Une serviette propre pour chaque personne." },
    { "nom": "Boîtes de livraison", "texte": "Des boîtes fermées, une par plat, pour garder les goûts séparés." }
  ],
  "sections": [],
  "offres": [
    { "titre": "Plat du jour : poisson grillé", "texte": "Poisson entier grillé, servi avec citron et frites.", "prix": "15", "debut": "", "fin": "", "actif": true }
  ],
  "galerie": [
    { "photo": "images/galerie-1.webp", "legende": "Photo d'illustration" },
    { "photo": "images/galerie-2.webp", "legende": "Photo d'illustration" },
    { "photo": "images/galerie-3.webp", "legende": "Photo d'illustration" },
    { "photo": "images/galerie-4.webp", "legende": "Photo d'illustration" },
    { "photo": "images/galerie-5.webp", "legende": "Photo d'illustration" },
    { "photo": "images/galerie-6.webp", "legende": "Photo d'illustration" }
  ],
  "avis": [],
  "evenements": [
    { "nom": "Mariage", "texte": "Un repas pour vos invités, avec un menu choisi ensemble à l'avance.", "icone": "mariage" },
    { "nom": "Anniversaire", "texte": "Une table pour toute la famille et les amis. Dites-nous l'âge à fêter.", "icone": "anniversaire" },
    { "nom": "Repas d'entreprise", "texte": "Déjeuner d'équipe, réunion ou fin d'année, à l'heure qui vous convient.", "icone": "entreprise" }
  ],
  "legal": {
    "editeur": "Marina Ambueni",
    "responsable": "Marina Ambueni",
    "immatriculation": "Aucun",
    "hebergeur": "Cloudflare"
  }
};
