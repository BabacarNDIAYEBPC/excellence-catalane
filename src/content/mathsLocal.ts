export interface MathsLocalSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface MathsLocalPage {
  slug: string;
  type: "niveau" | "commune";
  seoTitle: string;
  seoDescription: string;
  h1: string;
  tagline: string;
  badges: string[];
  intro: string;
  sections: MathsLocalSection[];
  faq: { q: string; a: string }[];
}

export const MATHS_LOCAL_PAGES: MathsLocalPage[] = [

  // ─── PAGES NIVEAU / INTENTION ──────────────────────────────────────────────

  {
    slug: "soutien-scolaire-perpignan",
    type: "niveau",
    seoTitle: "Soutien scolaire en maths à Perpignan — remédiation & confiance | Excellence Catalane",
    seoDescription: "Soutien scolaire en mathématiques à Perpignan (66) : collège, lycée, brevet, bac. Un professeur particulier local qui diagnostique les blocages et reconstruit les bases. 30 €/h, première séance offerte.",
    h1: "Soutien scolaire en mathématiques à Perpignan",
    tagline: "Sortir du décrochage, retrouver confiance et progresser durablement — du collège à la terminale, à Perpignan et dans tout le 66.",
    badges: ["Perpignan & 66", "Collège · Lycée · BTS", "Première séance offerte"],
    intro: "Quand un élève cherche du soutien scolaire en maths à Perpignan, il est rarement simplement « en retard ». Il y a presque toujours un historique : des bases manquantes depuis la 5ème ou la 6ème, une perte de confiance qui s'est installée progressivement, un prof dont la méthode ne lui convenait pas, ou une année perturbée qui a laissé des trous. Le soutien scolaire que je propose ne consiste pas à refaire les devoirs à la place de l'élève. Il consiste à comprendre pourquoi ça bloque, à reconstruire depuis les vraies lacunes, et à rendre l'élève autonome — pas dépendant du prof particulier.",

    sections: [
      {
        h2: "Soutien scolaire ou cours particuliers : une distinction qui compte pour Google, pas pour vous",
        paragraphs: [
          "Les deux termes se confondent dans le langage courant, et c'est normal. En pratique, la frontière est floue : un élève en difficulté cherche du « soutien scolaire », un élève qui veut progresser au-delà de sa moyenne cherche des « cours particuliers ». Dans les deux cas, le format est identique — une séance individuelle, un professeur, un objectif précis — et la méthode que j'applique est la même.",
          "Ce qui varie, c'est le point de départ. Un élève en soutien scolaire en maths à Perpignan arrive souvent avec une note en dessous de 8, un sentiment de ne « rien comprendre » à un chapitre entier, ou une anxiété face à chaque contrôle. Un élève en cours particuliers arrive avec 12 de moyenne et veut viser 16. Dans les deux cas, la première séance sert à établir un diagnostic précis — pas à reproduire ce que fait la classe.",
          "J'interviens à Perpignan et dans tout le département des Pyrénées-Orientales depuis plus de dix ans. J'ai accompagné des centaines d'élèves en situation de décrochage scolaire en maths — et j'ai vu qu'il n'existe pas de profil « mauvais en maths ». Il existe des histoires de lacunes non traitées, de manque de méthode, et de confiance érodée. Tout ça se corrige avec le bon accompagnement."
        ]
      },
      {
        h2: "Quand faut-il chercher du soutien scolaire en maths à Perpignan ?",
        paragraphs: [
          "Les signaux évidents : la note est en dessous de 10 trois semaines de suite, l'élève refuse de faire ses devoirs de maths, il dit ne « rien comprendre » à un chapitre entier, ou il passe plus de deux heures sur un exercice sans avancer. Ces signaux sont souvent accompagnés d'une stratégie d'évitement — l'élève fait semblant d'avoir oublié le manuel, dit que « c'est nul les maths », ou attend le dernier moment avant le contrôle.",
          "Les signaux moins visibles : un élève qui comprend quand le professeur explique au tableau mais ne retrouve rien seul le soir, qui copie sans comprendre, qui « sait faire » les exercices d'application mais échoue dès qu'un exercice est présenté différemment. Ce profil est très fréquent en maths — parce que les maths récompensent la compréhension des mécanismes, pas la mémorisation des procédures.",
          "À Perpignan, j'interviens souvent après les premiers bulletins trimestriels — quand les parents réalisent que la note du premier trimestre reflète une tendance et pas un accident. Mais l'idéal est d'intervenir dès le premier trimestre, avant que les lacunes ne s'accumulent et ne rendent le rattrapage beaucoup plus laborieux.",
          "Le brevet et le bac sont souvent les déclencheurs du recours au soutien scolaire. Ce n'est pas le meilleur timing : un élève de 3ème ou de terminale qui commence le soutien en janvier a moins de marge qu'un élève qui commence en septembre. Si vous lisez ceci et que votre enfant est en classe d'examen, contactez-moi rapidement — le rattrapage est possible mais il demande du rythme et de la régularité."
        ]
      },
      {
        h2: "Ce qu'un bon soutien scolaire en maths doit apporter — et ce qu'il ne doit pas faire",
        paragraphs: [
          "Un bon soutien scolaire en maths ne consiste pas à faire les devoirs à la place de l'élève. C'est la tentation la plus fréquente — et la plus contre-productive. Un élève qui voit son prof faire les exercices à sa place repart avec un cahier corrigé mais sans avoir rien appris. À la prochaine évaluation, le problème est intact.",
          "Ce qu'un soutien efficace apporte : d'abord un diagnostic réel des lacunes. Pas « il est mauvais en maths » mais « il n'a pas compris la notion de pgcd en 5ème et ça bloque tout le travail sur les fractions en 4ème ». Ce diagnostic prend généralement 30 minutes lors de la première séance et change complètement la façon d'aborder le travail.",
          "Ensuite, un travail méthodique sur les bases manquantes — en remontant parfois deux ou trois niveaux en arrière, ce qui peut surprendre mais est toujours indispensable. Un lycéen qui n'a pas compris les fractions ne peut pas maîtriser les suites ou les intégrales. On reconstruit depuis le fondement, pas depuis le dernier cours.",
          "Enfin, un apprentissage de la méthode de travail en maths : comment lire un énoncé, comment identifier quelle règle appliquer, comment vérifier son résultat, comment gérer le temps en évaluation. Ces compétences transversales font souvent plus de différence que les connaissances elles-mêmes.",
          "Ce qu'un soutien scolaire ne doit pas faire : créer de la dépendance. L'objectif est que l'élève n'ait plus besoin de moi — ou qu'il me sollicite par choix pour aller plus loin, pas par nécessité pour survivre."
        ]
      },
      {
        h2: "Ma méthode de soutien scolaire en maths à Perpignan",
        paragraphs: [
          "La première séance est toujours un diagnostic. Pas de cours magistral, pas de révision du dernier chapitre. Je travaille avec l'élève sur quelques exercices représentatifs de différents niveaux pour identifier précisément où sont les vrais blocages. Ce diagnostic gratuit dure 30 minutes et donne une feuille de route claire.",
          "Ensuite, chaque séance suit une structure : 10 minutes de révision du travail de la séance précédente (pour s'assurer que ça a été assimilé), 30-35 minutes de travail sur les nouveaux points identifiés, et 10-15 minutes d'application autonome par l'élève — je ne suis plus à côté, il refait seul ce qu'on vient de voir.",
          "Je travaille à domicile à Perpignan et dans tout le 66, ou en visioconférence pour les élèves éloignés. La régularité est la condition n°1 du progrès : une heure par semaine pendant six mois vaut infiniment mieux que dix heures intensives avant le bac. Je le dis clairement aux familles dès le premier contact.",
          "Le suivi entre les séances est aussi important que les séances elles-mêmes. Je donne toujours des exercices à faire entre deux séances — pas pour « punir » l'élève mais pour consolider. Un muscle ne se développe pas en salle de sport une heure par semaine si on ne l'utilise jamais le reste du temps."
        ]
      },
      {
        h2: "Niveaux concernés par le soutien scolaire en maths à Perpignan",
        paragraphs: [
          "Je prends en charge tous les niveaux scolaires dans le cadre du soutien scolaire en maths à Perpignan. Au collège : du CM2/6ème (pour poser de bonnes bases dès le départ) jusqu'à la 3ème avec préparation au brevet. Les élèves de 3ème représentent une part importante de ma clientèle — le brevet est souvent le premier électrochoc qui déclenche la prise de conscience chez les familles.",
          "Au lycée : la seconde (la première grande rupture de niveau en maths), la première spécialité mathématiques (la sélection commence ici), et la terminale spécialité mathématiques (bac + grand oral). La terminale représente le niveau le plus demandé — les enjeux sont élevés et le programme est exigeant.",
          "Pour les élèves hors lycée général, j'interviens également en BTS Comptabilité-Gestion (mathématiques financières, statistiques), en BUT GEA et pour les adultes en reconversion qui ont besoin de remettre à niveau leurs bases mathématiques pour reprendre des études ou intégrer une formation.",
          "Un mot sur la prépa : j'ai moi-même fait une prépa HEC scientifique, ce qui me donne une perspective réelle sur le niveau attendu en maths sup et maths spé. J'accompagne les lycéens qui se préparent à intégrer une prépa — et les étudiants en prépa qui ont besoin d'un soutien ponctuel sur certains chapitres."
        ]
      },
      {
        h2: "Comment démarrer le soutien scolaire en maths à Perpignan ?",
        paragraphs: [
          "La prise de contact est simple : un appel au 06 61 95 64 95 suffit. Je réponds personnellement, pas un standardiste ou une plateforme. En 10 minutes, je comprends la situation de l'élève (niveau, blocages identifiés, disponibilités) et on cale une première séance.",
          "La première séance — le diagnostic de 30 minutes — est offerte. Elle se passe à votre domicile à Perpignan ou en visioconférence si vous préférez. À l'issue de cette séance, je vous donne mon diagnostic précis et ma proposition d'accompagnement, sans engagement de votre côté.",
          "Le tarif est de 30 €/heure, sans frais d'inscription, sans contrat, sans package obligatoire. Un supplément de 5 € s'applique pour les communes éloignées de Perpignan centre (au-delà de 15-20 minutes de trajet). Si après le diagnostic vous décidez de ne pas continuer, vous n'avez rien à payer."
        ]
      }
    ],

    faq: [
      { q: "Quelle différence entre soutien scolaire et cours particuliers en maths ?", a: "En pratique, aucune différence de format — c'est dans les deux cas une séance individuelle avec un professeur particulier. La différence est dans l'intention : le soutien scolaire vise à sortir d'une situation de difficulté, les cours particuliers peuvent aussi viser à progresser au-delà de sa moyenne. Ma méthode couvre les deux." },
      { q: "Combien de séances faut-il avant de voir des progrès ?", a: "En général, les premiers progrès visibles (confiance retrouvée, devoirs moins laborieux) apparaissent après 4 à 6 séances. La progression durable — celle qui tient sur les contrôles — demande 2 à 3 mois de régularité. Un rattrapage complet de plusieurs années de lacunes prend parfois 6 à 12 mois." },
      { q: "Mon enfant est en terminale et les examens approchent — est-il encore temps ?", a: "Oui, à condition de commencer immédiatement et de travailler régulièrement. En terminale, 3 mois de soutien hebdomadaire peuvent faire gagner 3 à 5 points en spé maths. Le grand oral demande aussi une préparation spécifique que je couvre." },
      { q: "Peut-on faire les séances en visioconférence ?", a: "Oui, et c'est aussi efficace qu'en présentiel pour les maths. On utilise un tableau blanc partagé en ligne — l'élève écrit, je vois, je corrige. Beaucoup de familles préfèrent la visio pour la flexibilité des horaires." },
      { q: "Est-ce que vous intervenez dans les communes autour de Perpignan ?", a: "Oui — j'interviens dans tout le 66 : Canet-en-Roussillon, Saint-Estève, Rivesaltes, Argelès-sur-Mer, Prades, Le Boulou et les communes alentours. Un supplément de 5 € s'applique pour les déplacements au-delà de 15-20 minutes de Perpignan centre." }
    ]
  },

  {
    slug: "terminale-perpignan",
    type: "niveau",
    seoTitle: "Cours de maths terminale à Perpignan — spécialité & grand oral | Excellence Catalane",
    seoDescription: "Cours particuliers de maths terminale à Perpignan (66) : spécialité mathématiques, préparation bac & grand oral. Prof expérimenté, 30 €/h. Première séance offerte.",
    h1: "Cours de mathématiques en terminale à Perpignan",
    tagline: "Spécialité maths, bac général, grand oral — un accompagnement sur mesure pour les élèves de terminale du 66.",
    badges: ["Terminale spé maths", "Perpignan & 66", "Bac + Grand oral"],
    intro: "La terminale est l'année la plus exigeante du lycée pour les élèves qui ont gardé la spécialité mathématiques. Le programme est dense, le rythme est soutenu, et les enjeux sont importants : la note de spé maths intervient au bac avec un coefficient significatif, et le grand oral porte dans de nombreux cas sur un sujet mathématique. À Perpignan, j'accompagne des élèves de terminale depuis plus de dix ans — de ceux qui veulent consolider leurs bases à ceux qui visent une mention Très Bien pour intégrer une prépa ou une école d'ingénieur.",

    sections: [
      {
        h2: "Pourquoi la terminale est l'année la plus décisive pour les maths",
        paragraphs: [
          "En terminale spé maths, le programme atteint un niveau d'abstraction que beaucoup d'élèves n'ont pas rencontré avant. Les suites et les limites demandent de raisonner sur des comportements à l'infini. L'intégration généralise la notion d'aire de façon formelle. La géométrie dans l'espace mobilise des outils vectoriels complexes. Et les probabilités — avec les lois continues et les intervalles de fluctuation — demandent une aisance dans les calculs de densité que peu d'élèves maîtrisent vraiment.",
          "Ce qui rend la terminale particulièrement difficile, ce n'est pas seulement la nouveauté des chapitres. C'est que ces chapitres s'appuient tous sur des acquis des années précédentes : les dérivées (première), les suites arithmétiques et géométriques (première), les bases de probabilité (seconde et première). Un élève qui a des lacunes sur ces fondamentaux se retrouve en difficulté dès le début d'un nouveau chapitre.",
          "J'interviens à Perpignan auprès d'élèves de terminale de tous les établissements : Lycée Arago, Lycée Maillol, Lycée Jean Lurçat, Lycée Picasso, lycées des communes alentours. Quel que soit l'établissement, les problèmes que je rencontre sont souvent les mêmes — et les solutions aussi."
        ]
      },
      {
        h2: "Le programme de maths en terminale spécialité — ce qu'on travaille en cours particuliers",
        paragraphs: [
          "Le programme officiel de terminale spécialité maths couvre plusieurs grandes thématiques que j'aborde en cours particuliers à Perpignan. Les suites numériques : arithmétiques, géométriques, définies par récurrence, et l'étude de leur convergence ou divergence. C'est l'un des chapitres les plus techniques car il demande à la fois de la rigueur dans les raisonnements par récurrence et de l'intuition sur les comportements asymptotiques.",
          "La continuité et les limites de fonctions : ce chapitre formalise des notions intuitives (qu'est-ce que ça veut dire qu'une fonction « tend vers l'infini » ?) et introduit des théorèmes comme le théorème des valeurs intermédiaires. Les élèves qui n'ont pas compris la notion de limite en première sont particulièrement en difficulté ici.",
          "Le calcul intégral : primitive d'une fonction, calcul d'intégrales, application au calcul d'aires. Ce chapitre est souvent celui où les élèves passent de « je comprends » à « je ne sais pas par où commencer ». La clé est de comprendre pourquoi on intègre (ce que ça représente géométriquement) avant d'apprendre comment.",
          "Les probabilités et statistiques : loi normale, loi exponentielle, intervalles de confiance, tests d'hypothèses. Ce chapitre est souvent sous-estimé alors qu'il représente une part importante des sujets de bac.",
          "La géométrie dans l'espace : vecteurs, plans, droites dans l'espace, orthogonalité. C'est le chapitre qui surprend le plus les élèves — pas parce qu'il est le plus difficile, mais parce qu'il demande une capacité de visualisation en 3D que peu d'élèves ont développée."
        ]
      },
      {
        h2: "Les blocages les plus fréquents en terminale — ce que je vois à Perpignan",
        paragraphs: [
          "Le premier blocage majeur est la dérivation. Beaucoup d'élèves arrivent en terminale avec une maîtrise insuffisante des règles de dérivation — notamment la règle de la composée (dériver f(g(x))) et la règle du quotient. Dès qu'un exercice sort du cadre strict des fonctions polynomiales, ils sont perdus. On passe souvent les premières séances à consolider ce point.",
          "Le deuxième blocage est le raisonnement par récurrence. C'est une technique de démonstration que beaucoup d'élèves mémorisent sans comprendre — ils savent écrire l'initialisation et l'hérédité mais ne comprennent pas pourquoi ces deux étapes suffisent. Résultat : ils peuvent répondre à un exercice standard mais échouent dès qu'il y a une variante.",
          "Le troisième blocage est la gestion du temps en évaluation. Les sujets de bac de spé maths sont longs. Beaucoup d'élèves passent trop de temps sur les premières questions et n'arrivent pas aux dernières. Apprendre à identifier les questions qu'on sait traiter rapidement, celles sur lesquelles il faut s'arrêter, et celles qu'on laisse pour la fin — ça s'apprend et ça se travaille en conditions réelles."
        ]
      },
      {
        h2: "Le grand oral en maths terminale — préparation à Perpignan",
        paragraphs: [
          "Le grand oral est une épreuve spécifique du baccalauréat général qui consiste en une présentation orale de 20 minutes (10 min de présentation + 5 min d'échange sur le sujet + 5 min sur le projet d'orientation). Pour les élèves qui choisissent un sujet mathématique, la préparation demande une vraie maîtrise du fond ET une capacité à vulgariser pour un jury non-spécialiste.",
          "Les sujets mathématiques les plus fréquents au grand oral : les modèles de croissance (suites géométriques appliquées aux populations ou aux finances), la cryptographie et les nombres premiers, les probabilités et le paradoxe de Monty Hall, la géométrie des fractales, ou les applications de la dérivation à l'optimisation. Ces sujets permettent de croiser la spé maths avec une autre spécialité ou avec l'enseignement commun.",
          "Je prépare les élèves de terminale à Perpignan pour le grand oral en maths : aide au choix du sujet, structuration de la présentation en 10 minutes, préparation des questions que le jury peut poser, et simulation complète de l'oral avec debrief. En général, 3 à 4 séances dédiées au grand oral suffisent si l'élève maîtrise bien son sujet."
        ]
      },
      {
        h2: "Organisation des cours de maths en terminale à Perpignan",
        paragraphs: [
          "Je propose des séances d'une heure au minimum, généralement 1h30 à 2h pour les élèves de terminale qui ont beaucoup à couvrir. La fréquence recommandée est de une à deux séances par semaine — une seule séance hebdomadaire suffit si l'élève est régulier dans son travail personnel entre les séances, mais deux séances par semaine permettent un rattrapage plus rapide en cas de lacunes importantes.",
          "Les cours ont lieu à votre domicile à Perpignan et dans les communes alentours (Canet-en-Roussillon, Saint-Estève, Rivesaltes, Le Boulou, Argelès-sur-Mer, Prades et au-delà). La visioconférence est aussi disponible — elle est particulièrement adaptée pour les séances de préparation au grand oral où on peut travailler facilement avec des slides.",
          "Le tarif est de 30 €/h, sans engagement. La première séance (diagnostic de 30 minutes) est offerte. J'établis en fin de première séance un plan de travail précis : quels chapitres prioritaires, à quel rythme, avec quels objectifs de progression avant le bac."
        ]
      },
      {
        h2: "Résultats et profils des élèves accompagnés en terminale à Perpignan",
        paragraphs: [
          "Parmi les élèves de terminale spé maths que j'accompagne à Perpignan, les profils sont très variés. Des élèves qui avaient 7-8 de moyenne en première et qui veulent tenir le cap en terminale sans décrocher. Des élèves à 11-12 qui veulent passer au-dessus de 14 pour décrocher une mention. Et des élèves à 14-15 qui visent une mention Très Bien pour renforcer leur dossier Parcoursup avant l'intégration d'une prépa.",
          "Le cas le plus fréquent : un élève qui comprend en classe mais qui n'arrive pas à reproduire seul à la maison. Ce profil révèle souvent un manque de méthode autonome — l'élève n'a pas appris à se corriger, à vérifier, à se demander « est-ce que ma réponse est cohérente ? ». C'est le premier travail à faire.",
          "En moyenne, un élève suivi régulièrement pendant un semestre gagne 2 à 4 points en spé maths. Les résultats dépendent du niveau de départ, de la régularité du travail personnel et de l'implication de l'élève — je le dis clairement dès le début : je ne suis pas magicien, les progrès demandent un engagement des deux côtés."
        ]
      }
    ],

    faq: [
      { q: "Combien de séances faut-il pour préparer le bac de maths en terminale ?", a: "Ça dépend du niveau de départ. Un élève à 10-11 de moyenne qui commence en octobre a besoin d'environ 25-30 séances sur l'année (une par semaine). Un élève à 7-8 qui commence en janvier a besoin d'un rythme plus soutenu — 2 séances par semaine pendant 5 mois — pour espérer un résultat significatif au bac." },
      { q: "Ma fille a 9 en terminale spé maths, peut-elle encore avoir une mention ?", a: "Oui, à condition de commencer le soutien rapidement et de travailler régulièrement. Passer de 9 à 12-13 est réaliste en un semestre. Passer à 15 demande un niveau de départ plus solide et beaucoup d'investissement. Je ferai un diagnostic honnête dès la première séance." },
      { q: "Peut-on préparer le grand oral pendant les mêmes séances que les cours de maths ?", a: "Oui, je peux couvrir les deux. En pratique, les séances de soutien en maths et les séances de préparation au grand oral ont des formats différents — je recommande de les séparer sur le planning, mais la facturation est la même (30 €/h)." },
      { q: "Intervenez-vous aussi dans les communes autour de Perpignan pour les élèves de terminale ?", a: "Oui — j'interviens dans tout le 66 : Canet, Saint-Estève, Rivesaltes, Le Boulou, Argelès, Prades et au-delà. Un supplément de 5 €/séance s'applique au-delà de 15-20 min de Perpignan centre." }
    ]
  },

  {
    slug: "premiere-perpignan",
    type: "niveau",
    seoTitle: "Cours de maths première à Perpignan — spécialité & bac | Excellence Catalane",
    seoDescription: "Cours particuliers de maths en première à Perpignan (66) : spécialité mathématiques, méthode, préparer la terminale. Prof expérimenté, 30 €/h, première séance offerte.",
    h1: "Cours de mathématiques en première à Perpignan",
    tagline: "Spécialité maths première : poser des bases solides pour la terminale et le bac — à Perpignan et dans tout le 66.",
    badges: ["Première spé maths", "Perpignan & 66", "Préparation terminale"],
    intro: "La première est l'année pivot pour les mathématiques au lycée. C'est là que l'écart entre les élèves qui « tiennent » la spécialité et ceux qui décrochent se creuse vraiment. Le programme de première spé maths est à la fois plus abstrait que celui de seconde et fondateur pour toute la terminale : ce qu'on ne comprend pas en première revient inévitablement comme obstacle en terminale. À Perpignan, j'accompagne des élèves de première depuis plus de dix ans — et je vois chaque année les mêmes points de rupture aux mêmes endroits du programme.",

    sections: [
      {
        h2: "La première spé maths : une année de rupture que beaucoup sous-estiment",
        paragraphs: [
          "Beaucoup d'élèves arrivent en première spé maths avec une bonne note en seconde — 13, 14, parfois 15 — et se retrouvent à 9 au premier trimestre. Ce choc est fréquent et prévisible. Il ne signifie pas que l'élève n'est « pas fait pour les maths ». Il signifie que le niveau d'exigence a changé de façon significative et que la méthode qui fonctionnait en seconde — mémoriser les procédures et les appliquer — ne suffit plus.",
          "En première spé maths, on commence à raisonner. Les démonstrations ne sont plus optionnelles. Les exercices ne se réduisent plus à « appliquer la formule du cours ». On demande à l'élève de construire un raisonnement, de justifier chaque étape, de reconnaître quel outil utiliser dans une situation nouvelle. C'est un saut cognitif important que certains élèves font naturellement et que d'autres ont besoin d'accompagnement pour franchir.",
          "À Perpignan, les établissements qui proposent la spécialité maths (Lycée Arago, Maillol, Lurçat, Picasso et les lycées des communes alentours) ont tous des approches légèrement différentes dans l'ordre des chapitres, mais les mêmes exigences fondamentales. Les cours particuliers que je propose s'adaptent au programme du lycée de l'élève."
        ]
      },
      {
        h2: "Le programme de maths en première spécialité — chapitre par chapitre",
        paragraphs: [
          "Les suites numériques sont le premier grand chapitre nouveau en première. Suites arithmétiques (raison constante), suites géométriques (quotient constant), suites définies par récurrence — et pour chacune, les questions de monotonie, de convergence, et de calcul du terme général. C'est un chapitre fondateur pour la terminale (les limites de suites y seront étudiées formellement).",
          "Les fonctions et la dérivation constituent le cœur du programme de première. On y apprend à calculer des dérivées (règle du produit, du quotient, de la composée), à les utiliser pour étudier les variations d'une fonction, et à construire des tableaux de variations. C'est le chapitre sur lequel les élèves perdent le plus de points en évaluation — non pas parce qu'il est le plus difficile, mais parce qu'il demande beaucoup de technique et que les erreurs de calcul sont fréquentes.",
          "La trigonométrie étendue : au-delà des angles aigus, on travaille maintenant avec des angles quelconques, le cercle trigonométrique, les formules d'addition. Ce chapitre dérouté souvent les élèves qui avaient « pigé » la trigonométrie du triangle rectangle en 3ème — le cadre est complètement différent.",
          "L'arithmétique et les raisonnements : PGCD, algorithme d'Euclide, raisonnement par l'absurde, contraposée, contre-exemple. C'est le chapitre qui introduit la logique mathématique formelle — crucial pour les démonstrations qui vont suivre en terminale."
        ]
      },
      {
        h2: "Garder ou abandonner la spé maths en terminale ? Mon avis honnête",
        paragraphs: [
          "C'est la question que me posent souvent les parents en fin de première. Un élève qui a 8-9 en première spé maths doit-il continuer en terminale ? Ma réponse honnête : ça dépend de la cause. Si la note reflète un manque de bases (des lacunes depuis la seconde, voire le collège), un travail ciblé peut redresser la situation — j'ai vu des élèves passer de 9 en première à 13-14 en terminale avec un soutien sérieux. Si la note reflète un désintérêt réel pour les mathématiques et une orientation choisie par défaut, continuer en terminale risque d'être une souffrance inutile.",
          "Le critère que j'utilise pour répondre à cette question : est-ce que l'élève comprend quand on lui explique, ou est-ce qu'il décroche même après explication ? Dans le premier cas, c'est un problème de méthode et de travail — solvable. Dans le second cas, il faut une vraie conversation sur l'orientation.",
          "Ce que je sais avec certitude après dix ans à Perpignan : beaucoup d'élèves qui ont abandonné la spé maths en fin de première le regrettent en terminal — parce que la spé maths ouvre des portes (prépas, écoles d'ingénieur, classes de commerce) que les autres spécialités n'ouvrent pas aussi largement. La décision d'abandon ne doit pas se prendre sur la seule note du premier trimestre."
        ]
      },
      {
        h2: "Ma méthode pour les cours de maths en première à Perpignan",
        paragraphs: [
          "La première séance est toujours un diagnostic. Je travaille avec l'élève sur quelques exercices couvrant les grandes thématiques du programme pour identifier où sont les vrais blocages. À partir de ce diagnostic, je construis un plan de travail précis.",
          "Je travaille la méthode autant que les connaissances. En première, la différence entre 9 et 13 n'est souvent pas une différence de connaissances — c'est une différence de méthode. Comment lire un énoncé. Comment identifier ce qu'on cherche. Comment choisir le bon outil. Comment vérifier son résultat. Ces compétences s'enseignent et s'acquièrent.",
          "Je donne du travail entre les séances — pas des quantités écrasantes, mais des exercices ciblés sur les points qu'on vient de travailler. La consolidation se fait dans le temps, pas pendant une séance unique. Un élève qui refait seul ce qu'on a vu ensemble dans les 48h qui suivent la séance retient deux fois mieux qu'un élève qui attend la séance suivante."
        ]
      },
      {
        h2: "Préparer la terminale depuis la première",
        paragraphs: [
          "La première n'est pas seulement une fin en soi — c'est la fondation de la terminale. Les chapitres de première (dérivation, suites, trigonométrie) reviendront systématiquement en terminale, souvent sous des formes plus complexes. Un élève qui sort de première avec des bases solides en dérivation aborde les intégrales en terminale avec confiance. Un élève qui sort avec des lacunes en dérivation se retrouve bloqué dès le début de l'année de terminale.",
          "Dans les cours particuliers que je propose à Perpignan, je veille toujours à cette perspective : travailler le programme de première, mais en signalant systématiquement les connexions avec la terminale. Quand on travaille les suites géométriques, je montre toujours comment elles préfigurent les suites récurrentes et les limites qu'on étudiera en terminale. Cette mise en perspective aide l'élève à comprendre pourquoi il apprend ce qu'il apprend."
        ]
      },
      {
        h2: "Tarifs et organisation des cours de maths en première à Perpignan",
        paragraphs: [
          "30 €/h, sans engagement, sans frais d'inscription. La première séance (diagnostic de 30 min) est offerte. Les cours ont lieu à votre domicile à Perpignan et dans tout le 66, ou en visioconférence. Je m'adapte aux disponibilités de l'élève — soirs de semaine, week-ends, et vacances scolaires pour les rattrapages intensifs.",
          "Un mot sur la fréquence : en première, une séance par semaine est la base recommandée. En période de révision de contrôle ou de brevet blanc, on peut intensifier à deux séances par semaine temporairement. L'important est la régularité — les maths ne progressent pas par à-coups mais par accumulation régulière."
        ]
      }
    ],

    faq: [
      { q: "Mon fils a 8 en première spé maths — faut-il continuer ou abandonner ?", a: "8 en première n'est pas une fatalité. Je vois chaque année des élèves qui passent de 8 en première à 13-14 en terminale avec un soutien structuré. Le vrai critère : est-ce qu'il comprend quand on lui explique ? Si oui, c'est un problème de méthode — corrigeable. Appelez-moi, je ferai un diagnostic honnête lors de la première séance." },
      { q: "Quand commencer les cours particuliers en première ?", a: "Dès septembre si l'élève a eu des difficultés en seconde. Dès les premières notes négatives si la seconde s'est bien passée. Ne pas attendre les bulletins de fin de trimestre — on perd du temps précieux." },
      { q: "Les cours de maths en première couvrent-ils aussi la préparation à Parcoursup ?", a: "Parcoursup ne dépend pas directement des cours de maths, mais la note de première spé maths entre dans le dossier Parcoursup pour les formations sélectives. Un suivi régulier en première pour consolider et progresser a donc un impact direct sur le dossier." }
    ]
  },

  {
    slug: "seconde-perpignan",
    type: "niveau",
    seoTitle: "Cours de maths seconde à Perpignan — ne pas rater l'entrée au lycée | Excellence Catalane",
    seoDescription: "Cours particuliers de maths en seconde à Perpignan (66) : décrocher rapidement, méthode lycée, choisir la spé maths. Prof 30 €/h, première séance offerte.",
    h1: "Cours de mathématiques en seconde à Perpignan",
    tagline: "La seconde : l'année qui décide de la suite — ne pas rater l'entrée au lycée en maths à Perpignan.",
    badges: ["Seconde", "Perpignan & 66", "Orientation spé maths"],
    intro: "La seconde est une rupture. Des centaines d'élèves qui avaient 14-15 en maths au collège arrivent au lycée à Perpignan et se retrouvent à 9-10 dès le premier contrôle. Ce n'est pas qu'ils « sont moins bons » — c'est que le lycée demande une autre façon de travailler les maths, que personne ne leur a enseignée. La bonne nouvelle : les bases acquises au collège sont suffisantes pour réussir en seconde. Ce qui manque, c'est la méthode lycée.",

    sections: [
      {
        h2: "Pourquoi la seconde est un tournant pour les maths",
        paragraphs: [
          "Au collège, les maths fonctionnent souvent sur la mémorisation et la répétition : on apprend le théorème de Pythagore, on l'applique à des triangles rectangles, on obtient un bon résultat. Au lycée — et particulièrement en seconde — on commence à demander à l'élève de raisonner : pourquoi ce théorème ? Dans quel contexte l'appliquer ? Qu'est-ce que ça signifie si le résultat est négatif ? Cette transition cognitive est difficile pour beaucoup d'élèves.",
          "Le programme de seconde est aussi dense. En un an, on couvre les fonctions (linéaires, affines, polynômes du second degré, valeur absolue), les équations et inéquations (du premier et du second degré), la géométrie analytique (vecteurs, distances, milieux), les statistiques descriptives (moyenne, médiane, quartiles, boîte à moustaches), les probabilités élémentaires, et les suites numériques introductives. C'est beaucoup — et chaque chapitre s'appuie sur les précédents.",
          "À Perpignan, j'ai accompagné des élèves de seconde de pratiquement tous les lycées de la ville et des communes alentours. Le constat est constant : les élèves qui réussissent la seconde ne sont pas ceux qui « ont la bosse des maths ». Ce sont ceux qui ont compris comment travailler les maths au lycée — en faisant des exercices variés, en comprenant les erreurs, en révisant régulièrement plutôt qu'en bachotant la veille."
        ]
      },
      {
        h2: "Les chapitres de seconde qui font trébucher — et comment les travailler",
        paragraphs: [
          "Les fonctions du second degré (trinôme, discriminant, parabole) : c'est souvent le premier chapitre vraiment nouveau en seconde pour des élèves qui n'ont vu que des équations du premier degré au collège. La notion de discriminant (Δ = b² - 4ac) est nouvelle, la forme canonique est nouvelle, et les représentations graphiques demandent une capacité à visualiser qui n'est pas toujours développée.",
          "La lecture graphique : en seconde, une grande partie des exercices consiste à lire des informations sur une courbe (trouver l'image d'un antécédent, identifier des intervalles où la fonction est croissante, etc.). Les élèves qui ont toujours calculé sans graphique sont perdus — ils ne savent pas extraire l'information visuelle.",
          "Les probabilités et dénombrement : calculer des probabilités d'événements composés (intersection, union, complémentaire) demande de comprendre des définitions formelles que beaucoup d'élèves n'ont pas bien assimilées. La formule P(A∪B) = P(A) + P(B) - P(A∩B) est simple à écrire mais difficile à utiliser correctement dans tous les contextes.",
          "Les vecteurs : notion entièrement nouvelle pour la plupart des élèves. Un vecteur n'est pas un point — c'est une direction, un sens, une norme. La manipulation des coordonnées de vecteurs, les calculs de produit scalaire, et la compréhension géométrique de ce qu'est une translation ou une colinéarité demandent un temps d'adaptation."
        ]
      },
      {
        h2: "Choisir la spécialité maths en première : un guide honnête depuis Perpignan",
        paragraphs: [
          "À la fin de la seconde, chaque élève choisit ses trois spécialités de première — dont éventuellement les mathématiques. C'est une décision qui engage deux ans (première et terminale) et qui a des conséquences réelles sur les études supérieures. Je suis souvent amené à aider les familles à prendre cette décision.",
          "La spécialité maths est recommandée si : l'élève envisage des études en école d'ingénieur, en prépa, en médecine (PASS), en économie (classe prépa éco-commerce), ou en informatique. Elle donne un signal fort aux établissements sélectifs et ouvre des portes que les autres spécialités n'ouvrent pas.",
          "La spécialité maths est déconseillée si : l'élève a moins de 9-10 en seconde malgré un effort régulier, n'y prend aucun plaisir, et vise des formations qui ne la requièrent pas. La souffrance de deux années de spé maths pour une orientation qui ne l'exige pas est rarement utile.",
          "La nuance : un élève à 11-12 en seconde qui a travaillé régulièrement peut tout à fait réussir la spé maths en première avec un soutien structuré. La note de seconde est un indicateur, pas une sentence. Si vous hésitez, appelez-moi — je peux vous donner un avis honnête après un diagnostic de l'élève."
        ]
      },
      {
        h2: "Ma méthode pour la seconde à Perpignan",
        paragraphs: [
          "En seconde, le travail sur la méthode précède toujours le travail sur les chapitres. Je commence par observer comment l'élève aborde un exercice : commence-t-il par lire l'énoncé en entier ? Sait-il identifier ce qu'on cherche ? Sait-il vérifier que sa réponse est cohérente avec les données ? Ces compétences méthodologiques font la différence entre 10 et 14 en seconde — plus que la maîtrise des formules.",
          "Je travaille aussi sur la régularité du travail personnel. En seconde, c'est souvent la première année où l'élève doit vraiment s'auto-organiser. Au collège, les parents ou les professeurs structuraient davantage le temps de travail. Au lycée, l'élève doit décider lui-même quand et comment travailler. Ce changement peut être difficile à gérer. Je l'accompagne dans cette transition."
        ]
      },
      {
        h2: "Tarifs et modalités des cours de maths en seconde à Perpignan",
        paragraphs: [
          "30 €/h, première séance de diagnostic offerte. Les cours ont lieu à votre domicile à Perpignan et dans tout le 66, ou en visioconférence. Pas d'engagement, pas de contrat, pas de frais d'inscription. Un supplément de 5 € s'applique pour les déplacements dans les communes éloignées de Perpignan centre (au-delà de 15-20 minutes de trajet).",
          "En seconde, je recommande une séance par semaine en rythme normal, et deux séances par semaine en période de rattrapage ou avant les grandes évaluations. Pendant les vacances scolaires, je propose des sessions de révision intensives — 2 à 3 heures par jour sur quelques jours — pour les élèves qui veulent combler des lacunes importantes sur un court laps de temps."
        ]
      },
      {
        h2: "Résultats observés chez les élèves de seconde suivis à Perpignan",
        paragraphs: [
          "Les progressions que je vois le plus souvent : un élève qui arrive avec 8-9 en début d'année et qui termine à 12-13 après un semestre de soutien régulier. Un élève à 12 qui veut choisir la spé maths et qui finit l'année à 14-15 avec une vraie base solide pour la première. Ces progressions sont réalistes et constantes — à condition d'une séance hebdomadaire et d'un travail personnel régulier entre les séances.",
          "Ce que je ne promets pas : des miracles à partir du mois de mai. Un élève qui commence le soutien scolaire deux semaines avant les évaluations de fin d'année n'a pas le même potentiel de progression qu'un élève qui travaille depuis septembre. La régularité est la condition n°1 — je le dis toujours clairement aux familles lors du premier contact."
        ]
      }
    ],

    faq: [
      { q: "Mon fils avait 14 au collège et a 9 en seconde — que se passe-t-il ?", a: "C'est un cas très classique. La seconde demande une façon de travailler les maths différente du collège — plus de raisonnement, moins de mémorisation pure. Ce n'est pas une régression, c'est une adaptation à un niveau d'exigence supérieur. Ça se travaille, souvent rapidement." },
      { q: "Est-ce que les cours en seconde aident à choisir la spé maths ?", a: "Oui directement. Un suivi régulier en seconde permet d'évaluer honnêtement si l'élève a les bases pour réussir la spé maths en première — et de renforcer ces bases si nécessaire. Je donne toujours un avis honnête sur l'orientation en fin d'année." },
      { q: "Peut-on commencer les cours en seconde dès septembre ?", a: "C'est même l'idéal. Commencer dès septembre permet d'installer de bonnes habitudes de travail dès le début du lycée, avant que les lacunes ne s'accumulent. Un élève qui démarre bien sa seconde aborde la première avec bien plus de sérénité." }
    ]
  },

  {
    slug: "professeur-maths-perpignan",
    type: "niveau",
    seoTitle: "Professeur de mathématiques à Perpignan — trouver le bon prof | Excellence Catalane",
    seoDescription: "Professeur particulier de mathématiques à Perpignan (66) : prépa HEC, ESC major finance, 10+ ans terrain. Collège, lycée, prépa, adultes. 30 €/h, diagnostic offert.",
    h1: "Professeur de mathématiques à Perpignan — trouver le bon prof particulier",
    tagline: "Prépa HEC scientifique · Major ESC · 10+ ans d'enseignement à Perpignan — un professeur de maths qui connaît la matière et sait l'expliquer.",
    badges: ["Perpignan & 66", "Collège · Lycée · Prépa · Adultes", "Profil vérifié"],
    intro: "Trouver un bon professeur de mathématiques à Perpignan n'est pas difficile — en trouver un vraiment bon l'est davantage. Beaucoup d'étudiants proposent des cours particuliers de maths à Perpignan, et certains sont excellents. Mais entre un étudiant en licence qui donne des cours pour arrondir ses fins de mois et un professeur avec un parcours dans les grandes écoles et dix ans d'expérience au contact d'élèves de tous niveaux, la différence est réelle — surtout pour les lycéens de première ou terminale spé, les étudiants en prépa, et les adultes en reconversion.",

    sections: [
      {
        h2: "Ce qui distingue un bon professeur de maths d'un professeur ordinaire",
        paragraphs: [
          "La maîtrise de la matière est la condition nécessaire mais pas suffisante. Un bon professeur de maths doit savoir les maths — évidemment. Mais il doit aussi savoir identifier pourquoi un élève spécifique bloque sur un concept spécifique. Ces deux compétences sont très différentes. Un mathématicien brillant peut être un professeur frustrant s'il ne comprend pas pourquoi un élève ne voit pas une évidence que lui considère comme simple.",
          "La capacité à diagnostiquer les lacunes est la compétence la plus rare. Un bon professeur de maths à Perpignan ne commence pas la première séance par le dernier chapitre vu en cours. Il commence par identifier d'où vient le problème — et ce problème est souvent beaucoup plus en amont que le chapitre en cours. Un lycéen en terminale qui bloque sur les intégrales a parfois une lacune sur les fractions qui date de la 5ème.",
          "La patience et la capacité à expliquer la même chose de dix façons différentes. En maths, il n'y a pas une seule façon de présenter une notion. Pour certains élèves, l'approche géométrique (visualiser) fonctionne mieux. Pour d'autres, l'approche algébrique (manipuler des équations) est plus intuitive. Pour d'autres encore, les exemples concrets (appliquer immédiatement à un problème réel) sont nécessaires avant toute formalisation. Un bon professeur adapte son langage et son approche à l'élève — pas l'inverse."
        ]
      },
      {
        h2: "Mon profil : prépa HEC, ESC major de promo, 10+ ans d'enseignement",
        paragraphs: [
          "J'ai fait ma prépa au Lycée Emmanuel d'Alzon à Nîmes — une prépa HEC voie scientifique, deux ans intenses qui m'ont donné une maîtrise en profondeur des mathématiques supérieures (analyse, algèbre, probabilités, dénombrement). C'est ce parcours qui me permet aujourd'hui d'accompagner des élèves jusqu'au niveau prépa sans aucune limite dans mon propre niveau.",
          "À l'ESC Clermont-Ferrand, j'ai été major de promotion avec une double spécialisation finance et contrôle de gestion. Ce parcours en école de commerce m'a donné une double compétence : les maths pures (héritées de la prépa) et les maths appliquées à la gestion (comptabilité, analyse financière, statistiques). Deux compétences que je mobilise quotidiennement dans mes cours à Perpignan.",
          "Depuis plus de dix ans, j'enseigne les mathématiques à Perpignan et dans le 66 — d'abord dans des organismes de formation (Lexom, Avenir Ambition Narbonne, BGE Perpignan), puis en cours particuliers à domicile. J'ai accompagné des centaines d'élèves, de tous niveaux, avec des objectifs très variés : décrocher le brevet, réussir la spé maths en terminale, intégrer une prépa, passer un examen de comptabilité, ou simplement ne plus avoir peur des maths."
        ]
      },
      {
        h2: "Professeurs particuliers à Perpignan : les différentes options et leurs limites",
        paragraphs: [
          "Les plateformes de mise en relation (Superprof, Preply, Wyzant…) ont multiplié l'offre de professeurs de maths à Perpignan. On y trouve des profils très variés — des étudiants en licence ou master, des enseignants à la retraite, des professionnels qui donnent des cours en parallèle. Ces plateformes prélèvent une commission importante (20-35% du tarif) qui se retrouve soit dans le prix payé par les familles, soit dans une baisse de qualité.",
          "Les professeurs de l'Éducation nationale qui donnent des cours particuliers existent mais sont rares à Perpignan et ont souvent des disponibilités limitées. Leur point fort est la maîtrise du programme officiel. Leur point de faiblesse potentiel : ils n'ont pas toujours l'habitude du format individuel et diagnostique — ils restent parfois dans un mode « cours magistral » qui ne convient pas au soutien individualisé.",
          "Les étudiants qui donnent des cours de maths à Perpignan peuvent être excellents, surtout pour les niveaux collège et début lycée. Leurs limites apparaissent sur les niveaux avancés (terminale spé, prépa) et sur la capacité à diagnostiquer des lacunes profondes — un talent qui s'acquiert avec l'expérience.",
          "Le contact direct avec un professeur indépendant expérimenté comme moi permet d'éviter les frais de plateforme, d'avoir une continuité dans le suivi (le même professeur du début à la fin de l'année), et de bénéficier d'un diagnostic précis dès la première séance."
        ]
      },
      {
        h2: "Les niveaux que j'enseigne à Perpignan",
        paragraphs: [
          "Collège : de la 6ème à la 3ème, avec préparation au brevet des collèges. J'interviens fréquemment pour des élèves de 4ème et 3ème qui ont accumulé des lacunes depuis le primaire (les quatre opérations, les fractions, les pourcentages) et qui se retrouvent bloqués sur des exercices qui mobilisent ces fondamentaux.",
          "Lycée : toutes les classes de lycée général — seconde, première spé maths, terminale spé maths. J'interviens aussi pour des élèves en bac technologique (STMG, STI2D) qui ont des cours de maths adaptés mais qui nécessitent le même travail de diagnostic et de remédiation.",
          "Prépa : j'accompagne des élèves qui préparent leur entrée en prépa (lycéens de terminale visant une prépa HEC ou MP2I) et des étudiants en prépa qui ont besoin d'un appui ponctuel sur des chapitres spécifiques (algèbre linéaire, analyse, probabilités).",
          "Adultes et reconversion : remise à niveau mathématique pour des adultes qui reprennent des études (DCG, BTS, BUT), qui préparent des concours professionnels, ou qui ont besoin de maths pour un projet professionnel (statistiques, analyse de données, finance)."
        ]
      },
      {
        h2: "Comment se passe la première séance avec moi à Perpignan",
        paragraphs: [
          "La première séance est un diagnostic offert — 30 minutes environ. Je ne commence pas par vous demander où en est l'élève avec le programme. Je commence par faire travailler l'élève directement sur quelques exercices courts couvrant différents niveaux et différentes thématiques. En 30 minutes, j'ai une image précise des forces et des lacunes réelles.",
          "À l'issue du diagnostic, je vous présente ce que j'ai observé et ma proposition d'accompagnement : quels chapitres prioritaires, dans quel ordre, à quel rythme, avec quels objectifs. Vous êtes libre de décider si vous souhaitez continuer — sans engagement, sans frais si vous ne continuez pas.",
          "Si vous décidez de commencer, nous calons ensemble les premières séances sur les créneaux qui conviennent à l'élève. Je préfère des créneaux réguliers (même jour, même heure chaque semaine) — la régularité est la condition de la progression."
        ]
      },
      {
        h2: "Tarifs d'un professeur de maths particulier à Perpignan",
        paragraphs: [
          "30 €/h, premier diagnostic offert. Pas de frais d'inscription, pas de contrat, pas de package obligatoire. Un supplément de 5 € s'applique pour les déplacements au-delà de 15-20 minutes de Perpignan centre. Pour les élèves éloignés, la visioconférence est disponible au même tarif.",
          "Ce tarif est volontairement en dessous de celui pratiqué par certains professeurs particuliers à Perpignan (qui facturent 40-50 €/h) pour rester accessible à un maximum de familles. Il est aussi clairement au-dessus du tarif des étudiants qui donnent des cours (15-20 €/h) — ce qui reflète l'expérience, la qualification et la qualité du diagnostic que j'apporte."
        ]
      }
    ],

    faq: [
      { q: "Comment vérifier les qualifications d'un professeur de maths à Perpignan ?", a: "Demandez son parcours académique (école, diplômes), ses références (combien d'élèves, quels niveaux, quels résultats observés), et s'il est capable de faire un diagnostic lors de la première séance. Un professeur qui commence directement le chapitre en cours sans chercher à comprendre les lacunes de l'élève n'est pas en mode individualisé." },
      { q: "Est-ce que vous êtes disponible en été et pendant les vacances ?", a: "Oui. Les vacances scolaires sont souvent les meilleures périodes pour des révisions intensives — 3 séances par semaine pendant 3 semaines permettent de combler des lacunes importantes avant la rentrée. Je suis disponible pendant l'été et pendant toutes les vacances scolaires." },
      { q: "Peut-on faire une première séance avant de s'engager ?", a: "Oui — c'est même ce que je recommande. La première séance de diagnostic (30 min) est offerte. À l'issue, je vous présente mon diagnostic et ma proposition. Si ça vous convient, on continue. Sinon, vous n'avez rien à payer." }
    ]
  },

  {
    slug: "domicile-perpignan",
    type: "niveau",
    seoTitle: "Cours de maths à domicile à Perpignan — 30 €/h, tout le 66 | Excellence Catalane",
    seoDescription: "Cours particuliers de mathématiques à domicile à Perpignan et dans tout le 66. Prof disponible collège, lycée, prépa. 30 €/h, première séance offerte, sans engagement.",
    h1: "Cours de mathématiques à domicile à Perpignan",
    tagline: "Le 1-à-1 à domicile : la méthode la plus efficace pour progresser en maths — à Perpignan et dans tout le département des Pyrénées-Orientales.",
    badges: ["À domicile Perpignan & 66", "30 €/h sans engagement", "Tout le 66"],
    intro: "Les cours de mathématiques à domicile à Perpignan ont un avantage que les cours collectifs et les plateformes en ligne ne peuvent pas offrir : l'adaptation totale à l'élève, dans son environnement, à son rythme, sur ses vrais blocages. Le professeur se déplace, observe la façon de travailler de l'élève chez lui, et adapte sa méthode en temps réel. Ce format est particulièrement efficace pour les élèves qui n'arrivent pas à se concentrer dans un environnement collectif ou qui ont besoin d'un diagnostic précis de leurs lacunes.",

    sections: [
      {
        h2: "Pourquoi les cours de maths à domicile fonctionnent mieux pour beaucoup d'élèves",
        paragraphs: [
          "Le premier avantage est l'absence de pression sociale. Dans une salle de classe ou même dans un petit groupe, beaucoup d'élèves n'osent pas dire qu'ils n'ont pas compris — par peur du jugement de leurs camarades, ou parce qu'ils pensent être les seuls à ne pas comprendre. À domicile, en face-à-face avec leur professeur, cette pression disparaît. L'élève peut demander d'expliquer la même chose cinq fois sans que personne ne le regarde.",
          "Le deuxième avantage est l'adaptation totale. En cours collectif — même en petit groupe de 5-6 élèves — le professeur adapte son rythme à la moyenne du groupe. Certains élèves vont trop vite, d'autres trop lentement. À domicile, le rythme est exactement celui de l'élève — on avance dès qu'il comprend, on s'arrête dès qu'il bloque.",
          "Le troisième avantage est l'observation de la façon de travailler de l'élève. Quand je viens au domicile, je vois comment l'élève s'installe, comment il lit un énoncé, comment il organise son cahier, comment il gère la frustration d'un exercice difficile. Ces observations directes me permettent d'identifier des habitudes de travail contre-productives que l'élève n'est même pas conscient d'avoir.",
          "Enfin, le cadre du domicile supprime la logistique : pas de transport, pas de parking, pas de centre de cours où trouver sa salle. Le professeur vient à l'heure convenue, l'élève est dans son environnement habituel. Pour les familles avec plusieurs enfants ou des emplois du temps chargés, c'est un avantage pratique significatif."
        ]
      },
      {
        h2: "Comment j'organise les séances de maths à domicile à Perpignan",
        paragraphs: [
          "La première séance est toujours un diagnostic — je viens chez vous, j'observe l'élève travailler sur quelques exercices, et j'établis un bilan précis de ses lacunes et de ses points forts. Ce diagnostic offert dure environ 30 minutes et me permet de construire un plan de travail précis pour les séances suivantes.",
          "Les séances habituelles durent 1h à 2h selon le niveau et les besoins de l'élève. Pour les élèves de collège, 1h est souvent suffisant — la concentration se dégrade après. Pour les lycéens de terminale ou les étudiants, 1h30 à 2h permettent de couvrir plus de terrain et de faire travailler l'élève en autonomie pendant la dernière partie de la séance.",
          "Chaque séance suit une structure : révision courte du travail fait depuis la dernière séance, travail sur les points identifiés en priorité, application autonome par l'élève en fin de séance. Je donne toujours des exercices à faire entre les séances — peu mais ciblés, pour consolider ce qu'on vient de voir.",
          "Je viens avec mes propres exercices et fiches de cours — les élèves n'ont pas besoin de préparer quoi que ce soit pour la première séance. Avec le temps, je travaille sur les exercices du lycée de l'élève (manuels, annales, sujets de contrôle donnés par le professeur) pour que le travail soit directement utile pour les évaluations scolaires."
        ]
      },
      {
        h2: "Zone d'intervention à domicile pour les cours de maths dans le 66",
        paragraphs: [
          "J'interviens à domicile dans tout Perpignan — tous les quartiers, du centre-ville (Saint-Mathieu, La Réal, Moulin-à-Vent) aux quartiers résidentiels (Saint-Gaudérique, Mas Balande, Bas-Vernet, Haut-Vernet, Bas-St-Laurent) et aux zones pavillonnaires en périphérie.",
          "En dehors de Perpignan, j'interviens dans les communes du Grand Perpignan et du reste du 66 : Canet-en-Roussillon, Saint-Estève, Rivesaltes, Thuir, Elne, Argelès-sur-Mer, Le Boulou, Prades, et les communes alentours. Un supplément de 5 € s'applique pour les déplacements au-delà de 15-20 minutes de Perpignan centre.",
          "Pour les communes plus éloignées (Prades, vallée du Têt, côte au-delà d'Argelès, Narbonne et le nord du département), la visioconférence est souvent la solution la plus pratique — même qualité de suivi, sans le temps de trajet ni le supplément de déplacement."
        ]
      },
      {
        h2: "À domicile ou en visioconférence : comment choisir ?",
        paragraphs: [
          "Les cours à domicile ont un avantage que la visio ne peut pas reproduire : l'observation directe de la façon de travailler de l'élève. Quand je vois un élève à domicile, je vois comment il tient son stylo, comment il organise sa feuille de brouillon, comment il réagit quand il est bloqué. Ces observations directes enrichissent le diagnostic.",
          "La visioconférence a ses propres avantages : flexibilité des horaires (on peut caler une séance à 7h du matin ou à 21h sans problème de déplacement), accessibilité depuis n'importe quelle commune du 66 et de France, et efficacité pour les révisions orales ou la préparation au grand oral.",
          "En pratique, je recommande les cours à domicile pour les élèves de collège et les lycéens en début d'accompagnement (les premières séances de diagnostic sont mieux en présentiel), et la visioconférence pour les lycéens plus autonomes ou les adultes qui travaillent.",
          "Certains élèves alternent : les séances habituelles à domicile et les séances de révision intensives ou de préparation au grand oral en visio. Ce format hybride fonctionne très bien."
        ]
      },
      {
        h2: "Ce dont l'élève a besoin pour la première séance à domicile",
        paragraphs: [
          "Rien de particulier. Un stylo, une calculatrice (si l'élève en a une), et un espace de travail avec une table. Je viens avec mes propres fiches et exercices pour le diagnostic. Je n'ai pas besoin de connaître à l'avance les chapitres vus en cours — c'est précisément l'objet du diagnostic.",
          "Si l'élève a son dernier contrôle corrigé, c'est utile — mais pas obligatoire. Un contrôle corrigé me donne des informations sur les types d'erreurs que l'élève fait habituellement. Mais je fais mon propre diagnostic indépendamment des notes scolaires — parfois le contrôle n'est pas représentatif des lacunes réelles."
        ]
      },
      {
        h2: "Tarifs des cours de maths à domicile à Perpignan",
        paragraphs: [
          "30 €/h pour les cours à domicile dans Perpignan et les communes proches (jusqu'à 15-20 minutes de Perpignan centre). Un supplément de 5 €/séance s'applique pour les communes plus éloignées. Le tarif est identique en visioconférence (30 €/h, sans supplément de déplacement).",
          "Première séance de diagnostic offerte — 30 minutes à votre domicile. Sans engagement : si vous décidez de ne pas continuer après le diagnostic, vous ne payez rien. Pas de frais d'inscription, pas de contrat annuel, pas de package obligatoire. Une séance = 30 €, payable à la séance ou par lot de 4 séances."
        ]
      }
    ],

    faq: [
      { q: "Dans quels quartiers de Perpignan intervenez-vous à domicile ?", a: "Dans tous les quartiers de Perpignan — centre-ville, Saint-Gaudérique, Moulin-à-Vent, Bas-Vernet, Haut-Vernet, Saint-Martin, Mas Balande, Mas Drevet, Les Pins, et tous les quartiers résidentiels en périphérie. Je n'ai pas de quartier exclu à Perpignan." },
      { q: "Faut-il avoir une pièce dédiée pour les cours à domicile ?", a: "Non — une table de cuisine, une chambre, un bureau, même une salle à manger conviennent très bien. Ce qui compte : que l'espace soit calme (sans télévision en fond), que l'élève ait assez de place pour poser ses affaires et écrire, et qu'il y ait suffisamment de lumière." },
      { q: "Est-ce que vous venez aussi le soir ou le week-end ?", a: "Oui. J'interviens en soirée (à partir de 17h en semaine) et le week-end (samedi, et dimanche selon les disponibilités). Les créneaux soir-semaine et samedi matin sont les plus demandés — contactez-moi rapidement pour les réserver." },
      { q: "Peut-on commencer avec une séance par semaine et augmenter si nécessaire ?", a: "Absolument. La plupart des élèves commencent avec une séance par semaine et ajustent selon les résultats et les besoins. Avant les évaluations importantes (bac blanc, bac), il est courant de passer temporairement à deux séances par semaine." }
    ]
  },

  // ─── PAGES COMMUNES ────────────────────────────────────────────────────────

  {
    slug: "canet-en-roussillon",
    type: "commune",
    seoTitle: "Cours de maths à Canet-en-Roussillon — professeur particulier | Excellence Catalane",
    seoDescription: "Cours particuliers de mathématiques à Canet-en-Roussillon (66140) : collège, lycée, brevet, bac. Prof à domicile, 30 €/h, 15 min de Perpignan. Première séance offerte.",
    h1: "Cours de mathématiques à Canet-en-Roussillon",
    tagline: "Professeur particulier de maths à domicile à Canet-en-Roussillon — à 15 minutes de Perpignan, pour les élèves du 66.",
    badges: ["Canet-en-Roussillon (66140)", "Collège · Lycée · Prépa", "30 €/h"],
    intro: "Canet-en-Roussillon est une commune de plus de 14 000 habitants à l'est de Perpignan, à une quinzaine de minutes en voiture par la route du littoral. C'est l'une des communes du Grand Perpignan où j'interviens régulièrement pour des cours particuliers de mathématiques à domicile. Les élèves de Canet-en-Roussillon sont souvent scolarisés au Collège Jean Lurçat à Canet, puis dans les lycées de Perpignan pour le lycée général. Voici comment je travaille et ce que je propose aux familles de Canet-en-Roussillon.",

    sections: [
      {
        h2: "Cours de maths à domicile à Canet-en-Roussillon : zone couverte",
        paragraphs: [
          "J'interviens dans tout Canet-en-Roussillon — du centre-ville aux résidences du bord de mer, en passant par les quartiers résidentiels et les zones pavillonnaires. La commune est accessible depuis Perpignan par la D914 (route du littoral) ou par les voies intérieures — le trajet depuis le centre de Perpignan dure 15 à 20 minutes selon le trafic.",
          "Le supplément de déplacement pour Canet-en-Roussillon est de 5 €/séance, ce qui porte le tarif total à 35 €/h pour les cours à domicile à Canet. Ce supplément couvre le temps de trajet et les frais de déplacement. Pour les familles qui préfèrent éviter ce supplément, la visioconférence est disponible au tarif standard de 30 €/h.",
          "J'interviens à Canet-en-Roussillon généralement en fin d'après-midi (à partir de 17h) et le samedi matin — les créneaux les plus demandés par les familles de la commune. Si vous avez des préférences horaires particulières, contactez-moi directement pour voir ensemble ce qui est possible."
        ]
      },
      {
        h2: "Les établissements scolaires à Canet-en-Roussillon et les lycées fréquentés",
        paragraphs: [
          "Les élèves de Canet-en-Roussillon sont principalement scolarisés au Collège Jean Lurçat pour les niveaux 6ème à 3ème. C'est l'un des collèges les plus importants de la commune, avec un bon niveau général. Pour le lycée, les élèves de Canet rejoignent généralement les lycées de Perpignan : Lycée Arago, Lycée Maillol, Lycée Jean Lurçat (lycée), ou Lycée Picasso selon leur spécialité.",
          "Les problématiques que je rencontre fréquemment chez les élèves de Canet-en-Roussillon sont similaires à celles du reste du 66 : un niveau satisfaisant au collège mais un décrochage à l'entrée au lycée (passage du Collège Jean Lurçat aux lycées de Perpignan), des lacunes en algèbre de base qui bloquent ensuite les progrès au lycée, et une difficulté à maintenir le rythme de travail nécessaire pour la spécialité maths en première ou terminale.",
          "J'accompagne également des élèves de Canet qui préparent des formations post-bac : BTS à l'IUT de Perpignan, classes préparatoires dans les lycées de Perpignan, ou formations supérieures à Montpellier ou Toulouse nécessitant un niveau de maths solide."
        ]
      },
      {
        h2: "Tous les niveaux pris en charge à Canet-en-Roussillon",
        paragraphs: [
          "Au collège : du CM2 à la 3ème, avec préparation au brevet des collèges. J'interviens fréquemment pour des élèves de 4ème et 3ème de Canet qui ont des lacunes depuis le primaire ou le début du collège et qui ont besoin d'un rattrapage ciblé avant le brevet.",
          "Au lycée : seconde, première spé maths, terminale spé maths. Les élèves de terminale spé maths de Canet représentent une part importante de ma clientèle — la spé maths est exigeante et les enjeux du bac sont importants pour l'orientation post-bac.",
          "Pour les adultes résidant à Canet-en-Roussillon : remise à niveau mathématique pour reprendre des études, préparation à des concours professionnels, ou accompagnement dans des formations continues qui intègrent des modules de statistiques ou de mathématiques financières.",
          "Je prépare aussi les élèves de Canet au Grand oral du bac — que leur sujet soit mathématique ou non. La préparation au grand oral peut se faire à domicile à Canet ou en visioconférence selon les préférences."
        ]
      },
      {
        h2: "Ma méthode de cours particuliers à Canet-en-Roussillon",
        paragraphs: [
          "La première séance est toujours un diagnostic. Je viens à votre domicile à Canet-en-Roussillon, je travaille avec l'élève sur quelques exercices représentatifs, et j'établis en 30 minutes un bilan précis de ses lacunes et de ses points forts. Ce diagnostic est offert — sans engagement de votre côté.",
          "À partir du diagnostic, je construis un plan de travail précis : quels chapitres traiter en priorité, dans quel ordre, avec quels objectifs de progression. Je ne commence pas par le dernier chapitre vu en cours — je commence par les lacunes les plus bloquantes, même si elles datent de plusieurs années.",
          "Chaque séance suit une structure : révision courte des acquis de la séance précédente, travail sur les points prioritaires, application autonome par l'élève en fin de séance. Je donne toujours des exercices courts à faire entre les séances — pas des quantités écrasantes, mais suffisamment pour consolider ce qu'on vient de voir.",
          "La régularité est la condition n°1 du progrès. Une heure par semaine pendant six mois vaut infiniment mieux que dix heures intensives en une semaine avant le bac. Je l'explique clairement aux familles de Canet dès le premier contact — et je refuse de promettre des résultats magiques à partir d'un suivi irrégulier."
        ]
      },
      {
        h2: "Pourquoi choisir un professeur local plutôt qu'une plateforme en ligne",
        paragraphs: [
          "Les plateformes de cours en ligne se sont multipliées ces dernières années — et certaines proposent des cours de maths de qualité. Mais elles ont des limites que le cours à domicile d'un professeur local n'a pas. La principale : l'observation directe de la façon de travailler de l'élève. Quand je viens à domicile à Canet, je vois comment l'élève s'organise, comment il lit un énoncé, comment il gère la frustration. Ces informations sont essentielles pour un diagnostic précis.",
          "Un professeur local ancré dans le 66 connaît aussi les spécificités des établissements scolaires de la région — les programmes, les attentes des professeurs, les formats des contrôles. C'est une connaissance de terrain que les plateformes nationales n'ont pas.",
          "Enfin, la relation humaine directe — le fait de voir le même professeur chaque semaine, de le connaître, de lui faire confiance — est un facteur de progression que les recherches en pédagogie confirment systématiquement. Les élèves progressent mieux quand ils ont confiance en leur professeur particulier."
        ]
      },
      {
        h2: "Tarifs et contact pour les cours de maths à Canet-en-Roussillon",
        paragraphs: [
          "Tarif à domicile à Canet-en-Roussillon : 35 €/h (30 €/h + 5 € de supplément déplacement). Tarif en visioconférence : 30 €/h. Première séance de diagnostic offerte. Pas d'engagement, pas de frais d'inscription, pas de contrat.",
          "Pour prendre contact, appelez directement le 06 61 95 64 95 — je réponds personnellement et nous pouvons caler la première séance en quelques minutes. Vous pouvez aussi envoyer un e-mail à contact@excellence-catalane.fr en décrivant la situation de l'élève (classe, établissement, difficultés identifiées).",
          "Je suis disponible en semaine (17h-21h) et le week-end (samedi toute la journée, dimanche selon disponibilités). Pour les vacances scolaires, je propose des sessions intensives de révision — 2 à 3 séances par semaine pour les élèves qui veulent combler des lacunes importantes rapidement."
        ]
      }
    ],

    faq: [
      { q: "Quel est le délai pour obtenir une première séance à Canet-en-Roussillon ?", a: "Généralement 3 à 7 jours selon les disponibilités. Si c'est urgent (contrôle dans la semaine, bac blanc qui approche), appelez directement — j'essaie de trouver une solution rapide pour les situations urgentes." },
      { q: "Les cours peuvent-ils avoir lieu pendant les vacances scolaires à Canet ?", a: "Oui. Les vacances scolaires sont souvent les meilleures périodes pour des révisions intensives. Je propose des sessions de 2-3 heures sur plusieurs jours consécutifs pendant les vacances." },
      { q: "Mon enfant est au Collège Jean Lurçat — connaissez-vous ce collège ?", a: "Oui, j'ai accompagné plusieurs élèves du Collège Jean Lurçat de Canet. Je connais le programme et les attentes générales. Je m'adapte toujours au programme spécifique du collège de l'élève." }
    ]
  },

  {
    slug: "rivesaltes",
    type: "commune",
    seoTitle: "Cours de maths à Rivesaltes — professeur particulier à domicile | Excellence Catalane",
    seoDescription: "Cours particuliers de mathématiques à Rivesaltes (66600) : collège, lycée, brevet, bac. Prof à domicile, 30 €/h + déplacement, nord de Perpignan. Première séance offerte.",
    h1: "Cours de mathématiques à Rivesaltes",
    tagline: "Professeur particulier de maths à domicile à Rivesaltes — au nord du 66, à 15 minutes de Perpignan.",
    badges: ["Rivesaltes (66600)", "Collège · Lycée", "Prof à domicile"],
    intro: "Rivesaltes est une commune de près de 10 000 habitants au nord de Perpignan, dans la plaine du Roussillon. Elle se trouve à environ 15 minutes en voiture de Perpignan centre par l'A9. J'interviens à Rivesaltes pour des cours particuliers de mathématiques à domicile — les élèves de Rivesaltes sont principalement scolarisés au Collège de l'Agly pour le collège, puis rejoignent les lycées de Perpignan pour le lycée général. C'est une commune où la demande de soutien scolaire en maths est réelle, et où je suis souvent l'un des rares professeurs particuliers à intervenir directement à domicile.",

    sections: [
      {
        h2: "Cours de maths à domicile à Rivesaltes : accès et organisation",
        paragraphs: [
          "Rivesaltes est accessible depuis Perpignan par l'A9 direction Narbonne (sortie Rivesaltes) ou par les routes départementales (D6009). Le trajet depuis Perpignan centre dure 15 à 20 minutes. J'interviens dans tout Rivesaltes — centre-ville, quartiers résidentiels, zones pavillonnaires en périphérie.",
          "Le supplément de déplacement pour Rivesaltes est de 5 €/séance — le tarif total pour un cours à domicile est donc de 35 €/h. La visioconférence est disponible à 30 €/h pour les familles qui préfèrent ce format.",
          "Les créneaux les plus disponibles pour Rivesaltes : en soirée (17h30-20h30) en semaine, et le samedi matin ou après-midi. Je préfère les créneaux réguliers (même jour, même heure chaque semaine) — la régularité est essentielle pour la progression."
        ]
      },
      {
        h2: "Les élèves de Rivesaltes et leurs parcours scolaires",
        paragraphs: [
          "Les élèves de Rivesaltes fréquentent principalement le Collège de l'Agly pour les niveaux 6ème à 3ème. Pour le lycée, ils rejoignent généralement les lycées de Perpignan (Arago, Maillol, Lurçat, Picasso) ou parfois le lycée de Rivesaltes s'il propose les formations souhaitées.",
          "Le défi spécifique des élèves de Rivesaltes : le changement d'établissement entre le collège et le lycée implique souvent un changement de commune, de trajet, et d'environnement social. Ce changement peut déstabiliser même des élèves qui avaient de bonnes notes au collège. La transition collège-lycée est souvent le moment où les familles de Rivesaltes contactent un professeur particulier.",
          "J'accompagne des élèves de Rivesaltes de tous niveaux — du CM2 (préparation à l'entrée en 6ème) à la terminale (préparation au bac), en passant par la préparation au brevet en 3ème. Je prends en charge les élèves de BTS et d'études supérieures résidant à Rivesaltes qui ont besoin d'un appui en mathématiques."
        ]
      },
      {
        h2: "Tous les niveaux de maths couverts à Rivesaltes",
        paragraphs: [
          "Collège (6ème à 3ème) : remédiation sur les bases (fractions, proportionnalité, équations du premier degré, géométrie), préparation au brevet des collèges, travail sur la méthode de résolution des problèmes.",
          "Lycée (seconde, première, terminale) : la seconde est l'année critique — beaucoup d'élèves de Rivesaltes décrochent à l'entrée au lycée après avoir eu de bonnes notes au collège. Première spé maths et terminale spé maths sont des niveaux que j'accompagne régulièrement avec des résultats mesurables.",
          "BTS et formations supérieures : pour les étudiants de Rivesaltes qui suivent des formations à Perpignan ou en ligne intégrant des modules de mathématiques, statistiques ou mathématiques financières.",
          "Adultes en reconversion : pour les adultes de Rivesaltes qui reprennent des études ou préparent un concours professionnel intégrant des tests de raisonnement mathématique ou numérique."
        ]
      },
      {
        h2: "Ma méthode appliquée aux élèves de Rivesaltes",
        paragraphs: [
          "La première séance à Rivesaltes est toujours un diagnostic offert. Je viens chez vous, je travaille avec l'élève pendant 30 minutes sur des exercices ciblés, et j'établis un bilan précis de ses lacunes et de ses points forts. À l'issue du diagnostic, je vous présente mon plan de travail proposé — sans engagement de votre côté.",
          "Je construis un planning adapté aux disponibilités de l'élève et aux impératifs du calendrier scolaire — contrôles, brevet, bac. Les semaines de révision intensives (avant les grandes évaluations) peuvent inclure deux séances par semaine temporairement.",
          "Le travail entre les séances est aussi important que les séances elles-mêmes. Je donne toujours quelques exercices ciblés à faire seul — pour vérifier que l'élève peut reproduire ce qu'on a vu ensemble sans mon aide. C'est dans cet exercice d'autonomie que la vraie progression se construit."
        ]
      },
      {
        h2: "Résultats et témoignages d'élèves de Rivesaltes",
        paragraphs: [
          "Parmi les élèves de Rivesaltes que j'ai accompagnés ces dernières années, les profils sont variés. Des élèves en 3ème qui avaient 8-9 en maths et qui ont décroché le brevet avec 12-13. Des lycéens de première qui décrochaient en spé maths et qui ont stabilisé leur niveau pour passer en terminale. Des adultes en reconversion qui ont réussi leurs modules de maths pour des formations professionnelles.",
          "Je ne promets pas des miracles — je promets un diagnostic précis, un travail sérieux et régulier, et une progression mesurable pour les élèves qui s'investissent. Les résultats dépendent aussi du travail personnel de l'élève entre les séances — un aspect sur lequel j'insiste dès le début."
        ]
      },
      {
        h2: "Contact et tarifs pour les cours de maths à Rivesaltes",
        paragraphs: [
          "Tarif à domicile à Rivesaltes : 35 €/h (30 €/h + 5 € supplément déplacement). Tarif en visioconférence : 30 €/h. Première séance de diagnostic offerte — sans engagement.",
          "Pour contacter : 06 61 95 64 95 (appel direct, je réponds personnellement) ou contact@excellence-catalane.fr. Je peux généralement proposer une première séance dans la semaine qui suit le premier contact."
        ]
      }
    ],

    faq: [
      { q: "Y a-t-il d'autres professeurs particuliers de maths à Rivesaltes ?", a: "Peu de professeurs particuliers de maths interviennent directement à domicile à Rivesaltes — la plupart des élèves de Rivesaltes se déplacent à Perpignan pour leurs cours. Je suis l'un des rares à venir directement dans la commune." },
      { q: "Les cours peuvent-ils se faire en ligne depuis Rivesaltes ?", a: "Oui — la visioconférence fonctionne très bien pour les maths. On utilise un tableau blanc partagé en ligne. Pour les familles qui préfèrent éviter le supplément de déplacement, c'est une bonne option." },
      { q: "Intervenez-vous aussi dans les communes voisines de Rivesaltes ?", a: "Oui — j'interviens dans les communes voisines : Espira-de-l'Agly, Salses-le-Château, Vingrau, Cases-de-Pène et les communes alentours. Contactez-moi pour connaître le tarif précis selon votre localisation." }
    ]
  },

  {
    slug: "argeles-sur-mer",
    type: "commune",
    seoTitle: "Cours de maths à Argelès-sur-Mer — professeur particulier | Excellence Catalane",
    seoDescription: "Cours particuliers de mathématiques à Argelès-sur-Mer (66700) : collège, lycée, brevet, bac. Prof à domicile, 20 minutes de Perpignan. 30 €/h + déplacement.",
    h1: "Cours de mathématiques à Argelès-sur-Mer",
    tagline: "Professeur particulier de maths à domicile à Argelès-sur-Mer — sur la côte Vermeille, à 20 minutes de Perpignan.",
    badges: ["Argelès-sur-Mer (66700)", "Collège · Lycée · BTS", "Côte Vermeille"],
    intro: "Argelès-sur-Mer est une commune côtière de la côte Vermeille, à une vingtaine de minutes au sud de Perpignan. Station balnéaire en été, elle redevient une vraie commune de résidents à l'année (plus de 10 000 habitants) le reste du temps. Les élèves d'Argelès-sur-Mer sont scolarisés localement au Collège Le Racou et au Lycée Charles-de-Gaulle pour les niveaux lycée, avant de rejoindre pour certains les lycées de Perpignan pour des spécialités non disponibles localement. J'interviens régulièrement à Argelès pour des cours particuliers de mathématiques à domicile.",

    sections: [
      {
        h2: "Cours de maths à domicile à Argelès-sur-Mer",
        paragraphs: [
          "J'interviens dans tout Argelès-sur-Mer — le centre-ville, les quartiers résidentiels, les campings (pour les résidents permanents), et les zones pavillonnaires en périphérie. Le trajet depuis Perpignan dure environ 20-25 minutes par l'A9 direction Espagne (sortie Argelès-sur-Mer).",
          "Tarif à domicile à Argelès : 35 €/h (30 €/h + 5 € supplément déplacement). En visioconférence : 30 €/h. Première séance de diagnostic offerte.",
          "La spécificité d'Argelès en termes de planning : certains élèves ont des activités nautiques ou sportives qui occupent les après-midi. Je m'adapte aux créneaux disponibles — soirée en semaine, matinée ou soirée le week-end selon les disponibilités."
        ]
      },
      {
        h2: "Les établissements scolaires d'Argelès-sur-Mer",
        paragraphs: [
          "Le Collège Le Racou à Argelès-sur-Mer accueille les élèves de 6ème à 3ème de la commune et des environs. C'est un établissement de taille moyenne qui a la réputation d'un bon encadrement. Les élèves qui en sortent rejoignent principalement le Lycée Charles-de-Gaulle à Argelès pour les filières générales, ou les lycées professionnels de la région.",
          "Pour les élèves qui optent pour la spécialité mathématiques en première et terminale et souhaitent des enseignements spécifiques, certains rejoignent les lycées de Perpignan (Arago, Maillol). Ce changement de commune est souvent un défi supplémentaire que le soutien scolaire peut aider à gérer.",
          "J'accompagne aussi des élèves d'Argelès qui préparent des BTS à l'IUT de Perpignan ou dans les établissements de la région — notamment le BTS Tourisme, le BTS Commerce International, et le BTS Comptabilité-Gestion, qui intègrent tous des modules de mathématiques."
        ]
      },
      {
        h2: "Niveaux et matières couverts à Argelès-sur-Mer",
        paragraphs: [
          "Tous les niveaux scolaires : du CM2 à la terminale, avec préparation au brevet et au bac. Les élèves de seconde d'Argelès qui découvrent le lycée sont particulièrement nombreux à me contacter — la rupture de niveau entre le collège et le lycée est parfois difficile à gérer sans accompagnement.",
          "Mathématiques générales : algèbre, géométrie, analyse, trigonométrie, probabilités. Mathématiques appliquées pour les BTS et les formations professionnelles : statistiques descriptives, mathématiques financières (intérêts simples et composés, annuités), suites arithmétiques et géométriques appliquées à la finance.",
          "Préparation au Grand oral du bac — en présentiel à Argelès ou en visioconférence. La préparation au grand oral est particulièrement demandée par les élèves d'Argelès qui choisissent des sujets mathématiques ou à la croisée des mathématiques et de leur autre spécialité."
        ]
      },
      {
        h2: "Ma méthode à Argelès-sur-Mer",
        paragraphs: [
          "La première séance est un diagnostic offert — 30 minutes à votre domicile à Argelès. Je travaille avec l'élève sur des exercices ciblés pour identifier ses lacunes réelles (pas celles que le dernier contrôle laisse deviner, mais les vraies lacunes dans les bases). À partir de ce diagnostic, je construis un plan de travail précis.",
          "Je travaille la méthode autant que les connaissances. En maths, la différence entre 9 et 13 est souvent moins une différence de connaissance du cours qu'une différence dans la façon d'aborder les exercices — comment lire l'énoncé, comment identifier l'outil à utiliser, comment vérifier son résultat. Ces compétences s'enseignent.",
          "Chaque séance donne lieu à des exercices à faire seul avant la prochaine séance — pour consolider les acquis et tester l'autonomie. Un élève qui refait seul ce qu'on a vu ensemble retient deux fois mieux."
        ]
      },
      {
        h2: "Contact et modalités pour Argelès-sur-Mer",
        paragraphs: [
          "Pour les élèves d'Argelès-sur-Mer, appelez le 06 61 95 64 95 ou écrivez à contact@excellence-catalane.fr. Je peux proposer une première séance dans la semaine suivant le contact.",
          "Pour les familles qui résident à Argelès toute l'année mais préfèrent les cours en ligne : la visioconférence est très efficace pour les maths, avec un tableau blanc partagé en temps réel. Même qualité de suivi, sans le déplacement."
        ]
      },
      {
        h2: "Tarifs pour les cours de maths à Argelès-sur-Mer",
        paragraphs: [
          "À domicile : 35 €/h. En visioconférence : 30 €/h. Première séance de diagnostic offerte. Aucun engagement, aucun frais d'inscription. Paiement à la séance ou par lot de 4 séances prépayées (pas de remise, mais simplification administrative)."
        ]
      }
    ],

    faq: [
      { q: "Intervenez-vous aussi sur la côte Vermeille au-delà d'Argelès (Collioure, Port-Vendres, Banyuls) ?", a: "Pour Collioure et Port-Vendres, je peux intervenir avec un supplément de déplacement de 10 €. Pour Banyuls-sur-Mer et Cerbère, la visioconférence est plus pratique." },
      { q: "Les cours à Argelès sont-ils disponibles pendant l'été ?", a: "Oui — l'été est même une excellente période pour un rattrapage intensif avant la rentrée. Je propose des sessions de 2-3h sur plusieurs jours pendant les vacances pour les élèves qui veulent combler des lacunes importantes." }
    ]
  },

  {
    slug: "saint-esteve",
    type: "commune",
    seoTitle: "Cours de maths à Saint-Estève — professeur particulier à domicile | Excellence Catalane",
    seoDescription: "Cours particuliers de mathématiques à Saint-Estève (66240) : collège, lycée, brevet, bac. Prof à 10 min de Perpignan, 30 €/h. Première séance offerte.",
    h1: "Cours de mathématiques à Saint-Estève",
    tagline: "Professeur particulier de maths à domicile à Saint-Estève — à 10 minutes à l'ouest de Perpignan.",
    badges: ["Saint-Estève (66240)", "Collège · Lycée", "10 min de Perpignan"],
    intro: "Saint-Estève est l'une des communes les plus proches de Perpignan — à peine 10 minutes en voiture à l'ouest de la ville. Avec plus de 14 000 habitants, c'est l'une des communes résidentielles du Grand Perpignan où la demande de cours particuliers de maths est la plus forte. Les élèves de Saint-Estève fréquentent le Collège Torcatis et, pour le lycée, rejoignent les établissements de Perpignan ou le Lycée Lurçat selon leur parcours. J'interviens régulièrement à Saint-Estève pour des cours particuliers de mathématiques à domicile.",

    sections: [
      {
        h2: "Cours de maths à Saint-Estève : zone d'intervention",
        paragraphs: [
          "J'interviens dans tout Saint-Estève — le centre-bourg, les zones pavillonnaires (Les Garrigues, Mas Isidore, Les Pins-Justaret et les quartiers résidentiels) et les hameaux attachés à la commune. Le trajet depuis Perpignan est d'environ 10 minutes par la D900 direction Saint-Estève.",
          "Tarif à domicile à Saint-Estève : 35 €/h (30 €/h + 5 € supplément). En visioconférence : 30 €/h. Première séance de diagnostic offerte.",
          "Saint-Estève étant très proche de Perpignan, j'ai souvent des disponibilités horaires pour cette commune — les déplacements sont rapides et je peux intervenir en début de soirée (dès 17h) ou le samedi."
        ]
      },
      {
        h2: "Les établissements scolaires et le contexte de Saint-Estève",
        paragraphs: [
          "Les élèves de Saint-Estève sont principalement scolarisés au Collège Torcatis pour le collège, puis rejoignent les lycées de Perpignan — Arago, Maillol, Lurçat ou Picasso selon les filières choisies.",
          "Saint-Estève est une commune résidentielle avec un profil de familles souvent bi-actives — ce qui signifie que les créneaux de cours sont souvent après 17h en semaine et le samedi. Je m'adapte à ces contraintes horaires.",
          "Les problèmes que je rencontre le plus fréquemment chez les élèves de Saint-Estève : le décrochage en mathématiques lors du passage du Collège Torcatis aux lycées de Perpignan, et les lacunes dans les bases algébriques (fractions, équations) qui remontent souvent au début du collège."
        ]
      },
      {
        h2: "Niveaux et programme à Saint-Estève",
        paragraphs: [
          "Du CM2 à la terminale, j'accompagne les élèves de Saint-Estève sur l'ensemble du programme des mathématiques. Les niveaux les plus demandés : 3ème (préparation au brevet), seconde (transition collège-lycée), et terminale spé maths (bac).",
          "Pour les lycéens de Saint-Estève qui préparent le grand oral du bac — en particulier ceux dont le sujet croise les mathématiques et la physique ou les mathématiques et l'économie — je propose une préparation complète incluant choix du sujet, structuration de la présentation et simulation de jury.",
          "Pour les adultes résidant à Saint-Estève : remise à niveau pour des formations professionnelles, préparation à des concours intégrant des mathématiques, ou accompagnement pour des modules de statistiques dans des formations continues."
        ]
      },
      {
        h2: "Ma méthode et les résultats observés à Saint-Estève",
        paragraphs: [
          "Diagnostic précis lors de la première séance offerte, plan de travail structuré, suivi régulier hebdomadaire avec exercices entre les séances. La progression des élèves de Saint-Estève que j'accompagne est similaire à ce que j'observe partout dans le 66 : 2 à 4 points gagnés en spé maths après un semestre de suivi sérieux, passage du brevet avec une note satisfaisante après 2-3 mois de préparation.",
          "La clé est toujours la même : régularité, honnêteté dans le diagnostic, et travail sur les vraies lacunes plutôt que sur le dernier chapitre vu en cours."
        ]
      },
      {
        h2: "Contact pour les cours de maths à Saint-Estève",
        paragraphs: [
          "Appelez le 06 61 95 64 95 ou écrivez à contact@excellence-catalane.fr. Je réponds personnellement et peux proposer une première séance dans la semaine. Pour Saint-Estève, mes créneaux les plus disponibles sont les mardis, mercredis et jeudis soir, et le samedi."
        ]
      }
    ],

    faq: [
      { q: "Intervenez-vous aussi dans les communes autour de Saint-Estève (Canohès, Toulouges, Villeneuve-de-la-Raho) ?", a: "Oui — j'interviens dans tout le bassin de Perpignan ouest : Canohès, Toulouges, Villeneuve-de-la-Raho, Bompas, Saleilles, Cabestany. Contactez-moi pour connaître le supplément de déplacement selon votre localisation." },
      { q: "Mon enfant est au Collège Torcatis — pouvez-vous adapter votre travail à ce collège ?", a: "Oui. Je connais le collège et son niveau général. Je m'adapte toujours au programme spécifique et aux attentes du collège de l'élève — en travaillant sur ses cahiers et ses fiches de cours." }
    ]
  },

  {
    slug: "prades",
    type: "commune",
    seoTitle: "Cours de maths à Prades — professeur particulier dans les Pyrénées | Excellence Catalane",
    seoDescription: "Cours particuliers de mathématiques à Prades (66500) : collège Lycée Renouvier, brevet, bac. Prof disponible en visio ou à domicile, 45 min de Perpignan. Diagnostic offert.",
    h1: "Cours de mathématiques à Prades",
    tagline: "Professeur particulier de maths à Prades et dans les Pyrénées-Orientales — à 45 minutes de Perpignan, disponible en visio ou à domicile.",
    badges: ["Prades (66500)", "Collège Renouvier · Lycée", "Visio disponible"],
    intro: "Prades est le chef-lieu du canton des Pyrénées catalanes, à 45 minutes à l'ouest de Perpignan par la N116 en direction d'Andorre. Avec environ 6 000 habitants, c'est la principale commune de la vallée du Conflent. Les élèves de Prades sont scolarisés au Collège Xavier Mallet (collège) et au Lycée Charles Renouvier (lycée général et technologique) — des établissements de montagne avec des effectifs plus réduits que les lycées de Perpignan, mais des élèves qui ont les mêmes besoins en soutien scolaire de maths.",

    sections: [
      {
        h2: "Cours de maths à Prades : visio ou domicile ?",
        paragraphs: [
          "Pour les élèves de Prades, j'interviens principalement en visioconférence — le trajet Perpignan-Prades dure 45 minutes et les déplacements à domicile représentent un coût de transport significatif (supplément de 10 €/séance environ). La visioconférence est une alternative pleinement efficace pour les maths — j'utilise un tableau blanc partagé en ligne que l'élève et moi utilisons exactement comme un tableau physique.",
          "Pour les familles qui préfèrent absolument le présentiel, je peux intervenir à domicile à Prades selon mes disponibilités — contactez-moi pour discuter des modalités. Je viens généralement à Prades lors de déplacements groupés (plusieurs élèves dans la même journée).",
          "Tarif en visioconférence : 30 €/h. Tarif à domicile à Prades : 40 €/h (30 €/h + 10 € supplément déplacement montagne). Première séance de diagnostic offerte dans les deux formats."
        ]
      },
      {
        h2: "Le Collège Xavier Mallet et le Lycée Charles Renouvier à Prades",
        paragraphs: [
          "Le Lycée Charles Renouvier de Prades propose des filières générales et technologiques. Les élèves qui y choisissent la spécialité mathématiques ont les mêmes exigences de programme que leurs camarades des lycées de Perpignan — mais ils bénéficient parfois d'un encadrement plus personnalisé du fait des effectifs réduits.",
          "Les lycéens de Prades qui visent une prépa ou une école d'ingénieur doivent néanmoins se mesurer au même bac que les élèves des grandes villes. La distance avec les centres de préparation aux concours de Perpignan ou de Montpellier rend le soutien en ligne particulièrement pertinent pour eux.",
          "J'ai accompagné plusieurs élèves du Lycée Renouvier en visioconférence — notamment pour la spécialité maths en première et terminale, et pour la préparation au grand oral. La visio fonctionne très bien pour ces niveaux."
        ]
      },
      {
        h2: "Les spécificités du soutien en maths à Prades",
        paragraphs: [
          "La montagne crée des contraintes pratiques que la ville n'a pas : les transports en commun sont moins fréquents, les élèves peuvent habiter dans des hameaux éloignés du centre de Prades (Molitg-les-Bains, Ria-Sirach, Taurinya, Villefranche-de-Conflent…). La visioconférence est souvent la solution la plus pragmatique.",
          "En revanche, les élèves de Prades que j'ai rencontrés ont souvent une capacité de concentration et d'autonomie supérieure à la moyenne — ce qui est un avantage réel dans le travail mathématique. La culture du travail personnel semble mieux ancrée dans les établissements de Prades que dans certains lycées urbains.",
          "Les niveaux les plus demandés à Prades : 3ème (préparation au brevet), première et terminale spé maths (préparation au bac), et parfois des adultes de la vallée du Conflent qui suivent des formations à distance nécessitant des bases en maths."
        ]
      },
      {
        h2: "Méthode et suivi pour les élèves de Prades",
        paragraphs: [
          "En visioconférence, la méthode est identique à celle que j'applique en présentiel. La première séance est un diagnostic offert — l'élève travaille en temps réel sur des exercices partagés à l'écran, je l'observe et j'identifie ses lacunes. À l'issue, je présente mon plan de travail.",
          "Le suivi entre les séances est peut-être encore plus important en visio qu'en présentiel — je donne toujours des exercices à faire seul, et l'élève peut m'envoyer des photos de ses travaux entre les séances pour que je vérifie avant la prochaine séance.",
          "Pour les élèves de Prades qui ont des créneaux difficiles (transports scolaires, activités sportives, contraintes de la vie en montagne), je propose des séances en fin de soirée ou le samedi — la visio permet une flexibilité horaire que le déplacement physique n'autorise pas."
        ]
      },
      {
        h2: "Contact pour les cours de maths à Prades et dans le Conflent",
        paragraphs: [
          "Appelez le 06 61 95 64 95 ou écrivez à contact@excellence-catalane.fr. Pour Prades et les communes du Conflent, je recommande la visioconférence — et nous pouvons faire le diagnostic initial par vidéo.",
          "Je couvre également les communes du Conflent : Villefranche-de-Conflent, Vernet-les-Bains, Olette, Thuès-Entre-Valls, et les villages de la vallée. Contactez-moi pour confirmer les modalités selon votre localisation."
        ]
      }
    ],

    faq: [
      { q: "La visioconférence est-elle vraiment aussi efficace que le présentiel pour les maths ?", a: "Pour les lycéens et les adultes qui ont une autonomie suffisante pour s'installer devant leur ordinateur, oui — la visio est pleinement efficace. On utilise un tableau blanc partagé, l'élève écrit, je vois tout en temps réel. La seule vraie limite : pour les très jeunes élèves (CM2-6ème) qui ont besoin de plus de guidage physique, le présentiel reste préférable." },
      { q: "Puis-je avoir une première séance de diagnostic en visio ?", a: "Oui — c'est même ce que je propose pour les élèves de Prades. Le diagnostic en visio fonctionne très bien : l'élève partage son écran ou utilise une feuille de papier devant la caméra, et je peux l'observer travailler." }
    ]
  },

  {
    slug: "le-boulou",
    type: "commune",
    seoTitle: "Cours de maths au Boulou — professeur particulier à domicile | Excellence Catalane",
    seoDescription: "Cours particuliers de mathématiques au Boulou (66160) : collège, lycée, brevet, bac. Prof à domicile, 25 min au sud de Perpignan. 30 €/h + déplacement.",
    h1: "Cours de mathématiques au Boulou",
    tagline: "Professeur particulier de maths à domicile au Boulou — entre Perpignan et la frontière espagnole, dans le sud du 66.",
    badges: ["Le Boulou (66160)", "Collège · Lycée", "25 min de Perpignan"],
    intro: "Le Boulou est une commune de plus de 5 000 habitants à 25 kilomètres au sud de Perpignan, à la sortie de l'autoroute A9 direction Espagne. C'est une commune de transit mais aussi une vraie ville avec ses propres établissements scolaires. Les élèves du Boulou sont scolarisés au Collège du Boulou, puis rejoignent généralement les lycées de Perpignan pour le lycée général. J'interviens au Boulou pour des cours particuliers de mathématiques à domicile.",

    sections: [
      {
        h2: "Cours de maths à domicile au Boulou",
        paragraphs: [
          "J'interviens dans tout Le Boulou — le centre-ville, les quartiers résidentiels, et les zones pavillonnaires autour de la commune. L'accès depuis Perpignan se fait par l'A9 (sortie Le Boulou) ou par la N9 — 25 minutes environ selon le trafic.",
          "Tarif à domicile au Boulou : 35 €/h (30 €/h + 5 € supplément). En visioconférence : 30 €/h. Première séance offerte.",
          "Je couvre également les communes autour du Boulou : Le Perthus, Les Cluses, Pont-de-Reynès, Maureillas-las-Illas, Saint-Jean-Pla-de-Corts. Contactez-moi pour le tarif précis selon la localisation."
        ]
      },
      {
        h2: "Les élèves du Boulou : profils et parcours scolaires",
        paragraphs: [
          "Le Boulou est une commune de la Vallespir, avec une économie locale liée au commerce frontalier et au passage touristique. Les familles du Boulou ont souvent des profils très variés — des résidents de longue date, des familles qui ont choisi de s'installer au sud du 66 pour des raisons pratiques ou immobilières.",
          "Les lycéens du Boulou qui visent le bac général rejoignent les lycées de Perpignan — un trajet quotidien de 25-30 minutes en transport en commun ou en covoiturage. Ce trajet peut parfois peser sur la motivation et la gestion du temps de travail à la maison. Le soutien scolaire à domicile au Boulou leur évite ce déplacement supplémentaire.",
          "Je prends en charge les élèves du Boulou de tous niveaux — du Collège du Boulou jusqu'au lycée et aux formations post-bac. La demande principale concerne la 3ème (brevet) et le lycée général (spé maths)."
        ]
      },
      {
        h2: "Programme, méthode et tarifs",
        paragraphs: [
          "La méthode est identique à celle que j'applique partout dans le 66 : diagnostic précis lors de la première séance offerte, plan de travail structuré, suivi régulier hebdomadaire. Les résultats observés au Boulou sont comparables à ceux de l'ensemble du département — 2 à 4 points gagnés en spé maths après un semestre de suivi sérieux.",
          "Pour les familles du Boulou qui préfèrent la visioconférence (pour éviter le supplément de déplacement ou pour plus de flexibilité horaire), c'est une option pleinement disponible et efficace.",
          "Je propose aussi des sessions intensives pendant les vacances scolaires — 2 à 3 séances par semaine sur quelques jours pour les rattrapages importants avant les examens."
        ]
      }
    ],

    faq: [
      { q: "Intervenez-vous aussi à Le Perthus ou aux Cluses ?", a: "Oui — avec un supplément de déplacement légèrement supérieur. Contactez-moi pour convenir des modalités." },
      { q: "Mon enfant est transfrontalier (école en Espagne) — pouvez-vous l'aider pour les maths espagnoles ?", a: "Je peux aider sur les bases mathématiques communes (algèbre, géométrie, analyse) qui sont largement similaires des deux côtés de la frontière. Pour les épreuves spécifiques du système scolaire espagnol, je vous recommande de consulter un professeur bilingue." }
    ]
  },

  {
    slug: "narbonne",
    type: "commune",
    seoTitle: "Cours de maths à Narbonne — professeur particulier en visio | Excellence Catalane",
    seoDescription: "Cours particuliers de mathématiques à Narbonne (11100) : collège, lycée, brevet, bac. Prof disponible en visioconférence depuis Perpignan. 30 €/h, diagnostic offert.",
    h1: "Cours de mathématiques à Narbonne",
    tagline: "Professeur particulier de maths à Narbonne en visioconférence — depuis Perpignan, pour les élèves de l'Aude et du Languedoc.",
    badges: ["Narbonne (11100)", "100% visioconférence", "Tous niveaux"],
    intro: "Narbonne est une ville de plus de 55 000 habitants dans l'Aude (département 11), à 70 kilomètres au nord de Perpignan par l'A9. C'est une des villes de taille moyenne du Languedoc-Roussillon, avec plusieurs lycées (Lycée Diderot, Lycée Lacroix, Lycée Anatole France, Lycée Irène Joliot-Curie) et une offre de formations post-bac locale. J'accompagne des élèves de Narbonne en cours particuliers de mathématiques via la visioconférence — même qualité de suivi qu'en présentiel, depuis n'importe où en France.",

    sections: [
      {
        h2: "Cours de maths en visio pour les élèves de Narbonne",
        paragraphs: [
          "La distance entre Perpignan et Narbonne (70 km, environ 45 minutes) rend le déplacement à domicile peu pratique pour les cours hebdomadaires. La visioconférence est la solution idéale pour les élèves de Narbonne : même niveau de suivi individualisé, mêmes exercices, même méthode — via un tableau blanc partagé en ligne.",
          "Tarif en visioconférence : 30 €/h, sans supplément. Première séance de diagnostic offerte — je peux faire le diagnostic initial en visio, c'est aussi efficace qu'en présentiel pour évaluer les lacunes et les points forts d'un élève.",
          "Les élèves de Narbonne ont accès à la même qualité d'accompagnement que les élèves de Perpignan — la seule différence est le format de la séance. Pour les mathématiques, la visio est pleinement efficace : on travaille sur des exercices partagés à l'écran, l'élève écrit sur sa feuille ou son tablette, je vois tout en temps réel."
        ]
      },
      {
        h2: "Les lycées de Narbonne et les niveaux accompagnés",
        paragraphs: [
          "Narbonne dispose de plusieurs lycées généraux et technologiques. Le Lycée Diderot et le Lycée Lacroix proposent des filières générales — les élèves qui y choisissent la spécialité mathématiques ont les mêmes exigences de programme que partout en France.",
          "J'accompagne les élèves des lycées narbonnais sur tous les niveaux de la spécialité maths : seconde (transition collège-lycée), première spé maths (programme nouveau, suites, dérivées, trigonométrie étendue), et terminale spé maths (intégrales, suites avancées, probabilités, géométrie dans l'espace).",
          "Pour les élèves de collège à Narbonne — Collège des Nouvelles-Récoltes, Collège Jean-Moulin, ou les collèges de Narbonne et ses environs — le cours en visio est aussi possible, à condition que l'élève ait suffisamment d'autonomie pour s'installer seul devant son ordinateur (en général à partir de la 5ème-4ème)."
        ]
      },
      {
        h2: "Pourquoi choisir un professeur particulier de Perpignan pour Narbonne",
        paragraphs: [
          "La région Occitanie — dont Narbonne fait partie — est une région où la demande de soutien scolaire en maths est forte et l'offre en professeurs particuliers qualifiés est limitée. Beaucoup de professeurs particuliers sont des étudiants en université — compétents pour les niveaux collège et début lycée, mais parfois moins à l'aise sur les niveaux avancés (terminale spé, prépa).",
          "Mon profil — prépa HEC scientifique, ESC major finance, 10+ ans d'expérience — me permet d'accompagner les élèves de Narbonne jusqu'au niveau le plus élevé du lycée et au-delà (prépa, BTS, études supérieures). La visio supprime la contrainte géographique et donne accès à un niveau d'expertise que peu de professeurs locaux peuvent offrir.",
          "Pour les élèves de Narbonne qui visent une prépa en maths (MPSI, PCSI, PTSI, BCPST) ou une école d'ingénieur, le suivi en spé maths terminale est crucial. Je propose une préparation ciblée pour ces objectifs — pas seulement pour réussir le bac, mais pour acquérir les réflexes de raisonnement que la prépa exigera."
        ]
      },
      {
        h2: "Comment fonctionne un cours de maths en visio depuis Narbonne",
        paragraphs: [
          "La séance en visioconférence se fait via un outil simple (Zoom, Google Meet ou Teams — selon la préférence de la famille) complété par un tableau blanc partagé en ligne. L'élève n'a pas besoin d'équipement spécial — un ordinateur, une tablette ou même un smartphone avec une bonne connexion internet suffit.",
          "Pendant la séance, l'élève travaille sur sa feuille de papier (qu'il montre à la caméra) ou sur un tableau blanc partagé. Je vois ce qu'il écrit, je corrige en temps réel, je peux écrire des explications de mon côté que l'élève voit immédiatement. Le format est fluide et naturel après 5 minutes de prise en main.",
          "Je donne toujours des exercices à faire seul entre les séances. L'élève peut m'envoyer une photo de ses travaux par e-mail ou WhatsApp — je les regarde avant la séance suivante et j'adapte le travail en fonction."
        ]
      },
      {
        h2: "Contact et modalités pour Narbonne",
        paragraphs: [
          "Appelez le 06 61 95 64 95 ou écrivez à contact@excellence-catalane.fr. Pour Narbonne, la première séance de diagnostic en visioconférence est offerte — 30 minutes pour évaluer les lacunes et les points forts de l'élève, puis présentation du plan de travail proposé.",
          "Je couvre également les communes de l'agglomération narbonnaise : Coursan, Vinassan, Cuxac-d'Aude, Armissan, Gruissan. La visioconférence permet d'intervenir depuis n'importe quelle commune de la région."
        ]
      }
    ],

    faq: [
      { q: "Les cours en visio depuis Narbonne coûtent-ils plus cher à cause de la distance ?", a: "Non — le tarif de la visioconférence est fixe à 30 €/h quelle que soit la distance. Pas de supplément de déplacement puisqu'il n'y a pas de déplacement physique." },
      { q: "Pouvez-vous accompagner un élève de Narbonne en prépa math sup ?", a: "Oui — c'est même l'un des cas où mon profil (prépa HEC scientifique) est le plus utile. L'analyse, l'algèbre linéaire, les probabilités en prépa demandent un niveau d'accompagnement que peu de professeurs particuliers peuvent assurer. Contactez-moi pour en discuter." }
    ]
  }
];

export const MATHS_LOCAL_BY_SLUG: Record<string, MathsLocalPage> = Object.fromEntries(
  MATHS_LOCAL_PAGES.map((p) => [p.slug, p])
);
