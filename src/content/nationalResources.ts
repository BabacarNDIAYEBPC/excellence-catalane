export interface NatResourceSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface NatResourcePage {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  tagline: string;
  badges: string[];
  intro: string;
  sections: NatResourceSection[];
  faq: { q: string; a: string }[];
  serviceSlug: string;
  serviceLabel: string;
}

export const NAT_RESOURCE_PAGES: NatResourcePage[] = [

  // ─────────────────────────────────────────────
  // 1. BUSINESS PLAN
  // ─────────────────────────────────────────────
  {
    slug: "business-plan",
    seoTitle: "Business plan : guide complet pour créer un dossier solide et finançable | Excellence Catalane",
    seoDescription: "Guide complet sur le business plan : structure, résumé exécutif, analyse de marché, prévisionnel financier. Erreurs à éviter et conseils d'un expert ESC. Accompagnement France entière.",
    h1: "Business plan : le guide complet pour rédiger un dossier solide",
    tagline: "Comprendre ce qu'est un business plan, comment le structurer, ce que les banques regardent — et comment éviter les erreurs qui font rejeter 80 % des dossiers.",
    badges: ["France entière", "Création & reprise d'entreprise", "Expert ESC finance"],
    intro: "Le business plan est le document le plus redouté des créateurs d'entreprise — et pourtant le plus indispensable. Un business plan sert à trois choses : convaincre les financeurs (banques, investisseurs, aides publiques), clarifier votre propre vision de votre projet, et anticiper les difficultés avant qu'elles ne surviennent. Le problème : la plupart des business plans que je vois souffrent des mêmes défauts — un résumé exécutif trop long, une analyse de marché copiée sur internet, et des projections financières déconnectées de la réalité commerciale. Ce guide vous donne les clés pour ne pas tomber dans ces pièges.",

    sections: [
      {
        h2: "Qu'est-ce qu'un business plan ? Définition, rôle et destinataires",
        paragraphs: [
          "Un business plan (ou plan d'affaires) est un document formel qui décrit un projet entrepreneurial dans son intégralité : le contexte de marché, le modèle économique, la stratégie commerciale, l'équipe dirigeante et les projections financières sur 3 à 5 ans. Il ne s'agit pas d'un document figé et définitif — c'est un outil de pilotage qui évolue avec le projet.",
          "Le business plan sert à des audiences très différentes selon la situation. Pour une banque ou un établissement de crédit, c'est avant tout le prévisionnel financier qui compte — ils veulent savoir si vous pouvez rembourser le prêt. Pour un investisseur en capital (business angel, fonds d'investissement), c'est le potentiel de croissance et la scalabilité du modèle qui prime. Pour Bpifrance ou une collectivité locale, c'est la solidité de l'équipe et la cohérence du projet avec leur territoire.",
          "Comprendre à qui vous vous adressez change radicalement la façon de rédiger votre business plan. Un dossier de financement bancaire n'est pas un pitch deck de levée de fonds — même si les deux décrivent le même projet. La structure, le ton, les chiffres mis en avant, la longueur : tout doit être adapté à votre lecteur.",
          "Un business plan bien rédigé a une autre vertu souvent sous-estimée : il vous force à formaliser votre vision. Beaucoup de créateurs d'entreprise ont leur projet dans la tête avec une précision impressionnante, mais dès qu'ils doivent le mettre par écrit, les contradictions et les angles morts apparaissent. Le processus de rédaction est en lui-même un test de cohérence."
        ]
      },
      {
        h2: "La structure d'un business plan solide — les sections indispensables",
        paragraphs: [
          "Il n'existe pas de format universel imposé pour un business plan. Chaque banque, chaque investisseur, chaque organisme d'aide a ses préférences. Cependant, une structure éprouvée couvre systématiquement les mêmes grandes thématiques que tout lecteur attentif cherchera — dans n'importe quel ordre.",
          "Le résumé exécutif (executive summary) est la section la plus lue — parfois la seule si le lecteur est pressé. Il doit tenir sur 1 à 2 pages maximum et résumer en quelques paragraphes : le problème que vous résolvez, votre solution, votre marché cible, votre modèle de revenus, vos indicateurs clés et votre besoin de financement. C'est la section à rédiger en dernier — quand vous avez tout structuré.",
          "La présentation du porteur de projet ou de l'équipe vient souvent en second. Pour un solo entrepreneur, c'est la description de votre parcours, vos compétences clés pour ce projet spécifique, et les éventuelles expertises complémentaires que vous avez organisées (associés, conseils, sous-traitants). C'est une section souvent négligée alors qu'elle est déterminante pour les investisseurs : ils financent autant une équipe qu'un projet.",
          "L'analyse de marché couvre le marché global (taille, tendances, réglementation), le marché cible (segment sur lequel vous allez vous concentrer), la concurrence (directe et indirecte), et votre positionnement différenciant. C'est souvent la section la plus longue et la plus documentée — mais aussi celle où les erreurs sont les plus fréquentes.",
          "Le modèle économique (ou business model) décrit comment vous gagnez de l'argent : sources de revenus, structure de prix, canaux de distribution, politique commerciale. Le plan opérationnel décrit comment vous fonctionnez : ressources humaines, locaux, fournisseurs, processus. La partie financière — prévisionnel sur 3 ans, plan de trésorerie, plan de financement — conclut le dossier."
        ]
      },
      {
        h2: "Le résumé exécutif : la section la plus lue et la moins bien rédigée",
        paragraphs: [
          "La grande majorité des business plans que j'examine commencent par un résumé exécutif trop long, trop vague, et trop centré sur le porteur plutôt que sur la proposition de valeur. Un bon résumé exécutif ne décrit pas votre parcours — il répond à la question que tout financeur se pose dès la première page : « Ce projet a-t-il des chances de fonctionner et de me rembourser ? »",
          "Un résumé exécutif efficace tient en 5 à 7 paragraphes courts et répond dans l'ordre aux questions suivantes : Quel est le problème (ou le besoin) que vous adressez ? Quelle est votre solution et en quoi est-elle différente de ce qui existe ? Qui sont vos clients et quelle est la taille du marché ? Comment vous gagnez de l'argent (modèle de revenus) ? Quel est votre avancement actuel (validations, premiers clients, prototype) ? De combien avez-vous besoin et pour quoi faire ?",
          "Ce qu'il ne faut pas mettre dans le résumé exécutif : votre biographie complète, des généralités sur la transformation numérique ou l'économie circulaire, des projections de chiffre d'affaires sans source ni hypothèse, et des adjectifs superlatifs sans preuve (« révolutionnaire », « unique au monde »). Un lecteur expérimenté lâchera le dossier dès la deuxième page si le résumé exécutif est conventionnel."
        ]
      },
      {
        h2: "L'analyse de marché dans un business plan : ce qui distingue un bon dossier",
        paragraphs: [
          "L'analyse de marché est la section où la plupart des créateurs font l'erreur la plus coûteuse : ils copient des statistiques génériques sur internet (« le marché mondial de X vaut 500 milliards de dollars ») sans jamais répondre à la vraie question : « Quelle part de ce marché est réellement accessible pour moi, sur mon territoire, avec mes ressources ? »",
          "Un investisseur ou un banquier ne veut pas savoir que le marché de la restauration en France pèse 100 milliards d'euros — il veut savoir que votre zone de chalandise à Perpignan compte 80 000 habitants avec un pouvoir d'achat X, que les 5 restaurants similaires au vôtre dans un rayon de 3 km font en moyenne 600 000 € de chiffre d'affaires, et que votre positionnement premium vous permet de capter un segment de clientèle précis.",
          "La méthode que j'applique pour l'analyse de marché : d'abord le marché global (taille, tendances réglementaires, croissance), ensuite le marché adressable (le sous-ensemble du marché global que vous pouvez réellement cibler avec votre offre), enfin le marché capturable réaliste (la part que vous pouvez espérer obtenir en année 1, 2 et 3). Ces trois niveaux — TAM, SAM, SOM dans le jargon anglophone — donnent une structure rigoureuse à votre argumentaire.",
          "L'analyse concurrentielle doit être honnête. Écrire « nous n'avons pas de concurrent » est une erreur rédhibitoire — cela signifie soit qu'il n'y a pas de marché, soit que vous n'avez pas cherché. Montrez que vous connaissez vos concurrents, que vous avez compris leurs forces et leurs faiblesses, et que votre positionnement exploite un angle que vous avez identifié."
        ]
      },
      {
        h2: "La partie financière du business plan — ce que les banquiers regardent vraiment",
        paragraphs: [
          "La partie financière d'un business plan est composée de trois tableaux complémentaires : le compte de résultat prévisionnel (qui montre si l'activité est rentable), le plan de trésorerie (qui montre si l'entreprise a les liquidités pour payer ses charges chaque mois), et le plan de financement initial (qui montre comment le projet est financé et si les apports couvrent les besoins).",
          "Ce que les banquiers regardent en premier : la capacité de remboursement. Ils vérifient que l'excédent brut d'exploitation (EBE) prévu vous permet de rembourser les annuités de l'emprunt tout en gardant une marge de sécurité. La règle informelle : le ratio dette/EBE ne devrait pas dépasser 3 à 4 selon les secteurs.",
          "Ce qu'ils regardent ensuite : le point mort (ou seuil de rentabilité). À partir de quel niveau de chiffre d'affaires couvrez-vous vos charges fixes ? Et en combien de mois espérez-vous l'atteindre ? Un point mort atteint en 8 mois dans le scénario central est rassurant. Un point mort jamais atteint dans les 3 premières années est éliminatoire.",
          "Les hypothèses sont plus importantes que les chiffres eux-mêmes. Tout financeur expérimenté sait que le prévisionnel sera faux — la question n'est pas « quel sera exactement votre CA en année 3 » mais « vos hypothèses sont-elles réalistes et cohérentes entre elles ». Un prévisionnel avec des hypothèses expliquées et documentées vaut infiniment plus qu'un prévisionnel avec des chiffres impressionnants sans justification."
        ]
      },
      {
        h2: "Les erreurs les plus fréquentes dans un business plan",
        paragraphs: [
          "La première erreur : l'absence de chiffre d'affaires détaillé. Écrire « CA an 1 : 150 000 € » sans expliquer comment on arrive à ce chiffre est la faute la plus fréquente. Le prévisionnel de CA doit être construit bottom-up : combien de clients, à quelle fréquence d'achat, à quel panier moyen. La somme de ces éléments donne le chiffre d'affaires — pas l'inverse.",
          "La deuxième erreur : ignorer le besoin en fonds de roulement (BFR). Beaucoup de créateurs projettent leur premier bénéfice mais oublient de financer le décalage entre les dépenses immédiates et les encaissements différés. Un restaurant qui ouvre en septembre doit payer le loyer et les salaires immédiatement, mais certains clients paieront par chèque restaurant avec un délai. Ce BFR doit être financé dès le départ.",
          "La troisième erreur : une analyse de marché générique copiée-collée depuis des rapports sectoriels. Voir apparaître les mêmes statistiques INSEE ou Xerfi dans des dizaines de business plans signale immédiatement un manque de travail de terrain.",
          "La quatrième erreur : un seul scénario financier. Tout prévisionnel sérieux présente trois scénarios — pessimiste, central et optimiste — avec les hypothèses distinctes qui les alimentent. Le scénario pessimiste doit être viable : si votre entreprise survit dans le scénario pessimiste, c'est une preuve de robustesse du modèle.",
          "La cinquième erreur : négliger la structure de financement. Un apport personnel trop faible par rapport au crédit demandé envoie un mauvais signal. En règle générale, les banques attendent un apport personnel représentant 20 à 30 % du financement total — en dessous, le risque perçu augmente significativement."
        ]
      },
      {
        h2: "Business plan DIY ou faire appel à un professionnel ?",
        paragraphs: [
          "La question revient souvent : doit-on rédiger son business plan soi-même ou le déléguer à un professionnel ? Ma réponse : les deux, dans cet ordre. Commencez par rédiger votre propre version — même imparfaite — parce que le processus de rédaction vous force à clarifier votre pensée sur des points cruciaux. Puis faites-le réviser et renforcer par quelqu'un qui connaît les attentes des financeurs.",
          "Un professionnel apporte trois choses que vous ne pouvez pas vous donner à vous-même : le recul critique sur vos hypothèses (il ne croit pas en votre projet avec la même passion que vous, ce qui est utile), la connaissance des attentes spécifiques des financeurs (banque, Bpifrance, investisseurs), et la maîtrise des outils financiers (tableaux Excel structurés, calcul du BFR, sensibilité du prévisionnel).",
          "Ce qu'un professionnel ne peut pas faire à votre place : définir votre stratégie, connaître votre marché, défendre votre dossier en face à face avec un banquier. Si un professionnel vous propose de rédiger votre business plan from scratch sans vous impliquer, méfiez-vous — un dossier que vous ne maîtrisez pas à fond, vous ne saurez pas le défendre quand on vous demandera de justifier vos hypothèses."
        ]
      },
      {
        h2: "Mon accompagnement business plan — en ligne, France entière",
        paragraphs: [
          "J'accompagne des créateurs et repreneurs d'entreprise dans la rédaction et la structuration de leur business plan depuis plus de dix ans — d'abord dans des organismes d'accompagnement à la création (BGE Perpignan, Avenir Ambition Narbonne, Lexom), puis en freelance pour des clients sur toute la France.",
          "Ma formation — prépa HEC scientifique, ESC Clermont-Ferrand major de promo spécialisation finance & contrôle de gestion — me donne une solide maîtrise des outils financiers que les établissements de crédit et les investisseurs utilisent pour évaluer un dossier. J'ai accompagné des projets de création dans le commerce, les services, la restauration, les professions libérales, et l'entrepreneuriat social.",
          "L'accompagnement se fait en ligne (visioconférence + échanges par e-mail), ce qui me permet d'intervenir pour des clients sur toute la France. Selon votre besoin, je peux intervenir sur tout le business plan, ou uniquement sur la partie financière, ou uniquement sur la relecture critique d'un dossier existant. Contactez-moi pour discuter de votre situation — un premier échange de 30 minutes est offert."
        ]
      }
    ],

    faq: [
      { q: "Quelle est la longueur idéale d'un business plan ?", a: "Entre 20 et 40 pages hors annexes. En dessous de 20 pages, le lecteur aura l'impression que le sujet n'est pas traité en profondeur. Au-delà de 40 pages, le dossier devient difficile à lire et les informations importantes se noient dans le volume. Le résumé exécutif doit tenir sur 1 à 2 pages." },
      { q: "Faut-il un business plan pour une petite structure (auto-entrepreneur, micro-entreprise) ?", a: "Pas obligatoirement dans la même forme formelle. Mais les questions qu'un business plan pose sont pertinentes pour toute activité : qui sont mes clients, quel est mon tarif, quelles sont mes charges fixes, quand je serai rentable. Même un document de 5 pages qui répond à ces questions vaut mieux que rien." },
      { q: "Peut-on rédiger un business plan soi-même avec ChatGPT ou un outil IA ?", a: "Les outils IA peuvent aider à structurer et à rédiger des sections narratives. Mais ils ne connaissent pas votre marché local, vos vraies hypothèses, vos vrais coûts. Le prévisionnel financier doit être construit à la main avec les vraies données de votre projet — un prévisionnel généré par IA sans validation concrète des hypothèses sera facilement reconnu par un banquier expérimenté." },
      { q: "Combien coûte l'accompagnement pour un business plan ?", a: "Le tarif dépend du périmètre d'intervention (tout le business plan, ou uniquement le volet financier, ou relecture critique). Contactez-moi pour un premier échange gratuit — je vous donne une estimation précise après avoir compris votre situation." },
      { q: "Combien de temps faut-il pour rédiger un business plan ?", a: "Avec un accompagnement structuré et des données disponibles, 4 à 8 semaines sont généralement nécessaires pour un premier dossier complet. Moins si vous avez déjà travaillé sur certaines sections. Plus si le marché est complexe ou si des études de terrain sont nécessaires." }
    ],

    serviceSlug: "business-plan",
    serviceLabel: "Rédaction de business plan"
  },

  // ─────────────────────────────────────────────
  // 2. PRÉVISIONNEL FINANCIER
  // ─────────────────────────────────────────────
  {
    slug: "previsionnel-financier",
    seoTitle: "Prévisionnel financier : guide complet pour créer, reprise d'entreprise | Excellence Catalane",
    seoDescription: "Guide complet sur le prévisionnel financier : compte de résultat prévisionnel, plan de trésorerie, plan de financement. Méthode pas à pas et erreurs à éviter. Expert ESC finance.",
    h1: "Prévisionnel financier : le guide complet pour construire un dossier crédible",
    tagline: "Comprendre les trois tableaux financiers indispensables, comment construire des hypothèses solides, et ce que les banques attendent vraiment de votre prévisionnel.",
    badges: ["France entière", "Création & reprise d'entreprise", "Expert finance ESC"],
    intro: "Le prévisionnel financier est la pièce maîtresse de tout dossier de financement. C'est lui qui répond aux questions essentielles de tout financeur : votre entreprise sera-t-elle rentable ? Aurez-vous les liquidités pour passer les premiers mois difficiles ? Le financement demandé est-il cohérent avec les besoins réels du projet ? Mal construit, le prévisionnel fait rejeter des dossiers pourtant solides sur le fond. Bien construit, il rassure les banquiers et donne de la crédibilité à l'ensemble du business plan.",

    sections: [
      {
        h2: "Qu'est-ce qu'un prévisionnel financier ? Définition et utilité",
        paragraphs: [
          "Un prévisionnel financier est un ensemble de tableaux chiffrés qui projettent l'activité et les finances d'une entreprise sur une période future — généralement 3 ans, parfois 5 ans pour certains types de projets. Il ne s'agit pas de « deviner » le futur, mais de construire des scénarios cohérents basés sur des hypothèses documentées et défendables.",
          "Le prévisionnel financier a plusieurs destinataires : les banques (qui financent la création ou la reprise), les investisseurs (business angels ou fonds d'investissement), les organismes de soutien à la création (Bpifrance, ADIE, France Active, NACRE), et le créateur lui-même — qui doit comprendre à quel moment il sera rentable et quels sont les risques principaux.",
          "Un prévisionnel financier se compose systématiquement de trois tableaux complémentaires que nous détaillons ci-après : le compte de résultat prévisionnel (ou CRP), le plan de trésorerie, et le plan de financement initial. Ces trois tableaux sont liés entre eux — une modification dans l'un affecte les deux autres."
        ]
      },
      {
        h2: "Le compte de résultat prévisionnel — la rentabilité sur 3 ans",
        paragraphs: [
          "Le compte de résultat prévisionnel (CRP) projette les produits (revenus) et les charges de l'entreprise sur 3 ans, pour dégager le résultat net de chaque exercice. Il répond à la question : l'activité est-elle rentable, et à partir de quand ?",
          "La structure du CRP est réglementée (elle suit le Plan Comptable Général) : on part du chiffre d'affaires HT, on déduit les achats de marchandises ou matières premières pour obtenir la marge brute, on déduit les charges d'exploitation (loyer, salaires + charges sociales, fournitures, frais de gestion, communication…) pour obtenir l'Excédent Brut d'Exploitation (EBE), on déduit les dotations aux amortissements pour obtenir le résultat d'exploitation, on ajoute/déduit le résultat financier (intérêts d'emprunt) et le résultat exceptionnel pour obtenir le résultat avant impôts, et enfin on déduit l'impôt sur les sociétés (ou l'IR pour les structures personnelles) pour obtenir le résultat net.",
          "L'EBE est le solde le plus regardé par les banquiers — c'est lui qui mesure la capacité de remboursement de l'entreprise avant la prise en compte des choix de financement. La relation clé : EBE / annuités de remboursement doit idéalement dépasser 1,3 à 1,5 pour que le dossier soit jugé solide.",
          "La construction du CA prévisionnel est la partie la plus délicate. La méthode correcte est l'approche bottom-up : on part du nombre de clients ou de transactions possibles, du panier moyen, de la fréquence d'achat, et on construit le CA comme une somme — pas comme un chiffre global qu'on inscrit arbitrairement. Cette approche oblige à formaliser des hypothèses précises que le lecteur peut évaluer.",
          "Pour les charges, certaines sont fixes (loyer, salaire du dirigeant, abonnements) et certaines sont variables (achats proportionnels au CA, commissions commerciales). Distinguer les charges fixes des charges variables est essentiel pour calculer le seuil de rentabilité — le niveau de CA à partir duquel l'entreprise couvre ses charges fixes."
        ]
      },
      {
        h2: "Le plan de trésorerie mensuel — survivre aux premiers mois",
        paragraphs: [
          "Le plan de trésorerie est le tableau financier le plus important pour la survie à court terme de l'entreprise — et pourtant le moins bien compris par les créateurs. Il ne s'agit pas de rentabilité (est-ce que je gagne de l'argent ?) mais de liquidité (est-ce que j'ai l'argent en banque pour payer mes factures du mois ?). Une entreprise rentable peut mourir d'un manque de liquidité — c'est la « mort par le cash » que connaissent de nombreuses jeunes entreprises.",
          "Le plan de trésorerie est construit mois par mois, généralement sur les 12 à 24 premiers mois, puis trimestre par trimestre en année 3. Pour chaque mois, on recense les encaissements (ventes effectivement encaissées, capital, prêts, aides) et les décaissements (achats payés, salaires, charges sociales, loyers, remboursement d'emprunt, TVA…). La différence donne la variation de trésorerie mensuelle, et la somme cumulée donne la trésorerie disponible en fin de mois.",
          "Ce qui surprend souvent les créateurs : l'écart entre le résultat du compte de résultat et la trésorerie réelle. Cet écart s'explique principalement par le Besoin en Fonds de Roulement (BFR) — le décalage entre le moment où on paye ses fournisseurs et le moment où on encaisse ses clients. Une entreprise qui accorde 30 jours de délai de paiement à ses clients mais doit payer ses fournisseurs comptant aura un BFR important à financer.",
          "Un plan de trésorerie bien construit ne doit jamais afficher de solde négatif — si un mois affiche un solde négatif, soit vous avez besoin d'un financement supplémentaire (découvert autorisé, ligne de crédit de campagne), soit vos hypothèses sont incorrectes. Un solde négatif dans le plan de trésorerie est une alerte immédiate pour tout banquier."
        ]
      },
      {
        h2: "Le plan de financement initial — équilibrer les besoins et les ressources",
        paragraphs: [
          "Le plan de financement initial (aussi appelé bilan de départ ou bilan prévisionnel) est un tableau en deux colonnes qui met en regard les besoins de financement du projet et les ressources disponibles pour y répondre. Il doit être parfaitement équilibré : ressources = besoins.",
          "Les besoins comprennent : les investissements (matériel, véhicule, aménagements, dépôt de garantie, fonds de commerce), les frais d'établissement (frais de création, honoraires, formation, communication de lancement), et le Besoin en Fonds de Roulement (BFR) initial — le stock de liquidités nécessaire pour faire tourner l'entreprise avant que les encaissements ne couvrent les décaissements.",
          "Les ressources comprennent : l'apport personnel du créateur (capital + comptes courants d'associé), les prêts bancaires (prêt classique, prêt d'honneur, prêt à taux zéro Bpifrance), et les subventions et aides (ARCE Pôle Emploi, ACRE, aides régionales).",
          "Le ratio apport personnel / financement total est scruté de près par les banquiers. En dessous de 20 % d'apport personnel, le risque perçu augmente fortement. L'apport personnel signale au banquier que le créateur croit en son projet au point d'y engager ses propres ressources — c'est un signal de confiance."
        ]
      },
      {
        h2: "Comment construire des hypothèses financières crédibles",
        paragraphs: [
          "La crédibilité d'un prévisionnel financier repose entièrement sur la qualité des hypothèses qui l'alimentent. Un prévisionnel avec des hypothèses documentées et cohérentes vaut infiniment plus qu'un prévisionnel avec de beaux chiffres sans justification.",
          "Pour construire des hypothèses crédibles sur le chiffre d'affaires : s'appuyer sur des études de marché (INSEE, XERFI, CCI), sur des comparaisons avec des entreprises similaires, et — surtout — sur des validations de terrain (pré-commandes, lettres d'intention, entretiens avec des clients potentiels). Un chiffre d'affaires validé par des vrais clients potentiels est infiniment plus crédible qu'un chiffre calculé à partir d'un pourcentage de marché.",
          "Pour construire des hypothèses crédibles sur les charges : demandez des devis réels pour les postes importants (loyer, matériel, sous-traitance). Ne vous fiez pas à des estimations approximatives. Un loyer surestimé est moins dangereux qu'un loyer sous-estimé — mieux vaut être agréablement surpris par les vraies charges.",
          "La présentation des hypothèses est aussi importante que les hypothèses elles-mêmes. Annotez systématiquement vos tableaux financiers — expliquez d'où vient chaque chiffre clé, quelle source vous avez utilisée, quelle hypothèse de croissance vous avez retenue. Un financeur doit pouvoir naviguer dans votre prévisionnel et comprendre chaque ligne."
        ]
      },
      {
        h2: "Ce que les banques regardent dans votre prévisionnel financier",
        paragraphs: [
          "Les banques analysent un prévisionnel financier en cherchant systématiquement les mêmes indicateurs. La capacité de remboursement (EBE / annuités) : elle doit être supérieure à 1,3. Le seuil de rentabilité et le délai pour l'atteindre : moins de 12 mois dans le scénario central est rassurant. La trésorerie minimale : elle ne doit jamais être négative. Le ratio d'endettement : la dette ne doit pas dépasser 4 à 5 fois les capitaux propres pour les projets standards.",
          "Les banquiers font systématiquement des tests de sensibilité sur votre prévisionnel : que se passe-t-il si le CA est 20 % en dessous de vos prévisions ? Si une charge importante augmente de 15 % ? Si vous mettez 6 mois de plus que prévu pour atteindre le seuil de rentabilité ? Un prévisionnel robuste résiste à ces tests — votre entreprise reste viable même dans le scénario dégradé.",
          "Un document souvent demandé en complément : le plan de trésorerie mensuel sur les 12 premiers mois. Il montre que vous avez anticipé les pics de décaissement (TVA trimestrielle, charges sociales de décembre, renouvellement de stock), et que votre entreprise ne sera pas en rupture de trésorerie dans les premiers mois."
        ]
      },
      {
        h2: "Les erreurs classiques du prévisionnel financier",
        paragraphs: [
          "Oublier le Besoin en Fonds de Roulement est l'erreur la plus fréquente et la plus grave. Le BFR représente le montant que vous devez avoir en caisse pour faire tourner l'entreprise en attendant que les paiements de vos clients arrivent. Un créateur qui ignore le BFR se retrouve à court de liquidités quelques semaines après son lancement — alors que son compte de résultat prévisionnel est positif.",
          "Construire un CA top-down plutôt que bottom-up. Écrire « CA an 1 : 200 000 € » sans détailler les hypothèses sous-jacentes expose immédiatement le manque de rigueur de l'auteur. Construisez toujours votre CA depuis les unités élémentaires : nombre de transactions × panier moyen × fréquence.",
          "Oublier la rémunération du dirigeant dans les charges. C'est une erreur classique en auto-entreprise — le créateur ne se verse pas de salaire les premiers mois pour « minimiser les charges » et son prévisionnel semble très rentable. En réalité, si vous devez vivre de votre entreprise, votre rémunération est une charge de l'entreprise.",
          "Ne pas calculer l'impôt sur les bénéfices. Beaucoup de prévisionnels montrent un beau résultat avant impôts sans intégrer l'IS (ou l'IR en régime micro). Pour les SARL et SAS, l'IS est de 15 % sur les premiers 42 500 € de bénéfice et 25 % au-delà — un montant significatif à partir de l'année 2 ou 3."
        ]
      },
      {
        h2: "Mon accompagnement prévisionnel financier — France entière en ligne",
        paragraphs: [
          "J'accompagne des créateurs et repreneurs d'entreprise dans la construction de leurs prévisionnels financiers sur toute la France, en ligne. Ma formation en finance d'entreprise (ESC Clermont-Ferrand, major de promo, spécialisation finance & CG) et mes dix ans d'expérience dans l'accompagnement à la création me permettent de construire des prévisionnels solides, documentés et adaptés aux attentes des banques et des investisseurs.",
          "Je peux intervenir sur : la construction complète du prévisionnel (compte de résultat, trésorerie, plan de financement), la relecture critique d'un prévisionnel existant, la modélisation de scénarios alternatifs (pessimiste/optimiste), et la préparation de la présentation orale à la banque.",
          "Un premier échange de 30 minutes est offert pour comprendre votre situation et vous donner une estimation du travail nécessaire. Contactez-moi par téléphone au 06 61 95 64 95 ou par e-mail à contact@excellence-catalane.fr."
        ]
      }
    ],

    faq: [
      { q: "Sur combien d'années doit-on faire un prévisionnel financier ?", a: "3 ans est le standard pour les financements bancaires classiques. Pour les levées de fonds auprès d'investisseurs, 5 ans est souvent demandé. Pour les très petites structures (micro-entreprise, commerce de proximité), 3 ans détaillés suffisent. Les projections au-delà de 5 ans sont généralement considérées comme trop spéculatives pour être utiles." },
      { q: "Quelle différence entre plan de trésorerie et compte de résultat prévisionnel ?", a: "Le CRP montre si l'entreprise est rentable (produits - charges = résultat). Le plan de trésorerie montre si l'entreprise a les liquidités nécessaires (encaissements - décaissements = solde). Une entreprise peut être rentable sur le papier mais mourir d'un manque de liquidité si ses clients paient tard et ses fournisseurs veulent être payés rapidement." },
      { q: "Peut-on utiliser Excel pour construire un prévisionnel financier ?", a: "Oui — Excel (ou Google Sheets) reste l'outil standard. Il existe aussi des logiciels spécialisés (Sage, EBP, Crédit Agricole Business Plan) qui automatisent certains calculs et génèrent des présentations standardisées appréciées des banques. Je peux travailler avec l'outil que vous préférez." },
      { q: "Faut-il un expert-comptable pour faire un prévisionnel ?", a: "Un expert-comptable peut vous aider, mais ce n'est pas obligatoire et son intervention n'est pas toujours la plus adaptée. Un expert-comptable est excellent pour établir des bilans et des liasses fiscales — mais il ne connaît pas nécessairement votre marché et vos hypothèses commerciales. Un accompagnateur spécialisé en création d'entreprise complète bien l'expertise comptable." }
    ],

    serviceSlug: "previsionnel-financier",
    serviceLabel: "Prévisionnel financier"
  },

  // ─────────────────────────────────────────────
  // 3. ZONE DE CHALANDISE
  // ─────────────────────────────────────────────
  {
    slug: "zone-de-chalandise",
    seoTitle: "Zone de chalandise : définition, méthodes et analyse complète | Excellence Catalane",
    seoDescription: "Guide complet sur la zone de chalandise : définition, types (primaire/secondaire/tertiaire), méthodes isochrone et isokilométrique, outils INSEE, Géoportail. Expert études de marché.",
    h1: "Zone de chalandise : définition, méthodes et analyse pour réussir votre implantation",
    tagline: "Tout ce qu'il faut savoir pour définir, délimiter et analyser votre zone de chalandise — avant d'ouvrir un commerce, de choisir un local ou de rédiger votre business plan.",
    badges: ["France entière", "Commerce & implantation", "Expert études de marché"],
    intro: "La zone de chalandise est l'un des concepts les plus importants — et les plus mal compris — de la création d'entreprise commerciale. Définir correctement votre zone de chalandise avant d'ouvrir un commerce, un restaurant, un service de proximité ou toute autre activité liée à un emplacement physique est une étape indispensable. Elle conditionne votre estimation de clientèle potentielle, votre chiffre d'affaires prévisionnel, et la pertinence de votre choix de local. Ce guide vous donne toutes les clés pour réaliser cette analyse correctement.",

    sections: [
      {
        h2: "Définition : qu'est-ce qu'une zone de chalandise ?",
        paragraphs: [
          "La zone de chalandise désigne l'aire géographique autour d'un point de vente (ou de service) depuis laquelle provient la majorité de sa clientèle. En d'autres termes, c'est le territoire sur lequel un commerce exerce son attractivité. Plus cette zone est étendue et densément peuplée, plus le potentiel de clientèle est important.",
          "Le terme « chalandise » vient du vieux français « chaland » qui désignait un client ou acheteur régulier. La zone de chalandise n'est donc pas la zone où le commerçant peut livrer — c'est la zone d'où viennent effectivement ou potentiellement ses clients.",
          "La zone de chalandise est utile à plusieurs moments de la vie d'une entreprise : lors du choix d'un local commercial (avant l'ouverture), lors de la rédaction d'un business plan ou d'une étude de marché (pour estimer le marché accessible), lors d'une expansion (pour identifier les zones secondaires à couvrir), et lors d'une analyse de performance (comparer le CA réalisé avec le potentiel théorique de la zone)."
        ]
      },
      {
        h2: "Les trois zones : primaire, secondaire et tertiaire",
        paragraphs: [
          "On distingue conventionnellement trois zones concentriques dans l'analyse d'une zone de chalandise, correspondant à des niveaux d'attractivité décroissants à mesure qu'on s'éloigne du point de vente.",
          "La zone primaire (ou zone de proximité) est celle d'où provient la majorité des clients — généralement de 60 à 70 % du CA. Elle correspond aux clients les plus proches, qui ont le moins de raisons d'aller ailleurs. En zone urbaine dense, la zone primaire peut couvrir un rayon de 500 mètres à 1 kilomètre. En zone rurale ou périurbaine, elle peut s'étendre à 5-10 kilomètres.",
          "La zone secondaire représente 20 à 25 % du CA. Les clients de cette zone vous choisissent malgré la distance — parce que vous offrez quelque chose que les concurrents proches d'eux ne proposent pas, ou parce qu'ils passent régulièrement devant votre établissement pour d'autres raisons (trajet domicile-travail).",
          "La zone tertiaire (ou zone d'influence) est celle des clients occasionnels, souvent de passage — touristes, clients attirés par une offre très spécifique ou par votre réputation. Elle peut contribuer jusqu'à 10-15 % du CA pour certains commerces, et beaucoup plus pour les sites touristiques ou les commerces à forte notoriété.",
          "Cette distinction primaire/secondaire/tertiaire est une simplification utile mais pas une vérité absolue. Certains commerces n'ont qu'une zone primaire (épicerie de quartier), d'autres ont une zone tertiaire très étendue (commerce spécialisé, restaurant étoilé). L'analyse doit toujours être adaptée au type d'activité."
        ]
      },
      {
        h2: "Les méthodes de délimitation de la zone de chalandise",
        paragraphs: [
          "Il existe plusieurs méthodes pour délimiter une zone de chalandise, chacune adaptée à des contextes différents. Les deux principales sont la méthode isochrone et la méthode isokilométrique.",
          "La méthode isochrone définit la zone de chalandise par des courbes de temps d'accès : la zone primaire correspond à un temps de trajet de 5-10 minutes en voiture, la zone secondaire à 15-20 minutes. Cette méthode est la plus pertinente pour les commerces en zone péri-urbaine ou rurale, où la voiture est le mode de transport principal. Les outils de cartographie comme Google Maps, Géoportail ou des logiciels spécialisés (MapInfo, ArcGIS) permettent de tracer ces courbes isochrones.",
          "La méthode isokilométrique définit la zone par des rayons kilométriques fixes. Elle est plus simple à mettre en œuvre mais moins précise — elle ne tient pas compte des obstacles (voies ferrées, fleuves, relief) ni des infrastructures routières. Elle est adaptée pour une première estimation rapide.",
          "Pour les commerces en zone urbaine dense, une troisième approche est souvent plus pertinente : l'analyse par bassin de population. On identifie les quartiers administratifs, les IRIS ou les communes qui alimenteront votre clientèle, et on calcule le potentiel en fonction de la démographie et des habitudes de consommation locales.",
          "Le modèle de Huff est une méthode probabiliste plus sophistiquée qui calcule la probabilité qu'un consommateur se rende dans votre établissement plutôt que chez un concurrent, en fonction de la superficie des surfaces de vente (attractivité) et de la distance. Il est particulièrement adapté aux grandes surfaces de distribution et aux zones commerciales avec plusieurs concurrents identifiés."
        ]
      },
      {
        h2: "Les outils pour analyser votre zone de chalandise",
        paragraphs: [
          "Plusieurs outils gratuits ou peu coûteux permettent d'analyser votre zone de chalandise sans expertise SIG (Systèmes d'Information Géographique) approfondie.",
          "Géoportail (geoportail.gouv.fr) est le portail cartographique de l'IGN (Institut National de l'Information Géographique et Forestière). Il permet de superposer des couches d'information sur une carte (démographie, équipements, voies de communication) et de tracer manuellement des zones d'analyse. Gratuit et puissant, mais moins intuitif que Google Maps.",
          "L'INSEE met à disposition des statistiques démographiques et socio-économiques à une granularité très fine — jusqu'au niveau des IRIS (Îlots Regroupés pour l'Information Statistique, environ 2 000 habitants par unité géographique). Les données disponibles incluent la population, la structure des ménages, le niveau de revenus, les catégories socio-professionnelles. Ces données sont essentielles pour estimer le potentiel de clientèle dans votre zone.",
          "Les Chambres de Commerce et d'Industrie (CCI) proposent souvent des outils d'analyse de zone de chalandise pour leurs ressortissants. Certaines CCI ont développé des plateformes cartographiques internes (CCI Business Builder, Isogone) qui combinent données INSEE et cartographie interactive.",
          "Des solutions commerciales comme Codata, Géomarketing Sage ou Articque permettent des analyses plus sophistiquées — notamment pour les zones de chalandise en concurrence (modèle de Huff) ou pour les analyses de potentiel par segment de clientèle. Ces outils sont réservés à des analyses plus poussées ou à des projets importants."
        ]
      },
      {
        h2: "Zone de chalandise et choix d'implantation commerciale",
        paragraphs: [
          "Le choix d'un local commercial est l'une des décisions les plus importantes pour un commerce de détail ou de service — et souvent l'une des plus irréversibles, compte tenu des baux commerciaux de 3/6/9 ans. L'analyse de zone de chalandise doit précéder le choix du local, pas le suivre.",
          "Comparer plusieurs locaux selon leur zone de chalandise : deux locaux à des prix similaires peuvent avoir des zones de chalandise très différentes en termes de population, de pouvoir d'achat et de concurrence. Un local légèrement plus cher dans une zone de chalandise dense et peu concurrentielle est généralement un meilleur investissement qu'un local bon marché dans une zone atone.",
          "L'analyse de la concurrence dans la zone est indissociable de l'analyse de la zone elle-même. Un marché de 50 000 habitants avec 10 concurrents directs peut être moins attractif qu'un marché de 30 000 habitants avec 2 concurrents faibles. L'indice de saturation commerciale — qui rapporte le nombre de mètres carrés de vente au nombre d'habitants — permet d'évaluer si une zone est sur-dotée ou sous-dotée en commerces similaires au vôtre.",
          "Les flux piétons et automobiles sont aussi importants que la démographie. Un local bien placé sur un axe de passage quotidien (sortie de gare, axe domicile-école, entrée de zone commerciale) bénéficiera d'une clientèle de passage qui s'ajoute à sa clientèle de proximité. Ces flux peuvent être comptés manuellement ou estimés via des données de trafic routier (Cerema, Open Street Map)."
        ]
      },
      {
        h2: "Zone de chalandise et étude de marché",
        paragraphs: [
          "L'analyse de zone de chalandise est une composante clé de toute étude de marché pour un commerce ou un service de proximité. Elle permet de calculer la demande potentielle dans la zone, qui est ensuite comparée à l'offre existante (concurrence) pour évaluer si un écart — une opportunité — existe.",
          "La méthode du potentiel de marché : on multiplie la population de la zone primaire par le taux de pénétration attendu (pourcentage de la population qui consomme des produits ou services similaires), puis par le panier moyen annuel par consommateur. Le résultat est le marché potentiel théorique dans la zone. Cette estimation est ensuite ajustée selon votre part de marché probable face à la concurrence.",
          "Un exemple concret : pour une boulangerie artisanale à Perpignan, la zone primaire couvre 15 000 habitants. Le taux de pénétration de la boulangerie artisanale est de 85 % de la population. La dépense annuelle moyenne par ménage est de 400 € (source : INSEE enquête budget des familles). Avec 6 000 ménages dans la zone, le marché potentiel est de 6 000 × 400 € × 85 % ≈ 2 millions d'euros. Si 4 boulangeries se partagent ce marché, chacune peut espérer 500 000 € de CA — bien sûr en partant de l'hypothèse d'une répartition égale, ce qui est rarement le cas."
        ]
      },
      {
        h2: "Les erreurs classiques dans l'analyse de zone de chalandise",
        paragraphs: [
          "Confondre population totale et population active (clients potentiels). Tous les habitants d'une zone ne sont pas des clients pour votre activité. Un salon de coiffure pour hommes ne peut pas cibler 100 % de la population de sa zone primaire.",
          "Ignorer les barrières naturelles ou artificielles. Une autoroute, un fleuve, une voie ferrée, une zone industrielle peuvent couper une zone de chalandise en deux — les habitants à 1 km à vol d'oiseau mais de l'autre côté d'une barrière physique ne viendront peut-être jamais.",
          "Ne pas intégrer la concurrence dans l'analyse. Une zone de chalandise avec un potentiel théorique de 1 million d'euros mais avec 5 concurrents bien établis offre une réalité très différente d'une zone équivalente avec 1 concurrent faible.",
          "Surestimer la zone tertiaire. Les clients occasionnels et de passage contribuent moins qu'on ne l'imagine au CA régulier — sauf pour les commerces de transit ou les activités saisonnières. Ne comptez pas sur la zone tertiaire pour équilibrer votre business model.",
          "Utiliser des données démographiques obsolètes. L'INSEE publie des données de recensement avec 5 à 7 ans de décalage. Dans des zones en forte transformation (nouvelles zones résidentielles, fermetures d'usines, évolution des flux de transport), les données officielles peuvent ne pas refléter la réalité actuelle."
        ]
      },
      {
        h2: "Mon accompagnement pour l'analyse de votre zone de chalandise",
        paragraphs: [
          "J'accompagne des créateurs d'entreprise, des commerçants et des porteurs de projet dans l'analyse de leur zone de chalandise, dans le cadre d'une étude de marché complète ou comme prestation autonome. Mon expertise couvre la collecte de données démographiques (INSEE, CCI), la cartographie isochrone, l'analyse concurrentielle et la modélisation du potentiel de marché.",
          "L'accompagnement se fait en ligne (visioconférence + documents partagés), ce qui me permet d'intervenir pour des clients sur toute la France. Une étude de zone de chalandise complète inclut : la délimitation cartographique des zones primaire/secondaire/tertiaire, l'analyse démographique et socio-économique de la zone, le recensement de la concurrence directe, et le calcul du potentiel de marché adressable.",
          "Contactez-moi au 06 61 95 64 95 ou à contact@excellence-catalane.fr pour un premier échange gratuit de 30 minutes."
        ]
      }
    ],

    faq: [
      { q: "Quelle différence entre zone de chalandise et zone d'influence ?", a: "Les deux termes sont souvent utilisés de façon interchangeable. Certains auteurs réservent « zone d'influence » aux grandes enseignes ou aux zones commerciales, et « zone de chalandise » aux commerces de proximité. En pratique, le sens est identique : l'aire géographique d'où provient la clientèle d'un point de vente." },
      { q: "Comment calculer la zone de chalandise d'un e-commerce ?", a: "Un e-commerce pur n'a pas de zone de chalandise au sens géographique traditionnel — sa zone d'influence est potentiellement nationale ou internationale. En revanche, un commerce hybride (click & collect, livraison locale) peut avoir une zone de chalandise physique pour ses clients de proximité." },
      { q: "Quels outils gratuits pour analyser une zone de chalandise ?", a: "Géoportail (IGN), les bases de données INSEE (données IRIS téléchargeables gratuitement), le Distancier INSEE, et Google Maps pour les analyses isochrones approximatives. Pour des analyses plus poussées, des outils payants comme Codata ou Géomarketing sont nécessaires." },
      { q: "Peut-on faire une analyse de zone de chalandise soi-même ?", a: "Oui, pour une estimation simple. Délimitez votre zone sur une carte en utilisant des temps de trajet réalistes, comptez la population dans cette zone avec les données INSEE, et évaluez les dépenses moyennes dans votre secteur. Pour une analyse plus rigoureuse intégrant la concurrence et la modélisation du potentiel, l'accompagnement d'un professionnel apporte de la rigueur et de la crédibilité." }
    ],

    serviceSlug: "etude-de-marche",
    serviceLabel: "Étude de marché & zone de chalandise"
  },

  // ─────────────────────────────────────────────
  // 4. PITCH DECK
  // ─────────────────────────────────────────────
  {
    slug: "pitch-deck",
    seoTitle: "Pitch deck : guide complet pour convaincre vos investisseurs | Excellence Catalane",
    seoDescription: "Guide complet sur le pitch deck : les 12 slides indispensables, storytelling, ce que les investisseurs regardent en priorité. Erreurs à éviter. Accompagnement France entière.",
    h1: "Pitch deck : le guide complet pour convaincre vos investisseurs",
    tagline: "Comprendre la structure d'un pitch deck efficace, ce que les business angels et les VC regardent en priorité, et les erreurs qui font rejeter 90 % des pitchs.",
    badges: ["France entière", "Levée de fonds & amorçage", "Expert ESC finance"],
    intro: "Le pitch deck est le document qui peut changer le destin d'une startup ou d'un projet entrepreneurial en quelques minutes. C'est la présentation que vous faites à des investisseurs — business angels, fonds de capital-risque, concours d'entrepreneuriat, accélérateurs — pour les convaincre de vous financer. Un pitch deck n'est pas un business plan condensé. C'est un outil de narration et de conviction qui suit des codes précis, que les investisseurs expérimentés reconnaissent et attendent. Ce guide vous donne les clés pour créer un pitch deck professionnel.",

    sections: [
      {
        h2: "Pitch deck vs business plan : deux documents, deux fonctions",
        paragraphs: [
          "La première erreur des entrepreneurs qui préparent une levée de fonds est de confondre pitch deck et business plan. Ce sont deux documents qui coexistent et se complètent — mais ils n'ont pas la même fonction, ne s'adressent pas aux mêmes moments de la conversation, et ne suivent pas les mêmes codes.",
          "Le business plan est un document de fond : exhaustif (20 à 50 pages), factuel, chiffré, à remettre pour lecture approfondie. Il répond à la question « comment ce projet fonctionne-t-il en détail ? ». Le pitch deck est un document de conviction : court (10 à 20 slides), visuel, narratif, à présenter en 10 à 20 minutes devant un auditoire. Il répond à la question « pourquoi ce projet mérite-t-il d'être financé ? ».",
          "Dans le processus d'une levée de fonds, le pitch deck vient en premier — c'est lui qui ouvre la conversation avec les investisseurs et crée l'envie d'en savoir plus. Si le pitch intéresse, l'investisseur demandera le business plan et le data room pour approfondir. Le pitch deck est le commercial, le business plan est le dossier technique.",
          "Un pitch deck peut être présenté en direct (pitch en face à face ou en conférence) ou envoyé par e-mail pour lecture autonome (un « teaser deck »). Ces deux formats ne sont pas exactement les mêmes — le deck présenté en direct peut être plus épuré (l'orateur complète les visuels), le deck envoyé par e-mail doit être plus complet (il doit se comprendre sans commentaire)."
        ]
      },
      {
        h2: "Les 12 slides d'un pitch deck professionnel",
        paragraphs: [
          "La structure d'un pitch deck efficace est relativement standardisée — les investisseurs voient des centaines de pitchs et ont leurs repères. Déroger complètement à cette structure sans raison précise crée de la friction. Voici les 12 slides qui constituent la colonne vertébrale de tout pitch deck solide.",
          "Slide 1 — Le titre : votre nom de marque, votre tagline en une phrase (ce que vous faites, pour qui), et optionnellement votre logo. Cette slide doit pouvoir être comprise en 5 secondes.",
          "Slide 2 — Le problème : décrivez le problème ou le besoin que vous adressez, avec des données qui en illustrent l'ampleur. Cette slide doit créer une connexion émotionnelle et intellectuelle chez l'investisseur — « oui, ce problème existe, oui il est significatif ».",
          "Slide 3 — La solution : votre réponse au problème décrit. Soyez précis et concret. Évitez le jargon technique si l'investisseur n'est pas expert. Une démonstration (screenshot, vidéo courte, prototype) vaut ici plus que n'importe quelle description.",
          "Slide 4 — Le marché (TAM/SAM/SOM) : quelle est la taille de votre marché ? Le TAM (Total Addressable Market) est le marché global, le SAM (Serviceable Addressable Market) est la partie que vous pouvez réellement adresser, le SOM (Serviceable Obtainable Market) est votre objectif réaliste. Les investisseurs attendent un SOM documenté, pas un TAM impressionnant.",
          "Slide 5 — Le modèle économique : comment vous gagnez de l'argent. Freemium ? Abonnement ? Commission ? Vente directe ? Cette slide doit être simple et claire — si le modèle prend 5 minutes à expliquer, c'est qu'il est trop complexe.",
          "Slide 6 — La traction : vos preuves de marché. CA actuel, nombre de clients, taux de croissance mensuel, lettres d'intention, pilotes, partenariats. La traction est la slide la plus regardée par les investisseurs — c'est elle qui prouve que le marché répond.",
          "Slide 7 — La concurrence : montrez que vous connaissez vos concurrents et positionnez votre solution sur une matrice comparative. Ne dites jamais « nous n'avons pas de concurrent » — ça signifie soit qu'il n'y a pas de marché, soit que vous n'avez pas cherché.",
          "Slide 8 — La roadmap produit / plan d'exécution : où en êtes-vous aujourd'hui et où allez-vous dans les 12-18 mois ? Quelles sont vos priorités ? Cette slide montre votre capacité d'exécution et votre sens des priorités.",
          "Slide 9 — L'équipe : qui êtes-vous, pourquoi êtes-vous les bonnes personnes pour ce projet ? Les investisseurs financent autant des équipes que des projets. Mettez en avant les expériences directement pertinentes pour ce projet spécifique.",
          "Slide 10 — Les projections financières : CA, marge brute, résultat, trésorerie sur 3 à 5 ans. En amorçage, personne ne croit vraiment aux chiffres précis — mais les hypothèses et l'ordre de grandeur signalent votre rigueur financière.",
          "Slide 11 — Le besoin et l'utilisation des fonds : combien cherchez-vous à lever ? Pour quoi faire précisément ? Cette slide doit montrer que vous savez exactement à quoi servira l'argent et quel impact il aura sur vos indicateurs clés.",
          "Slide 12 — Conclusion et call-to-action : une slide de synthèse avec votre tagline et vos coordonnées. Terminez sur une phrase mémorable qui résume pourquoi votre projet est une opportunité exceptionnelle."
        ]
      },
      {
        h2: "Ce que les investisseurs lisent en priorité dans un pitch deck",
        paragraphs: [
          "Des études sur les comportements de lecture des investisseurs (notamment la célèbre étude DocSend qui a analysé 200 pitch decks vus par des investisseurs) révèlent des patterns clairs : le temps moyen passé sur un pitch deck envoyé par e-mail est de 3 minutes 44 secondes. En 4 minutes, l'investisseur a décidé s'il veut en savoir plus ou non.",
          "Les slides les plus regardées, dans l'ordre : l'équipe (les investisseurs commencent souvent par là), la traction (les preuves de marché), le modèle économique, et le marché. La slide la moins regardée est souvent la concurrence — mais son absence ou sa faiblesse est remarquée.",
          "Ce qui fait qu'un investisseur prend rendez-vous : une combinaison d'une opportunité de marché suffisamment grande (le TAM doit justifier une levée de fonds — en dessous de 100M€ de marché adressable, la logique VC ne s'applique pas), d'une traction qui prouve que le marché répond, et d'une équipe qui inspire confiance.",
          "Ce qui fait qu'un investisseur passe : un marché trop petit pour justifier un fonds de capital-risque, une traction inexistante avec un concept non validé, une équipe sans expérience pertinente, ou un modèle économique peu clair ou peu défendable."
        ]
      },
      {
        h2: "Le storytelling dans un pitch deck — pourquoi la narration fait la différence",
        paragraphs: [
          "Les meilleurs pitch decks ne sont pas ceux qui ont le plus de données — ce sont ceux qui racontent la meilleure histoire. Le storytelling n'est pas un accessoire ou une technique de communication superficielle. C'est le mécanisme cognitif qui permet à votre interlocuteur de comprendre, de mémoriser et d'adhérer à votre vision.",
          "Une structure narrative efficace pour un pitch deck suit souvent le schéma héros/problème/solution : il y a des gens (votre cible) qui souffrent d'un problème réel et frustrant. Votre solution arrive comme une réponse évidente une fois qu'on l'a vue — le « aha moment » que doit produire votre slide 3. Et votre entreprise est le vecteur qui va rendre cette solution accessible à grande échelle.",
          "L'accroche est déterminante. Les investisseurs qui écoutent 10 pitchs dans la même journée ont des ressources cognitives limitées. Une accroche puissante peut être une statistique surprenante (« chaque année, X milliards d'euros sont gaspillés à cause de Y »), une anecdote personnelle qui illustre le problème (« il y a 3 ans, j'ai perdu un client parce que je n'avais pas de solution pour X »), ou une démonstration visuelle immédiate (montrez le problème, ne le décrivez pas).",
          "La cohérence narrative entre les slides est aussi importante que chaque slide prise individuellement. Chaque slide doit découler naturellement de la précédente — le problème amène la solution, la solution amène le marché, le marché amène la traction. Un pitch deck bien structuré se lit comme une histoire dont chaque chapitre suscite l'envie de lire le suivant."
        ]
      },
      {
        h2: "Les projections financières dans un pitch deck — ce qu'il faut montrer",
        paragraphs: [
          "La slide financière d'un pitch deck n'est pas un prévisionnel complet — c'est un résumé des indicateurs clés sur 3 à 5 ans. Elle doit montrer : l'évolution du CA (avec le TCAC — Taux de Croissance Annuel Composé), la marge brute (qui révèle la scalabilité du modèle), le résultat net ou l'EBITDA, et la trésorerie.",
          "Un point spécifique : la courbe J (J-curve). La plupart des startups sont déficitaires les premières années — c'est attendu et normal pour un investisseur. Ce qu'il cherche à voir : à quel moment la courbe de rentabilité s'inverit (le point d'inflexion), quelle est la consommation de cash jusqu'à ce point (le « burn rate » et la « runway »), et quel est le potentiel de rentabilité une fois les seuils de volume atteints.",
          "Les métriques SaaS/marketplace si votre business est digital : MRR (Monthly Recurring Revenue), ARR, CAC (Coût d'Acquisition Client), LTV (Lifetime Value), LTV/CAC ratio, churn rate. Ces métriques sont le langage commun des investisseurs tech — si votre activité s'y prête, utilisez-les.",
          "Ne montrez pas de projections qui semblent inatteignables. Un CA projeté qui multiplie par 50 en 3 ans sans traction actuelle significative génère plus de méfiance que d'enthousiasme. Montrez des projections ambitieuses mais défendables — avec les hypothèses qui les expliquent."
        ]
      },
      {
        h2: "Les erreurs classiques qui font rejeter un pitch deck",
        paragraphs: [
          "Trop de texte sur chaque slide. Un pitch deck n'est pas un document Word en format présentation. Chaque slide doit pouvoir être comprise en 5 à 10 secondes. Si vous avez besoin de lire vos slides à voix haute pour les expliquer, elles sont trop chargées.",
          "Ignorer la concurrence ou la traiter superficiellement. Écrire « nous n'avons pas de concurrent » ou présenter une matrice de concurrence biaisée où vous êtes parfait sur tous les critères et vos concurrents nuls sur tout est une faute grave. Les investisseurs connaissent les marchés — ils percevront immédiatement le manque de rigueur ou la mauvaise foi.",
          "Demander un NDA avant d'envoyer le pitch deck. Les investisseurs professionnels ne signent jamais de NDA avant un premier contact — ils voient des centaines de projets dans des secteurs similaires et ne peuvent pas s'engager à ne pas en financer un autre. Demander un NDA signale un manque d'expérience du monde de l'investissement.",
          "Un modèle économique ambigu ou peu défendable. « Nous nous rémunérerons sur les données » ou « nous verrons comment monétiser une fois qu'on aura les utilisateurs » ne convainc plus personne depuis 2015. Le modèle de revenus doit être précis, testé si possible, et économiquement rationnel.",
          "Une équipe présentée de façon générique. « 10 ans d'expérience dans le secteur bancaire » ne dit rien — dites ce que vous avez fait précisément, quel impact vous avez eu, et pourquoi cette expérience spécifique vous rend capable de réussir CE projet.",
          "Un design négligé. Les investisseurs voient des centaines de pitchs — un deck mal mis en page crée une impression de manque de soin qui contamine la perception de tout le reste. Ce n'est pas une question d'art — c'est une question de clarté visuelle, de cohérence de couleurs, et de typographie lisible."
        ]
      },
      {
        h2: "Business angels, VC, banques : adapter son pitch deck selon l'audience",
        paragraphs: [
          "Un business angel investit souvent son propre argent — il est donc à la fois plus libre et plus émotionnel dans ses décisions. Il cherche un projet dans lequel il croit personnellement, avec une équipe qu'il pense capable d'aller loin. La relation humaine et la confiance dans le fondateur sont déterminantes. Adaptez votre pitch pour créer une connexion : racontez votre histoire personnelle, montrez votre passion, montrez que vous avez mis de la peau dans le jeu.",
          "Un fonds de capital-risque (VC) a des critères plus formels : taille de marché suffisante pour justifier un retour x10 sur investissement, scalabilité du modèle, réplicabilité géographique. Un projet de commerce local, même très rentable, n'intéresse généralement pas un fonds VC. Adaptez votre pitch en montrant explicitement comment vous allez passer de X à 10X.",
          "Une banque ou un établissement de crédit n'est pas un investisseur — elle prête de l'argent contre une garantie de remboursement. Son pitch n'est pas le même : la banque veut voir la capacité de remboursement, les garanties, et la robustesse du prévisionnel financier. Le storytelling compte moins que la rigueur des chiffres. Pour une banque, votre pitch deck doit être accompagné d'un business plan complet et d'un prévisionnel détaillé.",
          "Les concours d'entrepreneuriat et les accélérateurs ont leurs propres critères — souvent une combinaison d'impact social ou environnemental, d'innovation technologique, et de potentiel de croissance. Lisez soigneusement les critères de sélection et adaptez votre pitch en conséquence — un pitch générique ne gagne aucun concours."
        ]
      },
      {
        h2: "Mon accompagnement pitch deck — France entière en ligne",
        paragraphs: [
          "J'accompagne des porteurs de projet et des fondateurs de startup dans la création et l'amélioration de leur pitch deck, en ligne sur toute la France. Mon expertise couvre la structuration narrative (storytelling), la définition des slides prioritaires, la cohérence des projections financières, et la préparation à la présentation orale.",
          "Selon votre besoin, j'interviens sur : la création complète du pitch deck depuis votre brief, l'amélioration d'un pitch existant (diagnostic et restructuration), la préparation à l'oral (simulation de pitch avec debrief), ou la cohérence entre votre pitch deck et votre business plan.",
          "Un premier échange de 30 minutes est offert pour comprendre votre projet et votre situation. Contactez-moi au 06 61 95 64 95 ou par e-mail à contact@excellence-catalane.fr."
        ]
      }
    ],

    faq: [
      { q: "Quelle différence entre un pitch deck et un business plan ?", a: "Le pitch deck est un outil de conviction (10-20 slides, 10 minutes de présentation). Le business plan est un document de fond (20-50 pages, lecture approfondie). Le pitch ouvre la conversation, le business plan la prolonge. Les deux coexistent et se complètent dans un processus de levée de fonds." },
      { q: "Combien de slides doit avoir un pitch deck ?", a: "Entre 10 et 15 slides pour un pitch deck standard. Au-delà de 20 slides, le pitch perd en impact. Les 12 slides essentielles : titre, problème, solution, marché, modèle économique, traction, concurrence, roadmap, équipe, projections financières, besoin et utilisation des fonds, conclusion." },
      { q: "Pouvez-vous créer le pitch deck de A à Z ?", a: "Oui — à condition que vous ayez défini les éléments de base de votre projet (produit, cible, modèle de revenus, traction). Je ne peux pas inventer votre stratégie à votre place, mais je peux vous aider à la formaliser et à la présenter de façon convaincante." },
      { q: "Intervenez-vous aussi pour la préparation à l'oral ?", a: "Oui — la simulation de pitch oral avec debrief est incluse dans la prestation standard. C'est souvent la partie la plus utile : anticiper les questions des investisseurs, travailler le rythme et les transitions, et corriger les formulations qui créent de la confusion." },
      { q: "Faut-il signer un NDA avant d'envoyer le pitch deck à des investisseurs ?", a: "Non — les investisseurs professionnels ne signent jamais de NDA avant un premier contact. Demander un NDA avant d'envoyer votre pitch est perçu comme un signal de manque d'expérience. Les idées seules ne valent rien sans exécution — votre avantage concurrentiel ne réside pas dans l'idée mais dans votre capacité à l'exécuter." }
    ],

    serviceSlug: "pitch-deck",
    serviceLabel: "Pitch deck & présentation investisseurs"
  }
];

export const NAT_RESOURCE_BY_SLUG: Record<string, NatResourcePage> = Object.fromEntries(
  NAT_RESOURCE_PAGES.map((p) => [p.slug, p])
);
