export interface ServiceContent {
  slug: string;
  category: "Accompagnement académique" | "Études de marché";
  title: string;
  shortTitle: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  livrables: string[];
  process: { num: string; titre: string; description: string }[];
  pourQui: string[];
  externalTool?: { href: string; name: string; pitch: string; ctaLabel: string };
  faq: { q: string; a: string }[];
}

export const SERVICES: ServiceContent[] = [
  {
    slug: "business-plan",
    category: "Accompagnement académique",
    title: "Rédaction de business plan",
    shortTitle: "Business plan",
    tagline: "Un dossier structuré, crédible et finançable pour lancer ou développer votre activité de services.",
    seoTitle: "Rédaction de business plan pour entreprise de services — France entière",
    seoDescription: "Accompagnement à la rédaction de business plan pour entreprises de services, freelances et porteurs de projet. 100% en ligne, France entière. Prévisionnel financier inclus ou en option.",
    h1: "Rédaction de business plan pour entreprise de services",
    intro: "Un business plan convaincant ne s'improvise pas. Que vous prépariez un dossier pour une banque, un investisseur, une collectivité ou un organisme d'aide à la création, le document doit être rigoureux, cohérent et ancré dans la réalité de votre marché. J'accompagne porteurs de projet, auto-entrepreneurs et dirigeants dans la construction de leur business plan — de la stratégie jusqu'au prévisionnel financier — 100% en ligne, France entière.",
    livrables: [
      "Executive summary (1-2 pages percutantes)",
      "Présentation de l'activité, du porteur et du modèle économique",
      "Analyse du marché et de la concurrence (synthèse)",
      "Stratégie commerciale et plan d'actions",
      "Prévisionnel financier sur 3 ans (CA, charges, résultat)",
      "Plan de trésorerie mensuel (première année)",
      "Plan de financement et besoins en fonds propres",
      "Document mis en page, livré en PDF et Word éditable",
    ],
    process: [
      { num: "01", titre: "Cadrage (1h en visio)", description: "On fait le tour de votre projet : activité, cible, positionnement, objectifs. Je cerne ce qui manque et ce qui est solide." },
      { num: "02", titre: "Analyse marché", description: "Étude documentaire de votre secteur : tendances, concurrents, réglementation, potentiel. On intègre les données dans votre narrative." },
      { num: "03", titre: "Modèle économique et stratégie", description: "Tarification, canaux de distribution, plan d'actions commerciales. On justifie chaque hypothèse de CA." },
      { num: "04", titre: "Prévisionnel financier", description: "Construction des tableaux : compte de résultat, trésorerie, bilan de départ. Scénario de base + variante." },
      { num: "05", titre: "Rédaction et livraison", description: "Rédaction ou révision des parties narratives, mise en cohérence, relecture finale. Livraison PDF + Word." },
    ],
    pourQui: [
      "Créateurs d'entreprise de services (conseil, formation, coaching, artisanat, santé...)",
      "Auto-entrepreneurs et freelances cherchant à structurer leur développement",
      "Porteurs de projet en demande de financement (banque, BPI, France Initiative, région)",
      "Repreneurs d'entreprise préparant leur dossier de reprise",
      "Étudiants en BTS, BUT, master ou MBA soumettant un projet entrepreneurial",
    ],
    faq: [
      { q: "Combien de temps faut-il pour rédiger un business plan ?", a: "En moyenne 2 à 4 semaines selon la complexité du projet et la disponibilité du porteur. Un dossier pour une banque locale peut être finalisé en 10 jours si le projet est clair. Un dossier pour un investisseur ou un appel d'offres demande plus de profondeur." },
      { q: "Rédigez-vous le business plan à ma place ?", a: "Je rédige avec vous, pas à votre place. La vision du projet reste la vôtre. Mon rôle est de la structurer, la challenger et la mettre en forme de façon convaincante. Pour les parties financières, je construis les tableaux à partir de vos hypothèses validées ensemble." },
      { q: "Le prévisionnel financier est-il inclus ?", a: "Il peut être inclus dans une prestation globale ou commandé séparément. Si vous disposez déjà d'un début de chiffrage, on part de là. Sinon, on construit tout ensemble." },
      { q: "Travaillez-vous à distance ?", a: "Oui, 100% en ligne — Zoom, Teams ou tout outil de votre choix. Les échanges se font par visio et e-mail. Je travaille avec des clients dans toute la France." },
      { q: "Le dossier est-il accepté par les banques ?", a: "Oui, le format et la structure sont adaptés aux attentes des banques et des organismes de financement français. Le prévisionnel respecte les normes comptables et les indicateurs attendus (BFR, point mort, ratios de solvabilité)." },
    ],
  },

  {
    slug: "previsionnel-financier",
    category: "Accompagnement académique",
    title: "Prévisionnel financier",
    shortTitle: "Prévisionnel financier",
    tagline: "Compte de résultat, bilan et plan de trésorerie construits sur des hypothèses solides et présentables.",
    seoTitle: "Prévisionnel financier pour création ou reprise d'entreprise — France entière",
    seoDescription: "Construction du prévisionnel financier pour créateurs d'entreprise, repreneurs et porteurs de projet : compte de résultat, bilan prévisionnel, plan de trésorerie. 100% en ligne, France entière.",
    h1: "Prévisionnel financier — Compte de résultat, trésorerie et bilan",
    intro: "Le prévisionnel financier est souvent l'élément qui fait ou défait un dossier de financement. Des hypothèses floues, des oublis de charges ou un plan de trésorerie mal construit signalent immédiatement à un banquier ou un investisseur que le porteur ne maîtrise pas son sujet. Je construis avec vous un prévisionnel rigoureux, documenté et présentable — sur Excel, livré avec le fichier source pour que vous puissiez le faire évoluer.",
    livrables: [
      "Hypothèses documentées et justifiées (CA, charges fixes et variables, saisonnalité)",
      "Compte de résultat prévisionnel sur 3 ans (mensuel N1, annuel N2-N3)",
      "Plan de trésorerie mensuel sur 12 à 24 mois",
      "Bilan prévisionnel à la clôture de l'exercice N",
      "Plan de financement (besoins / ressources)",
      "Calcul du point mort (seuil de rentabilité)",
      "3 scénarios : base / optimiste / pessimiste",
      "Fichier Excel source livré et commenté",
    ],
    process: [
      { num: "01", titre: "Collecte des hypothèses", description: "On passe en revue toutes vos sources de revenus et vos charges (fixes, variables, exceptionnelles). Rien n'est oublié." },
      { num: "02", titre: "Construction des tableaux", description: "Compte de résultat mensuel puis annuel, plan de trésorerie avec décalages de paiement réels, bilan de départ." },
      { num: "03", titre: "Calcul des indicateurs clés", description: "Point mort, BFR, ratio d'endettement, capacité de remboursement. Ce que votre banquier vérifiera en premier." },
      { num: "04", titre: "Livraison et explication", description: "Séance de relecture en visio : je vous explique chaque ligne pour que vous puissiez défendre le dossier seul." },
    ],
    pourQui: [
      "Créateurs d'entreprise préparant un dossier bancaire ou BPI",
      "Repreneurs d'entreprise (calcul de la capacité de remboursement)",
      "Porteurs de projet en levée de fonds (amorçage, love money)",
      "Étudiants en école de commerce ou IAE sur projet entrepreneurial",
      "Dirigeants de TPE/PME voulant fiabiliser leurs projections internes",
    ],
    faq: [
      { q: "Quel logiciel utilisez-vous ?", a: "Excel principalement, le format universel accepté par toutes les banques et organismes. Le fichier vous est livré avec les formules lisibles et commentées. Si vous avez déjà un fichier partiel, on repart de là." },
      { q: "Le prévisionnel est-il compatible avec les dossiers BPI et France Initiative ?", a: "Oui, le format respecte les exigences de ces organismes. Pour BPI notamment, on intègre les ratios et indicateurs spécifiques demandés dans les annexes financières." },
      { q: "Puis-je modifier les hypothèses moi-même après livraison ?", a: "Oui, c'est l'un des objectifs. Le fichier est construit pour être évolutif — vous changez une hypothèse de CA et toutes les lignes se recalculent automatiquement." },
      { q: "Combien de temps cela prend-il ?", a: "Une à deux semaines selon la complexité de l'activité (une seule offre simple vs. offre multiple avec saisonnalité forte). Une première version est livrée à J+7 pour validation." },
      { q: "Proposez-vous aussi le business plan complet ?", a: "Oui, le prévisionnel peut être intégré dans une prestation de business plan complète, ou commandé seul si vous gérez vous-même la partie narrative." },
    ],
  },

  {
    slug: "memoire",
    category: "Accompagnement académique",
    title: "Mémoire & rapport de stage",
    shortTitle: "Mémoire",
    tagline: "Problématique, plan, méthodologie, rédaction et préparation à la soutenance. De BTS à master.",
    seoTitle: "Accompagnement mémoire fin d'études — BTS, BUT, licence, master, MBA — France entière",
    seoDescription: "Aide à la rédaction de mémoire de fin d'études : problématique, plan, revue de littérature, méthodologie, relecture. BTS, BUT, licence pro, master, MBA. 100% en ligne, France entière.",
    h1: "Accompagnement à la rédaction de mémoire de fin d'études",
    intro: "Le mémoire de fin d'études est souvent le travail le plus long et le plus stressant d'une formation. Trouver une problématique solide, construire un plan cohérent, mener une revue de littérature sérieuse, rédiger sans perdre le fil — et finalement défendre son travail devant un jury. Je vous accompagne de bout en bout, à votre rythme, 100% en ligne.",
    livrables: [
      "Aide au choix du sujet et formulation de la problématique",
      "Plan détaillé (parties, sous-parties, logique argumentative)",
      "Cadre théorique et revue de littérature structurée",
      "Guide méthodologique (quanti, quali ou mixte selon le sujet)",
      "Relecture et correction de chaque chapitre remis",
      "Correction orthographique, syntaxique et stylistique",
      "Préparation à la soutenance : questions probables du jury, supports",
    ],
    process: [
      { num: "01", titre: "Bilan de départ", description: "On fait le point sur votre sujet, votre avancement, le cahier des charges de votre établissement et le temps disponible." },
      { num: "02", titre: "Problématique et plan", description: "Formulation de la problématique, construction du plan en 2 ou 3 parties, logique de l'argumentation." },
      { num: "03", titre: "Méthodologie et terrain", description: "Choix de la méthode (entretiens, sondage, analyse documentaire, étude de cas). Si sondage, lien avec notre outil en ligne." },
      { num: "04", titre: "Suivi de rédaction", description: "Relecture chapitre par chapitre, commentaires précis, suggestions de reformulation. Rythme adapté à votre calendrier." },
      { num: "05", titre: "Préparation soutenance", description: "Simulation de présentation, anticipation des questions du jury, conseils sur le support et la posture." },
    ],
    pourQui: [
      "Étudiants en BTS (CG, GPME, MOM, Tourisme, CI...)",
      "Étudiants en BUT (GEA, TC, GACO, Info-com...)",
      "Étudiants en licence professionnelle",
      "Étudiants en master (recherche ou professionnel)",
      "Étudiants en école de commerce (ESC, INSEEC, Kedge, EM...)",
      "Étudiants en MBA ou formation continue",
    ],
    externalTool: {
      href: "https://www.redacteurmemoire.com",
      name: "redacteurmemoire.com",
      pitch: "Pour un accompagnement plus complet ou une rédaction intégrale de votre mémoire, retrouvez notre service spécialisé sur redacteurmemoire.com — devis gratuit, équipe de rédacteurs experts par domaine.",
      ctaLabel: "Découvrir redacteurmemoire.com",
    },
    faq: [
      { q: "Rédigez-vous le mémoire à ma place ?", a: "L'accompagnement consiste à vous guider, corriger et améliorer votre rédaction — pas à écrire à votre place. Si vous cherchez une rédaction intégrale, redacteurmemoire.com propose ce service avec des experts par domaine." },
      { q: "À quelle étape peut-on démarrer l'accompagnement ?", a: "À n'importe quelle étape : dès le choix du sujet, en cours de rédaction, ou même en phase finale de correction avant dépôt. L'idéal est de démarrer tôt, mais il n'est jamais trop tard." },
      { q: "Quels types de mémoires traitez-vous ?", a: "Mémoires professionnels, mémoires de recherche, rapports de stage, thèses professionnelles (MBA), projets tuteurés. Tous domaines : gestion, marketing, RH, droit, santé, éducation..." },
      { q: "Combien de temps dure l'accompagnement ?", a: "De 2 semaines (correction finale) à 4 mois (suivi complet depuis la problématique). Le rythme est adapté à vos contraintes de temps et à votre date de rendu." },
      { q: "Travaillez-vous avec des étudiants hors de Perpignan ?", a: "Oui, 100% à distance. Visio, e-mail, partage de documents. Je travaille avec des étudiants dans toute la France." },
    ],
  },

  {
    slug: "grand-oral",
    category: "Accompagnement académique",
    title: "Grand oral & soutenance",
    shortTitle: "Grand oral",
    tagline: "Préparer sa présentation de 10 minutes et répondre au jury avec assurance. Bac, BTS, concours, master.",
    seoTitle: "Préparation grand oral bac et soutenance — France entière",
    seoDescription: "Préparation au grand oral du bac, aux soutenances de BTS, master et grandes écoles. Choix du sujet, plan, simulation complète, questions jury. 100% en ligne, France entière.",
    h1: "Préparation au grand oral et aux soutenances",
    intro: "Le grand oral du bac terrifie beaucoup de lycéens — et pourtant, c'est un exercice qui se prépare. Même chose pour les soutenances de BTS, de master ou de concours grandes écoles : la plupart des échecs viennent non pas d'un manque de connaissances, mais d'une présentation mal structurée et d'une gestion des questions du jury inexistante. Je vous prépare à cet exercice avec des simulations réelles, des feedbacks précis et une méthode qui fonctionne.",
    livrables: [
      "Aide au choix et à la formulation du sujet (pour le bac)",
      "Plan de présentation en 3 parties (10 min) avec transitions",
      "Fiche mémoire (ce qu'on dit à chaque étape sans lire)",
      "Support visuel si nécessaire (slides épurées)",
      "2 simulations complètes enregistrées avec debrief",
      "Liste des 20 questions les plus probables du jury avec réponses préparées",
      "Conseils posture, débit, regard, gestion du stress",
    ],
    process: [
      { num: "01", titre: "Analyse du sujet et du jury", description: "On cadre le sujet, l'attendu du jury (bac, BTS, concours), les critères d'évaluation. On identifie les pièges classiques." },
      { num: "02", titre: "Structuration de la présentation", description: "Plan en 3 parties logiques, accroche, transitions, conclusion. Chaque minute de la présentation est planifiée." },
      { num: "03", titre: "Préparation des questions jury", description: "On anticipe 20 questions difficiles et on prépare les réponses. Le jury veut tester votre capacité à défendre, pas juste à réciter." },
      { num: "04", titre: "Simulations et debrief", description: "2 passages en conditions réelles, chronométrés. Feedback précis sur le fond, la forme et le comportement non verbal." },
    ],
    pourQui: [
      "Lycéens de terminale préparant le grand oral du bac (toutes spécialités)",
      "Étudiants en BTS (soutenance de mémoire ou CEJM)",
      "Étudiants en master ou école de commerce (soutenance finale)",
      "Candidats aux concours grandes écoles (oraux, entretiens de motivation)",
      "Professionnels préparant une présentation importante ou un jury de certification",
    ],
    faq: [
      { q: "Combien de séances sont nécessaires ?", a: "En général 3 à 5 séances de 1h selon le niveau de départ. Un lycéen qui part de zéro a besoin de plus de temps qu'un étudiant de master qui a déjà une ébauche." },
      { q: "Travaillez-vous pour toutes les spécialités du bac ?", a: "Oui — je ne prépare pas le fond disciplinaire (c'est votre prof de spé qui fait ça), mais la structure de la présentation, la logique et la gestion des questions. Ces compétences sont transversales à toutes les spécialités." },
      { q: "Faites-vous aussi les entretiens de motivation pour les grandes écoles ?", a: "Oui, notamment pour les prépas HEC, les admissions parallèles en école de commerce et les masters sélectifs. Le travail sur la posture, le storytelling et les réponses aux questions difficiles est très proche." },
      { q: "Peut-on faire les simulations à distance ?", a: "Oui, en visio. C'est même utile : les jurys en visio sont de plus en plus courants, et s'y entraîner à distance est une vraie plus-value." },
    ],
  },

  {
    slug: "etude-de-marche",
    category: "Études de marché",
    title: "Étude de marché & zone de chalandise",
    shortTitle: "Étude de marché",
    tagline: "Analyse complète de votre marché, de votre concurrence et de votre zone de chalandise. France entière.",
    seoTitle: "Étude de marché et zone de chalandise — France entière, en ligne",
    seoDescription: "Réalisation d'études de marché complètes : analyse macro, benchmark concurrentiel, zone de chalandise, analyse de la demande, synthèse et recommandations. France entière, 100% en ligne.",
    h1: "Étude de marché et zone de chalandise — Analyse complète",
    intro: "Lancer une activité sans connaître son marché, c'est jouer à la roulette. Une bonne étude de marché vous permet de valider (ou d'invalider) vos hypothèses, d'identifier vos vrais concurrents, de comprendre votre zone de chalandise et de poser des bases solides pour votre stratégie commerciale. Je réalise des études de marché complètes pour créateurs d'entreprise, porteurs de projet et étudiants — 100% en ligne, France entière.",
    livrables: [
      "Analyse macro-environnementale (PESTEL sectoriel)",
      "Analyse de l'offre : cartographie et benchmark des concurrents",
      "Zone de chalandise délimitée avec analyse de l'attractivité",
      "Analyse de la demande (cibles, comportements, besoins)",
      "Veille concurrentielle structurée",
      "Synthèse stratégique avec recommandations opérationnelles",
      "Rapport livré en PDF + présentation slides résumée",
    ],
    process: [
      { num: "01", titre: "Cadrage de l'étude", description: "On définit le périmètre : secteur, zone géographique, concurrents à analyser, questions auxquelles l'étude doit répondre." },
      { num: "02", titre: "Analyse documentaire (secondaire)", description: "Sources INSEE, CCI, observatoires sectoriels, rapports professionnels. Analyse macro et tendances de fond." },
      { num: "03", titre: "Benchmark concurrentiel", description: "Identification et analyse des concurrents directs et indirects : positionnement, tarifs, forces/faiblesses, différenciation." },
      { num: "04", titre: "Zone de chalandise et demande", description: "Délimitation géographique, estimation du potentiel de marché, profil des clients cibles. Si sondage utile, lien avec MarketLens." },
      { num: "05", titre: "Synthèse et recommandations", description: "Rapport final structuré : constats clés, opportunités, risques, positionnement recommandé, axes stratégiques." },
    ],
    pourQui: [
      "Créateurs d'entreprise validant la viabilité de leur projet",
      "Repreneurs d'entreprise analysant le potentiel du marché local",
      "Commerçants et franchisés étudiant leur zone de chalandise",
      "Étudiants en BTS, master ou école de commerce (projet entrepreneurial ou mémoire)",
      "Collectivités et associations analysant un besoin local",
      "Dirigeants de PME souhaitant explorer un nouveau marché ou segment",
    ],
    externalTool: {
      href: "https://www.marketlens.fr",
      name: "MarketLens",
      pitch: "Pour la collecte de données primaires (sondages, questionnaires en ligne), nous utilisons MarketLens — notre outil dédié aux études de marché. Il permet de créer, diffuser et analyser vos sondages en quelques clics, avec des tableaux croisés et des visualisations automatiques.",
      ctaLabel: "Découvrir MarketLens",
    },
    faq: [
      { q: "Quelle est la différence entre étude primaire et secondaire ?", a: "L'étude secondaire exploite des données existantes (INSEE, rapports sectoriels, presse spécialisée). L'étude primaire collecte des données nouvelles via sondages ou entretiens. Une étude complète combine les deux — je m'occupe des deux, avec MarketLens pour la partie collecte primaire si nécessaire." },
      { q: "Proposez-vous la zone de chalandise seule, sans l'étude complète ?", a: "Oui, c'est possible. La zone de chalandise seule (délimitation, attractivité, estimation de potentiel) peut être une prestation indépendante, idéale si vous avez déjà une analyse de marché partielle." },
      { q: "Combien de temps faut-il pour livrer une étude ?", a: "Entre 2 et 4 semaines selon la profondeur de l'analyse, la disponibilité des sources et si une collecte primaire (sondage) est nécessaire." },
      { q: "Le rapport peut-il être intégré dans un business plan ?", a: "Oui, c'est même l'usage le plus courant. Le rapport est structuré de façon à pouvoir être directement intégré ou synthétisé dans la partie 'Analyse du marché' d'un business plan." },
      { q: "Travaillez-vous sur tout type de secteur ?", a: "Oui — commerce de détail, services aux entreprises, services aux particuliers, artisanat, restauration, e-commerce, immobilier, santé, formation. Chaque secteur a ses sources spécifiques que je connais." },
    ],
  },

  {
    slug: "sondages-enquetes",
    category: "Études de marché",
    title: "Sondages & enquêtes de terrain",
    shortTitle: "Sondages",
    tagline: "Conception, collecte et analyse de sondages quantitatifs et d'entretiens qualitatifs. Outil en ligne inclus.",
    seoTitle: "Sondage et enquête qualitative quantitative — France entière",
    seoDescription: "Conception et analyse de sondages quantitatifs et d'enquêtes qualitatives pour études de marché, mémoires ou projets professionnels. MarketLens inclus. France entière.",
    h1: "Sondages quantitatifs et enquêtes qualitatives",
    intro: "Un sondage mal conçu donne des résultats inutilisables. Un entretien qualitatif mal mené passe à côté de l'essentiel. Que ce soit pour valider un projet entrepreneurial, enrichir un mémoire de fin d'études ou alimenter une étude de marché, je conçois vos outils de collecte, vous aide à les diffuser et analyse les résultats — avec MarketLens pour les sondages en ligne.",
    livrables: [
      "Questionnaire quantitatif structuré (15 à 30 questions) prêt à diffuser",
      "Guide d'entretien semi-directif pour la phase qualitative",
      "Mise en ligne du questionnaire sur MarketLens (outil inclus)",
      "Analyse statistique des réponses (tris à plat, tris croisés)",
      "Analyse thématique des entretiens qualitatifs",
      "Rapport de résultats commenté avec infographies",
      "Recommandations opérationnelles issues des résultats",
    ],
    process: [
      { num: "01", titre: "Définition des objectifs", description: "Qu'est-ce qu'on cherche à mesurer ou comprendre ? On traduit les questions business en hypothèses testables." },
      { num: "02", titre: "Conception des outils", description: "Questionnaire quantitatif (choix, échelles, questions ouvertes) et/ou guide d'entretien qualitatif. Chaque question a un objectif." },
      { num: "03", titre: "Collecte et diffusion", description: "Mise en ligne sur MarketLens, conseils de diffusion dans votre réseau. Pour le qualitatif, accompagnement à la conduite des entretiens." },
      { num: "04", titre: "Analyse et rapport", description: "Traitement statistique des données, analyse thématique des verbatims, rapport commenté avec recommandations." },
    ],
    pourQui: [
      "Étudiants en BTS, BUT ou master intégrant un sondage dans leur mémoire",
      "Créateurs d'entreprise validant l'adéquation produit/marché",
      "Responsables marketing et RH menant des études internes",
      "Associations ou collectivités sondant leurs bénéficiaires",
      "Porteurs de projet social ou impact cherchant à mesurer un besoin",
    ],
    externalTool: {
      href: "https://www.marketlens.fr",
      name: "MarketLens",
      pitch: "Tous nos sondages quantitatifs sont créés et analysés via MarketLens — notre logiciel d'études de marché en ligne. Il permet de créer des questionnaires professionnels, de les diffuser par lien ou QR code, et d'obtenir des tableaux d'analyse automatiques. Accès inclus dans la prestation.",
      ctaLabel: "Essayer MarketLens gratuitement",
    },
    faq: [
      { q: "Quelle différence entre sondage quantitatif et entretien qualitatif ?", a: "Le sondage quantitatif mesure : combien de personnes font X, quelle proportion préfère Y. L'entretien qualitatif comprend : pourquoi les gens font X, qu'est-ce qui les freine. Les deux sont complémentaires — le qualitatif éclaire le quantitatif, et le quantitatif valide le qualitatif." },
      { q: "Vous occupez-vous de la diffusion du questionnaire ?", a: "Je mets le questionnaire en ligne sur MarketLens et vous fournis le lien de diffusion. La diffusion dans votre réseau (clients, prospects, communauté) reste de votre côté — vous êtes le mieux placé pour atteindre votre cible. Je vous conseille sur les canaux et les techniques de relance." },
      { q: "Combien de répondants faut-il pour un sondage valide ?", a: "Pour une étude exploratoire (projet de création, mémoire), 50 à 100 répondants permettent déjà d'identifier des tendances. Pour une étude représentative sur un marché large, on vise plutôt 200 à 500. Je vous aide à définir l'objectif de collecte réaliste selon votre contexte." },
      { q: "MarketLens est-il inclus dans la prestation ?", a: "Oui, l'accès à MarketLens est inclus dans la prestation. Vous n'avez pas besoin de compte ni d'abonnement de votre côté." },
      { q: "Puis-je commander juste l'analyse si j'ai déjà collecté des données ?", a: "Oui tout à fait. Si vous avez déjà un fichier de réponses (CSV, Excel, résultats Google Forms), je peux prendre en charge uniquement l'analyse et le rapport." },
    ],
  },

  {
    slug: "pitch-deck",
    category: "Accompagnement académique",
    title: "Pitch deck & présentation investisseurs",
    shortTitle: "Pitch deck",
    tagline: "Un pitch deck structuré, convaincant et visuellement soigné pour lever des fonds ou gagner un concours d'entrepreneuriat.",
    seoTitle: "Pitch deck professionnel — levée de fonds, concours, accélérateurs — France entière",
    seoDescription: "Création et amélioration de pitch deck pour startups, porteurs de projet et PME. Structuration narrative, cohérence financière, préparation à l'oral. Expert ESC. France entière.",
    h1: "Pitch deck & présentation investisseurs",
    intro: "Un pitch deck n'est pas un business plan condensé — c'est un outil de narration et de conviction. Les investisseurs voient des centaines de pitchs : ce qui les retient, c'est une histoire claire, une traction prouvée, et une équipe qui inspire confiance. Je vous aide à structurer votre pitch deck pour qu'il réponde exactement à ce que business angels, fonds de capital-risque et jurys de concours attendent.",
    livrables: [
      "Audit critique de votre pitch deck existant (ou brief de création)",
      "Structure narrative complète : 12 slides prioritaires avec les messages clés",
      "Cohérence entre pitch deck et prévisionnel financier",
      "Conseils de design et de mise en page (Canva, PowerPoint, Google Slides)",
      "Simulation de pitch oral avec debrief (questions investisseurs anticipées)",
      "Version teaser deck (envoi par e-mail) et version présentation (oral)",
    ],
    process: [
      { num: "01", titre: "Audit & brief", description: "J'analyse votre projet, votre stade de développement, votre cible d'investisseurs et votre traction actuelle. Si vous avez déjà un deck, je l'audite en détail." },
      { num: "02", titre: "Structuration narrative", description: "On définit ensemble les 12 slides prioritaires, les messages clés, et l'accroche. L'histoire doit se lire en moins de 4 minutes." },
      { num: "03", titre: "Construction & cohérence financière", description: "Je valide la cohérence entre votre slide financière et votre prévisionnel, et je m'assure que les métriques présentées sont défendables." },
      { num: "04", titre: "Préparation à l'oral", description: "Simulation de pitch complète avec les questions que tout investisseur posera — debrief honnête et conseils de présentation." },
    ],
    pourQui: [
      "Fondateurs de startup en amorçage cherchant leur premier tour de financement",
      "Porteurs de projet participant à des concours d'entrepreneuriat",
      "Entrepreneurs cherchant à intégrer un accélérateur ou un incubateur",
      "PME en croissance préparant une levée de fonds de développement",
      "Étudiants en école de commerce préparant un concours de pitch",
    ],
    faq: [
      { q: "Quelle différence entre un pitch deck et un business plan ?", a: "Le pitch deck est un outil de conviction (10-20 slides, 10 minutes de présentation). Le business plan est un document de fond (20-50 pages, lecture approfondie). Le pitch ouvre la conversation, le business plan la prolonge. Les deux coexistent et se complètent dans un processus de levée de fonds." },
      { q: "Combien de slides doit avoir un pitch deck ?", a: "Entre 10 et 15 slides pour un pitch deck standard. Au-delà de 20 slides, le pitch perd en impact. Les 12 slides essentielles : titre, problème, solution, marché, modèle économique, traction, concurrence, roadmap, équipe, projections financières, besoin et utilisation des fonds, conclusion." },
      { q: "Pouvez-vous créer le pitch deck de A à Z ?", a: "Oui — à condition que vous ayez défini les éléments de base de votre projet (produit, cible, modèle de revenus, traction). Je ne peux pas inventer votre stratégie à votre place, mais je peux vous aider à la formaliser et à la présenter de façon convaincante." },
      { q: "Intervenez-vous aussi pour la préparation à l'oral ?", a: "Oui — la simulation de pitch oral avec debrief est incluse dans la prestation standard. C'est souvent la partie la plus utile : anticiper les questions des investisseurs, travailler le rythme et les transitions, et corriger les formulations qui créent de la confusion." },
      { q: "Travaillez-vous avec quel logiciel de présentation ?", a: "Je travaille sur PowerPoint, Google Slides ou Canva selon votre préférence. Canva est souvent le plus accessible pour obtenir un résultat visuellement soigné sans compétences graphiques avancées." },
    ],
  },
];

export const SERVICE_BY_SLUG: Record<string, ServiceContent> = Object.fromEntries(
  SERVICES.map((s) => [s.slug, s])
);

export const SERVICE_CATEGORIES = Array.from(new Set(SERVICES.map((s) => s.category)));
