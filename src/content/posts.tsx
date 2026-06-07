import { ReactNode } from "react";

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  category: "Mathématiques" | "Comptabilité" | "Méthodologie" | "Reconversion" | "Finance" | "Prépa" | "Accompagnement" | "Études";
  readingMinutes: number;
  cover: string;
  intro: string;
  body: ReactNode;
  faq: { q: string; a: string }[];
}

// --- Article body components -------------------------------------------------

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-foreground mt-12 mb-4">{children}</h2>
);
const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="font-serif text-xl font-semibold text-foreground mt-8 mb-3">{children}</h3>
);
const P = ({ children }: { children: ReactNode }) => (
  <p className="text-foreground/90 leading-relaxed mb-4">{children}</p>
);
const UL = ({ children }: { children: ReactNode }) => (
  <ul className="space-y-2 mb-5 list-disc pl-6 text-foreground/90">{children}</ul>
);
const LI = ({ children }: { children: ReactNode }) => <li className="leading-relaxed">{children}</li>;
const Q = ({ children }: { children: ReactNode }) => (
  <blockquote className="border-l-4 border-primary bg-muted/40 pl-5 py-3 my-6 italic text-foreground/90">{children}</blockquote>
);

// --- Posts -------------------------------------------------------------------

export const POSTS: Post[] = [
  {
    slug: "preparer-bac-maths-perpignan",
    title: "Comment bien préparer le bac de maths à Perpignan : la méthode d'un prof local",
    description:
      "Préparer le bac de spé maths à Perpignan : méthode, rétroplanning, grand oral, pièges classiques. Le guide concret d'un prof particulier du 66.",
    date: "2026-03-12",
    category: "Mathématiques",
    readingMinutes: 8,
    cover: "/images/generated-maths-tableau.png",
    intro:
      "Chaque année, les terminales spé maths d'Arago, de François Arago, d'Aristide Maillol ou de Pablo Picasso arrivent en mars avec la même crainte : trop de chapitres, pas assez de temps. Voici la méthode que j'applique avec mes élèves à Perpignan pour transformer ce sprint final en parcours maîtrisé.",
    body: (
      <>
        <P>Le bac de spécialité mathématiques pèse 16 % de la note finale du baccalauréat — un coefficient lourd qui justifie de s'y prendre tôt et bien. À Perpignan, dans les lycées du centre comme dans ceux de l'agglomération (Saint-Estève, Cabestany, Canet, Toulouges), les programmes sont identiques mais la pression peut être très différente d'une classe à l'autre. La bonne nouvelle, c'est qu'il existe une méthode reproductible pour aborder cette épreuve sereinement.</P>

        <H2>1. Comprendre ce qui est vraiment évalué</H2>
        <P>L'épreuve de spécialité mathématiques dure 4 heures. Elle comporte deux à quatre exercices indépendants couvrant les grands chapitres du programme : suites, limites, fonctions (dérivation, intégration, exponentielle, logarithme), géométrie dans l'espace, probabilités (lois discrètes et continues, loi binomiale), et — selon les sujets — une question de raisonnement logique ou un algorithme à compléter.</P>
        <P>Le jury n'évalue pas seulement les résultats : il évalue la <strong>rédaction</strong>. Une démonstration juste mais mal rédigée perd des points. Un raisonnement faux mais cohérent et bien présenté en gagne. Cette dimension est souvent sous-estimée par les élèves qui se concentrent uniquement sur la résolution.</P>

        <H2>2. Faire un diagnostic honnête en début d'année</H2>
        <P>La première séance que je propose à mes élèves de terminale en septembre ou octobre n'est jamais un cours. C'est un diagnostic. On reprend ensemble un sujet de bac récent — pas pour le faire en entier, mais pour repérer ce qui bloque vraiment. Souvent, ce n'est pas le dernier chapitre vu en classe, mais une notion plus ancienne : une dérivée mal maîtrisée, une étude de signe approximative, une difficulté à manipuler les inégalités.</P>
        <P>Cette étape évite l'erreur classique du bachotage en avril : revoir tout, donc rien vraiment. Au lieu de ça, on construit une carte précise des lacunes à combler, par ordre de priorité.</P>

        <H2>3. Un rétroplanning réaliste, pas idéaliste</H2>
        <P>Voici un découpage que j'applique avec mes élèves perpignanais :</P>
        <UL>
          <LI><strong>Septembre à décembre</strong> — Suivi du cours en cours, consolidation des bases (dérivation, suites). Une heure de cours particulier par semaine suffit dans 80 % des cas.</LI>
          <LI><strong>Janvier à mars</strong> — Approfondissement des chapitres plus techniques : intégrales, géométrie dans l'espace, lois de probabilité. Travail en parallèle sur le grand oral.</LI>
          <LI><strong>Avril à mai</strong> — Annales en conditions réelles, une par semaine, corrigées en direct la semaine suivante. C'est là que les progrès sont les plus visibles.</LI>
          <LI><strong>Deux semaines avant l'épreuve</strong> — Plus de chapitre nouveau. On consolide, on relit les fiches, on travaille la gestion du temps et le stress.</LI>
        </UL>

        <H2>4. Les pièges classiques au lycée à Perpignan</H2>
        <P>Quelques erreurs que je vois revenir chaque année chez les terminales du 66 :</P>
        <UL>
          <LI><strong>Négliger les suites</strong> — premier chapitre de l'année, souvent traité vite. Or il pèse souvent un exercice entier au bac.</LI>
          <LI><strong>Confondre dérivée et primitive</strong> — l'inversion mentale doit être automatique en mai. Si elle hésite encore en mars, il est temps de s'y mettre.</LI>
          <LI><strong>Oublier les hypothèses</strong> — un théorème invoqué sans rappel des hypothèses perd des points en commentaire de copie.</LI>
          <LI><strong>Sauter l'introduction des exercices</strong> — une phrase d'introduction qui pose le contexte aide le correcteur et rapporte des points faciles.</LI>
          <LI><strong>Ne pas relire</strong> — le sujet fait 4 heures, et les 20 dernières minutes valent souvent autant que les premières.</LI>
        </UL>

        <H2>5. Le grand oral : ne pas le négliger</H2>
        <P>Le grand oral de spé maths se prépare beaucoup trop tard chez la majorité des élèves. Pourtant, c'est une épreuve où l'on peut faire la différence — à condition de s'y mettre dès février.</P>
        <P>Avec mes élèves, on travaille trois axes : <strong>le choix d'une question</strong> qui soit à la fois personnelle, bien circonscrite et liée au programme ; <strong>la structure de la présentation</strong> de cinq minutes (introduction qui accroche, plan en deux ou trois temps, conclusion ouverte) ; et <strong>la gestion des questions du jury</strong>, qui demande des oraux blancs réguliers.</P>

        <H2>6. Le piège du "j'attends de voir mes notes du bac blanc"</H2>
        <P>Le bac blanc tombe en général en février ou mars à Perpignan. Beaucoup de parents attendent ce résultat pour décider d'un soutien. C'est une erreur : à ce stade, il reste deux mois et demi pour des progrès qui auraient pu prendre cinq mois sereinement. Mieux vaut anticiper en novembre quand les difficultés se signalent par les premières notes en dessous de 10.</P>

        <Q>"En janvier, mon fils était à 7 de moyenne en spé maths. Avec une heure de cours particuliers par semaine et un travail régulier, il a fini l'année à 13. Le déclic n'a pas été magique : il a juste enfin compris ce qu'on lui demandait de faire." — Maman d'un élève au lycée François Arago</Q>

        <H2>Conclusion : prendre les choses en main maintenant</H2>
        <P>Un bac de maths à Perpignan se prépare comme partout ailleurs : avec méthode, régularité et un peu d'humilité face aux difficultés. La différence, quand on a un prof local, c'est qu'on connaît les exigences des professeurs des lycées du coin, les sujets qui tombent souvent, les pièges classiques.</P>
        <P>Si vous souhaitez en discuter, le plus simple reste l'appel téléphonique — la première rencontre de 30 minutes est offerte et permet de poser un diagnostic clair.</P>
      </>
    ),
    faq: [
      { q: "Quand commencer la préparation au bac de spé maths ?", a: "Idéalement en septembre, au plus tard en novembre dès les premières difficultés. Plus on attend, plus la reprise demande de séances." },
      { q: "Combien d'heures par semaine ?", a: "Une heure de cours particulier hebdomadaire suffit dans la grande majorité des cas, à condition d'être accompagnée d'un travail personnel régulier entre les séances." },
      { q: "Faut-il intensifier juste avant l'épreuve ?", a: "Non. Les progrès se font sur la durée. Les deux semaines avant l'épreuve servent à consolider, pas à apprendre de nouvelles notions." },
      { q: "Et si mon enfant prend l'option maths expertes ?", a: "Maths expertes (3h supplémentaires hebdo) demande une organisation plus serrée. Souvent une heure supplémentaire de soutien suffit pour rester à flot." },
    ],
  },

  {
    slug: "reussir-bts-comptabilite-pyrenees-orientales",
    title: "Réussir son BTS Comptabilité Gestion dans les Pyrénées-Orientales : conseils et pièges à éviter",
    description:
      "Préparer le BTS CG à Perpignan : organisation des deux années, épreuves E4-E5-E6, stages en cabinet, méthode de travail. Le guide concret par un prof local.",
    date: "2026-02-26",
    category: "Comptabilité",
    readingMinutes: 9,
    cover: "/images/generated-comptabilite-bureau.png",
    intro:
      "Le BTS Comptabilité Gestion est l'un des diplômes les plus demandés dans les Pyrénées-Orientales — et l'un des plus exigeants. Voici comment l'aborder pour réussir dès la première session, sans s'épuiser.",
    body: (
      <>
        <P>Le BTS CG attire chaque année à Perpignan plusieurs centaines de candidats, en formation initiale (lycées publics et privés) comme en alternance (CFA, centres de formation continue). Le diplôme ouvre sur des métiers réels et bien rémunérés dans un territoire qui n'a jamais autant manqué de comptables, notamment en cabinet d'expertise comptable.</P>
        <P>Mais le BTS CG est aussi un diplôme à fort taux d'abandon. Pas parce qu'il est intrinsèquement difficile, mais parce qu'il demande une discipline de travail à laquelle peu d'étudiants sont préparés en sortant du bac.</P>

        <H2>1. Les sept processus, sans angoisse</H2>
        <P>Le programme se structure autour de sept processus : tenue et contrôle des dossiers comptables, contrôle et production de l'information financière, gestion des obligations fiscales, gestion des relations sociales, analyse et prévision de l'activité, analyse de la situation financière, fiabilisation de l'information et système d'information comptable.</P>
        <P>Sur le papier, c'est intimidant. En pratique, ces processus se recouvrent largement et se travaillent simultanément dès la première année. L'erreur à éviter : penser qu'on va "finir" le processus 1 avant d'attaquer le 2. C'est faux. On les travaille en parallèle, en boucle.</P>

        <H2>2. Les épreuves qui comptent vraiment</H2>
        <H3>E4 — Traitement et contrôle des opérations comptables, fiscales et sociales</H3>
        <P>Quatre heures, coefficient lourd. C'est l'épreuve la plus prévisible : une étude de cas portant sur des opérations courantes, des écritures d'inventaire, de la TVA, de la paie, parfois de la fiscalité. Le travail régulier sur annales paye énormément ici.</P>

        <H3>E5 — Situations de contrôle de gestion et d'analyse financière</H3>
        <P>L'épreuve la plus redoutée des candidats — souvent à tort. Coûts complets, coûts partiels, budgets, ratios financiers : autant de sujets qui demandent de la méthode plus que du talent. Avec un entraînement régulier (un cas par semaine sur les six derniers mois), elle se prépare bien.</P>

        <H3>E6 — Parcours de professionnalisation</H3>
        <P>L'épreuve orale qui valorise les stages (ou l'alternance) et les ateliers professionnels menés en formation. C'est l'épreuve que les étudiants brillants à l'écrit négligent le plus — alors qu'elle peut leur faire perdre des points faciles. Préparation à l'oral, choix des situations à présenter, structure du dossier : tout cela se travaille.</P>

        <H2>3. Stages en cabinet : choisir intelligemment</H2>
        <P>Le tissu d'expertise comptable du 66 est dense : grandes structures à Perpignan, cabinets familiaux en périphérie (Cabestany, Saint-Estève, Rivesaltes), enseignes nationales. Tous ne se valent pas en termes de formation.</P>
        <P>Mes conseils, observés sur dix ans d'accompagnement :</P>
        <UL>
          <LI><strong>Préférer un cabinet moyen à une grande structure pour le premier stage.</strong> On y touche à tout : saisie, paie, déclarations fiscales, bilan. Dans une grande structure, on est cantonné à une tâche.</LI>
          <LI><strong>Demander un tuteur dédié.</strong> Sans tuteur identifié, le stage devient vite du remplissage de fichiers.</LI>
          <LI><strong>Choisir un secteur d'activité varié</strong> (commerce, BTP, agricole, professions libérales) pour enrichir le dossier de l'épreuve E6.</LI>
        </UL>

        <H2>4. L'organisation hebdomadaire qui marche</H2>
        <P>Le BTS CG en formation initiale, c'est environ 30 heures de cours par semaine + travail personnel. La règle des "deux heures de perso pour une heure de cours" est utopique — la plupart des étudiants tiennent une heure sur deux. C'est suffisant, à condition que cette heure soit utile.</P>
        <P>Le plan qui fonctionne :</P>
        <UL>
          <LI><strong>Lundi-vendredi</strong> : 30-45 min par jour pour reprendre les cours du jour, refaire les exercices, lister les points flous.</LI>
          <LI><strong>Samedi matin</strong> : 2 à 3 heures de travail en profondeur sur un thème (souvent un cas complet, ou une annale).</LI>
          <LI><strong>Une fois par mois</strong> : un dimanche après-midi consacré à un sujet d'examen blanc en conditions réelles.</LI>
        </UL>

        <H2>5. Quand prendre des cours particuliers ?</H2>
        <P>Pas systématiquement. Beaucoup d'étudiants réussissent leur BTS CG sans soutien extérieur. Les cas où je recommande clairement de prendre un prof particulier :</P>
        <UL>
          <LI>Si la moyenne en E4 ou E5 chute sous 10 dès le premier trimestre de première année.</LI>
          <LI>Si l'étudiant vient d'un bac non-tertiaire (général, STMG sans option compta) et peine sur les bases de la première année.</LI>
          <LI>Si la deuxième année commence avec une "dette" de chapitres non maîtrisés de première année.</LI>
          <LI>Trois à quatre mois avant les épreuves, pour préparer méthodiquement l'écrit et l'oral.</LI>
        </UL>

        <H2>6. Et après le BTS ?</H2>
        <P>Les bons étudiants en BTS CG ont aujourd'hui trois grandes options : la licence professionnelle (notamment à l'IUT de Perpignan), le DCG (les UE 9 et 10 sont en partie validées par le BTS), ou l'entrée directe dans la vie active. Le marché du travail comptable est tellement tendu dans les Pyrénées-Orientales qu'un BTS CG sérieux trouve un poste en quelques semaines.</P>

        <Q>"Mon dossier de stage était brouillon, je passais à côté de mon oral. Trois séances de préparation ciblée m'ont permis de structurer mes présentations, de tomber juste sur les questions classiques et de finir major sur l'E6." — Camille, BTS CG à Perpignan</Q>

        <H2>Conclusion</H2>
        <P>Le BTS CG est un beau diplôme, exigeant mais accessible à qui travaille régulièrement. La différence se joue moins sur les capacités initiales que sur la méthode et la régularité. Si vous voulez en discuter — qu'il s'agisse d'une remise à niveau ou d'une préparation finale aux épreuves — n'hésitez pas à appeler.</P>
      </>
    ),
    faq: [
      { q: "Quel bac pour entrer en BTS CG ?", a: "Bac STMG (spécialité gestion-finance idéalement), bac pro AGOrA, bac général avec spé maths ou SES. Possible avec d'autres bacs mais avec un travail de remise à niveau plus important en première année." },
      { q: "BTS CG ou DCG ?", a: "BTS CG si vous visez une insertion rapide ou un cycle court. DCG si vous visez l'expertise comptable. Le BTS reste une excellente première marche vers le DCG (3 UE sont validées d'office)." },
      { q: "Alternance ou formation initiale ?", a: "L'alternance est idéale en termes d'employabilité mais demande une discipline forte. La formation initiale convient mieux aux étudiants qui ont besoin de temps pour construire les bases." },
      { q: "À quel niveau de moyenne s'inquiéter ?", a: "En dessous de 10 sur la durée d'un trimestre, il faut réagir. En dessous de 8, il faut envisager rapidement un soutien ciblé." },
    ],
  },

  {
    slug: "choisir-prof-particulier-perpignan",
    title: "Soutien scolaire à Perpignan : comment choisir le bon professeur particulier ?",
    description:
      "Comment choisir un prof particulier à Perpignan : critères, pièges, fausses promesses, tarifs justes. Le guide honnête pour parents d'élèves et étudiants.",
    date: "2026-02-10",
    category: "Méthodologie",
    readingMinutes: 7,
    cover: "/images/generated-etudiant-travail.png",
    intro:
      "L'offre de soutien scolaire à Perpignan est pléthorique : grandes enseignes nationales, plateformes en ligne, profs indépendants, étudiants. Comment ne pas se tromper ? Quelques critères concrets, par quelqu'un qui exerce ce métier depuis plus de dix ans.",
    body: (
      <>
        <P>"On a essayé deux profs avant vous, ça n'a jamais marché." Cette phrase, je l'entends souvent à Perpignan, généralement après quelques mois d'errance dans une grande enseigne. Avant de signer pour un soutien scolaire, il y a quelques questions simples à se poser — et quelques signaux à reconnaître.</P>

        <H2>1. Un prof particulier ou une enseigne nationale ?</H2>
        <P>Les deux modèles ont leurs forces. Les enseignes nationales offrent de la souplesse (changement de prof facile, fréquence variable) mais facturent généralement 35 à 50 € de l'heure (souvent jusqu'à 60 € quand on additionne les frais d'inscription). Le prof est interchangeable, ce qui peut être un atout au début mais devient un défaut quand la relation pédagogique se construit.</P>
        <P>Le prof indépendant, lui, facture en général entre 25 et 40 € de l'heure à Perpignan, sans frais cachés. La continuité du suivi est totale. Le contrepoint : il faut bien le choisir au départ, parce qu'on n'en change pas tous les mois.</P>

        <H2>2. Les bonnes questions à poser dès le premier appel</H2>
        <UL>
          <LI><strong>"Quel est votre parcours académique ?"</strong> — Pas pour exiger des diplômes prestigieux, mais pour s'assurer d'une vraie maîtrise du programme. Un prof de maths qui n'a fait qu'une L1 maths peine souvent en spé maths terminale.</LI>
          <LI><strong>"Depuis combien de temps donnez-vous des cours particuliers ?"</strong> — La pédagogie ne s'invente pas. Un excellent étudiant n'est pas automatiquement un bon prof.</LI>
          <LI><strong>"Comment se passe la première séance ?"</strong> — Une réponse vague ("on verra ce qu'il sait") est mauvais signe. Un prof sérieux a une méthode de diagnostic.</LI>
          <LI><strong>"Faites-vous un bilan régulier avec les parents ?"</strong> — Pour les collégiens et lycéens, c'est essentiel.</LI>
          <LI><strong>"Quels sont vos tarifs ?"</strong> — Un tarif évasif ou variable selon les niveaux est souvent louche. Un tarif unique et lisible, sans frais cachés, est un bon signe.</LI>
        </UL>

        <H2>3. Les promesses qui doivent vous alerter</H2>
        <P>Trois drapeaux rouges qu'il faut savoir reconnaître :</P>
        <UL>
          <LI><strong>"Garantie de résultats."</strong> Aucun prof sérieux ne peut garantir un résultat scolaire. Les progrès dépendent autant de l'élève, du contexte familial, de la régularité du travail.</LI>
          <LI><strong>"Méthode brevetée / exclusive."</strong> Les méthodes pédagogiques solides ne sont pas brevetées, elles sont éprouvées et largement partagées. Une méthode "exclusive" est souvent un argument marketing creux.</LI>
          <LI><strong>"Pack de 50 heures à acheter d'avance, sinon le tarif est plus cher."</strong> Le verrouillage par lot est un mauvais signe — il indique souvent une confiance limitée dans la qualité du service.</LI>
        </UL>

        <H2>4. Trois profils de prof, trois usages</H2>
        <H3>L'étudiant qui dépanne</H3>
        <P>Tarif bas (15-20 €/h), bonne complicité avec un collégien, peut suffire pour des révisions ponctuelles. Limites : pas de méthode pédagogique consolidée, disponibilité aléatoire (partiels, stages).</P>

        <H3>Le prof certifié reconverti</H3>
        <P>Ancien prof de l'Éducation nationale, souvent excellent sur la pédagogie et la connaissance des programmes officiels. Moins à l'aise sur les matières professionnelles (BTS, DCG) ou sur le supérieur.</P>

        <H3>Le prof spécialisé indépendant</H3>
        <P>Le profil que je représente. Parcours académique solide dans la discipline enseignée, plusieurs années d'expérience en particulier, connaissance fine du tissu local. Tarif moyen mais transparence totale. À privilégier quand le suivi va s'inscrire dans la durée (préparation au bac, BTS, DCG, prépa).</P>

        <H2>5. Le critère qu'on oublie souvent : la fiabilité</H2>
        <P>Un prof qui annule deux fois en six semaines est un mauvais prof, même excellent par ailleurs. La progression dépend de la régularité. Vérifiez les avis (Google notamment) sur la ponctualité et la constance — ce sont les commentaires les plus parlants.</P>

        <H2>6. Combien payer ?</H2>
        <P>À Perpignan, les fourchettes raisonnables en 2026 sont les suivantes :</P>
        <UL>
          <LI>Étudiant pour collégien : 15 à 22 €/h</LI>
          <LI>Prof indépendant expérimenté : 25 à 35 €/h</LI>
          <LI>Grande enseigne avec frais d'inscription : 35 à 55 €/h tout compris</LI>
          <LI>Prof spécialisé supérieur (DCG, prépa) : 30 à 50 €/h</LI>
        </UL>
        <P>Au-dessus de 50 €/h, à part pour des préparations très spécifiques (oraux d'écoles), c'est rarement justifié.</P>

        <H2>Conclusion : prendre 30 minutes pour décider</H2>
        <P>Un bon prof particulier accepte toujours un premier rendez-vous gratuit ou symbolique. Profitez-en pour observer : pose-t-il les bonnes questions ? Écoute-t-il vraiment ? Propose-t-il une démarche cohérente ? La réponse à ces trois questions vaut tous les diplômes affichés sur la page d'accueil.</P>
        <P>De mon côté, la première rencontre de 30 minutes est offerte. Si on doit travailler ensemble, autant que ce soit en confiance. Sinon, je vous oriente vers une autre solution sans regret.</P>
      </>
    ),
    faq: [
      { q: "Faut-il préférer un prof certifié de l'EN à un indépendant ?", a: "Pas systématiquement. Le statut compte moins que l'expérience pédagogique et la maîtrise du programme spécifique (notamment pour le supérieur)." },
      { q: "Combien de temps pour évaluer si un prof convient ?", a: "Quatre à six séances. Au-delà, si les progrès sont nuls, mieux vaut envisager un changement." },
      { q: "Et les plateformes en ligne ?", a: "Pratiques pour de l'aide ponctuelle ou pour des matières non trouvées localement. Moins efficaces pour un suivi long, où la relation humaine compte beaucoup." },
      { q: "Cours à domicile ou en visio ?", a: "Le présentiel reste préférable pour le collège-lycée (concentration, présence). La visio convient bien au supérieur et aux adultes." },
    ],
  },

  {
    slug: "prepa-hec-scientifique-temoignage",
    title: "Prépa HEC option scientifique : ce que j'aurais aimé savoir (témoignage)",
    description:
      "Témoignage d'un ancien élève de prépa HEC scientifique : organisation, gestion du stress, oraux, erreurs à éviter. Pour préparationnaires et candidats.",
    date: "2026-01-22",
    category: "Prépa",
    readingMinutes: 9,
    cover: "/images/generated-maths-tableau.png",
    intro:
      "Deux ans de prépa HEC voie scientifique. Une expérience formatrice, parfois brutale, qui forge plus qu'elle n'enseigne. Voici, avec le recul de dix ans d'enseignement, ce que j'aurais aimé qu'on me dise à 18 ans.",
    body: (
      <>
        <P>Je suis entré en prépa HEC voie scientifique en 2008, au lycée Emmanuel d'Alzon à Nîmes. Deux ans plus tard, j'intégrais une école de commerce avec une bonne place au concours. Ce texte n'est pas une apologie de la prépa — c'est un retour d'expérience honnête, à destination des candidats du Roussillon et de leurs parents qui hésitent encore.</P>

        <H2>1. La prépa, ce n'est pas la quantité de travail</H2>
        <P>C'est ce qu'on croit avant d'entrer : "il faut bosser 70 heures par semaine". Faux. Ce qui distingue les bons préparationnaires, ce n'est pas le volume horaire — beaucoup de mauvais bossent plus que beaucoup de bons. C'est la <strong>qualité du travail</strong> : ciblé, structuré, espacé dans le temps.</P>
        <P>Mes meilleurs camarades de promo travaillaient peut-être 50 heures par semaine. Mais ils savaient exactement pourquoi ils ouvraient chaque cahier — pour combler quelle lacune, préparer quel devoir, anticiper quel chapitre.</P>

        <H2>2. Les trois pièges classiques de la première année</H2>
        <H3>Vouloir tout faire</H3>
        <P>En prépa, il y a toujours plus à faire qu'on n'en a le temps. Vouloir tout couvrir mène à l'épuisement et au sentiment d'échec permanent. La compétence-clé est de hiérarchiser : qu'est-ce qui rapporte le plus de points si je le maîtrise bien, plutôt que mal-tout ?</P>

        <H3>Comparer en permanence</H3>
        <P>"Untel a fini le sujet en 2h, moi en 4h." Cette comparaison constante mine le moral et n'apporte rien. Chacun progresse à son rythme. La seule comparaison utile, c'est avec soi-même — il y a six mois.</P>

        <H3>Négliger le sommeil</H3>
        <P>Aucune notion de maths ne se grave en mémoire si on dort 5 heures par nuit. Les nuits courtes répétées entraînent une perte d'efficacité énorme — mesurée, étudiée. Les préparationnaires qui finissent bien classés sont presque tous ceux qui dorment 7 à 8 heures par nuit.</P>

        <H2>3. Les maths en prépa scientifique HEC</H2>
        <P>C'est le gros morceau du programme et l'épreuve la plus discriminante au concours. Trois grands axes :</P>
        <UL>
          <LI><strong>Analyse</strong> : suites et séries, limites, fonctions, intégration, équations différentielles.</LI>
          <LI><strong>Algèbre linéaire</strong> : espaces vectoriels, applications linéaires, matrices, diagonalisation.</LI>
          <LI><strong>Probabilités</strong> : espaces probabilisés, variables aléatoires, loi des grands nombres, théorème central limite.</LI>
        </UL>
        <P>L'erreur que j'ai faite en première année : sous-estimer les probabilités, parce que je trouvais ça "plus facile". Au concours, c'est souvent le tiers du sujet, et c'est là que les écarts se creusent.</P>

        <H2>4. Les sciences humaines : ne pas les sacrifier</H2>
        <P>En voie scientifique, on est tenté de tout miser sur les maths. Erreur. L'ESH (économie, sociologie, histoire) compte autant qu'une matière scientifique en coefficient au concours. La culture générale aussi. Sacrifier ces matières en première année revient à se mettre dans l'impossibilité de remonter en deuxième année.</P>

        <H2>5. Les oraux : ne pas les découvrir en juin</H2>
        <P>Tous les préparationnaires préparent les écrits dès la rentrée. Très peu préparent les oraux avant les résultats d'admissibilité — qui tombent en juin. Or les oraux pèsent souvent autant que les écrits dans le classement final.</P>
        <P>Mon conseil aux préparationnaires que j'accompagne aujourd'hui : faire une simulation d'oral de maths par mois dès février. Une seule, mais en conditions réelles. Cinq minutes de préparation, dix minutes de présentation au tableau. Ça change tout en juin.</P>

        <H2>6. Le moral en prépa</H2>
        <P>La prépa peut être dure psychologiquement. Les notes basses, l'impression de stagner, la pression des parents et des professeurs : tout cela peut peser. Quelques principes qui m'ont aidé :</P>
        <UL>
          <LI><strong>Garder un sport régulier.</strong> Une heure trois fois par semaine, ce n'est pas du temps perdu — c'est du temps gagné en concentration.</LI>
          <LI><strong>Préserver des moments off.</strong> Un dimanche midi en famille, une soirée avec des amis non-prépa. Indispensable pour ne pas devenir monomaniaque.</LI>
          <LI><strong>Parler quand ça va mal.</strong> À un prof, à un parent, à un ancien élève. La prépa ne se fait pas en silo.</LI>
        </UL>

        <Q>"On me disait que la prépa était une machine à broyer. Avec un peu de méthode et beaucoup de sommeil, c'est juste deux années intenses mais structurantes. La meilleure chose qui me soit arrivée." — Témoignage d'une ancienne élève accompagnée à Perpignan, intégrée à EM Lyon</Q>

        <H2>7. Et si je n'ai pas la grande école visée ?</H2>
        <P>Une chose à savoir : même classé "moyen" en prépa, on sort avec une école de commerce reconnue. La hiérarchie des écoles compte moins qu'on ne le pense pour la suite professionnelle — bien moins, en tout cas, que l'expertise qu'on développe ensuite. Une prépa "ratée" reste une expérience qui forge.</P>

        <H2>Conclusion</H2>
        <P>La prépa HEC scientifique est une expérience exigeante mais formatrice. Avec une bonne méthode et un suivi régulier, c'est largement abordable pour qui s'engage vraiment. Si vous êtes en prépa à Perpignan ou en région, ou si vous préparez l'entrée en prépa pour la rentrée prochaine, parlons-en — j'ai fait le chemin et je sais où sont les pièges.</P>
      </>
    ),
    faq: [
      { q: "Combien d'heures par semaine pour suivre en prépa HEC scientifique ?", a: "Compter 50 à 60 heures de travail total (cours + travail personnel). Au-delà de 70h soutenu, le rendement s'effondre." },
      { q: "Faut-il prendre un prof particulier en prépa ?", a: "Pas systématiquement, mais une heure par semaine en maths peut faire la différence si on accumule des lacunes en première année." },
      { q: "Quelle école viser ?", a: "Le classement compte moins que la spécialisation visée et la qualité du parcours. Une ESC bien classée vaut mieux qu'une top école suivie en mode survie." },
      { q: "Que faire si je suis perdu en deuxième année ?", a: "Ne pas attendre. Parler aux profs, à un ancien élève, à un soutien extérieur. La spirale du découragement se brise vite si elle est prise tôt." },
    ],
  },

  {
    slug: "controle-de-gestion-but-gea-perpignan",
    title: "Comprendre le contrôle de gestion : guide pour étudiants de BUT GEA à Perpignan",
    description:
      "Le contrôle de gestion en BUT GEA expliqué simplement : coûts, budgets, écarts. Méthodes, exemples chiffrés, pièges classiques par un prof à Perpignan.",
    date: "2026-01-05",
    category: "Comptabilité",
    readingMinutes: 8,
    cover: "/images/generated-comptabilite-bureau.png",
    intro:
      "Le contrôle de gestion est l'une des matières-clés du BUT GEA. Souvent perçue comme aride, elle devient lumineuse dès qu'on comprend la question simple qui structure toute la discipline.",
    body: (
      <>
        <P>L'IUT de Perpignan forme chaque année une bonne centaine d'étudiants en BUT GEA — Gestion des Entreprises et des Administrations. Parmi les matières qui font peur, le contrôle de gestion arrive en tête. À tort.</P>
        <P>Le contrôle de gestion répond à une question simple : "<em>Combien ça nous coûte vraiment ?</em>" Toute la discipline découle de cette interrogation. Une fois qu'on l'a comprise, on n'apprend plus une suite de formules — on construit une réponse à une vraie question d'entreprise.</P>

        <H2>1. Pourquoi calculer un coût ?</H2>
        <P>Pour trois raisons, et trois seulement :</P>
        <UL>
          <LI><strong>Pour fixer un prix de vente</strong> qui garantisse une marge.</LI>
          <LI><strong>Pour décider</strong> de produire, sous-traiter, abandonner, lancer.</LI>
          <LI><strong>Pour évaluer la performance</strong> d'une équipe, d'un atelier, d'un produit.</LI>
        </UL>
        <P>Chaque méthode de calcul de coût répond à un type de décision. Avant de poser une formule, demandez-vous toujours : "<em>Quelle décision veut-on éclairer ?</em>"</P>

        <H2>2. Coût complet : la méthode de base</H2>
        <P>Le coût complet ajoute toutes les charges (directes et indirectes) consommées par un produit. C'est la méthode historique, celle des manuels du XXe siècle.</P>
        <P>Le piège classique en BUT GEA : se perdre dans les centres d'analyse et les unités d'œuvre. Un truc simple : pour chaque centre, demandez-vous quelle activité génère vraiment des coûts dans ce centre. C'est cela, votre unité d'œuvre. L'heure de main-d'œuvre dans un atelier de production, le nombre de commandes dans un service approvisionnement, le nombre de factures dans la comptabilité.</P>

        <H3>Exemple chiffré rapide</H3>
        <P>Une entreprise produit 1 000 bouteilles de vin de Rivesaltes. Charges directes : 8 000 € (raisin, bouteilles, étiquettes). Centre "embouteillage" : 3 000 € de charges, unité d'œuvre = 1 000 bouteilles. Coût complet unitaire = (8 000 + 3 000) / 1 000 = 11 €. Si la bouteille se vend 18 €, marge unitaire de 7 €.</P>

        <H2>3. Coût variable et seuil de rentabilité</H2>
        <P>Le coût complet a un défaut majeur : il intègre les charges fixes. Pour une décision à court terme (accepter une commande spéciale, par exemple), ces charges fixes sont déjà engagées — elles ne devraient pas peser dans la décision.</P>
        <P>D'où la méthode des coûts variables : on ne retient que les charges qui varient avec le volume produit. La différence entre prix de vente et coût variable s'appelle la <strong>marge sur coût variable</strong>. Tant qu'elle est positive, produire une unité supplémentaire améliore le résultat.</P>
        <P>Le seuil de rentabilité (point mort) est le chiffre d'affaires à partir duquel l'entreprise couvre toutes ses charges fixes. Formule à retenir : <em>SR = Charges fixes / Taux de marge sur coût variable</em>.</P>

        <H2>4. Méthode ABC (Activity-Based Costing)</H2>
        <P>Méthode plus récente (années 1990), qui résout un défaut du coût complet : la mauvaise affectation des charges indirectes. Au lieu d'utiliser une seule unité d'œuvre par centre, ABC identifie les <strong>activités</strong> qui consomment vraiment les ressources, et facture chaque produit selon les activités qu'il déclenche.</P>
        <P>Plus juste, mais aussi plus lourd à mettre en œuvre. À connaître absolument pour l'examen, mais à manier avec discernement : ce n'est pas toujours la "bonne" méthode.</P>

        <H2>5. Budgets et écarts</H2>
        <P>Deuxième grand pilier du programme : la gestion budgétaire. On élabore un budget (des ventes, de production, des approvisionnements, de trésorerie), on confronte au réel, on analyse les écarts.</P>
        <P>L'analyse d'écart est le moment où tous les étudiants paniquent. Le secret : décomposer méthodiquement.</P>
        <UL>
          <LI><strong>Écart sur chiffre d'affaires</strong> : se décompose en écart de volume et écart de prix.</LI>
          <LI><strong>Écart sur matières</strong> : écart de quantité et écart de coût.</LI>
          <LI><strong>Écart sur main-d'œuvre</strong> : écart de temps et écart de taux.</LI>
        </UL>
        <P>Cinq minutes d'effort sur le schéma, et le mécanisme devient évident.</P>

        <H2>6. Tableaux de bord</H2>
        <P>Dernière brique : la mise en forme de l'information pour décider. Un bon tableau de bord tient sur une page, montre les indicateurs critiques, fait apparaître les écarts par rapport à un objectif.</P>
        <P>Les indicateurs à connaître : indicateurs financiers (CA, marge, BFR), de performance opérationnelle (productivité, taux de rebut, délai de livraison), de satisfaction client (NPS, taux de retour), de RH (turnover, absentéisme).</P>

        <H2>7. Préparer l'examen de contrôle de gestion en BUT GEA</H2>
        <P>Trois conseils issus de dix ans de suivi d'étudiants de l'IUT de Perpignan :</P>
        <UL>
          <LI><strong>Faire au moins un cas complet par semaine.</strong> Le CG ne se révise pas en relisant le cours, il se travaille en faisant des exercices chronométrés.</LI>
          <LI><strong>Ne pas négliger les justifications.</strong> Un bon résultat sans commentaire perd des points. Une phrase d'interprétation rapporte presque autant qu'un calcul.</LI>
          <LI><strong>Maîtriser le vocabulaire.</strong> Confondre marge sur coût variable et taux de marge, ou écart de prix et écart de volume, est éliminatoire.</LI>
        </UL>

        <Q>"Avec trois mois de cours particuliers en CG, j'ai compris ce que sept mois de cours en amphi n'avaient pas réussi à m'expliquer. C'est devenu ma matière préférée." — Étudiante BUT GEA, IUT Perpignan</Q>

        <H2>Conclusion</H2>
        <P>Le contrôle de gestion en BUT GEA est une matière exigeante mais d'une logique limpide. Avec un peu de méthode, beaucoup d'exercices et la bonne posture mentale ("pourquoi je calcule ce coût ?"), il devient même agréable. Si vous êtes en difficulté, appelez : je propose des séances ciblées qui débloquent souvent en quelques heures ce qui semblait insurmontable.</P>
      </>
    ),
    faq: [
      { q: "Quel manuel pour réviser le CG en BUT GEA ?", a: "Les manuels Dunod et Foucher restent les références. À compléter par les annales et les sujets donnés en TD à l'IUT." },
      { q: "Combien d'heures pour rattraper un retard ?", a: "Avec 8 à 12 séances ciblées, on peut combler un trimestre de retard avant les partiels." },
      { q: "ABC est-il toujours au programme ?", a: "Oui, c'est une méthode incontournable en BUT GEA et en DCG. À maîtriser même si on ne l'utilise jamais en pratique." },
      { q: "Différence avec la comptabilité analytique ?", a: "C'est la même chose — la 'comptabilité analytique' est l'ancien nom du contrôle de gestion. Les programmes ont évolué mais les outils restent largement les mêmes." },
    ],
  },

  {
    slug: "erreurs-maths-3eme-college",
    title: "Mathématiques au collège : 5 erreurs classiques en 3ème et comment les corriger",
    description:
      "Cinq erreurs récurrentes en maths en 3ème (calcul littéral, équations, fonctions, théorèmes) et comment y remédier avant le brevet. Par un prof à Perpignan.",
    date: "2025-12-14",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-etudiant-travail.png",
    intro:
      "La 3ème est l'année où se cristallisent les difficultés mathématiques accumulées depuis la 5ème. Voici les cinq erreurs que je vois revenir chez la grande majorité des élèves perpignanais — et comment les corriger en quelques semaines.",
    body: (
      <>
        <P>Dans les collèges de Perpignan et alentours (Jean Moulin, Pons, La Garrigole, Joseph Sébastien Pons à Toulouges), la 3ème est l'année de tous les diagnostics. C'est là qu'on s'aperçoit que certaines bases n'ont jamais été solides. La bonne nouvelle : les erreurs typiques sont récurrentes, identifiables, corrigibles.</P>

        <H2>1. Confondre "multiplier par x" et "ajouter x"</H2>
        <P>Premier piège du calcul littéral : <code>3a + 2a = 5a</code> (correct), mais <code>3a × 2a = 6a²</code> (souvent oublié, donnant le faux <code>5a²</code> ou pire <code>6a</code>).</P>
        <P>La cause : l'élève n'a jamais vraiment intériorisé la différence entre une addition de termes semblables (qui regroupe les coefficients) et une multiplication (qui multiplie les coefficients ET ajoute les exposants).</P>
        <P><strong>Remède :</strong> revenir aux fractions et aux puissances en 5ème-4ème. Trois ou quatre séances ciblées suffisent généralement à débloquer durablement.</P>

        <H2>2. Bâcler la résolution d'une équation</H2>
        <P>Beaucoup d'élèves résolvent <code>2x + 3 = 9</code> mentalement (x = 3) et perdent l'habitude de poser les étapes. Quand arrive <code>5(2x − 1) = 3x + 7</code>, l'élève panique parce qu'il n'a plus de méthode pour avancer.</P>
        <P><strong>Remède :</strong> imposer pendant 3 semaines la rédaction stricte de chaque étape, même sur les équations triviales. Les automatismes reviennent en 4 à 5 séances.</P>

        <H2>3. Mélanger Thalès et Pythagore</H2>
        <P>Le théorème de Pythagore concerne les triangles rectangles. Le théorème de Thalès concerne les configurations de droites parallèles. Or, dès qu'un triangle apparaît dans un énoncé, l'élève en panique sort la mauvaise formule par réflexe.</P>
        <P><strong>Remède :</strong> deux ou trois séances dédiées à la <em>reconnaissance des configurations</em>, avant même de réviser les formules. "Quand est-ce que j'utilise Thalès ? Quand est-ce que j'utilise Pythagore ?" Une fois cette question éclaircie, les exercices deviennent simples.</P>

        <H2>4. Lire un graphique sans le comprendre</H2>
        <P>Les exercices "lecture graphique de fonction" sont parmi les plus accessibles… et pourtant ratés par la moitié des élèves au brevet. Pourquoi ? Parce qu'on enseigne à lire des images, sans expliciter ce que représentent les axes, les unités, le sens d'une courbe.</P>
        <P><strong>Remède :</strong> revenir aux bases — toujours commencer par identifier ce qu'il y a en abscisse, ce qu'il y a en ordonnée, l'unité, l'échelle. Vingt minutes par semaine pendant un mois suffisent.</P>

        <H2>5. Sauter les questions de calcul mental</H2>
        <P>Le brevet contient toujours un exercice de calcul mental ou un QCM rapide. Beaucoup d'élèves le négligent à la révision, parce que "ça compte peu". Or c'est souvent là qu'on grappille les points qui font la différence entre une mention et pas de mention.</P>
        <P><strong>Remède :</strong> 10 minutes de calcul mental par jour, pendant les 8 semaines précédant le brevet. Outil : les sites d'entraînement type Calcul@TICE ou Mathenpoche, gratuits, parfaits pour cet exercice.</P>

        <H2>Et le brevet, dans tout ça ?</H2>
        <P>Le brevet de maths se prépare en réalité dès la 5ème. Mais il se rattrape encore très bien en 3ème, à condition de cibler intelligemment ces erreurs classiques plutôt que de "tout reprendre depuis le début". Un soutien de 6 à 8 séances bien menées entre janvier et mars suffit, dans la plupart des cas, à passer d'une moyenne de 9 à une moyenne de 13.</P>

        <Q>"Ma fille était à 8 de moyenne en arrivant en 3ème. Six séances suffisent à reconnecter les bases : elle est sortie du brevet avec 15. Surtout, elle aborde la seconde avec confiance." — Mère d'une élève au collège Jean Moulin, Perpignan</Q>

        <H2>Quand prendre un prof particulier en 3ème ?</H2>
        <P>Dès le premier trimestre si la moyenne tombe sous 10. Plus tôt si l'élève exprime un sentiment d'incompréhension persistant. Le coût d'une intervention courte en 3ème est sans commune mesure avec celui d'un rattrapage en seconde, où les bases du collège sont supposées acquises et où les programmes n'ont plus le temps de les reprendre.</P>
        <P>Si vous vous reconnaissez dans ces situations, n'hésitez pas à appeler — le diagnostic initial est gratuit, et permet souvent en 30 minutes de poser un plan clair pour le reste de l'année.</P>
      </>
    ),
    faq: [
      { q: "À partir de quand s'inquiéter en 3ème ?", a: "Si la moyenne du premier trimestre est sous 10, ou si l'élève exprime régulièrement une incompréhension du cours." },
      { q: "Combien de séances pour préparer le brevet ?", a: "Entre 6 et 12 selon le niveau de départ, étalées sur 3 à 5 mois." },
      { q: "Le brevet de maths est-il vraiment important ?", a: "Pas pour l'orientation, mais comme indicateur du niveau réel avant la seconde. Un brevet raté annonce souvent des difficultés en spé maths." },
      { q: "Comment progresser sans cours particulier ?", a: "Calcul mental quotidien, exercices du manuel refaits, et révision systématique des erreurs des devoirs. C'est efficace mais demande beaucoup d'autonomie." },
    ],
  },

  {
    slug: "reconversion-comptabilite-perpignan",
    title: "Reconversion professionnelle à Perpignan : se former à la comptabilité à l'âge adulte",
    description:
      "Se reconvertir en comptabilité à Perpignan : diplômes (DCG, BTS CG, TP comptable), financements (CPF, France Travail), durée, conseils par un prof local.",
    date: "2025-11-20",
    category: "Reconversion",
    readingMinutes: 9,
    cover: "/images/generated-comptabilite-bureau.png",
    intro:
      "Les métiers de la comptabilité manquent cruellement de bras dans les Pyrénées-Orientales — les cabinets recrutent, les entreprises peinent à pourvoir leurs postes. Une opportunité réelle pour les adultes en reconversion. Voici comment s'y prendre.",
    body: (
      <>
        <P>Sur les dix dernières années, j'ai accompagné une bonne quarantaine d'adultes en reconversion vers les métiers comptables à Perpignan. Anciens commerciaux, anciens restaurateurs, anciens chefs de chantier, parents revenant après un congé long. Profils très différents, parcours souvent réussis — à condition d'avoir un plan clair dès le départ.</P>

        <H2>1. Pourquoi la compta est une bonne idée de reconversion en 2026</H2>
        <UL>
          <LI><strong>Marché tendu, partout.</strong> Les cabinets d'expertise comptable de Perpignan, Cabestany, Saint-Estève, Rivesaltes recrutent en permanence — y compris des profils peu expérimentés s'ils sont motivés.</LI>
          <LI><strong>Salaires corrects dès l'entrée.</strong> Un collaborateur comptable junior démarre autour de 24-28 k€ bruts annuels dans le 66, avec progression rapide.</LI>
          <LI><strong>Statut salarié possible.</strong> Pas obligation d'être indépendant : 80 % des postes sont en CDI en cabinet ou en entreprise.</LI>
          <LI><strong>Métier intellectuellement gratifiant.</strong> Loin de l'image poussiéreuse, le métier mélange technique, conseil, relation client.</LI>
        </UL>

        <H2>2. Quel diplôme viser ?</H2>
        <H3>Titre professionnel "Comptable assistant" (niveau 4, équivalent bac)</H3>
        <P>Formation courte (6 à 9 mois), accessible sans prérequis. Permet d'occuper des postes de saisie, aide-comptable, ou comptable auxiliaire. Premier pied dans le secteur, mais plafond rapide.</P>

        <H3>BTS Comptabilité Gestion (niveau 5, équivalent bac+2)</H3>
        <P>Deux ans en formation initiale, accessible en formation continue. Diplôme reconnu, permet d'occuper des postes de collaborateur comptable. Bon choix pour qui vise un emploi rapide.</P>

        <H3>DCG — Diplôme de Comptabilité et de Gestion (bac+3)</H3>
        <P>13 UE à valider, à son rythme. Conçu pour la formation continue : les UE se passent indépendamment, on les valide une à une. Diplôme grade Licence. Très valorisé en cabinet d'expertise comptable.</P>

        <H3>BUT GEA</H3>
        <P>Trois ans, en formation initiale uniquement. À privilégier pour les jeunes adultes (moins de 30 ans) qui ont le temps et veulent une formation complète intégrant gestion, RH, marketing en plus de la compta.</P>

        <H2>3. Comment financer sa reconversion ?</H2>
        <H3>Le Compte Personnel de Formation (CPF)</H3>
        <P>Crédité tous les ans en fonction de votre activité passée. Pour une reconversion en compta, on parle généralement de 3 000 à 5 000 € disponibles — qui couvrent une partie significative d'un titre pro ou de plusieurs UE de DCG.</P>

        <H3>Project de Transition Professionnelle (PTP)</H3>
        <P>Successeur du CIF. Permet de financer une reconversion longue tout en conservant son salaire pendant la formation. Dossier à monter avec son employeur et Transition Pro Occitanie.</P>

        <H3>France Travail (ex-Pôle Emploi)</H3>
        <P>Pour les demandeurs d'emploi : AIF (Aide Individuelle à la Formation), POEI (Préparation Opérationnelle à l'Emploi Individuelle, quand un employeur s'engage à recruter à l'issue). Très efficace dans le secteur comptable du fait des tensions de recrutement.</P>

        <H3>Auto-financement</H3>
        <P>Une UE de DCG en candidat libre coûte environ 100 € (frais d'inscription seulement). Avec un soutien particulier ciblé, on peut préparer plusieurs UE par an pour un coût total très raisonnable.</P>

        <H2>4. Le parcours type qui fonctionne</H2>
        <P>Voici un schéma que je vois souvent réussir, à Perpignan, chez les adultes motivés :</P>
        <UL>
          <LI><strong>Mois 1-2</strong> : auto-évaluation (suis-je vraiment fait pour ça ?), prise de contact avec quelques cabinets pour valider l'attractivité du profil, choix d'un diplôme cible.</LI>
          <LI><strong>Mois 3-9</strong> : formation au titre pro ou aux premières UE du DCG (généralement UE 9 Compta intro et UE 1 Fondamentaux du droit).</LI>
          <LI><strong>Mois 9-12</strong> : premier stage en cabinet ou en entreprise — souvent débouche sur une proposition de poste.</LI>
          <LI><strong>Ensuite</strong> : poste en cabinet, validation des UE restantes du DCG en parallèle (généralement 2 par an).</LI>
        </UL>

        <H2>5. Les erreurs à éviter</H2>
        <UL>
          <LI><strong>Vouloir tout valider d'un coup.</strong> Un DCG sur 18 mois en candidat libre, c'est rarement réaliste pour un adulte qui travaille. 3 ans, c'est plus raisonnable.</LI>
          <LI><strong>Choisir une formation à 100 % distance sans rythme.</strong> Le taux d'échec est élevé. Mieux vaut un rythme imposé (présentiel ou e-learning avec dates fixes).</LI>
          <LI><strong>Sous-estimer le temps de travail personnel.</strong> Un adulte en reconversion compta a besoin de 8 à 12 heures par semaine de travail personnel — en plus des heures de cours.</LI>
          <LI><strong>Ne pas chercher de stage tôt.</strong> Le terrain valide ou invalide le choix de reconversion. Un stage de 2 semaines en cabinet, dès le 4e mois, vaut tous les conseils.</LI>
        </UL>

        <H2>6. Mon rôle dans un projet de reconversion</H2>
        <P>Quand un adulte me sollicite pour une reconversion compta, je propose en général :</P>
        <UL>
          <LI>Une séance initiale de 30 minutes (gratuite) pour valider la cohérence du projet.</LI>
          <LI>Un plan de travail sur 6 à 12 mois selon le diplôme visé.</LI>
          <LI>2 heures par semaine de cours particulier en moyenne, avec exercices et corrections entre les séances.</LI>
          <LI>Une présentation aux acteurs du tissu local (anciens élèves passés en cabinet, contacts dans les écoles, etc.) quand c'est utile.</LI>
        </UL>

        <Q>"À 47 ans, après vingt ans dans la restauration, je n'avais aucune base en compta. Aujourd'hui je suis collaborateur dans un cabinet de Cabestany, je passe mes dernières UE de DCG, et je ne reviendrais en arrière pour rien au monde." — Jérôme, accompagné depuis Perpignan</Q>

        <H2>Conclusion</H2>
        <P>La reconversion vers les métiers comptables à Perpignan est l'une des plus solides du moment. Le marché est porteur, les formations accessibles, les financements disponibles. Si l'idée vous tente, n'hésitez pas à appeler — 30 minutes pour faire un point honnête sur la faisabilité, sans engagement.</P>
      </>
    ),
    faq: [
      { q: "Quel âge maximum pour une reconversion en compta ?", a: "Aucune limite. J'ai accompagné des reconversions réussies entre 25 et 55 ans. Au-delà, le marché reste accessible mais la formation longue (DCG) devient plus difficile à justifier économiquement." },
      { q: "Faut-il le bac ?", a: "Pour le DCG, oui. Pour le titre pro comptable assistant, non. Et il existe des passerelles (VAE, dispenses)." },
      { q: "Combien de temps en moyenne pour décrocher un premier poste ?", a: "Avec un titre pro ou un BTS, 6 à 9 mois à partir du début de la formation. Avec un DCG en cours, dès qu'on a validé 3-4 UE." },
      { q: "Quels salaires espérer ?", a: "Junior en cabinet à Perpignan : 23-28 k€ bruts. Collaborateur confirmé après 3-5 ans : 30-38 k€. Chef de mission : 40-50 k€." },
    ],
  },

  {
    slug: "analyse-financiere-ratios-cles",
    title: "Analyse financière d'entreprise : les ratios clés à maîtriser (cours pour étudiants ESC)",
    description:
      "Les ratios financiers indispensables en analyse d'entreprise : structure, liquidité, rentabilité, gestion. Définitions, formules, exemples et seuils d'alerte.",
    date: "2025-11-02",
    category: "Finance",
    readingMinutes: 8,
    cover: "/images/generated-comptabilite-bureau.png",
    intro:
      "Lire un bilan en cinq minutes, formuler un diagnostic en quinze. Ce n'est pas un don, c'est une compétence qu'on construit avec une poignée de ratios bien maîtrisés. Voici lesquels et comment les interpréter.",
    body: (
      <>
        <P>L'analyse financière intimide. Pour cinq cents lignes de bilan et de compte de résultat, il faudrait apparemment connaître par cœur trente ratios différents. Faux. Dix ratios bien choisis suffisent à formuler un diagnostic solide pour la quasi-totalité des entreprises. Cet article les passe en revue, avec leurs limites et leurs seuils d'alerte.</P>

        <H2>1. Les ratios de structure</H2>
        <H3>Autonomie financière</H3>
        <P><strong>Formule :</strong> Capitaux propres / Capital engagé.</P>
        <P>Mesure la part du financement assurée par les actionnaires. Un ratio supérieur à 50 % indique une bonne indépendance. Sous 30 %, l'entreprise dépend lourdement de ses créanciers — alerte.</P>

        <H3>Endettement net / EBITDA</H3>
        <P><strong>Formule :</strong> (Dettes financières − Trésorerie) / EBITDA.</P>
        <P>Combien d'années faudrait-il pour rembourser la dette avec le résultat opérationnel courant ? Sous 2, l'entreprise est très saine. Entre 2 et 4, sain. Au-dessus de 5, prudence. Au-dessus de 7, alerte rouge (covenant bancaire typique).</P>

        <H2>2. Les ratios de liquidité</H2>
        <H3>Liquidité générale</H3>
        <P><strong>Formule :</strong> Actif circulant / Dettes à court terme.</P>
        <P>Supérieur à 1, l'entreprise peut couvrir ses dettes à court terme avec ses actifs circulants. Sous 1, attention au risque de défaut de paiement à court terme.</P>

        <H3>Liquidité réduite (acid test)</H3>
        <P><strong>Formule :</strong> (Créances + Trésorerie) / Dettes à court terme.</P>
        <P>Exclut les stocks (parfois difficiles à liquider). Plus exigeant que la liquidité générale. Un acid test supérieur à 0,8 est rassurant.</P>

        <H2>3. Les ratios de rentabilité</H2>
        <H3>Marge brute</H3>
        <P><strong>Formule :</strong> Marge brute / Chiffre d'affaires.</P>
        <P>Indicateur sectoriel. Une marge brute de 70 % en SaaS est normale ; en grande distribution alimentaire, on parle de 20 % maximum.</P>

        <H3>EBITDA / CA (taux de marge opérationnelle)</H3>
        <P>Indicateur central de la performance opérationnelle, neutralisé des effets de financement et d'amortissement. Comparer à la moyenne sectorielle, pas dans l'absolu.</P>

        <H3>Rentabilité économique (ROCE / ROACE)</H3>
        <P><strong>Formule :</strong> Résultat d'exploitation après IS / Capitaux engagés.</P>
        <P>Combien rapporte chaque euro investi dans l'outil productif ? Doit être supérieur au CMPC (coût moyen pondéré du capital) sinon l'entreprise détruit de la valeur.</P>

        <H3>Rentabilité financière (ROE)</H3>
        <P><strong>Formule :</strong> Résultat net / Capitaux propres.</P>
        <P>Ce qui revient aux actionnaires. L'effet de levier de l'endettement peut artificiellement le booster — d'où l'intérêt de toujours regarder ROE et ROCE ensemble.</P>

        <H2>4. Les ratios de gestion (rotation)</H2>
        <H3>Délai de rotation des stocks</H3>
        <P><strong>Formule :</strong> (Stock moyen / Achats) × 365 (en jours).</P>
        <P>Combien de jours en moyenne un produit reste-t-il en stock ? Comparer dans le secteur. Une dérive (allongement) est souvent un signal faible avant un problème de demande.</P>

        <H3>Délai client (DSO — Days Sales Outstanding)</H3>
        <P><strong>Formule :</strong> (Créances clients / CA TTC) × 365.</P>
        <P>Combien de jours en moyenne entre la facturation et l'encaissement ? Une dégradation est souvent annonciatrice de tensions de trésorerie ou de problèmes commerciaux (clients qui retardent le paiement comme négociation).</P>

        <H3>Délai fournisseur (DPO)</H3>
        <P><strong>Formule :</strong> (Dettes fournisseurs / Achats TTC) × 365.</P>
        <P>Combien de jours en moyenne entre la réception et le paiement ? Un allongement n'est pas toujours mauvais signe (négociation), mais peut aussi indiquer des tensions de trésorerie graves.</P>

        <H2>5. Le BFR : indicateur synthétique</H2>
        <P>Le Besoin en Fonds de Roulement (BFR) résume les trois ratios précédents : c'est le décalage entre les sorties et les entrées de trésorerie liées à l'activité courante.</P>
        <P><strong>BFR = Stocks + Créances clients − Dettes fournisseurs.</strong></P>
        <P>Un BFR qui dérive plus vite que le CA est presque toujours le signe d'un problème : ralentissement commercial, problème qualité, mauvaise gestion clients ou stocks.</P>

        <H2>6. Comment construire un diagnostic en 15 minutes</H2>
        <P>La méthode que j'enseigne aux étudiants ESC :</P>
        <UL>
          <LI><strong>Étape 1 (3 min)</strong> : lecture du compte de résultat. Le CA progresse-t-il ? Les marges aussi ? Le résultat net est-il positif ?</LI>
          <LI><strong>Étape 2 (3 min)</strong> : structure du bilan. Endettement raisonnable ? Trésorerie suffisante ?</LI>
          <LI><strong>Étape 3 (4 min)</strong> : calcul des 5-6 ratios essentiels (ROCE, autonomie, endettement net / EBITDA, BFR / CA, DSO).</LI>
          <LI><strong>Étape 4 (3 min)</strong> : comparaison aux moyennes sectorielles.</LI>
          <LI><strong>Étape 5 (2 min)</strong> : formulation d'un diagnostic en trois points (forces, faiblesses, points de vigilance).</LI>
        </UL>

        <H2>7. Les pièges à éviter</H2>
        <UL>
          <LI><strong>Comparer dans le vide.</strong> Un ratio ne dit rien sans comparaison sectorielle ou historique.</LI>
          <LI><strong>S'enfermer sur un ratio.</strong> Un ROE flamboyant peut cacher un endettement excessif. Toujours croiser.</LI>
          <LI><strong>Oublier la cyclicité.</strong> Pour une activité saisonnière (tourisme, viticole), les ratios doivent s'analyser sur des moyennes annuelles, pas sur une photo en pleine saison.</LI>
          <LI><strong>Ignorer les retraitements.</strong> Comparer un bilan brut à un bilan retraité (leasing, hors-bilan) fausse complètement le diagnostic.</LI>
        </UL>

        <Q>"L'analyse financière, ce n'est pas faire parler des chiffres. C'est savoir quelles questions leur poser." — Apprentissage répété en cours, qui finit toujours par cliquer.</Q>

        <H2>Conclusion</H2>
        <P>L'analyse financière, c'est avant tout une grille de lecture mentale. Les ratios sont des outils, pas une fin. Avec dix ratios bien maîtrisés et une démarche disciplinée, on couvre 90 % des situations qu'on rencontre en école de commerce, en stage en cabinet ou en direction financière.</P>
        <P>Si vous préparez une épreuve d'analyse financière (DCG UE 6, oraux ESC, master finance) ou si vous voulez comprendre vos propres comptes, parlons-en. Une heure de cours bien ciblée permet souvent de débloquer ce qui semblait flou pendant des semaines.</P>
      </>
    ),
    faq: [
      { q: "Quels manuels pour aller plus loin ?", a: "Vernimmen pour la référence académique (mis à jour chaque année). Lectures complémentaires : 'L'essentiel de l'analyse financière' chez Gualino, plus accessible." },
      { q: "Comment trouver des moyennes sectorielles ?", a: "Banque de France (gratuit), Diane / Astrée (BDD payantes en école), rapports de la FBF, études sectorielles d'Xerfi." },
      { q: "Différence entre EBITDA et EBE ?", a: "EBE est le terme français normé. EBITDA est anglo-saxon, souvent retraité (différent du simple EBE). En France, on parle d'EBE en compta, d'EBITDA en analyse financière." },
      { q: "Quel est le ratio le plus important ?", a: "Aucun en isolation. Mais en cas de course contre la montre, le ratio Endettement net / EBITDA donne souvent l'image la plus parlante de la santé financière." },
    ],
  },

  {
    slug: "cours-maths-seconde-perpignan",
    title: "Maths en seconde à Perpignan : comment ne pas décrocher en début de lycée",
    description:
      "La seconde est souvent l'année où les bases en maths s'effondrent. Guide complet pour réussir en maths en seconde à Perpignan : programmes, pièges, méthode.",
    date: "2026-05-15",
    category: "Mathématiques",
    readingMinutes: 7,
    cover: "/images/generated-maths-tableau.png",
    intro:
      "La seconde générale est une rupture. Le rythme change, le niveau monte, et les lacunes accumulées depuis la 4ème remontent toutes en même temps. À Perpignan, je vois chaque rentrée le même scénario : des élèves brillants au brevet qui se retrouvent en grande difficulté dès octobre. Voici comment éviter ça — et comment s'en sortir quand c'est déjà arrivé.",
    body: (
      <>
        <P>La classe de seconde concentre en un an des notions qui préparent à un choix décisif : la spécialité maths en première. Mal abordée, elle ferme des portes. Bien travaillée, elle ouvre la voie aux spécialités les plus valorisées au bac.</P>

        <H2>1. Ce qui change vraiment entre la 3ème et la seconde</H2>
        <P>Au collège, les maths sont découpées en chapitres bien délimités, avec des exercices qui ressemblent beaucoup au cours. En seconde, trois choses changent :</P>
        <UL>
          <LI><strong>La vitesse.</strong> On avance deux fois plus vite qu'au collège. Un chapitre mal compris n'est pas revu — on passe au suivant.</LI>
          <LI><strong>L'abstraction.</strong> Les fonctions, les vecteurs, les probabilités demandent un niveau de raisonnement qui n'était pas attendu en 3ème.</LI>
          <LI><strong>L'autonomie.</strong> Les professeurs font moins de "hold-on" — ils attendent que l'élève pose les bonnes questions.</LI>
        </UL>
        <P>Ce n'est pas un problème d'intelligence. C'est un problème d'adaptation — et elle peut se faire avec méthode.</P>

        <H2>2. Les chapitres qui font tomber les élèves perpignanais</H2>
        <P>Dans les lycées de Perpignan — Arago, François Arago, Aristide Maillol, Pablo Picasso, Notre-Dame de Bon-Secours — les mêmes chapitres créent les mêmes blocages :</P>
        <UL>
          <LI><strong>Les fonctions et la notion de variation.</strong> Comprendre qu'une fonction peut être croissante sur un intervalle et décroissante sur un autre demande un effort conceptuel rarement préparé en 3ème.</LI>
          <LI><strong>Les équations et inéquations du second degré.</strong> Le discriminant est su, mais son interprétation reste floue.</LI>
          <LI><strong>Les vecteurs et la géométrie repérée.</strong> Le passage du repère à la droite, à la distance, au vecteur directeur déstabilise la majorité des élèves.</LI>
          <LI><strong>Les probabilités conditionnelles.</strong> La notion d'indépendance et les arbres à deux étages sont sous-estimés par beaucoup d'élèves avant les devoirs.</LI>
        </UL>

        <H2>3. Faut-il choisir la spé maths en première ?</H2>
        <P>C'est la question que beaucoup de parents me posent en fin de seconde. Ma réponse est nuancée :</P>
        <P><strong>Prenez la spé maths si :</strong> votre enfant est à l'aise sur les fonctions et les raisonnements logiques, même sans être le premier de la classe. La spé maths ouvre des portes (prépa, école d'ingénieurs, école de commerce par la voie scientifique) qui valent souvent l'effort.</P>
        <P><strong>Évitez-la si :</strong> votre enfant est à 7 de moyenne en seconde avec des blocages profonds sur les bases. Prendre la spé pour "voir" sans travail sérieux mène souvent à un abandon en première qui complique le dossier Parcoursup.</P>
        <P>Dans le doute, une ou deux séances de diagnostic avec un prof particulier permettent de répondre à cette question de façon claire et honnête.</P>

        <H2>4. La méthode pour redresser la barre en cours d'année</H2>
        <P>Si la moyenne chute sous 10 dès le premier trimestre à Perpignan, voici l'approche que j'applique :</P>
        <UL>
          <LI><strong>Semaine 1 :</strong> diagnostic sur un devoir récent. Identifier les trois chapitres les plus défaillants.</LI>
          <LI><strong>Semaines 2-5 :</strong> reprise ciblée de ces trois chapitres, en partant des bases du collège si nécessaire.</LI>
          <LI><strong>Semaines 6-10 :</strong> travail sur les chapitres en cours, aligné sur le programme de la classe.</LI>
          <LI><strong>À partir de janvier :</strong> introduction progressive des annales et des exercices type DS.</LI>
        </UL>
        <P>Dans 80 % des cas, une heure de soutien hebdomadaire bien ciblée suffit à remonter de 3 à 5 points de moyenne entre le premier et le troisième trimestre.</P>

        <Q>"En septembre, ma fille était à 8 en maths en seconde. Elle trouvait ça incompréhensible — elle avait eu 14 au brevet. En mars, elle était à 13 et a pris la spé maths en première sans hésiter." — Parent d'une élève au lycée François Arago</Q>

        <H2>Conclusion</H2>
        <P>La seconde n'est pas une fatalité. C'est une transition qui se gère — à condition de ne pas attendre le deuxième semestre pour réagir. Si les premières notes sont décevantes, le plus efficace reste de poser un diagnostic rapide et de corriger le tir sans tarder. La première rencontre est offerte.</P>
      </>
    ),
    faq: [
      { q: "À quel moment s'inquiéter en seconde ?", a: "Dès la fin octobre, si la moyenne du premier devoir est sous 10 et que l'élève ne comprend pas ses erreurs. Ne pas attendre le bulletin de novembre." },
      { q: "Mon enfant a eu 15 au brevet mais galère en seconde, c'est normal ?", a: "Oui, très fréquent. Le brevet et la seconde n'évaluent pas les mêmes compétences. La rupture pédagogique est réelle — elle se gère, mais il faut l'anticiper." },
      { q: "Faut-il prendre maths expertes si on choisit la spé maths ?", a: "Pas automatiquement. Maths expertes (+3h/semaine) est utile pour viser prépa ou certaines filières sélectives. Pour la majorité des élèves, la spé maths seule est suffisante." },
      { q: "Cours à domicile ou déplacement ?", a: "Je me déplace à domicile dans tout Perpignan et les communes du 66. Pour les élèves plus éloignés, la visio fonctionne très bien." },
    ],
  },

  {
    slug: "soutien-maths-premiere-terminale-perpignan",
    title: "Spé maths en première et terminale à Perpignan : garder le cap jusqu'au bac",
    description:
      "Programme, méthode et organisation pour réussir la spécialité maths en première et terminale à Perpignan. Conseils d'un prof particulier local avec 10 ans d'expérience.",
    date: "2026-04-28",
    category: "Mathématiques",
    readingMinutes: 8,
    cover: "/images/generated-maths-tableau.png",
    intro:
      "La spécialité maths est l'une des plus choisies dans les lycées de Perpignan — et l'une des plus exigeantes. Entre la première et la terminale, le programme double en difficulté. Voici comment la travailler efficacement pour arriver serein au bac.",
    body: (
      <>
        <P>Chaque année, je suis des élèves de première et de terminale spé maths dans les lycées perpignanais. Le constat est toujours le même : les élèves qui réussissent ne sont pas nécessairement ceux qui travaillent le plus — ce sont ceux qui travaillent le mieux. La méthode compte plus que le volume.</P>

        <H2>1. Ce que couvre le programme de première spé maths</H2>
        <P>La première est dense. Les chapitres fondamentaux :</P>
        <UL>
          <LI><strong>Suites numériques</strong> — suites arithmétiques, géométriques, raisonnement par récurrence. Premier chapitre de l'année, souvent bâclé, pourtant incontournable au bac.</LI>
          <LI><strong>Dérivation et applications</strong> — dérivée des fonctions de référence, opérations sur les dérivées, variations, extrema. La base de tout ce qui suit.</LI>
          <LI><strong>Second degré</strong> — résolution, signe de trinôme, applications en physique et en optimisation.</LI>
          <LI><strong>Probabilités conditionnelles</strong> — formule des probabilités totales, indépendance, simulation.</LI>
          <LI><strong>Produit scalaire</strong> — définitions, propriétés, applications géométriques.</LI>
          <LI><strong>Fonctions trigonométriques</strong> — cosinus, sinus, cercle trigonométrique, équations.</LI>
        </UL>

        <H2>2. La transition vers la terminale : ce qui change</H2>
        <P>En terminale, le programme suppose que tout ce qui précède est acquis. C'est rarement le cas — et c'est le premier problème à régler dès septembre.</P>
        <P>Les chapitres de terminale les plus exigeants :</P>
        <UL>
          <LI><strong>Limites et continuité</strong> — notion de limite, formes indéterminées, comparaison de fonctions. Très abstrait pour beaucoup d'élèves.</LI>
          <LI><strong>Dérivation avancée, intégration</strong> — primitives, calcul d'aire, intégrale de référence. L'intégration est souvent le chapitre le plus redouté.</LI>
          <LI><strong>Fonction exponentielle et logarithme</strong> — propriétés, équations, inéquations, croissance comparée.</LI>
          <LI><strong>Géométrie dans l'espace</strong> — vecteurs 3D, droites et plans, distances. Les exercices combinent plusieurs notions, ce qui déroute.</LI>
          <LI><strong>Probabilités — lois continues</strong> — loi normale, loi exponentielle, intervalles de fluctuation.</LI>
        </UL>

        <H2>3. L'organisation qui marche sur deux ans</H2>
        <P>Voici le rythme que j'applique avec mes élèves perpignanais :</P>
        <UL>
          <LI><strong>En première</strong> : une séance d'1h par semaine en suivi régulier, deux en période de DS. Objectif : ne jamais laisser un chapitre incompris plus de deux semaines.</LI>
          <LI><strong>Été entre la première et la terminale</strong> : deux ou trois séances de consolidation sur les chapitres les plus fragiles. Un été bien ciblé vaut un trimestre de rattrappage.</LI>
          <LI><strong>En terminale (sept. à mars)</strong> : suivi hebdomadaire, introduction progressive des annales à partir de janvier.</LI>
          <LI><strong>Avril-mai</strong> : annales en conditions réelles, correction en direct, travail sur la gestion du temps.</LI>
        </UL>

        <H2>4. Les erreurs qui coûtent des points au bac</H2>
        <UL>
          <LI><strong>Sauter les justifications.</strong> Le bac maths note la rédaction. Une bonne réponse sans justification perd des points.</LI>
          <LI><strong>Abandonner un exercice dès la question 2.</strong> Les sous-questions d'un exercice sont souvent indépendantes — il faut toujours lire la suite.</LI>
          <LI><strong>Négliger les probabilités.</strong> Le chapitre probabilités représente souvent 25 à 30 % de la note finale. C'est là que se joue la mention.</LI>
          <LI><strong>Oublier les hypothèses.</strong> Théorème des valeurs intermédiaires, théorème de Rolle — invoquer un théorème sans ses hypothèses, c'est perdre le point.</LI>
        </UL>

        <Q>"J'ai accompagné un élève du lycée Aristide Maillol qui était à 9 en première. En terminale, il a eu 17 au bac de spé maths. La différence ? Il a appris à rédiger ses démonstrations et a fait une annale par semaine à partir de janvier." — Témoignage d'un suivi sur deux ans</Q>

        <H2>Conclusion</H2>
        <P>La spé maths se gagne sur deux ans, pas dans les trois dernières semaines. Si votre enfant est en première ou en terminale à Perpignan et que les résultats ne correspondent pas à son potentiel, n'hésitez pas à m'appeler. La première séance de 30 minutes est offerte.</P>
      </>
    ),
    faq: [
      { q: "À partir de quel niveau prendre un soutien en spé maths ?", a: "Dès que la moyenne est sous 12 et que l'élève ne comprend pas ses erreurs en devoir. Sous 10, c'est urgent." },
      { q: "Peut-on rattraper une première année faible en terminale ?", a: "Oui, mais ça demande un travail ciblé dès juillet. J'ai vu des rattrapages spectaculaires — à condition de ne pas attendre octobre." },
      { q: "Comment se prépare le grand oral en maths ?", a: "Choix d'une question (liée au programme + curiosité personnelle), structure de la présentation de 10 minutes, anticipation des questions du jury. Je prépare cet oral avec mes élèves à partir de février." },
      { q: "Cours individuels ou en groupe ?", a: "Exclusivement individuels. Les besoins en spé maths sont trop spécifiques pour qu'un cours collectif soit réellement efficace." },
    ],
  },

  {
    slug: "cours-maths-college-perpignan",
    title: "Soutien en maths au collège à Perpignan : intervenir tôt pour éviter le décrochage",
    description:
      "Quand et comment prendre un prof particulier en maths au collège à Perpignan ? De la 6ème à la 3ème, méthode et conseils pour éviter que les lacunes s'accumulent.",
    date: "2026-04-14",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-maths-tableau.png",
    intro:
      "Les lacunes en maths au collège ne disparaissent pas — elles s'accumulent. Un blocage en 5ème sur les fractions devient une catastrophe en 3ème sur les équations. À Perpignan, j'interviens régulièrement dès la 6ème pour éviter que ces lacunes s'installent. Voici quand agir et comment.",
    body: (
      <>
        <P>Dans les collèges de Perpignan — Jean Moulin, Pons, La Garrigole, Joseph Sébastien Pons à Toulouges, les collèges de Cabestany ou de Saint-Estève — le décrochage en maths suit toujours le même chemin : une notion mal comprise, jamais totalement résolue, qui devient le point aveugle sur lequel tous les chapitres suivants vont buter.</P>

        <H2>1. Les points de rupture par niveau</H2>
        <H3>6ème — La transition primaire/collège</H3>
        <P>Les fractions et les nombres décimaux sont les premiers pièges. Un élève qui n'a pas automatisé les opérations sur les fractions en 6ème va souffrir en 5ème sur les nombres relatifs et en 4ème sur les équations.</P>

        <H3>5ème — Les nombres relatifs et la proportionnalité</H3>
        <P>La règle des signes dans la multiplication est étonnamment mal maîtrisée encore en 3ème. La proportionnalité, elle, revient sous toutes ses formes jusqu'en terminale.</P>

        <H3>4ème — Le calcul littéral et les équations</H3>
        <P>C'est ici que la rupture est la plus nette. Développer, factoriser, résoudre une équation : des compétences fondamentales que beaucoup d'élèves abordent la 3ème sans les maîtriser.</P>

        <H3>3ème — Le brevet et la préparation à la seconde</H3>
        <P>Le brevet de maths se prépare dès la 5ème, mais se rattrape encore en 3ème si l'intervention est ciblée. Le vrai enjeu de la 3ème, c'est la seconde qui suit.</P>

        <H2>2. Les signaux qui doivent alerter les parents</H2>
        <UL>
          <LI>Une moyenne qui descend sous 10 sur un trimestre.</LI>
          <LI>L'élève dit ne "rien comprendre" au cours depuis plusieurs semaines.</LI>
          <LI>Les devoirs maison sont copiés ou laissés en blanc.</LI>
          <LI>L'élève évite les interrogations ou invente des raisons d'absence.</LI>
          <LI>Les notes des devoirs surveillés sont systématiquement inférieures à celles des devoirs maison.</LI>
        </UL>

        <H2>3. Pourquoi agir tôt change tout</H2>
        <P>La différence entre une intervention en 5ème et une intervention en 3ème, c'est souvent :</P>
        <UL>
          <LI>En 5ème : 6 à 8 séances pour combler les lacunes et reprendre confiance.</LI>
          <LI>En 3ème : 15 à 20 séances pour rattraper trois ans de lacunes accumulées, souvent dans l'urgence du brevet.</LI>
        </UL>
        <P>Le coût — en temps, en énergie et en argent — d'une intervention tardive est toujours bien supérieur à celui d'une intervention préventive.</P>

        <H2>4. Ce qu'on travaille en soutien au collège</H2>
        <UL>
          <LI>Reprise des bases manquantes (parfois jusqu'à deux ou trois années en arrière).</LI>
          <LI>Décorticage du cours du jour, refait autrement quand il est mal compris.</LI>
          <LI>Exercices gradués, du plus simple au type brevet.</LI>
          <LI>Méthode de rédaction : comment présenter une réponse proprement pour ne pas perdre les points de forme.</LI>
          <LI>Préparation spécifique au brevet pour les 3ème.</LI>
        </UL>

        <Q>"Mon fils était à 7 en maths en 4ème, en grande souffrance. Cinq séances ont suffi à débloquer les fractions et les équations — les deux nœuds qui bloquaient tout. Il a fini l'année à 13." — Parent d'un élève au collège Jean Moulin, Perpignan</Q>

        <H2>Conclusion</H2>
        <P>Le collège est le moment où les lacunes en maths s'installent ou se règlent. Agir tôt, ciblé, avec méthode, évite des années de souffrance scolaire — et prépare un lycée serein. Si vous êtes dans cette situation, appelez-moi : la première rencontre de 30 minutes est offerte et permet de poser un plan clair dès la première séance.</P>
      </>
    ),
    faq: [
      { q: "Peut-on prendre un soutien en maths dès la 6ème ?", a: "Oui — et c'est souvent là que c'est le plus efficace. Une intervention courte en 6ème ou 5ème évite des années de difficulté." },
      { q: "Comment différencier une difficulté passagère d'un vrai blocage ?", a: "Si la difficulté dure plus d'un chapitre et que l'élève ne peut pas expliquer ce qu'il ne comprend pas, c'est généralement un blocage plus profond qui mérite un diagnostic." },
      { q: "Mon enfant ne veut pas de cours particuliers, que faire ?", a: "C'est fréquent. Le plus souvent, la résistance tient à la peur de se retrouver face à ses lacunes. La première séance, informelle et sans pression, désamorce souvent ça." },
      { q: "Une heure par semaine suffit-elle ?", a: "Dans la grande majorité des cas au collège, oui — à condition que ce soit régulier et accompagné d'un travail personnel entre les séances." },
    ],
  },

  {
    slug: "preparer-brevet-maths-perpignan",
    title: "Préparer le brevet des collèges en maths à Perpignan : méthode et planning",
    description:
      "Comment préparer efficacement l'épreuve de maths au brevet des collèges à Perpignan ? Programme, planning, annales, pièges à éviter. Guide par un prof particulier local.",
    date: "2026-03-28",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-etudiant-travail.png",
    intro:
      "Le brevet des collèges en maths est souvent sous-estimé. Pourtant, c'est le premier examen officiel — et la façon dont on le prépare conditionne souvent les habitudes de travail pour le lycée. Voici comment l'aborder sereinement, depuis Perpignan.",
    body: (
      <>
        <P>Le brevet de maths compte pour 100 points sur les 800 du diplôme national du brevet (DNB). Ce n'est pas l'épreuve la plus lourde — mais c'est celle qui révèle le plus clairement l'état réel des acquis mathématiques d'un élève avant le lycée.</P>

        <H2>1. Ce que couvre le brevet de maths</H2>
        <P>L'épreuve dure 2h et comporte plusieurs exercices indépendants couvrant l'ensemble du programme de 3ème. Les grands thèmes :</P>
        <UL>
          <LI><strong>Calcul numérique et algébrique</strong> — fractions, puissances, racines, développement/factorisation.</LI>
          <LI><strong>Équations et systèmes</strong> — résolution d'équations du premier et second degré, systèmes d'équations.</LI>
          <LI><strong>Géométrie</strong> — Thalès, Pythagore, trigonométrie (sin, cos, tan), cercles, transformations.</LI>
          <LI><strong>Fonctions</strong> — lecture graphique, calcul d'images et d'antécédents, fonctions linéaires et affines.</LI>
          <LI><strong>Statistiques et probabilités</strong> — tableaux, diagrammes, moyenne, médiane, fréquences.</LI>
          <LI><strong>Algorithmique</strong> — lecture et complétion d'un programme simple (Scratch ou pseudo-code).</LI>
        </UL>

        <H2>2. Un planning réaliste de janvier à juin</H2>
        <UL>
          <LI><strong>Janvier</strong> : diagnostic sur une annale récente. Identifier les 3 chapitres les plus fragiles.</LI>
          <LI><strong>Février</strong> : reprise ciblée de ces 3 chapitres. Exercices du manuel, pas encore d'annales entières.</LI>
          <LI><strong>Mars</strong> : travail sur les chapitres en cours (dernier trimestre), suivi du cours de classe.</LI>
          <LI><strong>Avril</strong> : introduction des annales. Une annale complète par semaine, corrigée en détail.</LI>
          <LI><strong>Mai</strong> : annales en conditions réelles (chronomètre, sans aide). Identification des derniers points faibles.</LI>
          <LI><strong>Deux semaines avant</strong> : relecture des fiches, calcul mental, gestion du stress.</LI>
        </UL>

        <H2>3. Les pièges classiques au brevet de maths</H2>
        <UL>
          <LI><strong>Mal lire l'énoncé.</strong> Beaucoup d'erreurs viennent d'une lecture trop rapide — confondre "développer" et "factoriser", oublier une condition de l'exercice.</LI>
          <LI><strong>Abandonner trop vite.</strong> Le brevet est conçu pour que chaque question soit atteignable. Même partiellement répondue, une question rapporte des points.</LI>
          <LI><strong>Négliger la présentation.</strong> Une réponse juste mal présentée perd des points. Une réponse fausse mais bien rédigée en gagne.</LI>
          <LI><strong>Oublier les unités.</strong> En géométrie, en statistiques — toujours préciser l'unité de la réponse.</LI>
          <LI><strong>Ne pas vérifier.</strong> Les 10 dernières minutes d'une épreuve de 2h permettent souvent de corriger des erreurs d'étourderie.</LI>
        </UL>

        <H2>4. Les ressources gratuites pour s'entraîner</H2>
        <P>Quelques outils que je recommande à mes élèves perpignanais :</P>
        <UL>
          <LI><strong>Annales officielles</strong> — disponibles sur eduscol.education.fr, avec corrigés.</LI>
          <LI><strong>Mathenpoche / Labomep</strong> — exercices interactifs par chapitre, gratuits.</LI>
          <LI><strong>YouTube (chaînes maths)</strong> — Yvan Monka et e-math pour des vidéos de cours courtes et claires.</LI>
        </UL>

        <Q>"Ma fille avait raté son brevet blanc de maths en mars avec 8/20. Six séances de préparation ciblée plus tard — focus sur Thalès, les équations et les probabilités — elle a eu 15 au vrai brevet. Le changement de méthode a tout fait." — Maman d'une élève en 3ème à Perpignan</Q>

        <H2>Conclusion</H2>
        <P>Le brevet de maths se prépare avec méthode et régularité. Six à dix séances bien ciblées entre janvier et juin suffisent dans la plupart des cas à passer d'une moyenne fragile à une note solide. Si vous voulez poser un diagnostic et construire un plan de travail pour votre enfant, la première rencontre est offerte.</P>
      </>
    ),
    faq: [
      { q: "Quelle note viser au brevet de maths ?", a: "Idéalement au-dessus de 12 pour aborder la seconde avec confiance. En dessous de 10, c'est un signal fort que des lacunes importantes persistent." },
      { q: "Le brevet de maths est-il difficile ?", a: "L'épreuve est accessible si on a suivi le programme de 3ème. Les difficultés viennent souvent de lacunes du collège plus que de la 3ème elle-même." },
      { q: "Combien de séances pour préparer le brevet ?", a: "En général 6 à 10 séances, selon le niveau de départ et la régularité du travail entre les séances." },
      { q: "Faut-il refaire toutes les annales ?", a: "Non — mieux vaut 4 annales bien analysées et corrigées que 10 annales faites rapidement sans retour. La qualité prime sur la quantité." },
    ],
  },

  {
    slug: "cours-maths-prepa-hec-perpignan",
    title: "Maths en prépa HEC à Perpignan : survivre aux maths sup et maths spé",
    description:
      "Cours particuliers de maths en prépa HEC voie scientifique et ECG à Perpignan. Analyse, algèbre, probabilités, oraux : méthode et conseils d'un ancien préparationnaire.",
    date: "2026-03-20",
    category: "Mathématiques",
    readingMinutes: 8,
    cover: "/images/generated-maths-tableau.png",
    intro:
      "La prépa HEC voie scientifique, c'est deux ans intenses de maths qui ne ressemblent à rien de ce qu'on a fait au lycée. J'y suis passé — maths sup et maths spé à Emmanuel d'Alzon, Nîmes — et j'accompagne depuis dix ans des préparationnaires du Roussillon et d'ailleurs. Voici ce qu'il faut savoir.",
    body: (
      <>
        <P>La classe préparatoire HEC voie scientifique (et depuis 2021 la voie ECG) fait des maths un outil de sélection redoutable. Pas parce que les notions sont inaccessibles — mais parce que la vitesse, la profondeur et les exigences de rédaction dépassent tout ce qu'on a connu avant.</P>

        <H2>1. Ce qui change entre le lycée et la prépa en maths</H2>
        <UL>
          <LI><strong>Le rythme.</strong> En prépa, on avance trois fois plus vite qu'en terminale. Un chapitre mal digéré en semaine 2 vous poursuit jusqu'aux concours.</LI>
          <LI><strong>La profondeur.</strong> En terminale, savoir appliquer une formule suffit souvent. En prépa, il faut comprendre pourquoi elle fonctionne, connaître ses conditions d'application, et savoir la démontrer.</LI>
          <LI><strong>La rédaction.</strong> Les copies de prépa sont lues par des correcteurs exigeants. Une démonstration juste mais mal rédigée perd la moitié de ses points.</LI>
          <LI><strong>Les oraux.</strong> Les concours des grandes écoles de commerce (HEC, ESSEC, ESCP) incluent des oraux de maths. Ce sont souvent les oraux qui font la différence à niveau de copie égal.</LI>
        </UL>

        <H2>2. Le programme de maths sup (1ère année)</H2>
        <P>Voici les grands chapitres que j'ai travaillés en prépa et que j'accompagne maintenant :</P>
        <UL>
          <LI><strong>Analyse</strong> : suites et séries, limites, continuité, dérivabilité, développements limités, intégration (Riemann, intégrales généralisées).</LI>
          <LI><strong>Algèbre</strong> : structures algébriques, espaces vectoriels, applications linéaires, matrices, déterminants, réduction des endomorphismes.</LI>
          <LI><strong>Probabilités</strong> : variables aléatoires discrètes et continues, lois usuelles, convergence (loi des grands nombres, théorème central limite).</LI>
          <LI><strong>Géométrie</strong> : géométrie euclidienne et affine, produit scalaire, produit vectoriel, courbes paramétrées.</LI>
        </UL>

        <H2>3. Les pièges les plus fréquents en maths sup</H2>
        <UL>
          <LI><strong>Bachoter les résultats sans comprendre les démonstrations.</strong> En oral, un jury HEC vous demandera de justifier chaque étape. Si vous ne comprenez pas pourquoi un théorème est vrai, vous ne saurez pas le redémontrer sous pression.</LI>
          <LI><strong>Négliger l'algèbre linéaire.</strong> Les matrices et les espaces vectoriels semblent abstraits en début d'année. Ils pèsent pourtant lourd aux concours.</LI>
          <LI><strong>Sous-estimer les développements limités.</strong> Outil de calcul redoutablement efficace, les DL sont systématiquement présents aux concours. Les maîtriser à la perfection fait gagner un temps précieux.</LI>
          <LI><strong>Attendre d'être perdu pour chercher de l'aide.</strong> En prépa, être perdu pendant deux semaines peut prendre un mois à rattraper. Il faut agir dès la première incompréhension.</LI>
        </UL>

        <H2>4. Comment je travaille avec les préparationnaires</H2>
        <P>Mon accompagnement des étudiants en prépa HEC se fait sur deux axes :</P>
        <P><strong>Axe 1 — Suivi hebdomadaire :</strong> on reprend le chapitre en cours, on refait les exercices qui ont bloqué, on anticipe la suite. Une ou deux heures par semaine, en visio ou en présentiel.</P>
        <P><strong>Axe 2 — Préparation aux oraux :</strong> à partir de la deuxième année, on travaille spécifiquement le format oral des concours. Résoudre un exercice à voix haute, gérer le silence du jury, rebondir quand on est bloqué — ça s'apprend.</P>

        <Q>"J'étais en maths spé à Perpignan, les oraux de concours me terrifiaient. Quatre séances de préparation ciblées — résolution à voix haute, gestion du jury, reformulation — ont totalement changé ma façon d'aborder l'épreuve. J'ai intégré une école du top 5." — Étudiant en prépa HEC, Perpignan</Q>

        <H2>5. Prépa ou pas prépa depuis Perpignan ?</H2>
        <P>Une question que me posent souvent les lycéens perpignanais et leurs parents : vaut-il mieux faire une prépa à Perpignan, à Montpellier ou ailleurs ? La réponse honnête : les classes prépas parisiennes ou lyonnaises ont plus de ressources, mais une bonne prépa de province avec un étudiant motivé et bien encadré donne d'excellents résultats. L'accompagnement local, en maths comme dans les autres matières, peut faire toute la différence.</P>

        <H2>Conclusion</H2>
        <P>Les maths de prépa HEC ne sont pas impossibles — elles sont exigeantes. La différence entre ceux qui tiennent et ceux qui décrochent n'est pas une question de talent brut : c'est une question de méthode, de régularité, et d'un encadrement qui connaît les pièges. Si vous êtes en prépa ou si vous vous y préparez depuis Perpignan, je suis disponible pour un premier échange.</P>
      </>
    ),
    faq: [
      { q: "Donnez-vous des cours à des étudiants en prépa hors Perpignan ?", a: "Oui, principalement en visio pour les préparationnaires de Montpellier, Toulouse ou Paris. Le format visio est parfaitement adapté à ce niveau." },
      { q: "Préparez-vous spécifiquement les oraux de concours ?", a: "Oui — c'est l'un de mes axes principaux. J'ai passé ces oraux, je sais ce que les jurys cherchent. On travaille la résolution à voix haute, la gestion du temps et le rebond en cas de blocage." },
      { q: "Voie scientifique ou ECG en prépa HEC ?", a: "Les deux ont leurs spécificités en maths. La voie scientifique est plus intensive en analyse et algèbre. L'ECG intègre plus de statistiques et de maths appliquées à l'économie. Je travaille les deux." },
      { q: "À quel rythme prendre des cours particuliers en prépa ?", a: "Une à deux heures par semaine suffisent en suivi régulier. En période de concours blancs ou à l'approche des écrits, on peut passer à deux ou trois heures ponctuellement." },
    ],
  },

  {
    slug: "de-7-a-15-spe-maths-terminale-perpignan",
    title: "De 7 à 15 en spé maths terminale à Perpignan : le parcours de Lucas en 4 mois",
    description:
      "Comment Lucas, élève au lycée François Arago à Perpignan, est passé de 7 à 15 en spé maths terminale en 4 mois. Méthode, organisation et déclic.",
    date: "2026-05-22",
    category: "Mathématiques",
    readingMinutes: 7,
    cover: "/images/generated-etudiant-travail.png",
    intro:
      "En novembre, la mère de Lucas m'a contacté. Son fils était à 7 de moyenne en spé maths en terminale au lycée François Arago. Il voulait faire une prépa. Il avait quatre mois pour tout renverser. Voici exactement ce qu'on a fait — et ce que ça a donné.",
    body: (
      <>
        <P>Lucas n'était pas un mauvais élève. Il avait eu 13 au bac de première, s'était bien débrouillé en français et en philo. Mais les maths de terminale l'avaient perdu quelque part entre septembre et octobre — et il ne savait pas exactement où.</P>

        <H2>La première séance : poser le vrai diagnostic</H2>
        <P>La première heure n'a pas servi à faire des exercices. On a repris ensemble son dernier devoir noté — un 6/20 sur les suites et les fonctions exponentielles — et on a cherché ensemble ce qui avait vraiment bloqué.</P>
        <P>Le résultat du diagnostic était clair : Lucas maîtrisait mal la dérivation, qu'il avait pourtant vue en première. Comme il n'avait jamais vraiment automatisé les formules de dérivée, chaque exercice de terminale qui nécessitait une dérivée — c'est-à-dire presque tous — lui coûtait un temps et une énergie excessifs. Il n'avait pas un problème de terminale. Il avait un problème de première.</P>

        <H2>Les 4 premières semaines : reprendre les bases sans dramatiser</H2>
        <P>On a passé les quatre premières séances sur un seul objectif : rendre les dérivées automatiques. Pas en les apprenant par cœur — en les comprenant. Pourquoi la dérivée de x² est 2x. Ce que ça représente géométriquement. Comment ça se comporte sur un tableau de variations.</P>
        <P>Résultat du premier DS après ce travail : 11/20. Lucas était surpris. Il avait l'impression de ne pas avoir "fait" de terminale depuis un mois. Pourtant, les points étaient là.</P>

        <H2>Décembre-janvier : entrer dans le programme de terminale</H2>
        <P>À partir de décembre, les bases étant consolidées, on a pu attaquer le programme de terminale à vitesse normale. Fonctions exponentielle et logarithme, intégration, probabilités.</P>
        <P>La méthode : chaque semaine, une heure de cours particulier le jeudi soir, et un exercice type DS à faire seul le week-end. Pas plus. La régularité prime sur l'intensité.</P>
        <P>En janvier, Lucas avait 13 à son DS de probabilités. Il commençait à voir que les maths, c'était de la logique — pas de la magie réservée à quelques-uns.</P>

        <H2>Février-mars : les annales et la gestion du temps</H2>
        <P>À partir de février, on a introduit les annales. Pas pour "faire des annales" — pour apprendre à lire un sujet de bac, à repérer les questions accessibles, à ne pas s'enliser sur une sous-question difficile.</P>
        <P>C'est souvent là que se joue la note finale : pas sur la maîtrise des notions, mais sur la stratégie d'examen. Lucas apprenait à sauter une question bloquante pour revenir dessus plus tard, à soigner sa présentation même sur les exercices partiellement réussis, à relire les 15 dernières minutes.</P>

        <H2>Le résultat</H2>
        <P>Bac de spécialité mathématiques, juin 2026 : <strong>15/20</strong>.</P>
        <P>Lucas a pris une prépa ECG à Montpellier à la rentrée. Il m'a envoyé un message la semaine après les résultats : "Je pensais que les maths c'était pas pour moi. En fait c'était juste que personne ne m'avait expliqué pourquoi ça marchait."</P>

        <Q>"Mon fils était à 7 en novembre. Je ne pensais pas qu'on pouvait encore sauver quelque chose. 15 au bac, c'est au-delà de ce qu'on espérait." — Maman de Lucas, lycée François Arago, Perpignan</Q>

        <H2>Ce qu'on peut retenir</H2>
        <P>Le parcours de Lucas illustre quelque chose que je vois régulièrement : les difficultés en terminale ont presque toujours une origine plus ancienne. Corriger la bonne chose au bon moment — même tardivement — change tout. Si votre enfant est dans une situation similaire, la première rencontre est offerte. On pose le diagnostic ensemble.</P>
      </>
    ),
    faq: [
      { q: "Est-il trop tard pour commencer en novembre ou décembre en terminale ?", a: "Non — Lucas en est la preuve. Quatre mois bien utilisés peuvent transformer une trajectoire. Plus tôt c'est mieux, mais il n'est jamais trop tard pour agir." },
      { q: "Est-ce que tous les élèves peuvent progresser autant ?", a: "La progression dépend du niveau de départ, de la régularité du travail et de l'investissement de l'élève. Une remontée de 7 à 10 est accessible à presque tous. Une remontée à 15 demande en plus de la discipline et une vraie motivation." },
      { q: "Une heure par semaine suffit vraiment ?", a: "Oui, si l'heure est bien ciblée et accompagnée d'un travail personnel entre les séances. L'efficacité prime sur le volume." },
      { q: "Mon enfant est en novembre avec une mauvaise moyenne. Par où commencer ?", a: "Par un diagnostic. Appelez-moi — la première séance de 30 minutes est offerte et permet de poser un plan clair." },
    ],
  },

  {
    slug: "remonter-bts-cg-perpignan-premier-trimestre-rate",
    title: "BTS CG à Perpignan : comment Camille a sauvé son année après un premier trimestre raté",
    description:
      "Camille était à 8 de moyenne en BTS Comptabilité Gestion après le premier trimestre à Perpignan. Voici comment elle a redressé la barre et validé son BTS à la première session.",
    date: "2026-05-21",
    category: "Comptabilité",
    readingMinutes: 7,
    cover: "/images/generated-comptabilite-bureau.png",
    intro:
      "En janvier, Camille m'a contacté après son bulletin du premier trimestre de BTS CG à Perpignan : 8 de moyenne générale, 6 en comptabilité financière, 7 en contrôle de gestion. Elle était à deux doigts d'abandonner. Six mois plus tard, elle valide son BTS à la première session. Voici ce qui s'est passé.",
    body: (
      <>
        <P>Camille avait fait un bac STMG sans option comptabilité. Elle avait choisi le BTS CG parce qu'elle voulait travailler en cabinet d'expertise comptable — le métier de sa tante, qui lui avait dit que c'était un secteur qui recrutait. Ce qu'on ne lui avait pas dit, c'est que sans bases comptables solides, la première année de BTS CG est un mur.</P>

        <H2>Le diagnostic : pas de bases, mais une vraie motivation</H2>
        <P>Quand on s'est rencontrés en janvier, la première chose que j'ai faite, c'est de lui poser une question simple : "Est-ce que tu sais ce que raconte une écriture comptable ?"</P>
        <P>Elle ne savait pas. Comme beaucoup d'étudiants en BTS CG, elle avait appris à "passer des écritures" — débiter 411, créditer 707 — sans comprendre ce que ça signifiait sur la réalité de l'entreprise. Et sans ce sens-là, le reste ne tient pas.</P>
        <P>Bonne nouvelle : Camille était motivée, disciplinée, et elle avait six mois devant elle. C'était suffisant.</P>

        <H2>Janvier-février : repartir du sens</H2>
        <P>On a passé les premières séances sur une seule question : à quoi sert la comptabilité ? Pas les règles, pas les comptes — le sens. Qu'est-ce qu'un achat raconte sur l'entreprise ? Pourquoi on sépare le bilan du compte de résultat ? Qu'est-ce qu'une charge, un produit, une dette ?</P>
        <P>Quand ces questions ont trouvé leurs réponses, quelque chose s'est débloqué. Camille a commencé à "voir" les écritures au lieu de les mémoriser. Les opérations d'inventaire, les amortissements, les provisions — tout est devenu logique.</P>

        <H2>Mars-avril : entrer dans le programme des épreuves</H2>
        <P>À partir de mars, on a travaillé directement sur les épreuves. E4 (traitement comptable et fiscal), E5 (contrôle de gestion et analyse financière). Une annale par semaine, corrigée en direct la séance suivante.</P>
        <P>Le contrôle de gestion lui faisait peur — les coûts complets, le point mort, les budgets. On a pris le problème par le sens encore une fois : pourquoi calcule-t-on un coût complet ? Pour qui ? Avec quelle décision derrière ? Une fois ces questions claires, les calculs sont devenus mécaniques.</P>

        <H2>Mai : la préparation de l'oral E6</H2>
        <P>L'épreuve E6 — l'oral professionnel — est souvent négligée par les étudiants qui se concentrent sur les écrits. C'est une erreur : c'est souvent là que se jouent les points qui font la différence entre un 10 et un 12.</P>
        <P>On a travaillé ensemble la structure de son dossier de stage, les situations professionnelles à présenter, les questions classiques du jury. Trois séances ont suffi à transformer une présentation brouillon en exposé structuré et convaincant.</P>

        <H2>Le résultat</H2>
        <P>BTS CG, session juin 2026 : <strong>validé à la première session</strong>. E4 : 12/20. E5 : 11/20. E6 : 14/20.</P>
        <P>Camille a décroché un poste de collaboratrice comptable dans un cabinet de Perpignan dès le mois de juillet. Elle y est toujours.</P>

        <Q>"En janvier je voulais abandonner. Je ne comprenais rien à la compta et je me disais que c'était pas fait pour moi. Ce qui a tout changé, c'est quand j'ai enfin compris pourquoi on faisait ce qu'on faisait." — Camille, BTS CG Perpignan</Q>

        <H2>Ce qu'on peut retenir</H2>
        <P>Un premier trimestre raté en BTS CG ne condamne pas l'année — à condition d'agir vite et de s'attaquer aux vrais blocages, pas aux symptômes. Si vous êtes étudiant en BTS CG à Perpignan et que vous vous reconnaissez dans cette situation, appelez-moi. La première rencontre est offerte.</P>
      </>
    ),
    faq: [
      { q: "Peut-on vraiment récupérer un BTS CG après un premier trimestre à 8 de moyenne ?", a: "Oui — c'est faisable avec méthode et régularité. Le BTS CG n'est pas un marathon de connaissances ; c'est un diplôme de méthode. La méthode s'apprend." },
      { q: "Combien de séances faut-il pour préparer le BTS CG en rattrappage ?", a: "En général 1 à 2 heures par semaine de janvier à juin, soit 20 à 30 heures au total. C'est suffisant si le travail entre les séances suit." },
      { q: "Faut-il préparer l'E6 avec un prof particulier ?", a: "Pas obligatoirement — mais 2 à 3 séances ciblées sur la structure du dossier et les questions du jury peuvent faire gagner 2 à 3 points sur l'oral." },
      { q: "Mon enfant est en BTS CG et décroche. Quand réagir ?", a: "Dès le premier bulletin inquiétant. Plus on attend, plus le rattrapage est difficile à compresser dans le temps restant." },
    ],
  },

  {
    slug: "enfant-decroche-maths-college-que-faire",
    title: "Mon enfant décroche en maths au collège : par où commencer ?",
    description:
      "Votre enfant décroche en maths au collège à Perpignan ? Ce guide concret pour parents explique comment identifier les vraies causes et agir efficacement — sans dramatiser.",
    date: "2026-05-19",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-maths-tableau.png",
    intro:
      "C'est une des situations les plus difficiles pour un parent : voir son enfant souffrir en maths, ne pas comprendre ce qui se passe, et ne pas savoir par où commencer. Ce guide est là pour vous aider à y voir clair — concrètement, sans jargon.",
    body: (
      <>
        <P>Chaque année, je reçois des dizaines d'appels de parents perpignanais dont l'enfant décroche en maths au collège. La question qui revient toujours : "On fait quoi maintenant ?" Voici les étapes que je recommande systématiquement.</P>

        <H2>Étape 1 : ne pas paniquer, mais ne pas attendre non plus</H2>
        <P>Le décrochage en maths au collège est rarement soudain. Il s'installe progressivement — un chapitre mal compris ici, une notion jamais vraiment acquise là. Quand la moyenne tombe sous 10, c'est souvent le signal que la lacune est là depuis plusieurs mois.</P>
        <P>La bonne nouvelle : ces lacunes sont toujours récupérables. La mauvaise : elles ne se récupèrent pas seules — et elles ne disparaissent pas si on ignore le problème.</P>

        <H2>Étape 2 : comprendre la vraie cause du blocage</H2>
        <P>Avant de chercher un soutien, essayez de comprendre ce qui bloque vraiment. Posez à votre enfant quelques questions simples :</P>
        <UL>
          <LI>"C'est quel chapitre que tu ne comprends pas ?"</LI>
          <LI>"Est-ce que tu comprends le cours en classe ou tu décroches pendant l'explication ?"</LI>
          <LI>"Tu arrives à faire les exercices du manuel seul, ou tu bloques dès le début ?"</LI>
        </UL>
        <P>Si votre enfant ne sait pas répondre à ces questions — s'il dit "je comprends rien" de façon globale — c'est généralement le signe d'un blocage profond qui remonte à plusieurs chapitres ou plusieurs années en arrière.</P>

        <H2>Étape 3 : regarder les devoirs et les copies rendues</H2>
        <P>Demandez à voir les derniers devoirs surveillés. Cherchez des patterns :</P>
        <UL>
          <LI>Les erreurs sont-elles toujours dans les mêmes types d'exercices ?</LI>
          <LI>Y a-t-il des erreurs de calcul basiques (multiplication, fractions) sur des exercices du niveau du cours ?</LI>
          <LI>Les exercices sont-ils laissés en blanc ou tentés sans méthode ?</LI>
          <LI>Les corrections du professeur sont-elles comprises ou ignorées ?</LI>
        </UL>
        <P>Ces indices permettent souvent de localiser précisément le niveau où la difficulté s'est installée.</P>

        <H2>Étape 4 : choisir le bon type de soutien</H2>
        <P>Tout dépend de la gravité de la situation :</P>
        <UL>
          <LI><strong>Moyenne entre 10 et 13, difficultés sur un ou deux chapitres :</strong> un soutien léger (une heure toutes les deux semaines) suffit souvent à maintenir le cap.</LI>
          <LI><strong>Moyenne entre 7 et 10, difficultés étendues :</strong> un suivi hebdomadaire est recommandé, avec reprise des bases.</LI>
          <LI><strong>Moyenne sous 7, blocage global :</strong> il faut un diagnostic approfondi et un plan de travail structuré. Souvent, on remonte 1 à 2 ans en arrière pour trouver le vrai point de départ.</LI>
        </UL>

        <H2>Étape 5 : impliquer votre enfant, pas juste l'inscrire</H2>
        <P>Un soutien imposé à un élève qui n'y voit pas d'intérêt marche rarement. Avant de chercher un prof particulier, parlez à votre enfant :</P>
        <UL>
          <LI>Expliquez-lui que ce n'est pas une punition, mais une aide pour débloquer quelque chose de précis.</LI>
          <LI>Demandez-lui ce qu'il voudrait comprendre, ce qui lui manque.</LI>
          <LI>Proposez-lui d'assister à la première séance de diagnostic — souvent, voir qu'on avance déjà sur le premier rendez-vous est le déclic.</LI>
        </UL>

        <Q>"Ma fille refusait catégoriquement de prendre des cours. Elle a accepté de 'juste essayer une fois'. La première séance, elle a enfin compris Thalès — quelque chose qui bloquait depuis des mois. Elle a continué d'elle-même." — Maman d'une élève en 4ème, Perpignan</Q>

        <H2>La première rencontre : sans engagement, avec un plan</H2>
        <P>La façon dont je travaille : la première rencontre de 30 minutes est offerte. On regarde ensemble un devoir récent, on identifie ce qui bloque vraiment, et on pose un plan clair pour la suite. Si on décide de continuer, c'est sans engagement — séance par séance. Si une autre solution convient mieux, je l'oriente vers elle sans regret.</P>
      </>
    ),
    faq: [
      { q: "À quel moment le décrochage devient-il sérieux ?", a: "Quand la moyenne est sous 10 depuis plus d'un trimestre et que l'élève ne peut pas expliquer ses erreurs. En dessous de 8, il faut agir sans attendre." },
      { q: "Faut-il prévenir le professeur de la classe ?", a: "Oui, c'est utile. Le prof peut indiquer précisément ce qu'il attend et les erreurs récurrentes qu'il observe. Je travaille en cohérence avec le cours de classe, pas en parallèle." },
      { q: "Mon enfant dit qu'il comprend en classe mais ne sait pas faire les exercices. Pourquoi ?", a: "C'est très fréquent. Comprendre une explication et pouvoir l'appliquer seul sont deux compétences différentes. Il manque généralement des automatismes qui se construisent avec la pratique." },
      { q: "Peut-on faire les séances en visio si on est loin de Perpignan ?", a: "Oui, pour les collégiens avec un bon niveau d'autonomie. Pour les plus jeunes ou les cas de blocage profond, le présentiel est souvent plus efficace." },
    ],
  },

  {
    slug: "reconversion-comptabilite-42-ans-perpignan",
    title: "Se reconvertir en comptabilité à 42 ans à Perpignan : le parcours de Nathalie",
    description:
      "Nathalie, ancienne commerciale à Perpignan, s'est reconvertie en comptabilité à 42 ans. DCG, financement CPF, organisation : son parcours concret, sans filtre.",
    date: "2026-05-17",
    category: "Reconversion",
    readingMinutes: 8,
    cover: "/images/generated-comptabilite-bureau.png",
    intro:
      "Nathalie avait 42 ans, quinze ans d'expérience comme commerciale dans une entreprise de négoce de Perpignan, et une certitude : elle voulait changer de métier. Elle avait repéré que les cabinets comptables du 66 cherchaient désespérément du monde. Elle m'a contacté en septembre. En juin, elle avait validé ses trois premières UE du DCG.",
    body: (
      <>
        <P>La question que Nathalie m'a posée lors de notre premier échange était directe : "J'ai zéro base en comptabilité. Est-ce que c'est réaliste à mon âge ?" Ma réponse, tout aussi directe : oui — à condition d'avoir un plan clair et d'être prête à travailler sérieusement.</P>

        <H2>Le point de départ : zéro base, mais de vrais atouts</H2>
        <P>Nathalie n'avait jamais fait de comptabilité. Mais elle avait quinze ans d'expérience commerciale, elle savait lire un compte de résultat sommairement, elle était organisée et disciplinée. Dans mon expérience, ce profil réussit souvent mieux en reconversion qu'un étudiant de 20 ans — parce qu'il sait pourquoi il fait ce qu'il fait.</P>
        <P>On a commencé par poser deux questions fondamentales : quel diplôme viser, et comment financer.</P>

        <H2>Le choix du diplôme : DCG en candidat libre</H2>
        <P>Pour Nathalie, le DCG en candidat libre était la meilleure option. Voici pourquoi :</P>
        <UL>
          <LI><strong>Les UE se passent une par une.</strong> Pas besoin de tout valider la même année. On construit le diplôme à son rythme.</LI>
          <LI><strong>Les frais d'inscription sont modiques.</strong> Environ 100 € par UE auprès de l'académie. L'essentiel du budget va au soutien et aux manuels.</LI>
          <LI><strong>Le diplôme est reconnu.</strong> Le DCG grade Licence est respecté dans les cabinets d'expertise comptable — plus que beaucoup de formations courtes.</LI>
          <LI><strong>On peut travailler en même temps.</strong> Nathalie a continué à travailler à mi-temps pendant sa première année de préparation.</LI>
        </UL>

        <H2>Le financement : CPF + débrouillardise</H2>
        <P>Nathalie avait accumulé environ 3 800 € sur son Compte Personnel de Formation. On a utilisé cette somme pour financer une partie du soutien et les manuels. Pour le reste, elle a négocié un accompagnement avec France Travail (elle était en transition professionnelle) qui a complété le financement.</P>
        <P>Coût total de sa première année de préparation au DCG, tout compris : environ 2 200 € à sa charge. Pour une reconversion dans un métier qui recrute, c'est un investissement raisonnable.</P>

        <H2>L'organisation : deux heures par semaine, régulièrement</H2>
        <P>Nathalie travaillait encore à mi-temps. On a calé deux heures de soutien par semaine — le mardi soir et le samedi matin. Entre les séances, elle faisait environ deux heures de travail personnel : reprendre le cours, refaire les exercices, avancer sur les annales.</P>
        <P>On a commencé par l'UE 9 (Introduction à la comptabilité) — la plus accessible — pour construire la confiance et les bases. Puis l'UE 1 (Gestion juridique) et l'UE 4 (Droit fiscal), deux UE où son expérience commerciale lui donnait un avantage réel.</P>

        <H2>Le déclic : quand la compta devient logique</H2>
        <P>Nathalie m'a dit quelque chose d'important lors de notre cinquième séance : "Je commençais à me demander si j'allais y arriver. Et là, tout d'un coup, j'ai compris ce que raconte un bilan. Pas juste les chiffres — ce qu'il dit sur l'entreprise. Et tout le reste a commencé à s'emboîter."</P>
        <P>C'est le moment dont je parle avec tous mes élèves en reconversion. Il arrive toujours — à condition de ne pas lâcher avant.</P>

        <H2>Le résultat</H2>
        <P>Juin 2026 : Nathalie valide ses trois premières UE du DCG. UE 9 : 13/20. UE 1 : 11/20. UE 4 : 12/20. Elle reprend deux UE supplémentaires en septembre, tout en faisant ses premiers stages en cabinet à Perpignan.</P>

        <Q>"À 42 ans, reprendre les études c'est intimidant. Ce qui m'a aidée, c'est d'avoir quelqu'un qui n'a jamais sous-estimé ma capacité à y arriver — et qui m'a donné un plan concret dès le premier jour." — Nathalie, ancienne commerciale en reconversion comptable, Perpignan</Q>

        <H2>Ce qu'on peut retenir</H2>
        <P>La reconversion en comptabilité à l'âge adulte est réaliste — à condition d'avoir un plan, un financement et un accompagnement adapté. Si vous êtes dans cette situation à Perpignan, je vous propose une première rencontre offerte pour évaluer votre situation et construire un plan concret.</P>
      </>
    ),
    faq: [
      { q: "Est-il trop tard pour se reconvertir en comptabilité à 40 ans ou plus ?", a: "Non — les cabinets d'expertise comptable du 66 recrutent activement, y compris des profils en reconversion. L'expérience professionnelle est souvent un atout." },
      { q: "Combien de temps faut-il pour valider le DCG complet ?", a: "En moyenne 3 à 5 ans en candidat libre, selon le rythme de validation des UE. Les candidats les plus motivés valident 3 à 4 UE par an." },
      { q: "Le CPF couvre-t-il les cours particuliers pour le DCG ?", a: "Pas directement. Le CPF finance des formations référencées. En revanche, il peut financer une formation officielle (école, CFA) dont le soutien particulier vient en complément." },
      { q: "Faut-il s'inscrire dans une école ou peut-on se préparer seul avec un prof particulier ?", a: "Les deux sont possibles. En candidat libre, on se prépare avec des manuels et un soutien ciblé, sans frais d'école. Ça demande plus de discipline mais c'est souvent plus efficace et moins cher." },
    ],
  },

  {
    slug: "preparer-dcg-en-travaillant-perpignan",
    title: "Préparer le DCG en travaillant à plein temps : comment Thomas a validé 4 UE en un an",
    description:
      "Thomas, salarié à Perpignan, a préparé et validé 4 UE du DCG en un an tout en travaillant. Organisation, méthode, sacrifices : son témoignage honnête.",
    date: "2026-05-16",
    category: "Comptabilité",
    readingMinutes: 7,
    cover: "/images/generated-etudiant-travail.png",
    intro:
      "Thomas avait 29 ans, un poste de comptable auxiliaire dans une PME de Cabestany, et une ambition : valider le DCG pour évoluer vers un poste de chef comptable. Problème : il travaillait 35 heures par semaine et avait peu de temps. Voici comment il a validé 4 UE en un an — sans sacrifier sa vie personnelle.",
    body: (
      <>
        <P>Thomas n'était pas parti de zéro. Il avait fait un BTS CG cinq ans plus tôt, et les 3 UE du DCG validées d'office (UE 2, UE 3, UE 6 partiellement) lui donnaient un avantage. Mais reprendre des études après cinq ans de travail, c'est une autre discipline que d'être étudiant à temps plein.</P>

        <H2>L'organisation : quand travailler sur le DCG quand on travaille à plein temps ?</H2>
        <P>C'est la question centrale. Thomas m'a présenté son emploi du temps dès la première séance. On a identifié ensemble quatre créneaux réalistes :</P>
        <UL>
          <LI><strong>Le lundi soir</strong> (séance avec moi, 1h30) — reprise du chapitre de la semaine, questions bloquantes.</LI>
          <LI><strong>Le mercredi soir</strong> (travail seul, 1h) — exercices du manuel sur le chapitre vu le lundi.</LI>
          <LI><strong>Le samedi matin</strong> (travail seul, 2h) — annale ou cas pratique complet.</LI>
          <LI><strong>Le dimanche</strong> (pas de maths) — coupure totale. La régularité tient sur la durée, pas sur le sacrifice permanent.</LI>
        </UL>
        <P>Total : environ 5h de travail par semaine. Pas spectaculaire — mais régulier sur 9 mois, ça représente plus de 180 heures de travail effectif. C'est suffisant pour 4 UE du DCG si le travail est bien ciblé.</P>

        <H2>Le choix des UE : dans quel ordre ?</H2>
        <P>Thomas avait plusieurs UE à valider. On a choisi de commencer par celles où son expérience professionnelle lui donnait une longueur d'avance :</P>
        <UL>
          <LI><strong>UE 9 — Introduction à la comptabilité</strong> : déjà partiellement maîtrisée grâce au BTS. Travail de mise à niveau et de consolidation. Validée avec 14.</LI>
          <LI><strong>UE 10 — Comptabilité approfondie</strong> : plus complexe, mais logique avec les bases du BTS. Validée avec 11.</LI>
          <LI><strong>UE 11 — Contrôle de gestion</strong> : sa spécialité — il faisait déjà du contrôle budgétaire dans son poste. Validée avec 13.</LI>
          <LI><strong>UE 4 — Droit fiscal</strong> : plus théorique, mais très structurée. Validée avec 10.</LI>
        </UL>

        <H2>Les moments de doute : il y en a eu</H2>
        <P>Thomas m'a dit honnêtement qu'en mars, il avait sérieusement envisagé d'abandonner. La charge du travail + les études + la vie de famille (il a deux enfants) était lourde. On a eu une conversation franche : est-ce que l'objectif final valait l'effort ?</P>
        <P>Sa réponse : oui. Mais il a aussi décidé de renoncer à la cinquième UE qu'on avait envisagée, pour ne pas mettre en danger les quatre qui étaient engagées. C'est une décision intelligente — mieux vaut valider 4 UE solidement que d'en rater 5 en s'épuisant.</P>

        <H2>Le résultat</H2>
        <P>Session juin 2026 : <strong>4 UE du DCG validées</strong>. Thomas reprend 3 nouvelles UE en septembre, avec un objectif de finir le DCG complet d'ici deux ans. Il a déjà eu une conversation avec son employeur sur une évolution de poste.</P>

        <Q>"Ce qui a marché, c'est d'avoir un plan réaliste dès le début — pas idéaliste. Je savais exactement quoi faire chaque semaine. Les semaines où j'ai lâché le planning, ça s'est vu immédiatement sur le travail du week-end." — Thomas, salarié en poste et candidat DCG, Perpignan</Q>

        <H2>Ce qu'on peut retenir</H2>
        <P>Préparer le DCG en travaillant, c'est possible — mais ça demande une organisation millimétrée et une sélection rigoureuse des UE à attaquer chaque année. Si vous êtes dans cette situation à Perpignan, je propose un premier diagnostic pour évaluer votre situation, vos UE validées, et construire un plan adapté à votre emploi du temps réel.</P>
      </>
    ),
    faq: [
      { q: "Combien d'UE peut-on raisonnablement préparer par an en travaillant ?", a: "En général 2 à 3 UE par an est un rythme soutenable. 4 est possible avec une bonne organisation, mais demande de bien choisir lesquelles." },
      { q: "Le BTS CG permet-il de valider des UE du DCG d'office ?", a: "Oui : l'UE 2 (Droit des sociétés), l'UE 3 (Management), et une partie de l'UE 6 sont validées d'office avec un BTS CG. C'est un vrai avantage de départ." },
      { q: "Faut-il s'inscrire dans une école pour préparer le DCG ?", a: "Non — le statut de candidat libre permet de se présenter aux épreuves sans formation officielle. Le coût est réduit (environ 100 € par UE d'inscription) et on s'organise à son rythme." },
      { q: "Quelle UE du DCG commencer en priorité ?", a: "Cela dépend de votre profil. Pour quelqu'un qui vient du BTS CG, l'UE 9 ou l'UE 11 sont souvent les plus accessibles en premier. On fait ce choix ensemble au premier diagnostic." },
    ],
  },

  {
    slug: "de-6-en-seconde-a-spe-maths-premiere-perpignan",
    title: "De 6 en seconde à la spé maths en première : comment Inès a tout renversé à Perpignan",
    description:
      "Inès avait 6 de moyenne en maths en seconde au lycée Aristide Maillol à Perpignan. Elle a pris la spé maths en première et s'est maintenue à 12. Le récit d'un renversement.",
    date: "2026-05-13",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-etudiant-travail.png",
    intro:
      "Quand la mère d'Inès m'a appelé en octobre, Inès avait 6 de moyenne en maths en seconde au lycée Aristide Maillol. Sa fille voulait prendre la spé maths en première. Tout le monde autour d'elle lui déconseillait. On a quand même essayé. Voici pourquoi — et ce que ça a donné.",
    body: (
      <>
        <P>Inès n'aimait pas les maths. Elle me l'a dit clairement lors de notre première séance : "Je comprends pas, j'ai jamais compris, et je veux quand même prendre la spé parce que je veux faire médecine." Ce mélange de blocage et de détermination, c'est exactement le profil qui me donne envie de travailler.</P>

        <H2>Le diagnostic : un blocage sur les fonctions, pas sur les maths</H2>
        <P>En regardant ses devoirs, quelque chose est apparu clairement : Inès était à l'aise sur le calcul numérique et les équations simples. Elle n'était pas "nulle en maths". Elle avait un blocage spécifique sur les fonctions — la notion de variation, de tableau de signes, d'étude graphique. Or en seconde, les fonctions représentent environ 40 % du programme.</P>
        <P>Ce n'était pas un problème de fond. C'était un problème de représentation : personne n'avait jamais pris le temps de lui expliquer ce qu'une fonction représentait concrètement — pas juste comment la calculer.</P>

        <H2>Novembre-décembre : reconstruire l'intuition des fonctions</H2>
        <P>On a passé cinq séances sur un seul sujet : comprendre les fonctions. Pas les calculer — les comprendre. Ce que représente f(x). Ce que signifie "f est croissante sur [2;5]". Pourquoi le tableau de variations raconte quelque chose sur la forme d'une courbe.</P>
        <P>On a utilisé des exemples physiques — la vitesse d'une voiture en fonction du temps, la hauteur d'une balle en fonction de la distance — pour rendre abstraite la notion concrète. Et quelque chose s'est débloqué.</P>
        <P>Le devoir de décembre : 13/20 sur un chapitre fonctions. La première bonne note d'Inès de l'année.</P>

        <H2>Janvier-mars : finir la seconde et préparer la décision</H2>
        <P>On a continué le suivi jusqu'en juin. La moyenne d'Inès est montée progressivement : 9 au deuxième trimestre, 11 au troisième. Pas suffisant pour figurer parmi les meilleurs — mais suffisant pour que son professeur reconnaisse une progression réelle et soutienne sa demande de spé maths.</P>
        <P>La vraie question, à partir de mars, était : est-ce qu'Inès était prête pour la spé maths ? Ma réponse : oui — à condition de continuer le suivi en première, et d'attaquer l'été pour consolider les bases de la seconde avant la rentrée.</P>

        <H2>L'été entre la seconde et la première</H2>
        <P>On a fait quatre séances en juillet. Objectif : revoir tous les chapitres clés de la seconde avant la rentrée de première. Fonctions, vecteurs, probabilités. Pas pour tout réviser — pour identifier et combler les deux ou trois points encore fragiles.</P>
        <P>C'est souvent là que se joue la réussite en première : les élèves qui prennent la spé maths sans préparer l'été arrivent en septembre déjà en retard.</P>

        <H2>Le résultat</H2>
        <P>Inès est en première spé maths à Aristide Maillol. À la mi-année, sa moyenne est de <strong>12/20</strong>. Elle suit le rythme, elle comprend les cours, elle fait ses devoirs. Elle n'est pas la première de la classe — mais elle est là, elle avance, et elle sait pourquoi.</P>

        <Q>"Quand j'ai vu 6 sur son bulletin en octobre, j'ai cru que la spé maths était impossible. Ce qui m'a convaincue de continuer, c'est quand j'ai vu son 13 en décembre — et la façon dont elle nous a expliqué l'exercice à table." — Maman d'Inès, lycée Aristide Maillol, Perpignan</Q>

        <H2>Ce qu'on peut retenir</H2>
        <P>Une mauvaise note en seconde n'est pas une condamnation — c'est un diagnostic. Ce qu'il faut, c'est identifier précisément ce qui bloque, travailler dessus avec méthode, et construire la suite sur des bases solides. Si votre enfant est dans cette situation, la première rencontre est offerte.</P>
      </>
    ),
    faq: [
      { q: "Peut-on prendre la spé maths avec une mauvaise moyenne en seconde ?", a: "Oui, si la progression est réelle et que les bases sont en cours de consolidation. Un professeur particulier peut souvent appuyer la demande avec un bilan de progression." },
      { q: "Faut-il forcément travailler pendant l'été entre la seconde et la première ?", a: "Fortement recommandé pour les élèves qui ont eu des difficultés en seconde. Quatre à six séances ciblées en juillet suffisent à consolider les points fragiles avant la rentrée." },
      { q: "Mon enfant veut faire médecine. Faut-il absolument prendre la spé maths ?", a: "Ce n'est pas obligatoire — mais la spé maths est fortement conseillée pour PASS, L.AS et les filières scientifiques. Elle renforce la rigueur de raisonnement utile dans toutes les sciences." },
      { q: "Comment convaincre un enfant réticent de travailler les maths ?", a: "En trouvant un lien entre les maths et ce qui l'intéresse. Pour Inès, c'était la médecine. Relier les maths à un projet concret change souvent le rapport à la matière." },
    ],
  },

  // ── ARTICLES MÉTHODE : DE LA 4ÈME À LA TERMINALE ──────────────────────────

  {
    slug: "identites-remarquables-developper-factoriser",
    title: "Identités remarquables en 4ème — développer et factoriser sans erreur",
    description: "Maîtrisez les trois identités remarquables : (a+b)², (a-b)² et (a+b)(a-b). Méthode pas à pas, exemples corrigés et erreurs classiques à éviter.",
    date: "2026-05-12",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-etudiant-travail.png",
    intro: "Les identités remarquables sont au cœur du programme de 4ème et de 3ème. Mal comprises, elles génèrent des erreurs en cascade jusqu'au lycée. Bien comprises, elles deviennent un outil redoutable pour simplifier n'importe quel calcul algébrique.",
    body: (
      <>
        <H2>Les trois identités à connaître</H2>
        <P>Il n'y en a que trois. Voici comment les lire et pourquoi elles sont vraies :</P>
        <UL>
          <LI><strong>(a + b)² = a² + 2ab + b²</strong> — le carré d'une somme n'est jamais la somme des carrés.</LI>
          <LI><strong>(a − b)² = a² − 2ab + b²</strong> — le carré d'une différence garde le terme du milieu positif.</LI>
          <LI><strong>(a + b)(a − b) = a² − b²</strong> — produit d'une somme et d'une différence = différence de carrés.</LI>
        </UL>
        <svg viewBox="0 0 300 165" width="100%" style={{maxWidth:"380px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Démonstration géométrique de (a+b)²">
          <rect x="40" y="20" width="90" height="90" fill="#fecaca" stroke="#D42E25" strokeWidth="1.5"/>
          <rect x="130" y="20" width="40" height="90" fill="#fef3c7" stroke="#F9BC15" strokeWidth="1.5"/>
          <rect x="40" y="110" width="90" height="40" fill="#fef3c7" stroke="#F9BC15" strokeWidth="1.5"/>
          <rect x="130" y="110" width="40" height="40" fill="#fee2e2" stroke="#D42E25" strokeWidth="1.5"/>
          <text x="85" y="70" textAnchor="middle" fill="#D42E25" fontSize="13" fontWeight="bold">a²</text>
          <text x="150" y="70" textAnchor="middle" fill="#92400e" fontSize="12">ab</text>
          <text x="85" y="135" textAnchor="middle" fill="#92400e" fontSize="12">ab</text>
          <text x="150" y="135" textAnchor="middle" fill="#D42E25" fontSize="12">b²</text>
          <text x="85" y="14" textAnchor="middle" fill="#475569" fontSize="11">a</text>
          <text x="150" y="14" textAnchor="middle" fill="#475569" fontSize="11">b</text>
          <text x="30" y="70" textAnchor="middle" fill="#475569" fontSize="11">a</text>
          <text x="30" y="135" textAnchor="middle" fill="#475569" fontSize="11">b</text>
          <text x="230" y="75" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="bold">(a+b)²</text>
          <text x="230" y="95" textAnchor="middle" fill="#475569" fontSize="11">= a²+2ab+b²</text>
        </svg>

        <H2>Développer — étape par étape</H2>
        <P><strong>Exemple 1 :</strong> Développer (3x + 2)²</P>
        <UL>
          <LI>On identifie : a = 3x, b = 2</LI>
          <LI>(3x + 2)² = (3x)² + 2 × 3x × 2 + 2²</LI>
          <LI>= 9x² + 12x + 4 ✓</LI>
        </UL>
        <P><strong>Exemple 2 :</strong> Développer (5x − 3)²</P>
        <UL>
          <LI>a = 5x, b = 3 → (5x)² − 2×5x×3 + 3² = 25x² − 30x + 9</LI>
        </UL>

        <H2>Factoriser — reconnaître la forme</H2>
        <P>Factoriser c'est l'opération inverse : on part d'une expression développée et on la réécrit comme un produit.</P>
        <P><strong>Exemple :</strong> Factoriser 9x² − 4</P>
        <UL>
          <LI>On reconnaît : 9x² = (3x)² et 4 = 2²</LI>
          <LI>9x² − 4 = (3x + 2)(3x − 2) ✓</LI>
        </UL>
        <P><strong>Exemple :</strong> Factoriser x² + 6x + 9</P>
        <UL>
          <LI>9 = 3², 6x = 2 × x × 3 → carré parfait : (x + 3)²</LI>
        </UL>

        <H2>Les erreurs classiques</H2>
        <UL>
          <LI><strong>(a + b)² ≠ a² + b²</strong> — oublier le terme 2ab est l'erreur numéro 1.</LI>
          <LI><strong>Dans (a − b)², le +b² final est positif</strong> — pas négatif.</LI>
          <LI><strong>Mal identifier a et b</strong> quand l'expression est complexe. Toujours les écrire explicitement avant de commencer.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Faut-il apprendre les identités par cœur ?", a: "Oui — elles réapparaissent dans presque chaque chapitre de 3ème et du lycée. Le réflexe doit devenir automatique." },
      { q: "Comment savoir si je dois développer ou factoriser ?", a: "L'énoncé le précise toujours. Développer = partir d'un produit, arriver à une somme. Factoriser = l'inverse." },
      { q: "La différence de carrés fonctionne aussi pour des calculs numériques ?", a: "Oui : 99 × 101 = (100−1)(100+1) = 10 000 − 1 = 9 999. Très utile en calcul mental." },
    ],
  },

  {
    slug: "fractions-simplifier-additionner-multiplier",
    title: "Les fractions en 4ème — simplifier, additionner, multiplier sans se tromper",
    description: "Comment simplifier, additionner et multiplier des fractions en 4ème. Méthode claire, exemples corrigés pas à pas et erreurs fréquentes à éviter.",
    date: "2026-05-10",
    category: "Mathématiques",
    readingMinutes: 5,
    cover: "/images/generated-etudiant-travail.png",
    intro: "Les fractions bloquent beaucoup d'élèves de 4ème — et les erreurs faites ici persistent souvent jusqu'au lycée. La bonne nouvelle : il n'y a que trois opérations à maîtriser, et chacune suit une règle claire.",
    body: (
      <>
        <H2>Simplifier une fraction</H2>
        <P>Simplifier, c'est diviser le numérateur et le dénominateur par le même nombre (leur PGCD) jusqu'à obtenir une fraction irréductible.</P>
        <UL>
          <LI><strong>Exemple :</strong> Simplifier 18/24</LI>
          <LI>18 = 2 × 9 et 24 = 2 × 12. On divise par 2 → 9/12</LI>
          <LI>9 = 3 × 3 et 12 = 3 × 4. On divise par 3 → 3/4</LI>
          <LI>3 et 4 n'ont pas de diviseur commun : 3/4 est irréductible ✓</LI>
        </UL>

        <H2>Additionner des fractions</H2>
        <P>On ne peut additionner des fractions que si elles ont le <strong>même dénominateur</strong>.</P>
        <UL>
          <LI>Étape 1 : trouver le dénominateur commun (le plus petit commun multiple)</LI>
          <LI>Étape 2 : transformer chaque fraction pour qu'elle l'ait</LI>
          <LI>Étape 3 : additionner uniquement les numérateurs</LI>
        </UL>
        <P><strong>Exemple :</strong> 2/3 + 5/4</P>
        <UL>
          <LI>PPCM(3, 4) = 12</LI>
          <LI>2/3 = 8/12 et 5/4 = 15/12</LI>
          <LI>8/12 + 15/12 = 23/12 ✓</LI>
        </UL>

        <H2>Multiplier des fractions</H2>
        <P>La multiplication est plus simple : on multiplie les numérateurs ensemble, et les dénominateurs ensemble.</P>
        <P><strong>Exemple :</strong> (3/5) × (10/9)</P>
        <UL>
          <LI>Numérateur : 3 × 10 = 30</LI>
          <LI>Dénominateur : 5 × 9 = 45</LI>
          <LI>30/45 → on simplifie par 15 → 2/3 ✓</LI>
        </UL>
        <P><strong>Astuce :</strong> simplifier en croix avant de multiplier pour éviter les grands nombres.</P>

        <H2>Diviser par une fraction</H2>
        <P>Diviser par une fraction = multiplier par son inverse.</P>
        <UL>
          <LI>(2/3) ÷ (4/5) = (2/3) × (5/4) = 10/12 = 5/6 ✓</LI>
        </UL>

        <H2>Les erreurs à ne jamais faire</H2>
        <UL>
          <LI><strong>Additionner numérateurs ET dénominateurs</strong> : 1/2 + 1/3 ≠ 2/5 !</LI>
          <LI><strong>Oublier de réduire au même dénominateur</strong> avant d'additionner.</LI>
          <LI><strong>Simplifier avant de multiplier</strong> n'est pas une erreur — c'est même conseillé pour simplifier les calculs.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Qu'est-ce que le PGCD et comment le trouver ?", a: "Le Plus Grand Commun Diviseur est le plus grand nombre qui divise à la fois le numérateur et le dénominateur. On le trouve en listant les diviseurs de chaque nombre et en prenant le plus grand commun." },
      { q: "Une fraction peut-elle avoir un dénominateur négatif ?", a: "Techniquement oui, mais par convention on met le signe moins au numérateur : −3/4 plutôt que 3/(−4)." },
      { q: "Comment vérifier qu'une fraction est bien irréductible ?", a: "Le numérateur et le dénominateur ne doivent avoir aucun diviseur commun autre que 1. Si leur PGCD vaut 1, la fraction est irréductible." },
    ],
  },

  {
    slug: "equations-premier-degre-methode",
    title: "Équations du premier degré en 4ème — méthode pas à pas",
    description: "Comment résoudre une équation du premier degré en 4ème. Méthode en 4 étapes, exemples corrigés et vérification systématique.",
    date: "2026-05-08",
    category: "Mathématiques",
    readingMinutes: 5,
    cover: "/images/generated-etudiant-travail.png",
    intro: "Une équation du premier degré, c'est une égalité avec une inconnue (souvent x) qu'on cherche à isoler. La méthode est toujours la même — et une fois qu'elle est comprise, elle s'applique à tous les exercices du même type.",
    body: (
      <>
        <H2>La méthode en 4 étapes</H2>
        <UL>
          <LI><strong>Étape 1 — Développer</strong> si l'équation contient des parenthèses.</LI>
          <LI><strong>Étape 2 — Regrouper</strong> les termes avec x d'un côté, les nombres de l'autre.</LI>
          <LI><strong>Étape 3 — Simplifier</strong> chaque membre.</LI>
          <LI><strong>Étape 4 — Diviser</strong> par le coefficient de x.</LI>
        </UL>

        <H2>Exemple 1 : équation simple</H2>
        <P>Résoudre : 3x + 7 = 22</P>
        <UL>
          <LI>3x + 7 = 22</LI>
          <LI>3x = 22 − 7 (on passe +7 de l'autre côté en − 7)</LI>
          <LI>3x = 15</LI>
          <LI>x = 15 ÷ 3 = <strong>5</strong></LI>
          <LI>Vérification : 3 × 5 + 7 = 15 + 7 = 22 ✓</LI>
        </UL>

        <H2>Exemple 2 : avec parenthèses</H2>
        <P>Résoudre : 2(x − 3) = 4x + 2</P>
        <UL>
          <LI>Développer : 2x − 6 = 4x + 2</LI>
          <LI>Regrouper : 2x − 4x = 2 + 6</LI>
          <LI>Simplifier : −2x = 8</LI>
          <LI>x = 8 ÷ (−2) = <strong>−4</strong></LI>
          <LI>Vérification : 2(−4−3) = 2×(−7) = −14 et 4×(−4)+2 = −16+2 = −14 ✓</LI>
        </UL>

        <H2>Exemple 3 : avec fractions</H2>
        <P>Résoudre : x/2 + 1 = x/3 + 3</P>
        <UL>
          <LI>Multiplier tout par 6 (PPCM de 2 et 3) : 3x + 6 = 2x + 18</LI>
          <LI>3x − 2x = 18 − 6</LI>
          <LI>x = <strong>12</strong> ✓</LI>
        </UL>

        <H2>Règles d'or à retenir</H2>
        <UL>
          <LI><strong>On fait la même opération des deux côtés</strong> de l'égalité — toujours.</LI>
          <LI><strong>On vérifie toujours</strong> en remplaçant x par la valeur trouvée dans l'équation de départ.</LI>
          <LI><strong>Un signe change quand on passe de l'autre côté</strong> : + devient −, × devient ÷.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Peut-il y avoir plusieurs solutions à une équation du premier degré ?", a: "Non — une équation du premier degré a toujours une unique solution (sauf cas particuliers : pas de solution si on obtient 0 = 5, ou une infinité si on obtient 0 = 0)." },
      { q: "Que faire si x se retrouve des deux côtés ?", a: "On regroupe tous les termes avec x du même côté et tous les nombres de l'autre. La méthode reste la même." },
      { q: "Comment savoir si ma solution est correcte ?", a: "En remplaçant x par ta valeur dans l'équation de départ et en vérifiant que les deux membres sont égaux. C'est le seul moyen sûr." },
    ],
  },

  {
    slug: "theoreme-pythagore-applications",
    title: "Théorème de Pythagore en 3ème — méthode, applications et erreurs à éviter",
    description: "Comment utiliser le théorème de Pythagore pour calculer un côté d'un triangle rectangle. Méthode en 3 étapes, exemples corrigés et réciproque.",
    date: "2026-05-05",
    category: "Mathématiques",
    readingMinutes: 5,
    cover: "/images/generated-maths-tableau.png",
    intro: "Le théorème de Pythagore est l'un des outils les plus utilisés en géométrie. Il permet de calculer un côté manquant d'un triangle rectangle — à condition de l'appliquer dans le bon sens et avec la bonne méthode.",
    body: (
      <>
        <H2>L'énoncé et la formule</H2>
        <P>Dans tout triangle rectangle, le carré de l'hypoténuse est égal à la somme des carrés des deux autres côtés.</P>
        <svg viewBox="0 0 280 170" width="100%" style={{maxWidth:"340px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Triangle rectangle avec Pythagore">
          <polygon points="50,140 220,140 50,40" fill="#fee2e2" stroke="#D42E25" strokeWidth="2"/>
          <rect x="50" y="120" width="20" height="20" fill="none" stroke="#94a3b8" strokeWidth="1.5"/>
          <text x="135" y="160" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="bold">a</text>
          <text x="35" y="95" textAnchor="middle" fill="#1e293b" fontSize="13" fontWeight="bold">b</text>
          <text x="145" y="80" textAnchor="middle" fill="#D42E25" fontSize="14" fontWeight="bold">c</text>
          <text x="190" y="130" fill="#475569" fontSize="10">angle droit</text>
          <text x="60" y="165" fill="#1e293b" fontSize="12">a² + b² = c²</text>
        </svg>
        <P>L'<strong>hypoténuse</strong> (c) est le côté opposé à l'angle droit — toujours le plus grand des trois côtés.</P>

        <H2>Calculer l'hypoténuse</H2>
        <P><strong>Exemple :</strong> Triangle rectangle avec a = 6 cm et b = 8 cm. Calculer c.</P>
        <UL>
          <LI>c² = a² + b² = 6² + 8² = 36 + 64 = 100</LI>
          <LI>c = √100 = <strong>10 cm</strong> ✓</LI>
        </UL>

        <H2>Calculer un côté de l'angle droit</H2>
        <P><strong>Exemple :</strong> c = 13 cm, a = 5 cm. Calculer b.</P>
        <UL>
          <LI>b² = c² − a² = 13² − 5² = 169 − 25 = 144</LI>
          <LI>b = √144 = <strong>12 cm</strong> ✓</LI>
        </UL>

        <H2>La réciproque : vérifier qu'un triangle est rectangle</H2>
        <P>Si a² + b² = c² (avec c le plus grand côté), alors le triangle est rectangle en face de c.</P>
        <P><strong>Exemple :</strong> Triangle avec côtés 9, 12, 15. Est-il rectangle ?</P>
        <UL>
          <LI>9² + 12² = 81 + 144 = 225 = 15² ✓ → le triangle est bien rectangle.</LI>
        </UL>

        <H2>Les erreurs classiques</H2>
        <UL>
          <LI><strong>Confondre hypoténuse et côté de l'angle droit</strong> — l'hypoténuse est toujours le côté le plus long, opposé à l'angle droit.</LI>
          <LI><strong>Oublier la racine carrée</strong> à la fin : on trouve c², pas c.</LI>
          <LI><strong>Appliquer Pythagore à un triangle non rectangle</strong> — vérifier d'abord qu'il y a bien un angle droit.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Comment identifier l'hypoténuse dans un triangle rectangle ?", a: "C'est le côté opposé à l'angle droit — toujours le plus long des trois. Sur un schéma, l'angle droit est marqué par un petit carré." },
      { q: "Peut-on utiliser Pythagore dans un triangle non rectangle ?", a: "Non — Pythagore ne s'applique que dans les triangles rectangles. Pour les autres, on utilise la loi des cosinus ou des sinus (lycée)." },
      { q: "À quoi sert la réciproque ?", a: "Elle permet de prouver qu'un triangle est rectangle sans mesurer les angles — utile dans les démonstrations et les problèmes de géométrie." },
    ],
  },

  {
    slug: "theoreme-thales-methode-pieges",
    title: "Théorème de Thalès en 3ème — méthode complète et pièges classiques",
    description: "Comment appliquer le théorème de Thalès pour calculer une longueur inconnue. Méthode pas à pas, configuration à reconnaître et erreurs fréquentes.",
    date: "2026-05-02",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-maths-tableau.png",
    intro: "Le théorème de Thalès fait peur à beaucoup d'élèves — pas parce qu'il est difficile, mais parce que la configuration géométrique à reconnaître est souvent mal comprise. Une fois qu'on la voit clairement, le calcul est simple.",
    body: (
      <>
        <H2>La configuration à reconnaître</H2>
        <P>Thalès s'applique quand deux droites sont coupées par deux droites parallèles. Il existe deux configurations classiques : le triangle avec une parallèle à l'un des côtés, et le papillon (deux triangles en position de Thalès).</P>
        <svg viewBox="0 0 280 180" width="100%" style={{maxWidth:"340px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Configuration de Thalès">
          <polygon points="140,20 40,150 240,150" fill="none" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="80" y1="97" x2="200" y2="97" stroke="#D42E25" strokeWidth="2" strokeDasharray="4"/>
          <text x="140" y="15" textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="bold">S</text>
          <text x="30" y="158" textAnchor="middle" fill="#1e293b" fontSize="12">A</text>
          <text x="250" y="158" textAnchor="middle" fill="#1e293b" fontSize="12">B</text>
          <text x="75" y="93" textAnchor="end" fill="#D42E25" fontSize="12">M</text>
          <text x="207" y="93" fill="#D42E25" fontSize="12">N</text>
          <text x="140" y="175" textAnchor="middle" fill="#475569" fontSize="11">MN ∥ AB</text>
        </svg>

        <H2>L'énoncé et les égalités de rapports</H2>
        <P>Si MN est parallèle à AB, alors :</P>
        <UL>
          <LI>SM/SA = SN/SB = MN/AB</LI>
        </UL>
        <P>Ces trois rapports sont égaux — c'est la clé du calcul.</P>

        <H2>Méthode en 4 étapes</H2>
        <UL>
          <LI><strong>Étape 1 :</strong> Identifier la droite parallèle et les deux droites sécantes.</LI>
          <LI><strong>Étape 2 :</strong> Nommer les points et écrire les trois rapports égaux.</LI>
          <LI><strong>Étape 3 :</strong> Choisir les deux rapports qui contiennent la longueur inconnue.</LI>
          <LI><strong>Étape 4 :</strong> Résoudre l'équation obtenue.</LI>
        </UL>

        <H2>Exemple corrigé</H2>
        <P>SA = 8, SM = 5, SB = 12. MN ∥ AB. Calculer SN.</P>
        <UL>
          <LI>SM/SA = SN/SB</LI>
          <LI>5/8 = SN/12</LI>
          <LI>SN = (5 × 12)/8 = 60/8 = <strong>7,5</strong> ✓</LI>
        </UL>

        <H2>Les pièges classiques</H2>
        <UL>
          <LI><strong>Confondre les rapports</strong> — SM/MA ≠ SM/SA. On utilise toujours les longueurs depuis le sommet S.</LI>
          <LI><strong>Oublier de vérifier le parallélisme</strong> — Thalès ne s'applique que si les droites sont effectivement parallèles.</LI>
          <LI><strong>Inverser le rapport</strong> — si SM/SA = 5/8, alors SA/SM = 8/5 (pas la même chose).</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Comment savoir quelle paire de rapports utiliser ?", a: "On choisit les deux rapports qui contiennent la longueur inconnue et une longueur connue. On évite le troisième rapport si on n'a pas besoin de MN/AB." },
      { q: "Thalès peut-il servir à démontrer un parallélisme ?", a: "Oui — c'est la réciproque. Si les trois rapports sont égaux, alors les droites sont parallèles." },
      { q: "Y a-t-il plusieurs façons d'écrire les rapports de Thalès ?", a: "Oui, plusieurs formulations sont acceptées. L'important est d'être cohérent — toujours les longueurs depuis le même sommet, dans le même ordre." },
    ],
  },

  {
    slug: "trigonometrie-sin-cos-tan-triangle-rectangle",
    title: "Trigonométrie en 3ème — sin, cos, tan dans le triangle rectangle",
    description: "Comment utiliser sin, cos et tan pour calculer un angle ou un côté dans un triangle rectangle. Méthode mnémotechnique, exemples corrigés et calculatrice.",
    date: "2026-04-29",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-maths-tableau.png",
    intro: "La trigonométrie fait son apparition en 3ème et revient dans tous les niveaux du lycée. Bien comprise, elle se réduit à trois formules simples et une méthode claire. Voici comment ne plus jamais confondre sin, cos et tan.",
    body: (
      <>
        <H2>Les trois rapports trigonométriques</H2>
        <P>Dans un triangle rectangle, pour un angle aigu α :</P>
        <svg viewBox="0 0 300 175" width="100%" style={{maxWidth:"360px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Triangle rectangle avec trigonométrie">
          <polygon points="50,145 230,145 50,45" fill="#fee2e2" stroke="#D42E25" strokeWidth="2"/>
          <rect x="50" y="125" width="20" height="20" fill="none" stroke="#94a3b8" strokeWidth="1.5"/>
          <path d="M 230,145 A 30,30 0 0,0 215,118" fill="none" stroke="#F9BC15" strokeWidth="2"/>
          <text x="200" y="135" fill="#92400e" fontSize="12" fontWeight="bold">α</text>
          <text x="135" y="162" textAnchor="middle" fill="#475569" fontSize="11">adjacent</text>
          <text x="33" y="100" textAnchor="middle" fill="#475569" fontSize="11">opposé</text>
          <text x="155" y="87" textAnchor="middle" fill="#D42E25" fontSize="12" fontWeight="bold">hyp.</text>
        </svg>
        <UL>
          <LI><strong>sin(α) = opposé / hypoténuse</strong></LI>
          <LI><strong>cos(α) = adjacent / hypoténuse</strong></LI>
          <LI><strong>tan(α) = opposé / adjacent</strong></LI>
        </UL>
        <P><strong>Mnémotechnique :</strong> <em>SOH-CAH-TOA</em> (Sin Opposé Hyp / Cos Adjacent Hyp / Tan Opposé Adjacent)</P>

        <H2>Calculer un côté inconnu</H2>
        <P><strong>Exemple :</strong> α = 35°, hypoténuse = 10 cm. Calculer le côté opposé.</P>
        <UL>
          <LI>On utilise sin(35°) = opposé / 10</LI>
          <LI>opposé = 10 × sin(35°) = 10 × 0,574 ≈ <strong>5,74 cm</strong></LI>
        </UL>

        <H2>Calculer un angle inconnu</H2>
        <P><strong>Exemple :</strong> Adjacent = 6, hypoténuse = 9. Trouver α.</P>
        <UL>
          <LI>cos(α) = 6/9 = 0,667</LI>
          <LI>α = cos⁻¹(0,667) ≈ <strong>48,2°</strong></LI>
          <LI>Sur la calculatrice : touche arccos ou cos⁻¹</LI>
        </UL>

        <H2>Comment choisir sin, cos ou tan ?</H2>
        <UL>
          <LI>On repère les deux côtés impliqués (connu + inconnu) par rapport à l'angle α.</LI>
          <LI>Si c'est l'opposé et l'hypoténuse → <strong>sin</strong></LI>
          <LI>Si c'est l'adjacent et l'hypoténuse → <strong>cos</strong></LI>
          <LI>Si c'est l'opposé et l'adjacent → <strong>tan</strong></LI>
        </UL>

        <H2>Erreurs fréquentes</H2>
        <UL>
          <LI><strong>Confondre opposé et adjacent</strong> — l'adjacent touche l'angle α, l'opposé est en face.</LI>
          <LI><strong>Calculatrice en mauvais mode</strong> — vérifier que la calculatrice est en degrés (DEG), pas en radians (RAD).</LI>
          <LI><strong>Oublier d'utiliser arcsin/arccos/arctan</strong> pour trouver un angle à partir d'un rapport.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Faut-il connaître les valeurs exactes de sin 30°, cos 45°, etc. ?", a: "En 3ème non, mais en terminale oui. Il est utile de les connaître : sin 30° = 0,5, cos 60° = 0,5, tan 45° = 1." },
      { q: "La trigonométrie s'applique dans tous les triangles ?", a: "Avec sin, cos, tan comme vu ici : non, uniquement dans les triangles rectangles. Pour les autres triangles, on utilise la loi des sinus et des cosinus (lycée)." },
      { q: "Comment ne pas se tromper entre sin et cos ?", a: "Le truc : cos c'est le côté adjacent à l'angle (le côté qui 'colle' à l'angle), et sin c'est le côté opposé. Adjacent → cos. Opposé → sin." },
    ],
  },

  {
    slug: "fonctions-lineaires-affines-methode",
    title: "Fonctions linéaires et affines en 3ème — comprendre, représenter, calculer",
    description: "Comprendre les fonctions affines f(x)=ax+b en 3ème : coefficient directeur, ordonnée à l'origine, représentation graphique et calcul d'équation.",
    date: "2026-04-25",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-maths-tableau.png",
    intro: "Les fonctions affines sont la base de tout ce qu'on fera en maths jusqu'au lycée. Comprendre f(x) = ax + b — vraiment comprendre, pas juste appliquer — c'est poser les fondations de l'algèbre, de la géométrie et même des probabilités.",
    body: (
      <>
        <H2>La forme générale et ce qu'elle signifie</H2>
        <P>Une fonction affine s'écrit <strong>f(x) = ax + b</strong> où :</P>
        <UL>
          <LI><strong>a</strong> est le coefficient directeur (la pente) — il dit de combien monte ou descend la droite quand x augmente de 1.</LI>
          <LI><strong>b</strong> est l'ordonnée à l'origine — c'est la valeur de f(0), là où la droite coupe l'axe des y.</LI>
        </UL>
        <svg viewBox="0 0 280 200" width="100%" style={{maxWidth:"340px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Représentation d'une fonction affine">
          <line x1="20" y1="100" x2="260" y2="100" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="100" y1="10" x2="100" y2="190" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="20" y1="165" x2="240" y2="35" stroke="#D42E25" strokeWidth="2.5"/>
          <circle cx="100" cy="130" r="4" fill="#F9BC15"/>
          <text x="108" y="134" fill="#92400e" fontSize="11">b (ordonnée origine)</text>
          <line x1="160" y1="75" x2="200" y2="75" stroke="#1e293b" strokeWidth="1" strokeDasharray="3"/>
          <line x1="200" y1="75" x2="200" y2="55" stroke="#1e293b" strokeWidth="1" strokeDasharray="3"/>
          <text x="165" y="90" fill="#475569" fontSize="10">+1</text>
          <text x="204" y="68" fill="#475569" fontSize="10">a (pente)</text>
          <text x="130" y="15" fill="#D42E25" fontSize="12" fontWeight="bold">f(x) = ax + b</text>
        </svg>

        <H2>Calculer des images et des antécédents</H2>
        <P>Soit f(x) = 2x + 3.</P>
        <UL>
          <LI><strong>Image de 4 :</strong> f(4) = 2×4 + 3 = <strong>11</strong></LI>
          <LI><strong>Antécédent de 9 :</strong> on résout 2x + 3 = 9 → 2x = 6 → x = <strong>3</strong></LI>
        </UL>

        <H2>Trouver l'équation depuis deux points</H2>
        <P>On connaît deux points : A(1 ; 5) et B(3 ; 9). Trouver f(x) = ax + b.</P>
        <UL>
          <LI>a = (9 − 5)/(3 − 1) = 4/2 = <strong>2</strong></LI>
          <LI>On remplace dans f(x) = 2x + b avec le point A : 5 = 2×1 + b → b = <strong>3</strong></LI>
          <LI>Donc f(x) = 2x + 3 ✓</LI>
        </UL>

        <H2>Fonctions linéaires : le cas particulier</H2>
        <P>Une fonction linéaire est une fonction affine avec b = 0 : f(x) = ax. Sa droite passe toujours par l'origine.</P>

        <H2>Sens de variation</H2>
        <UL>
          <LI>Si a {">"} 0 : f est <strong>croissante</strong> (la droite monte de gauche à droite).</LI>
          <LI>Si a {"<"} 0 : f est <strong>décroissante</strong> (la droite descend).</LI>
          <LI>Si a = 0 : f est <strong>constante</strong> (droite horizontale).</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Quelle est la différence entre une fonction linéaire et une fonction affine ?", a: "Une fonction linéaire est f(x) = ax (b = 0, passe par l'origine). Une fonction affine est f(x) = ax + b (cas général). Toute fonction linéaire est affine, mais pas l'inverse." },
      { q: "Comment tracer la droite représentative ?", a: "On calcule deux images (par exemple f(0) et f(1)), on place les deux points correspondants, et on trace la droite qui passe par ces points." },
      { q: "Le coefficient directeur peut-il être négatif ?", a: "Oui — un coefficient directeur négatif signifie que la fonction est décroissante : quand x augmente, f(x) diminue." },
    ],
  },

  {
    slug: "statistiques-moyenne-mediane-quartiles-3eme",
    title: "Statistiques en 3ème — moyenne, médiane, quartiles et étendue expliqués",
    description: "Calculer et interpréter la moyenne, la médiane, les quartiles et l'étendue en 3ème. Méthode pas à pas avec un exemple complet corrigé.",
    date: "2026-04-20",
    category: "Mathématiques",
    readingMinutes: 5,
    cover: "/images/generated-etudiant-travail.png",
    intro: "Les statistiques au collège se résument à quelques indicateurs clés. L'essentiel n'est pas de savoir les calculer mécaniquement — c'est de comprendre ce qu'ils disent sur une série de données.",
    body: (
      <>
        <H2>Les indicateurs à maîtriser</H2>
        <UL>
          <LI><strong>La moyenne</strong> — la valeur équilibrée de la série.</LI>
          <LI><strong>La médiane</strong> — la valeur qui partage la série en deux moitiés égales.</LI>
          <LI><strong>Les quartiles Q1 et Q3</strong> — les valeurs qui partagent la série en quarts.</LI>
          <LI><strong>L'étendue</strong> — la différence entre la valeur max et la valeur min.</LI>
        </UL>

        <H2>Exemple complet</H2>
        <P>Série de notes d'une classe : 8, 12, 14, 10, 18, 11, 15, 9, 13, 16</P>
        <P><strong>Étape 1 — Trier la série dans l'ordre croissant :</strong></P>
        <P>8, 9, 10, 11, 12, 13, 14, 15, 16, 18 (10 valeurs)</P>

        <P><strong>Étape 2 — Calculer la moyenne :</strong></P>
        <UL>
          <LI>Somme = 8+9+10+11+12+13+14+15+16+18 = 126</LI>
          <LI>Moyenne = 126/10 = <strong>12,6</strong></LI>
        </UL>

        <P><strong>Étape 3 — Trouver la médiane :</strong></P>
        <UL>
          <LI>10 valeurs → la médiane est la moyenne des 5e et 6e valeurs.</LI>
          <LI>5e valeur = 12, 6e valeur = 13</LI>
          <LI>Médiane = (12 + 13)/2 = <strong>12,5</strong></LI>
        </UL>

        <P><strong>Étape 4 — Calculer Q1 et Q3 :</strong></P>
        <UL>
          <LI>Q1 = médiane de la moitié inférieure (8, 9, 10, 11, 12) = <strong>10</strong></LI>
          <LI>Q3 = médiane de la moitié supérieure (13, 14, 15, 16, 18) = <strong>15</strong></LI>
          <LI>Intervalle interquartile = Q3 − Q1 = 15 − 10 = <strong>5</strong></LI>
        </UL>

        <P><strong>Étape 5 — Étendue :</strong></P>
        <UL>
          <LI>Étendue = 18 − 8 = <strong>10</strong></LI>
        </UL>

        <H2>Interpréter les résultats</H2>
        <UL>
          <LI>La moyenne (12,6) et la médiane (12,5) sont très proches → la série est bien équilibrée, sans valeur aberrante.</LI>
          <LI>50 % des élèves ont une note entre Q1 = 10 et Q3 = 15.</LI>
          <LI>L'étendue de 10 points montre une dispersion modérée.</LI>
        </UL>

        <H2>Erreurs classiques</H2>
        <UL>
          <LI><strong>Oublier de trier la série</strong> avant de chercher la médiane et les quartiles.</LI>
          <LI><strong>Confondre médiane et moyenne</strong> — ce sont deux indicateurs différents.</LI>
          <LI><strong>Médiane avec un nombre pair de valeurs</strong> : c'est la moyenne des deux valeurs centrales.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Quand utilise-t-on la médiane plutôt que la moyenne ?", a: "Quand la série contient des valeurs extrêmes (très hautes ou très basses). La médiane n'est pas influencée par ces valeurs, contrairement à la moyenne." },
      { q: "Qu'est-ce que l'écart interquartile ?", a: "C'est Q3 − Q1. Il mesure la dispersion des 50 % centraux de la série. Plus il est petit, plus les valeurs sont concentrées autour de la médiane." },
      { q: "Y a-t-il une différence entre effectif et fréquence ?", a: "Oui : l'effectif est le nombre brut de fois qu'une valeur apparaît. La fréquence est ce nombre divisé par le total — c'est un pourcentage de la série." },
    ],
  },

  {
    slug: "fonctions-lecture-graphique-tableau-variations-2nde",
    title: "Fonctions en 2nde — lecture graphique et tableau de variations expliqués",
    description: "Comment lire un graphique de fonction en seconde : image, antécédent, sens de variation, extremums. Méthode illustrée et tableau de variations pas à pas.",
    date: "2026-04-15",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-maths-tableau.png",
    intro: "En seconde, les fonctions ne se calculent plus seulement — elles se lisent, se décrivent, se représentent. Ce chapitre fait trébucher beaucoup d'élèves parce que le vocabulaire est nouveau. Voici comment le maîtriser complètement.",
    body: (
      <>
        <H2>Le vocabulaire essentiel</H2>
        <UL>
          <LI><strong>Image de x par f</strong> : le résultat f(x). Sur le graphe : partir de x sur l'axe des abscisses, monter jusqu'à la courbe, lire la hauteur → y.</LI>
          <LI><strong>Antécédent de y par f</strong> : la valeur x telle que f(x) = y. Sur le graphe : partir de y sur l'axe des ordonnées, aller horizontalement jusqu'à la courbe, descendre → x.</LI>
          <LI><strong>Extremum</strong> : maximum ou minimum local d'une fonction.</LI>
        </UL>
        <svg viewBox="0 0 290 190" width="100%" style={{maxWidth:"360px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Lecture graphique d'une fonction">
          <line x1="20" y1="100" x2="270" y2="100" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="100" y1="10" x2="100" y2="180" stroke="#94a3b8" strokeWidth="1.5"/>
          <path d="M 30,160 C 70,160 80,40 145,40 C 210,40 230,140 265,130" fill="none" stroke="#D42E25" strokeWidth="2.5"/>
          <circle cx="145" cy="40" r="4" fill="#F9BC15"/>
          <text x="152" y="38" fill="#92400e" fontSize="10">maximum</text>
          <line x1="190" y1="100" x2="190" y2="112" stroke="#475569" strokeWidth="1" strokeDasharray="3"/>
          <line x1="100" y1="112" x2="190" y2="112" stroke="#475569" strokeWidth="1" strokeDasharray="3"/>
          <text x="190" y="115" fill="#475569" fontSize="9" textAnchor="middle">x</text>
          <text x="95" y="116" fill="#475569" fontSize="9" textAnchor="end">f(x)</text>
          <text x="155" y="185" fill="#D42E25" fontSize="11" fontWeight="bold">y = f(x)</text>
        </svg>

        <H2>Construire un tableau de variations</H2>
        <P>Le tableau de variations résume le comportement de la fonction : là où elle monte, là où elle descend, et ses valeurs aux extremums.</P>
        <P><strong>Exemple :</strong> f est croissante sur [−3 ; 2] avec f(−3) = −4 et f(2) = 6, puis décroissante sur [2 ; 5] avec f(5) = 1.</P>
        <UL>
          <LI>Ligne x : −3 → 2 → 5</LI>
          <LI>Ligne f(x) : flèche montante de −4 à 6, puis flèche descendante de 6 à 1</LI>
          <LI>Maximum : f(2) = 6</LI>
        </UL>

        <H2>Résoudre f(x) = k graphiquement</H2>
        <P>Pour résoudre f(x) = 3 graphiquement :</P>
        <UL>
          <LI>Tracer la droite horizontale y = 3</LI>
          <LI>Repérer les intersections avec la courbe de f</LI>
          <LI>Lire les abscisses des points d'intersection : ce sont les solutions</LI>
        </UL>

        <H2>Résoudre f(x) {">"} k graphiquement</H2>
        <P>Pour f(x) {">"} 3 : repérer les intervalles où la courbe est <em>au-dessus</em> de la droite y = 3. Lire les bornes sur l'axe des x.</P>
      </>
    ),
    faq: [
      { q: "Comment savoir si une fonction est croissante ou décroissante sur un graphe ?", a: "On lit de gauche à droite : si la courbe monte, la fonction est croissante. Si elle descend, elle est décroissante." },
      { q: "Un antécédent est-il toujours unique ?", a: "Non — une valeur y peut avoir plusieurs antécédents si la courbe croise plusieurs fois la hauteur y. Par exemple, un cosinus a une infinité d'antécédents pour chaque valeur." },
      { q: "Quelle est la différence entre un maximum global et un maximum local ?", a: "Un maximum global est la plus grande valeur atteinte sur tout le domaine. Un maximum local est une valeur plus grande que tous les voisins proches, mais pas forcément la plus grande globalement." },
    ],
  },

  {
    slug: "systemes-equations-substitution-combinaison",
    title: "Systèmes d'équations en 2nde — substitution et combinaison expliqués",
    description: "Comment résoudre un système de deux équations à deux inconnues en seconde. Méthode de substitution et méthode par combinaison, avec exemples corrigés.",
    date: "2026-04-10",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-etudiant-travail.png",
    intro: "Un système d'équations, c'est deux équations avec deux inconnues (souvent x et y) à satisfaire simultanément. Il existe deux méthodes pour les résoudre : la substitution et la combinaison linéaire. On choisit la plus rapide selon la forme du système.",
    body: (
      <>
        <H2>Méthode 1 — La substitution</H2>
        <P>On isole une inconnue dans l'une des équations, puis on remplace dans l'autre.</P>
        <P><strong>Exemple :</strong></P>
        <UL>
          <LI>{"(1) x + y = 10"}</LI>
          <LI>{"(2) 3x − y = 6"}</LI>
        </UL>
        <UL>
          <LI>De (1) : x = 10 − y</LI>
          <LI>On substitue dans (2) : 3(10 − y) − y = 6</LI>
          <LI>30 − 3y − y = 6 → −4y = −24 → <strong>y = 6</strong></LI>
          <LI>x = 10 − 6 = <strong>4</strong></LI>
          <LI>Vérification (2) : 3×4 − 6 = 12 − 6 = 6 ✓</LI>
        </UL>

        <H2>Méthode 2 — La combinaison linéaire</H2>
        <P>On additionne (ou soustrait) les équations pour éliminer une inconnue.</P>
        <P><strong>Exemple :</strong></P>
        <UL>
          <LI>{"(1) 2x + 3y = 13"}</LI>
          <LI>{"(2) 2x − y = 1"}</LI>
        </UL>
        <UL>
          <LI>(1) − (2) : (2x + 3y) − (2x − y) = 13 − 1</LI>
          <LI>4y = 12 → <strong>y = 3</strong></LI>
          <LI>Dans (2) : 2x − 3 = 1 → 2x = 4 → <strong>x = 2</strong></LI>
          <LI>Vérification (1) : 2×2 + 3×3 = 4 + 9 = 13 ✓</LI>
        </UL>

        <H2>Quand utiliser quelle méthode ?</H2>
        <UL>
          <LI><strong>Substitution :</strong> quand une inconnue est facile à isoler (coefficient 1 ou −1).</LI>
          <LI><strong>Combinaison :</strong> quand les coefficients d'une même inconnue sont identiques ou opposés dans les deux équations.</LI>
        </UL>

        <H2>Cas particuliers</H2>
        <UL>
          <LI><strong>Système sans solution :</strong> on obtient une absurdité comme 0 = 5. Les droites sont parallèles.</LI>
          <LI><strong>Infinité de solutions :</strong> on obtient 0 = 0. Les deux équations représentent la même droite.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Un système peut-il avoir plus de deux solutions ?", a: "Un système de deux équations du premier degré à deux inconnues a soit une solution unique, soit aucune, soit une infinité — jamais exactement deux." },
      { q: "Peut-on toujours vérifier la solution ?", a: "Oui, et c'est fortement conseillé. On remplace x et y trouvés dans les deux équations et on vérifie que les deux égalités sont satisfaites." },
      { q: "Comment résoudre un système avec trois inconnues ?", a: "On applique la même logique en cascades : on élimine une inconnue entre deux paires d'équations pour se ramener à un système à deux inconnues." },
    ],
  },

  {
    slug: "vecteurs-introduction-calculs-2nde",
    title: "Vecteurs en 2nde — coordonnées, norme et opérations expliquées",
    description: "Introduction aux vecteurs en seconde : coordonnées, norme, addition, multiplication par un scalaire et colinéarité. Méthode et exemples corrigés.",
    date: "2026-04-05",
    category: "Mathématiques",
    readingMinutes: 6,
    cover: "/images/generated-maths-tableau.png",
    intro: "Les vecteurs sont un outil fondamental qui traverse toutes les branches des maths et de la physique. En seconde, on en pose les bases : coordonnées, opérations, colinéarité. Ces notions reviendront en première et terminale — autant les comprendre bien dès maintenant.",
    body: (
      <>
        <H2>Qu'est-ce qu'un vecteur ?</H2>
        <P>Un vecteur représente un <strong>déplacement</strong> : il a une direction, un sens et une longueur (norme). Deux vecteurs sont égaux s'ils ont la même direction, le même sens et la même norme — peu importe leur position.</P>
        <svg viewBox="0 0 280 170" width="100%" style={{maxWidth:"340px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Vecteur dans un repère">
          <line x1="20" y1="120" x2="260" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="100" y1="15" x2="100" y2="155" stroke="#94a3b8" strokeWidth="1.5"/>
          <defs><marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#D42E25"/></marker></defs>
          <line x1="60" y1="100" x2="190" y2="55" stroke="#D42E25" strokeWidth="2.5" markerEnd="url(#arrow)"/>
          <circle cx="60" cy="100" r="3" fill="#1e293b"/>
          <text x="50" y="113" fill="#1e293b" fontSize="11">A(1;2)</text>
          <circle cx="190" cy="55" r="3" fill="#1e293b"/>
          <text x="195" y="53" fill="#1e293b" fontSize="11">B(4;5)</text>
          <text x="100" y="140" textAnchor="middle" fill="#D42E25" fontSize="12" fontWeight="bold">AB⃗ = (3 ; 3)</text>
        </svg>

        <H2>Coordonnées d'un vecteur</H2>
        <P>Si A(x_A ; y_A) et B(x_B ; y_B), alors :</P>
        <UL>
          <LI>AB⃗ = (x_B − x_A ; y_B − y_A)</LI>
          <LI><strong>Exemple :</strong> A(1 ; 2) et B(4 ; 5) → AB⃗ = (3 ; 3)</LI>
        </UL>

        <H2>Norme d'un vecteur</H2>
        <P>La norme (longueur) de u⃗ = (a ; b) est :</P>
        <UL>
          <LI>‖u⃗‖ = √(a² + b²)</LI>
          <LI><strong>Exemple :</strong> u⃗ = (3 ; 4) → ‖u⃗‖ = √(9 + 16) = √25 = <strong>5</strong></LI>
        </UL>

        <H2>Addition et multiplication par un scalaire</H2>
        <UL>
          <LI>u⃗ + v⃗ : on additionne les coordonnées. (2;3) + (1;−1) = (3;2)</LI>
          <LI>k × u⃗ : on multiplie chaque coordonnée par k. 3×(2;1) = (6;3)</LI>
        </UL>

        <H2>Vecteurs colinéaires</H2>
        <P>u⃗ = (a ; b) et v⃗ = (c ; d) sont colinéaires si et seulement si <strong>ad − bc = 0</strong>.</P>
        <UL>
          <LI><strong>Exemple :</strong> u⃗ = (2 ; 4) et v⃗ = (1 ; 2)</LI>
          <LI>ad − bc = 2×2 − 4×1 = 4 − 4 = 0 → colinéaires ✓</LI>
          <LI>Application : si AB⃗ et AC⃗ sont colinéaires, A, B, C sont alignés.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Quelle est la différence entre un vecteur et un segment ?", a: "Un segment a juste une longueur. Un vecteur a une longueur, une direction et un sens. Deux segments de même longueur mais d'orientations différentes sont différents en tant que vecteurs." },
      { q: "Qu'est-ce que le vecteur nul ?", a: "C'est le vecteur de coordonnées (0;0), de norme 0. Il est colinéaire à n'importe quel vecteur." },
      { q: "Comment démontrer que trois points sont alignés avec les vecteurs ?", a: "On calcule AB⃗ et AC⃗, puis on vérifie leur colinéarité avec le critère ad−bc = 0. Si c'est le cas, A, B, C sont alignés." },
    ],
  },

  {
    slug: "probabilites-vocabulaire-calculs-2nde",
    title: "Probabilités en 2nde — vocabulaire, règles de calcul et exemples corrigés",
    description: "Maîtriser les bases des probabilités en seconde : univers, événement, P(A∪B), P(A∩B), événement contraire. Méthode et exemples pas à pas.",
    date: "2026-04-01",
    category: "Mathématiques",
    readingMinutes: 5,
    cover: "/images/generated-etudiant-travail.png",
    intro: "Les probabilités en seconde introduisent un vocabulaire précis qu'il faut maîtriser avant de pouvoir calculer quoi que ce soit. Une fois ce vocabulaire en place, les calculs deviennent mécaniques.",
    body: (
      <>
        <H2>Le vocabulaire fondamental</H2>
        <UL>
          <LI><strong>Expérience aléatoire :</strong> une expérience dont on ne peut pas prédire le résultat à l'avance (lancer un dé, tirer une carte…).</LI>
          <LI><strong>Univers Ω :</strong> l'ensemble de tous les résultats possibles.</LI>
          <LI><strong>Événement A :</strong> un sous-ensemble de Ω.</LI>
          <LI><strong>P(A) :</strong> la probabilité de A — un nombre entre 0 et 1.</LI>
        </UL>

        <H2>Les règles de calcul</H2>
        <UL>
          <LI><strong>Événement contraire :</strong> P(Ā) = 1 − P(A)</LI>
          <LI><strong>Réunion :</strong> P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</LI>
          <LI><strong>Événements incompatibles</strong> (A ∩ B = ∅) : P(A ∪ B) = P(A) + P(B)</LI>
        </UL>

        <H2>Exemple complet</H2>
        <P>On tire une carte au hasard dans un jeu de 52 cartes. A = "obtenir un cœur", B = "obtenir un as".</P>
        <UL>
          <LI>P(A) = 13/52 = 1/4</LI>
          <LI>P(B) = 4/52 = 1/13</LI>
          <LI>A ∩ B = "as de cœur" → P(A ∩ B) = 1/52</LI>
          <LI>P(A ∪ B) = 1/4 + 1/13 − 1/52 = 13/52 + 4/52 − 1/52 = <strong>16/52 = 4/13</strong></LI>
        </UL>

        <H2>Probabilité sur un tableau à double entrée</H2>
        <P>On lit directement les effectifs dans le tableau, puis on divise par l'effectif total. Toujours vérifier que la somme de toutes les probabilités vaut bien 1.</P>

        <H2>Les erreurs classiques</H2>
        <UL>
          <LI><strong>Oublier de soustraire P(A ∩ B)</strong> dans la formule de la réunion — sinon on compte deux fois l'intersection.</LI>
          <LI><strong>Confondre "et" (∩) et "ou" (∪)</strong> — "A ou B" inclut les deux.</LI>
          <LI><strong>P supérieure à 1</strong> — impossible. Si on trouve un résultat {">"} 1, il y a une erreur de calcul.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Quelle est la différence entre P(A ∩ B) et P(A) × P(B) ?", a: "P(A) × P(B) ne vaut P(A ∩ B) que si A et B sont indépendants. Toujours vérifier l'indépendance avant d'utiliser cette multiplication." },
      { q: "Comment construire l'univers d'une expérience ?", a: "On liste tous les résultats possibles de façon exhaustive et sans répétition. Pour deux dés : 36 issues (6×6)." },
      { q: "Qu'est-ce que l'équiprobabilité ?", a: "Quand tous les résultats ont la même probabilité. Dans ce cas, P(A) = nombre de résultats favorables / nombre total de résultats." },
    ],
  },

  {
    slug: "equation-second-degre-discriminant",
    title: "Équation du second degré — méthode complète avec le discriminant",
    description: "Comment résoudre une équation du second degré ax²+bx+c=0 en 1ère et terminale. Discriminant, trois cas, forme factorisée et exemples corrigés.",
    date: "2026-03-25",
    category: "Mathématiques",
    readingMinutes: 7,
    cover: "/images/generated-maths-tableau.png",
    intro: "L'équation du second degré est l'une des plus importantes de tout le lycée. Elle revient dans l'étude des fonctions, les suites, les probabilités et même la physique. Voici la méthode complète, pas à pas, avec les trois cas du discriminant.",
    body: (
      <>
        <H2>La forme générale</H2>
        <P>Toute équation du second degré peut s'écrire sous la forme : <strong>ax² + bx + c = 0</strong> avec a ≠ 0.</P>
        <svg viewBox="0 0 300 180" width="100%" style={{maxWidth:"360px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Parabole avec racines">
          <line x1="20" y1="120" x2="280" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="150" y1="10" x2="150" y2="170" stroke="#94a3b8" strokeWidth="1.5"/>
          <path d="M 60,160 Q 150,30 240,160" fill="none" stroke="#D42E25" strokeWidth="2.5"/>
          <circle cx="88" cy="120" r="5" fill="#F9BC15" stroke="#92400e" strokeWidth="1.5"/>
          <circle cx="212" cy="120" r="5" fill="#F9BC15" stroke="#92400e" strokeWidth="1.5"/>
          <text x="82" y="140" textAnchor="middle" fill="#92400e" fontSize="11">x₁</text>
          <text x="218" y="140" textAnchor="middle" fill="#92400e" fontSize="11">x₂</text>
          <text x="148" y="42" textAnchor="end" fill="#D42E25" fontSize="11">sommet</text>
          <circle cx="150" cy="35" r="3" fill="#D42E25"/>
          <text x="200" y="20" fill="#475569" fontSize="11">Δ {">"} 0 : deux racines</text>
        </svg>

        <H2>Le discriminant Δ</H2>
        <P><strong>Δ = b² − 4ac</strong></P>

        <H2>Cas 1 : Δ {">"} 0 — deux solutions distinctes</H2>
        <UL>
          <LI>x₁ = (−b − √Δ) / (2a)</LI>
          <LI>x₂ = (−b + √Δ) / (2a)</LI>
          <LI>Forme factorisée : a(x − x₁)(x − x₂)</LI>
        </UL>

        <H2>Cas 2 : Δ = 0 — une solution double</H2>
        <UL>
          <LI>x₀ = −b / (2a)</LI>
          <LI>Forme factorisée : a(x − x₀)²</LI>
        </UL>

        <H2>Cas 3 : Δ {"<"} 0 — pas de solution réelle</H2>
        <UL>
          <LI>L'équation n'a pas de solution dans ℝ.</LI>
          <LI>La parabole ne coupe pas l'axe des x.</LI>
        </UL>

        <H2>Exemple complet : résoudre 2x² − 7x + 3 = 0</H2>
        <UL>
          <LI>a = 2, b = −7, c = 3</LI>
          <LI>Δ = (−7)² − 4×2×3 = 49 − 24 = <strong>25</strong></LI>
          <LI>√Δ = 5</LI>
          <LI>x₁ = (7 − 5)/4 = 2/4 = <strong>1/2</strong></LI>
          <LI>x₂ = (7 + 5)/4 = 12/4 = <strong>3</strong></LI>
          <LI>Forme factorisée : 2(x − 1/2)(x − 3) = (2x − 1)(x − 3)</LI>
          <LI>Vérification : (2×3−1)(3−3) = 5×0 = 0 ✓ et (2×0,5−1)(0,5−3) = 0×(−2,5) = 0 ✓</LI>
        </UL>

        <H2>Les erreurs classiques</H2>
        <UL>
          <LI><strong>Oublier a dans la formule</strong> — le dénominateur est 2a, pas 2.</LI>
          <LI><strong>Signe de b</strong> — dans −b/(2a), c'est l'opposé de b. Si b = −7, alors −b = +7.</LI>
          <LI><strong>Ne pas vérifier le signe de Δ</strong> avant d'appliquer les formules.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Peut-on toujours factoriser un trinôme du second degré ?", a: "Seulement si Δ ≥ 0. Si Δ < 0, le trinôme ne se factorise pas dans ℝ." },
      { q: "Comment résoudre une équation qui n'est pas directement sous forme ax²+bx+c=0 ?", a: "On développe, on regroupe tout d'un côté, et on l'amène sous forme standard avant de calculer le discriminant." },
      { q: "À quoi sert la forme factorisée ?", a: "Elle permet de résoudre des inéquations du second degré et d'étudier le signe du trinôme — très utile pour les tableaux de signes en terminale." },
    ],
  },

  {
    slug: "derivee-calcul-tableau-variations-lycee",
    title: "La dérivée en 1ère — calcul, règles et tableau de variations",
    description: "Comment calculer la dérivée d'une fonction en 1ère et construire un tableau de variations. Formules essentielles, règles de dérivation et exemples corrigés.",
    date: "2026-03-15",
    category: "Mathématiques",
    readingMinutes: 7,
    cover: "/images/generated-maths-tableau.png",
    intro: "La dérivée est l'outil central de l'étude de fonctions au lycée. Elle permet de savoir quand une fonction monte, quand elle descend, et où elle atteint ses extremums. Voici la méthode complète, des formules de base au tableau de variations.",
    body: (
      <>
        <H2>Les formules de dérivation à connaître</H2>
        <UL>
          <LI>(xⁿ)' = nxⁿ⁻¹</LI>
          <LI>(k)' = 0 (constante)</LI>
          <LI>(ku)' = ku'</LI>
          <LI>(u + v)' = u' + v'</LI>
          <LI>(uv)' = u'v + uv'</LI>
          <LI>(u/v)' = (u'v − uv')/v²</LI>
          <LI>(√x)' = 1/(2√x)</LI>
          <LI>(eˣ)' = eˣ</LI>
          <LI>(ln x)' = 1/x</LI>
        </UL>
        <svg viewBox="0 0 290 180" width="100%" style={{maxWidth:"350px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Courbe et tangente en un point">
          <line x1="20" y1="120" x2="270" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="120" y1="10" x2="120" y2="170" stroke="#94a3b8" strokeWidth="1.5"/>
          <path d="M 30,165 C 80,160 100,120 150,65 C 190,25 230,15 265,10" fill="none" stroke="#D42E25" strokeWidth="2.5"/>
          <circle cx="150" cy="65" r="4" fill="#1e293b"/>
          <line x1="90" y1="101" x2="210" y2="29" stroke="#F9BC15" strokeWidth="2" strokeDasharray="5"/>
          <text x="215" y="28" fill="#92400e" fontSize="10">tangente</text>
          <text x="160" y="60" fill="#475569" fontSize="10">f'(a) = pente</text>
        </svg>

        <H2>Exemple : dériver f(x) = 2x³ − 9x² + 12x − 4</H2>
        <UL>
          <LI>f'(x) = 3×2x² − 2×9x + 12</LI>
          <LI>f'(x) = <strong>6x² − 18x + 12</strong></LI>
        </UL>

        <H2>Construire le tableau de variations</H2>
        <P>Le signe de f'(x) donne le sens de variation de f :</P>
        <UL>
          <LI>f'(x) {">"} 0 → f est <strong>croissante</strong></LI>
          <LI>f'(x) {"<"} 0 → f est <strong>décroissante</strong></LI>
          <LI>f'(x) = 0 → extremum potentiel</LI>
        </UL>
        <P><strong>Suite de l'exemple :</strong> Résoudre f'(x) = 0</P>
        <UL>
          <LI>6x² − 18x + 12 = 0 → x² − 3x + 2 = 0</LI>
          <LI>Δ = 9 − 8 = 1 → x₁ = 1 et x₂ = 2</LI>
          <LI>f'(x) = 6(x−1)(x−2)</LI>
          <LI>f' {">"} 0 sur ]−∞;1[ et ]2;+∞[ → f croissante</LI>
          <LI>f' {"<"} 0 sur ]1;2[ → f décroissante</LI>
          <LI>f(1) = 2−9+12−4 = <strong>1</strong> (maximum local)</LI>
          <LI>f(2) = 16−36+24−4 = <strong>0</strong> (minimum local)</LI>
        </UL>

        <H2>Les erreurs à éviter</H2>
        <UL>
          <LI><strong>Appliquer (uv)' = u'v'</strong> — faux. La bonne formule est u'v + uv'.</LI>
          <LI><strong>Oublier de résoudre f'(x) = 0</strong> pour trouver les extremums.</LI>
          <LI><strong>Confondre f'(a) = 0 avec un extremum garanti</strong> — c'est une condition nécessaire mais pas toujours suffisante.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Quelle est la signification géométrique de la dérivée ?", a: "f'(a) est la pente de la tangente à la courbe de f au point d'abscisse a. Si f'(a) > 0, la tangente monte ; si f'(a) < 0, elle descend." },
      { q: "La dérivée d'une somme est-elle toujours la somme des dérivées ?", a: "Oui — (u+v)' = u'+v'. En revanche, (uv)' ≠ u'v'. Le produit a sa propre règle." },
      { q: "Comment étudier les variations d'une fraction de fonctions ?", a: "On calcule la dérivée avec la règle du quotient (u'v−uv')/v², puis on étudie son signe. Attention : le dénominateur v ne doit pas s'annuler." },
    ],
  },

  {
    slug: "suites-arithmetiques-geometriques-methode",
    title: "Suites arithmétiques et géométriques — méthode complète en 1ère",
    description: "Comprendre et calculer les suites arithmétiques et géométriques en première : formule du terme général, somme des termes et sens de variation.",
    date: "2026-03-10",
    category: "Mathématiques",
    readingMinutes: 7,
    cover: "/images/generated-etudiant-travail.png",
    intro: "Les suites sont un des chapitres les plus importants de la première — et l'un des plus bien notés aux examens quand on maîtrise la méthode. Il y a deux types principaux : arithmétique et géométrique. Voici tout ce qu'il faut savoir.",
    body: (
      <>
        <H2>Les suites arithmétiques</H2>
        <P>Une suite est arithmétique si on passe d'un terme au suivant en <strong>ajoutant toujours la même valeur</strong> (la raison r).</P>
        <UL>
          <LI><strong>Terme général :</strong> uₙ = u₀ + n×r (ou uₙ = u₁ + (n−1)×r)</LI>
          <LI><strong>Somme des n premiers termes :</strong> Sₙ = n × (u₁ + uₙ) / 2</LI>
          <LI><strong>Sens de variation :</strong> croissante si r {">"} 0, décroissante si r {"<"} 0</LI>
        </UL>
        <P><strong>Exemple :</strong> u₁ = 3, r = 5. Calculer u₁₀ et la somme des 10 premiers termes.</P>
        <UL>
          <LI>u₁₀ = 3 + (10−1)×5 = 3 + 45 = <strong>48</strong></LI>
          <LI>S₁₀ = 10 × (3 + 48)/2 = 10 × 25,5 = <strong>255</strong></LI>
        </UL>

        <H2>Les suites géométriques</H2>
        <P>Une suite est géométrique si on passe d'un terme au suivant en <strong>multipliant toujours par la même valeur</strong> (la raison q).</P>
        <UL>
          <LI><strong>Terme général :</strong> uₙ = u₀ × qⁿ (ou uₙ = u₁ × qⁿ⁻¹)</LI>
          <LI><strong>Somme des n premiers termes (q ≠ 1) :</strong> Sₙ = u₁ × (1 − qⁿ) / (1 − q)</LI>
        </UL>
        <P><strong>Exemple :</strong> u₁ = 2, q = 3. Calculer u₅.</P>
        <UL>
          <LI>u₅ = 2 × 3⁴ = 2 × 81 = <strong>162</strong></LI>
        </UL>

        <H2>Comment reconnaître le type d'une suite ?</H2>
        <UL>
          <LI>Calculer uₙ₊₁ − uₙ : si c'est constant → <strong>arithmétique</strong></LI>
          <LI>Calculer uₙ₊₁ / uₙ : si c'est constant → <strong>géométrique</strong></LI>
        </UL>

        <H2>Le raisonnement par récurrence (introduction)</H2>
        <P>Pour démontrer qu'une propriété est vraie pour tout n, on utilise le raisonnement par récurrence :</P>
        <UL>
          <LI><strong>Initialisation :</strong> vérifier pour n = 0 (ou n = 1).</LI>
          <LI><strong>Hérédité :</strong> supposer vrai au rang n et démontrer au rang n+1.</LI>
          <LI><strong>Conclusion :</strong> la propriété est vraie pour tout n.</LI>
        </UL>

        <H2>Erreurs fréquentes</H2>
        <UL>
          <LI><strong>Confondre u₀ et u₁</strong> dans la formule du terme général.</LI>
          <LI><strong>Oublier l'exposant dans la suite géométrique</strong> : uₙ = u₁ × qⁿ⁻¹, pas u₁ × q×n.</LI>
          <LI><strong>Utiliser la formule de somme avec q = 1</strong> — dans ce cas Sₙ = n × u₁.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Comment savoir à quel rang n une suite dépasse une valeur donnée ?", a: "On résout l'inéquation uₙ > valeur. Pour une suite arithmétique : u₁ + (n−1)r > valeur → on isole n. Pour une suite géométrique, on utilise la fonction logarithme." },
      { q: "Une suite peut-elle être à la fois arithmétique et géométrique ?", a: "Oui — une suite constante (tous les termes égaux) est à la fois arithmétique (r = 0) et géométrique (q = 1)." },
      { q: "Qu'est-ce qu'une suite bornée ?", a: "Une suite bornée est encadrée entre deux valeurs : il existe M et m tels que m ≤ uₙ ≤ M pour tout n. Une suite arithmétique de raison non nulle n'est pas bornée." },
    ],
  },

  {
    slug: "probabilites-conditionnelles-bayes",
    title: "Probabilités conditionnelles et formule de Bayes en terminale",
    description: "Maîtriser les probabilités conditionnelles en terminale : définition, arbre de probabilités, formule des probabilités totales et formule de Bayes.",
    date: "2026-03-05",
    category: "Mathématiques",
    readingMinutes: 8,
    cover: "/images/generated-maths-tableau.png",
    intro: "Les probabilités conditionnelles sont un des sujets les plus redoutés en terminale — et pourtant les plus présents aux examens. La clé est de toujours construire un arbre avant de calculer quoi que ce soit.",
    body: (
      <>
        <H2>La probabilité conditionnelle</H2>
        <P>P(B|A) se lit "probabilité de B sachant A" — c'est la probabilité de B si on sait déjà que A est réalisé.</P>
        <UL>
          <LI><strong>Formule :</strong> P(B|A) = P(A ∩ B) / P(A) (avec P(A) ≠ 0)</LI>
          <LI>Ou encore : P(A ∩ B) = P(A) × P(B|A)</LI>
        </UL>
        <svg viewBox="0 0 300 190" width="100%" style={{maxWidth:"360px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Arbre de probabilités">
          <circle cx="40" cy="95" r="5" fill="#1e293b"/>
          <line x1="45" y1="85" x2="120" y2="45" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="45" y1="105" x2="120" y2="145" stroke="#94a3b8" strokeWidth="1.5"/>
          <circle cx="125" cy="45" r="5" fill="#D42E25"/>
          <circle cx="125" cy="145" r="5" fill="#475569"/>
          <line x1="130" y1="40" x2="210" y2="20" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="130" y1="50" x2="210" y2="70" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="130" y1="140" x2="210" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="130" y1="150" x2="210" y2="170" stroke="#94a3b8" strokeWidth="1.5"/>
          <text x="70" y="55" fill="#D42E25" fontSize="11" fontWeight="bold">A</text>
          <text x="70" y="125" fill="#475569" fontSize="11">Ā</text>
          <text x="180" y="18" fill="#1e293b" fontSize="10">B</text>
          <text x="180" y="75" fill="#1e293b" fontSize="10">B̄</text>
          <text x="180" y="118" fill="#1e293b" fontSize="10">B</text>
          <text x="180" y="175" fill="#1e293b" fontSize="10">B̄</text>
          <text x="215" y="20" fill="#475569" fontSize="9">P(A)×P(B|A)</text>
          <text x="215" y="72" fill="#475569" fontSize="9">P(A)×P(B̄|A)</text>
        </svg>

        <H2>La formule des probabilités totales</H2>
        <P>Si {"{"}A, Ā{"}"} est une partition de Ω :</P>
        <UL>
          <LI>P(B) = P(A ∩ B) + P(Ā ∩ B)</LI>
          <LI>P(B) = P(A) × P(B|A) + P(Ā) × P(B|Ā)</LI>
        </UL>

        <H2>La formule de Bayes</H2>
        <P>Elle permet d'"inverser" un arbre : connaissant B, quelle est la probabilité que A soit réalisé ?</P>
        <UL>
          <LI>P(A|B) = P(A ∩ B) / P(B) = [P(A) × P(B|A)] / P(B)</LI>
        </UL>

        <H2>Exemple corrigé : test médical</H2>
        <P>Un test détecte une maladie. P(malade) = 0,01. P(test+ | malade) = 0,95. P(test+ | sain) = 0,02.</P>
        <UL>
          <LI>P(test+) = 0,01×0,95 + 0,99×0,02 = 0,0095 + 0,0198 = 0,0293</LI>
          <LI>P(malade | test+) = 0,0095 / 0,0293 ≈ <strong>32,4 %</strong></LI>
          <LI>Interprétation : même avec un test positif, seulement 32 % des personnes sont malades — à cause de la rareté de la maladie.</LI>
        </UL>

        <Q>C'est exactement ce résultat contre-intuitif que les jurys adorent poser au bac. Construire l'arbre d'abord, calculer ensuite — toujours dans cet ordre.</Q>
      </>
    ),
    faq: [
      { q: "Quelle est la différence entre événements indépendants et probabilités conditionnelles ?", a: "A et B sont indépendants si P(B|A) = P(B) — connaître A ne change pas la probabilité de B. Si P(B|A) ≠ P(B), les événements sont liés." },
      { q: "Quand utilise-t-on la formule de Bayes ?", a: "Quand on veut 'remonter' dans l'arbre — connaissant le résultat final (B), on cherche quelle cause (A) est responsable." },
      { q: "Faut-il toujours faire un arbre ?", a: "Oui, pour les exercices à deux étapes. Le tableau à double entrée est une alternative utile quand on a des effectifs." },
    ],
  },

  {
    slug: "nombres-complexes-forme-algebrique-terminale",
    title: "Nombres complexes en terminale — forme algébrique, module et argument",
    description: "Maîtriser les nombres complexes en terminale : forme algébrique, opérations, module, argument, forme trigonométrique et représentation dans le plan.",
    date: "2026-02-25",
    category: "Mathématiques",
    readingMinutes: 8,
    cover: "/images/generated-maths-tableau.png",
    intro: "Les nombres complexes effrayent beaucoup d'élèves de terminale — à tort. Ce sont des outils puissants qui permettent de résoudre des équations sans solution réelle, et de représenter des transformations géométriques. Voici la méthode complète.",
    body: (
      <>
        <H2>La forme algébrique z = a + bi</H2>
        <UL>
          <LI>a = partie réelle : Re(z)</LI>
          <LI>b = partie imaginaire : Im(z)</LI>
          <LI>i est le nombre imaginaire tel que i² = −1</LI>
          <LI>Le conjugué de z = a+bi est z̄ = a−bi</LI>
        </UL>
        <svg viewBox="0 0 280 190" width="100%" style={{maxWidth:"340px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Plan complexe ou plan d'Argand">
          <line x1="20" y1="120" x2="260" y2="120" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="120" y1="15" x2="120" y2="175" stroke="#94a3b8" strokeWidth="1.5"/>
          <defs><marker id="arr2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#D42E25"/></marker></defs>
          <line x1="120" y1="120" x2="210" y2="60" stroke="#D42E25" strokeWidth="2" markerEnd="url(#arr2)"/>
          <line x1="210" y1="120" x2="210" y2="60" stroke="#475569" strokeWidth="1" strokeDasharray="4"/>
          <line x1="120" y1="60" x2="210" y2="60" stroke="#475569" strokeWidth="1" strokeDasharray="4"/>
          <text x="218" y="65" fill="#1e293b" fontSize="11" fontWeight="bold">M(a+bi)</text>
          <text x="165" y="138" fill="#475569" fontSize="11">a (réel)</text>
          <text x="215" y="93" fill="#475569" fontSize="11">b (imag.)</text>
          <text x="130" y="95" fill="#92400e" fontSize="10">|z| (module)</text>
          <text x="238" y="122" fill="#94a3b8" fontSize="11">Re</text>
          <text x="122" y="12" fill="#94a3b8" fontSize="11">Im</text>
        </svg>

        <H2>Opérations en forme algébrique</H2>
        <P>Soient z₁ = 2+3i et z₂ = 1−i.</P>
        <UL>
          <LI><strong>Addition :</strong> z₁+z₂ = (2+1) + (3−1)i = 3+2i</LI>
          <LI><strong>Multiplication :</strong> z₁×z₂ = (2+3i)(1−i) = 2−2i+3i−3i² = 2+i+3 = 5+i</LI>
          <LI><strong>Division :</strong> z₁/z₂ = (2+3i)(1+i)/((1−i)(1+i)) = (2+2i+3i+3i²)/(1+1) = (−1+5i)/2</LI>
        </UL>

        <H2>Module et argument</H2>
        <UL>
          <LI><strong>Module :</strong> |z| = √(a² + b²)</LI>
          <LI><strong>Argument :</strong> θ = arctan(b/a) (attention aux quadrants)</LI>
          <LI><strong>Forme trigonométrique :</strong> z = |z|(cos θ + i sin θ)</LI>
          <LI><strong>Formule d'Euler :</strong> z = |z|e^(iθ)</LI>
        </UL>
        <P><strong>Exemple :</strong> z = 1+i√3</P>
        <UL>
          <LI>|z| = √(1+3) = 2</LI>
          <LI>θ = arctan(√3/1) = π/3</LI>
          <LI>z = 2(cos(π/3) + i sin(π/3)) = 2e^(iπ/3)</LI>
        </UL>

        <H2>Résoudre az² + bz + c = 0 dans ℂ</H2>
        <P>Si Δ {"<"} 0 dans ℝ, on pose Δ = −δ² avec δ {">"} 0, et les solutions sont z = (−b ± iδ)/(2a).</P>
      </>
    ),
    faq: [
      { q: "Pourquoi i² = −1 et pas quelque chose d'autre ?", a: "C'est une définition qui étend les nombres réels pour que l'équation x²+1=0 ait des solutions. C'est une construction mathématique cohérente, pas un 'tour de passe-passe'." },
      { q: "Le module d'un complexe peut-il être négatif ?", a: "Non — le module est toujours positif ou nul (|z| = 0 uniquement si z = 0)." },
      { q: "À quoi sert l'argument ?", a: "L'argument est l'angle que fait le vecteur OM avec l'axe réel dans le plan complexe. Il est essentiel pour la forme trigonométrique et les rotations géométriques." },
    ],
  },

  {
    slug: "geometrie-espace-vecteurs-plans-terminale",
    title: "Géométrie dans l'espace en terminale — vecteurs, droites et équations de plans",
    description: "Maîtriser la géométrie dans l'espace en terminale : coordonnées 3D, vecteur normal, équation cartésienne d'un plan et positions relatives.",
    date: "2026-02-15",
    category: "Mathématiques",
    readingMinutes: 7,
    cover: "/images/generated-maths-tableau.png",
    intro: "La géométrie dans l'espace est souvent le chapitre le plus redouté de terminale — parce que la visualisation en 3D est difficile. Mais avec une méthode rigoureuse et des coordonnées bien posées, les calculs deviennent accessibles.",
    body: (
      <>
        <H2>Repère et vecteurs en 3D</H2>
        <P>Dans l'espace, on travaille dans un repère (O, i⃗, j⃗, k⃗). Chaque point a trois coordonnées (x, y, z).</P>
        <UL>
          <LI>AB⃗ = (x_B−x_A ; y_B−y_A ; z_B−z_A)</LI>
          <LI>‖AB⃗‖ = √((x_B−x_A)² + (y_B−y_A)² + (z_B−z_A)²)</LI>
          <LI><strong>Produit scalaire :</strong> u⃗·v⃗ = x_u×x_v + y_u×y_v + z_u×z_v</LI>
          <LI>u⃗ ⊥ v⃗ si et seulement si u⃗·v⃗ = 0</LI>
        </UL>

        <H2>Équation cartésienne d'un plan</H2>
        <P>Un plan est entièrement déterminé par un point et un vecteur normal n⃗ = (a ; b ; c).</P>
        <UL>
          <LI>Équation : ax + by + cz + d = 0</LI>
          <LI>Pour trouver d : remplacer les coordonnées d'un point connu du plan.</LI>
        </UL>
        <P><strong>Exemple :</strong> Plan passant par A(1 ; 2 ; 3) avec n⃗ = (2 ; −1 ; 3).</P>
        <UL>
          <LI>2x − y + 3z + d = 0</LI>
          <LI>2×1 − 2 + 3×3 + d = 0 → 2−2+9+d = 0 → d = −9</LI>
          <LI>Plan : <strong>2x − y + 3z − 9 = 0</strong></LI>
        </UL>

        <H2>Droite dans l'espace</H2>
        <UL>
          <LI>Une droite passant par A(x₀,y₀,z₀) de direction v⃗=(a,b,c) a pour représentation paramétrique :</LI>
          <LI>x = x₀ + ta, y = y₀ + tb, z = z₀ + tc (t ∈ ℝ)</LI>
        </UL>

        <H2>Positions relatives de deux plans</H2>
        <UL>
          <LI><strong>Parallèles :</strong> leurs vecteurs normaux sont colinéaires et ils n'ont aucun point commun.</LI>
          <LI><strong>Confondus :</strong> mêmes vecteurs normaux et même équation (à un facteur près).</LI>
          <LI><strong>Sécants :</strong> leurs vecteurs normaux ne sont pas colinéaires → intersection = droite.</LI>
        </UL>

        <H2>Distance d'un point à un plan</H2>
        <P>Distance de M(x₀,y₀,z₀) au plan ax+by+cz+d=0 :</P>
        <UL>
          <LI>d = |ax₀+by₀+cz₀+d| / √(a²+b²+c²)</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Comment trouver un vecteur normal à un plan quand on connaît deux vecteurs du plan ?", a: "On calcule le produit vectoriel des deux vecteurs du plan. Ce produit vectoriel est orthogonal aux deux vecteurs, donc normal au plan." },
      { q: "Un plan est-il entièrement déterminé par trois points ?", a: "Oui, à condition que les trois points ne soient pas alignés. Trois points non alignés définissent un unique plan." },
      { q: "Comment démontrer que deux droites sont coplanaires ?", a: "On vérifie que le vecteur reliant un point de chaque droite est dans le plan engendré par les deux vecteurs directeurs — c'est-à-dire une combinaison linéaire des deux." },
    ],
  },

  {
    slug: "integration-calcul-aire-primitive-terminale",
    title: "L'intégrale en terminale — primitives, calcul d'aire et méthode complète",
    description: "Maîtriser l'intégrale en terminale : primitives des fonctions usuelles, calcul de ∫f(x)dx, interprétation géométrique et exemples corrigés.",
    date: "2026-02-05",
    category: "Mathématiques",
    readingMinutes: 7,
    cover: "/images/generated-maths-tableau.png",
    intro: "L'intégrale est le pendant de la dérivée : si dériver, c'est trouver la vitesse à partir de la position, intégrer c'est retrouver la position à partir de la vitesse. En terminale, l'intégrale sert surtout à calculer des aires. Voici la méthode complète.",
    body: (
      <>
        <H2>Les primitives des fonctions usuelles</H2>
        <UL>
          <LI>∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1)</LI>
          <LI>∫1/x dx = ln|x| + C</LI>
          <LI>∫eˣ dx = eˣ + C</LI>
          <LI>∫cos(x) dx = sin(x) + C</LI>
          <LI>∫sin(x) dx = −cos(x) + C</LI>
          <LI>∫k dx = kx + C (constante)</LI>
        </UL>
        <svg viewBox="0 0 290 185" width="100%" style={{maxWidth:"350px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Aire sous une courbe">
          <line x1="20" y1="140" x2="270" y2="140" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="60" y1="10" x2="60" y2="165" stroke="#94a3b8" strokeWidth="1.5"/>
          <path d="M 30,125 C 60,120 80,90 120,60 C 160,30 200,25 250,20" fill="none" stroke="#D42E25" strokeWidth="2.5"/>
          <path d="M 100,140 L 100,87 C 120,60 160,50 180,44 L 180,140 Z" fill="#fecaca" fillOpacity="0.6" stroke="none"/>
          <path d="M 100,140 L 100,87 C 120,60 160,50 180,44 L 180,140 Z" fill="none" stroke="#D42E25" strokeWidth="1"/>
          <line x1="100" y1="140" x2="100" y2="155" stroke="#475569" strokeWidth="1"/>
          <line x1="180" y1="140" x2="180" y2="155" stroke="#475569" strokeWidth="1"/>
          <text x="100" y="163" textAnchor="middle" fill="#475569" fontSize="11">a</text>
          <text x="180" y="163" textAnchor="middle" fill="#475569" fontSize="11">b</text>
          <text x="140" y="125" textAnchor="middle" fill="#D42E25" fontSize="12" fontWeight="bold">Aire</text>
          <text x="140" y="140" textAnchor="middle" fill="#D42E25" fontSize="10">= ∫ₐᵇ f(x)dx</text>
        </svg>

        <H2>Calcul d'une intégrale définie</H2>
        <P>∫ₐᵇ f(x)dx = [F(x)]ₐᵇ = F(b) − F(a), où F est une primitive de f.</P>
        <P><strong>Exemple :</strong> Calculer ∫₀² (x² + 1)dx</P>
        <UL>
          <LI>Primitive de x² + 1 : F(x) = x³/3 + x</LI>
          <LI>F(2) = 8/3 + 2 = 8/3 + 6/3 = 14/3</LI>
          <LI>F(0) = 0</LI>
          <LI>∫₀² (x²+1)dx = 14/3 − 0 = <strong>14/3 ≈ 4,67</strong></LI>
        </UL>

        <H2>Interprétation géométrique</H2>
        <UL>
          <LI>Si f(x) ≥ 0 sur [a,b] : l'intégrale = aire entre la courbe et l'axe des x.</LI>
          <LI>Si f(x) ≤ 0 sur [a,b] : l'intégrale est négative → aire = valeur absolue.</LI>
          <LI>Si f change de signe : on coupe en intervalles où f garde un signe constant.</LI>
        </UL>

        <H2>Propriétés importantes</H2>
        <UL>
          <LI>∫ₐᵃ f(x)dx = 0</LI>
          <LI>∫ₐᵇ f(x)dx = −∫ᵦᵃ f(x)dx</LI>
          <LI>∫ₐᵇ (f+g)dx = ∫ₐᵇ f dx + ∫ₐᵇ g dx</LI>
          <LI>∫ₐᵇ kf dx = k∫ₐᵇ f dx</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Quelle est la différence entre une primitive et une intégrale définie ?", a: "Une primitive F(x) est une fonction (avec une constante +C). Une intégrale définie ∫ₐᵇ f(x)dx est un nombre — la différence F(b)−F(a)." },
      { q: "Peut-on intégrer n'importe quelle fonction ?", a: "Toute fonction continue sur [a,b] est intégrable. En terminale, on intègre uniquement des fonctions dont on connaît une primitive usuelle." },
      { q: "Comment calculer l'aire entre deux courbes ?", a: "On calcule ∫ₐᵇ |f(x)−g(x)| dx. Si f(x) ≥ g(x) sur [a,b], c'est simplement ∫ₐᵇ (f(x)−g(x)) dx." },
    ],
  },

  {
    slug: "logarithme-neperien-proprietes-equations",
    title: "Le logarithme népérien en terminale — propriétés, calculs et équations",
    description: "Maîtriser le logarithme népérien en terminale : définition, propriétés algébriques, dérivée, étude de fonctions et résolution d'équations.",
    date: "2026-01-20",
    category: "Mathématiques",
    readingMinutes: 7,
    cover: "/images/generated-maths-tableau.png",
    intro: "Le logarithme est l'inverse de l'exponentielle — et ça, une fois compris, tout le reste découle naturellement. Voici la méthode complète pour maîtriser ln en terminale.",
    body: (
      <>
        <H2>Définition et propriétés fondamentales</H2>
        <P>ln est la fonction réciproque de exp : ln(eˣ) = x et e^(ln x) = x (pour x {">"} 0).</P>
        <svg viewBox="0 0 290 185" width="100%" style={{maxWidth:"350px",display:"block",margin:"1.5rem auto",borderRadius:"8px",border:"1px solid #e2e8f0",background:"white"}} aria-label="Courbe du logarithme népérien">
          <line x1="20" y1="110" x2="270" y2="110" stroke="#94a3b8" strokeWidth="1.5"/>
          <line x1="60" y1="10" x2="60" y2="170" stroke="#94a3b8" strokeWidth="1.5"/>
          <path d="M 65,105 C 80,80 110,60 150,45 C 190,32 230,22 265,15" fill="none" stroke="#D42E25" strokeWidth="2.5"/>
          <circle cx="60" cy="110" r="0" fill="none"/>
          <circle cx="120" cy="110" r="4" fill="#F9BC15" stroke="#92400e" strokeWidth="1.5"/>
          <text x="120" y="125" textAnchor="middle" fill="#92400e" fontSize="10">ln(1)=0</text>
          <circle cx="179" cy="79" r="4" fill="#F9BC15" stroke="#92400e" strokeWidth="1.5"/>
          <text x="190" y="75" fill="#92400e" fontSize="10">ln(e)=1</text>
          <text x="240" y="15" fill="#D42E25" fontSize="11" fontWeight="bold">y=ln(x)</text>
          <line x1="60" y1="110" x2="60" y2="170" stroke="#D42E25" strokeWidth="2" strokeDasharray="3"/>
          <text x="55" y="178" fill="#475569" fontSize="10">x=0 (asymptote)</text>
        </svg>

        <H2>Les propriétés algébriques à connaître par cœur</H2>
        <UL>
          <LI>ln(1) = 0</LI>
          <LI>ln(e) = 1</LI>
          <LI>ln(a × b) = ln(a) + ln(b)</LI>
          <LI>ln(a/b) = ln(a) − ln(b)</LI>
          <LI>ln(aⁿ) = n × ln(a)</LI>
          <LI>ln(√a) = (1/2) × ln(a)</LI>
          <LI>Domaine : x {">"} 0 uniquement</LI>
        </UL>

        <H2>Dérivée et étude de variations</H2>
        <UL>
          <LI>(ln x)' = 1/x</LI>
          <LI>(ln u)' = u'/u (formule de dérivation composée)</LI>
          <LI>ln est croissante sur ]0 ; +∞[</LI>
          <LI>lim_{"{x→+∞}"} ln(x) = +∞ (mais très lentement)</LI>
          <LI>lim_{"{x→0⁺}"} ln(x) = −∞</LI>
        </UL>

        <H2>Résoudre des équations avec ln</H2>
        <P><strong>Exemple 1 :</strong> ln(x) = 3</P>
        <UL>
          <LI>x = e³ (on exponentielle les deux membres)</LI>
        </UL>
        <P><strong>Exemple 2 :</strong> ln(x) + ln(x−2) = ln(3)</P>
        <UL>
          <LI>Condition : x {">"} 0 et x − 2 {">"} 0 → x {">"} 2</LI>
          <LI>ln(x(x−2)) = ln(3)</LI>
          <LI>x(x−2) = 3 → x² − 2x − 3 = 0</LI>
          <LI>Δ = 4 + 12 = 16 → x = 3 ou x = −1</LI>
          <LI>Seule x = 3 vérifie la condition x {">"} 2 → <strong>x = 3</strong> ✓</LI>
        </UL>

        <H2>Erreurs classiques</H2>
        <UL>
          <LI><strong>Appliquer ln à un nombre négatif ou nul</strong> — ln n'est défini que sur ]0;+∞[.</LI>
          <LI><strong>ln(a+b) ≠ ln(a) + ln(b)</strong> — la propriété porte sur le produit, pas la somme.</LI>
          <LI><strong>Oublier les conditions de validité</strong> dans les équations — toujours vérifier les solutions trouvées.</LI>
        </UL>
      </>
    ),
    faq: [
      { q: "Quelle est la différence entre ln et log ?", a: "En terminale française, ln désigne le logarithme de base e (népérien). log (ou log₁₀) est le logarithme de base 10. En maths, ln est quasi exclusivement utilisé." },
      { q: "Pourquoi ln est-il si important ?", a: "Parce qu'il est la réciproque de l'exponentielle, qui modélise la croissance, la décroissance, la démographie, les intérêts composés… Il apparaît dans presque toutes les équations différentielles." },
      { q: "Comment mémoriser que (ln u)' = u'/u ?", a: "On part de (ln x)' = 1/x = (x)'/x. En remplaçant x par u, on obtient u'/u. C'est la règle de composition appliquée à ln." },
    ],
  },

  {
    slug: "aider-enfant-maths-parent-que-faire",
    title: "Comment aider son enfant en maths quand on n'y comprend rien — guide complet pour parents",
    description: "Votre enfant est en difficulté en maths et vous ne savez pas comment l'aider ? Ce guide complet pour parents donne des stratégies concrètes, même sans bagage mathématique.",
    date: "2026-05-24",
    category: "Méthodologie",
    readingMinutes: 10,
    cover: "/images/generated-maths-tableau.png",
    intro: "C'est une situation que vivent des milliers de parents chaque année : votre enfant rentre à la maison avec un 7 en maths, vous regardez le devoir — et vous n'y comprenez rien non plus. La tentation est de penser que vous ne pouvez rien faire. C'est faux. Vous pouvez faire énormément — même sans savoir résoudre une équation du second degré.",
    body: (
      <>
        <P>Ce guide est destiné aux parents qui veulent aider leur enfant en maths sans pour autant devenir professeurs. Il ne s'agit pas de refaire les exercices à sa place — il s'agit de créer les conditions dans lesquelles votre enfant peut progresser. Ces deux choses sont très différentes, et la deuxième est entièrement à votre portée.</P>

        <H2>Comprendre pourquoi votre enfant est en difficulté</H2>
        <P>Avant de chercher des solutions, il faut comprendre ce qui se passe vraiment. Les difficultés en maths ont presque toujours une origine précise — et contrairement à ce qu'on entend souvent, ce n'est presque jamais "il n'est pas fait pour les maths".</P>
        <P>Les causes les plus fréquentes sont les suivantes :</P>
        <UL>
          <LI><strong>Une lacune ancienne non comblée.</strong> Les maths sont une matière cumulative : chaque chapitre repose sur les précédents. Un élève qui n'a pas bien compris les fractions en CM2 aura des difficultés avec les équations en 5ème, puis avec les fonctions en 2nde. La cause visible n'est presque jamais la cause réelle.</LI>
          <LI><strong>Un problème de méthode de travail.</strong> Beaucoup d'élèves "apprennent" leurs cours de maths comme ils apprennent leurs leçons d'histoire — en lisant. Or en maths, on ne comprend qu'en faisant. Si votre enfant ne refait pas les exercices type par lui-même avant le devoir, il ne travaille pas efficacement, même s'il passe du temps sur ses cahiers.</LI>
          <LI><strong>Un blocage psychologique.</strong> L'anxiété liée aux maths est un phénomène réel et documenté. Certains élèves connaissent parfaitement leur cours mais "bloquent" en situation d'examen. D'autres se sont convaincus qu'ils "ne sont pas matheux" et abandonnent avant même d'essayer.</LI>
          <LI><strong>Un problème de rythme ou d'attention en classe.</strong> Les classes de 30 élèves ne permettent pas toujours à chaque enfant de poser les questions qu'il a. Un élève distrait dix minutes pendant une explication clé peut rater le fil conducteur d'un chapitre entier.</LI>
        </UL>
        <P>Identifier la vraie cause prend du temps — mais c'est indispensable avant de chercher la bonne solution. Un soutien qui cible le mauvais problème est une perte de temps et d'argent.</P>

        <H2>Les signaux d'alerte à ne pas ignorer</H2>
        <P>Tous les élèves ont des hauts et des bas en maths. Mais certains signaux méritent une attention immédiate :</P>
        <UL>
          <LI><strong>Une moyenne qui baisse sur deux trimestres consécutifs</strong>, même légèrement. Une tendance baissière est plus préoccupante qu'une note isolée.</LI>
          <LI><strong>Des devoirs laissés en blanc ou bâclés.</strong> Quand un élève n'essaie plus, c'est souvent le signe qu'il s'est convaincu de son incapacité à réussir.</LI>
          <LI><strong>Des plaintes régulières sur le professeur ou le cours</strong> — "le prof explique mal", "les cours vont trop vite". Ces remarques cachent souvent une incompréhension profonde que l'élève n'arrive pas à nommer autrement.</LI>
          <LI><strong>Une anxiété visible avant les devoirs surveillés.</strong> Maux de ventre, pleurs, refus d'aller à l'école les jours de DS — ces signes ne doivent pas être minimisés.</LI>
          <LI><strong>Des résultats qui s'effondrent d'un coup</strong> entre deux niveaux — par exemple entre la 5ème et la 4ème, ou entre la 2nde et la 1ère. Ces transitions marquent souvent un saut de difficulté que l'élève n'a pas anticipé.</LI>
        </UL>
        <P>La règle générale : si le problème dure depuis plus d'un trimestre et que votre enfant ne peut pas expliquer ses propres erreurs, il est temps d'agir.</P>

        <H2>Ce que vous pouvez faire à la maison — même sans bagage en maths</H2>
        <P>Voici une vérité que peu de parents entendent : vous n'avez pas besoin de comprendre les maths de votre enfant pour l'aider efficacement. Ce dont vous avez besoin, c'est de créer les bonnes conditions de travail et d'adopter la bonne posture.</P>
        <P><strong>Créer un environnement de travail propice.</strong> C'est banal — et pourtant c'est l'un des leviers les plus puissants. Un espace calme, une heure fixe chaque jour, pas de téléphone pendant le travail. Les études sur l'apprentissage montrent régulièrement que la régularité et l'absence de distractions ont un impact mesurable sur les performances scolaires. Vous pouvez agir sur ça sans connaître un seul théorème.</P>
        <P><strong>Être présent sans faire à sa place.</strong> Il y a une grande différence entre s'asseoir à côté de votre enfant pendant qu'il travaille et résoudre les exercices à sa place. La première posture rassure et motive. La deuxième crée une dépendance et empêche l'apprentissage réel. Si votre enfant est bloqué sur un exercice, la meilleure question n'est pas "quelle est la réponse ?" mais "qu'est-ce que tu ne comprends pas dans la question ?"</P>
        <P><strong>Valoriser l'effort, pas seulement la note.</strong> La recherche en psychologie de l'apprentissage (notamment les travaux de Carol Dweck sur le "growth mindset") montre clairement que les enfants à qui on dit "tu es intelligent" ont tendance à éviter les défis pour ne pas échouer. Ceux à qui on dit "tu as bien travaillé" sont plus enclins à persévérer face aux difficultés. Cette distinction simple, dans la façon dont vous parlez des maths à votre enfant, peut avoir un impact réel sur sa progression.</P>
        <P><strong>Suivre les résultats sans dramatiser.</strong> Regarder régulièrement les cahiers, les devoirs rendus, les notes — pas pour punir ou féliciter, mais pour rester informé. Un parent qui connaît les difficultés précises de son enfant peut avoir une conversation utile avec le professeur et prendre des décisions éclairées sur le soutien à apporter.</P>

        <H2>Comment parler des maths avec votre enfant</H2>
        <P>Les mots que vous utilisez autour des maths ont plus d'importance que vous ne le pensez. Voici quelques pièges courants — et comment les éviter.</P>
        <P><strong>Évitez "les maths c'est difficile".</strong> Même dit avec empathie, cette phrase renforce l'idée que la difficulté est normale et inévitable. Préférez : "ce chapitre est nouveau et complexe, mais on va trouver comment le comprendre".</P>
        <P><strong>Évitez "moi non plus j'étais nul en maths".</strong> Ça part d'une bonne intention — montrer qu'on comprend. Mais ça signale à votre enfant que l'échec en maths est héréditaire et acceptable. Résultat : l'élève se donne une permission de ne pas essayer.</P>
        <P><strong>Évitez les comparaisons avec les frères, sœurs, ou camarades.</strong> "Ton frère avait 15 à cet âge" est la phrase la plus démotivante qu'on puisse dire à un enfant en difficulté. Chaque parcours est différent — et ce qui compte, c'est la progression par rapport à soi-même, pas par rapport aux autres.</P>
        <P><strong>Posez des questions ouvertes.</strong> "Comment s'est passé le cours de maths aujourd'hui ?" plutôt que "tu as compris ?". La deuxième question n'appelle qu'un "oui" ou "non" — souvent peu fiable. La première ouvre une vraie conversation.</P>

        <H2>Les erreurs classiques des parents bien intentionnés</H2>
        <P>Les parents qui s'impliquent font souvent des erreurs par excès de bonne volonté. Les voici :</P>
        <UL>
          <LI><strong>Attendre trop longtemps avant d'agir.</strong> "On va voir si ça s'améliore au prochain trimestre" — c'est la phrase que j'entends le plus souvent. En maths, les lacunes ne se comblent pas seules. Elles s'accumulent. Plus on attend, plus le rattrapage est difficile.</LI>
          <LI><strong>Saturer l'emploi du temps de l'enfant.</strong> Deux heures de cours particuliers par semaine en plus des activités sportives et artistiques, c'est souvent contre-productif. Un enfant épuisé n'apprend pas. Mieux vaut une heure bien ciblée qu'un programme surchargé.</LI>
          <LI><strong>Imposer un soutien que l'enfant n'a pas accepté.</strong> Un élève qui subit des cours particuliers sans les vouloir les sabote inconsciemment — il fait "acte de présence" sans s'investir. Prendre le temps d'expliquer pourquoi et d'impliquer l'enfant dans la décision change radicalement l'efficacité du soutien.</LI>
          <LI><strong>Choisir un soutien pour son prix plutôt que pour sa qualité.</strong> Une heure de cours particulier avec quelqu'un qui sait seulement "faire les exercices" ne vaut pas grand-chose. Ce qui compte, c'est la capacité à identifier les lacunes et à expliquer différemment.</LI>
          <LI><strong>Arrêter le soutien dès que la note remonte.</strong> La note remonte souvent avant que les bases soient vraiment consolidées. Arrêter trop tôt expose à rechuter au chapitre suivant.</LI>
        </UL>

        <H2>Quand faire appel à une aide extérieure</H2>
        <P>Il existe une règle simple : si votre enfant ne peut pas corriger seul ses propres erreurs après avoir relu son cours, il a besoin d'une aide extérieure. Pas parce qu'il est "mauvais" — mais parce que quelque chose bloque, et que ce blocage se situe à un niveau qu'il ne peut pas identifier seul.</P>
        <P>Les trois situations qui appellent clairement un professeur particulier :</P>
        <UL>
          <LI>La moyenne est en dessous de 10 depuis deux trimestres ou plus.</LI>
          <LI>L'élève ne comprend pas pourquoi ses réponses sont fausses — il "voit" juste mais ne comprend pas l'erreur.</LI>
          <LI>L'élève a un enjeu fort à court terme : passage en classe supérieure, brevet, bac, concours — et le temps manque pour combler les lacunes seul.</LI>
        </UL>

        <H2>Choisir le bon type de soutien selon le profil</H2>
        <P>Tous les cours particuliers ne se valent pas — et tous les élèves ne répondent pas de la même façon au même type de soutien.</P>
        <UL>
          <LI><strong>Lycéen motivé avec des lacunes ciblées :</strong> un suivi hebdomadaire d'une heure, ciblé sur les chapitres difficiles. L'essentiel du travail se fait entre les séances.</LI>
          <LI><strong>Collégien avec un manque de base global :</strong> un travail de fond sur 2 à 3 mois, en remontant aux lacunes d'origine. Inutile de "faire le programme" si les fondations ne sont pas là.</LI>
          <LI><strong>Élève anxieux ou en blocage psychologique :</strong> priorité à reconstruire la confiance. Les premières séances ne doivent pas être stressantes — on commence par ce que l'élève sait faire, pour lui montrer qu'il est capable.</LI>
          <LI><strong>Élève prépa ou BTS :</strong> volume et régularité. La charge de travail est telle qu'une heure par semaine bien ciblée peut faire la différence entre réussir et décrocher.</LI>
        </UL>

        <H2>Les bonnes questions à poser au professeur de classe</H2>
        <P>Le professeur de classe est votre allié — et pourtant beaucoup de parents ne le contactent qu'en situation de crise. Quelques questions utiles à poser dès le début d'année ou à la première réunion parents-profs :</P>
        <UL>
          <LI>"Quelles sont les lacunes spécifiques que vous observez ?"</LI>
          <LI>"Est-ce un problème de compréhension du cours, de méthode, ou de rapidité d'exécution ?"</LI>
          <LI>"Quels chapitres arrivent dans les prochaines semaines, et lesquels nécessitent d'avoir bien compris les précédents ?"</LI>
          <LI>"Y a-t-il des ressources — annales, exercices types — que vous recommandez pour travailler à la maison ?"</LI>
        </UL>
        <P>Ces questions signalent que vous êtes un parent impliqué, et elles donnent souvent des informations précieuses pour orienter le soutien.</P>

        <H2>Ce qu'un bon professeur particulier fait — et ce qu'il ne fait pas</H2>
        <P>Un bon professeur particulier ne fait pas les devoirs à la place de l'élève. Il ne passe pas la séance à expliquer le cours que l'élève aurait dû écouter en classe. Et il ne "fait du programme" sans regarder si les bases sont solides.</P>
        <P>Ce qu'il fait :</P>
        <UL>
          <LI>Il diagnostique le vrai niveau de l'élève — pas le niveau affiché par la note, le niveau réel de compréhension.</LI>
          <LI>Il remonte aussi loin que nécessaire pour trouver l'origine du blocage.</LI>
          <LI>Il explique différemment — pas plus fort, pas plus lentement, mais différemment. Certains élèves comprennent par l'abstrait, d'autres par l'exemple concret, d'autres encore par le dessin ou le schéma.</LI>
          <LI>Il donne des exercices adaptés à faire entre les séances, et il les corrige à la séance suivante.</LI>
          <LI>Il est honnête avec les parents sur ce qui bloque et sur ce qui est réaliste d'atteindre dans le temps imparti.</LI>
        </UL>

        <Q>"Quand j'ai compris que je n'avais pas besoin de connaître les maths pour aider mon fils — juste de créer les bonnes conditions et de choisir le bon soutien — tout a changé. Il a pris confiance, et sa note est passée de 8 à 13 en un trimestre." — Parent d'un élève en 3ème, Perpignan</Q>

        <H2>Conclusion : vous pouvez faire bien plus que vous ne le pensez</H2>
        <P>Aider son enfant en maths quand on "n'y comprend rien" n'est pas une contradiction. C'est même souvent plus efficace que de vouloir tout expliquer soi-même — parce que ça force à se concentrer sur ce qui compte vraiment : l'environnement de travail, la posture, la détection précoce des problèmes, et le choix du bon soutien au bon moment.</P>
        <P>Si votre enfant est en difficulté en maths à Perpignan — au collège, au lycée, en BTS ou en prépa — la première séance de diagnostic est offerte. On regarde ensemble ce qui bloque vraiment, et on construit un plan adapté à son profil et à votre calendrier.</P>
      </>
    ),
    faq: [
      { q: "À partir de quelle note faut-il s'inquiéter en maths ?", a: "Une note isolée ne dit pas grand-chose. C'est la tendance qui compte : si la moyenne baisse sur deux trimestres consécutifs, ou si elle est sous 10 de façon stable, il faut agir. Sous 8, c'est urgent." },
      { q: "Mon enfant dit qu'il comprend en classe mais rate ses devoirs. Pourquoi ?", a: "Comprendre une explication et savoir reproduire un raisonnement seul sont deux compétences très différentes. Ce qu'on appelle 'comprendre en classe', c'est souvent suivre le fil de l'explication du prof — ce n'est pas la même chose que maîtriser. La maîtrise se construit en refaisant les exercices seul, sans regarder le cours." },
      { q: "Peut-on faire des cours particuliers en ligne ?", a: "Oui — pour les lycéens et étudiants avec un bon niveau d'autonomie, le format visio est très efficace. Pour les collégiens ou les élèves en blocage profond, le présentiel est souvent préférable, au moins au début." },
      { q: "Combien de temps faut-il pour voir des résultats ?", a: "En général, une progression visible sur les devoirs surveillés apparaît après 4 à 8 séances, soit 1 à 2 mois. Une remontée significative de la moyenne (3 à 5 points) prend généralement un trimestre complet de travail régulier." },
      { q: "Mon enfant refuse les cours particuliers. Comment le convaincre ?", a: "Ne pas imposer, mais proposer un essai sans engagement. La première séance de diagnostic est l'occasion de montrer à l'élève qu'on peut avancer rapidement sur un point précis qui le bloque. Voir du progrès concret en une heure change souvent le regard sur le soutien." },
      { q: "Faut-il prévenir le professeur de classe qu'on prend des cours particuliers ?", a: "Ce n'est pas obligatoire, mais c'est utile. Le professeur peut indiquer précisément les lacunes qu'il observe et les chapitres à venir. Un bon professeur particulier travaille en cohérence avec le cours de classe — pas en parallèle." },
    ],
  },

  {
    slug: "bts-cg-dcg-but-gea-formation-comptabilite-apres-bac",
    title: "BTS CG, DCG ou BUT GEA : quelle formation en comptabilité choisir après le bac ?",
    description: "BTS Comptabilité Gestion, DCG ou BUT GEA : comparatif complet pour choisir la bonne formation après le bac. Niveau requis, débouchés, durée et conseils selon votre profil.",
    date: "2026-05-23",
    category: "Comptabilité",
    readingMinutes: 10,
    cover: "/images/generated-comptabilite-bureau.png",
    intro: "Après le bac, les élèves qui veulent travailler dans la comptabilité, la gestion ou la finance font face à un choix complexe : BTS Comptabilité et Gestion, DCG, BUT GEA — sans oublier les licences professionnelles et les écoles de commerce. Ce guide compare ces formations honnêtement, sans jargon, pour vous aider à faire le bon choix selon votre profil et vos ambitions.",
    body: (
      <>
        <P>La filière comptable en France est l'une des plus riches en termes de formations — et l'une des plus confuses pour les lycéens qui doivent choisir. À chaque formation correspond un niveau de difficulté, un type de débouchés et un profil d'étudiant différent. Voici le tour complet de la question.</P>

        <H2>Le BTS Comptabilité et Gestion (BTS CG) — la voie courte et professionnalisante</H2>
        <P>Le BTS CG est un diplôme bac+2 qui s'obtient en deux ans, en lycée ou en école privée. C'est la formation la plus accessible de la filière comptable après le bac, et la plus directement connectée au marché du travail.</P>
        <P><strong>Ce qu'on y apprend.</strong> Le BTS CG couvre la comptabilité financière (écritures comptables, bilan, compte de résultat), la gestion de la paie, la fiscalité de base (TVA, impôt sur les sociétés), le contrôle de gestion élémentaire et des notions de droit des affaires. La formation est très orientée "praticien" — on apprend à faire des choses concrètes dans un contexte d'entreprise réel.</P>
        <P><strong>Le niveau requis.</strong> Le BTS CG est accessible à tous les bacs — général, technologique (STMG de préférence), professionnel. Les étudiants issus du bac général sans option comptabilité réussissent mais doivent fournir un effort de mise à niveau en première année, notamment sur les écritures comptables et la fiscalité. La maîtrise des mathématiques de base est suffisante — pas besoin d'avoir pris la spécialité maths.</P>
        <P><strong>Les épreuves et le rythme.</strong> Le BTS se prépare en deux ans avec des épreuves finales en juin de la deuxième année. Les épreuves clés sont l'E4 (traitement comptable et fiscal), l'E5 (contrôle de gestion et analyse financière) et l'E6 (l'oral professionnel basé sur le stage). Le contrôle continu représente une part significative de la note finale.</P>
        <P><strong>Les débouchés directs.</strong> Le BTS CG ouvre directement sur des postes d'assistant comptable, de collaborateur comptable en cabinet, de comptable auxiliaire ou de gestionnaire de paie. Le secteur recrute activement — les cabinets d'expertise comptable dans le 66 ont régulièrement des postes ouverts pour des titulaires de BTS CG.</P>
        <P><strong>La poursuite d'études.</strong> Le BTS CG permet de poursuivre vers le DCG (avec des allègements d'UE), vers une licence professionnelle en un an, ou vers certaines écoles de commerce par la voie parallèle. Environ 40 % des titulaires de BTS CG poursuivent leurs études.</P>

        <H2>Le DCG — Diplôme de Comptabilité et de Gestion — la voie vers l'expertise</H2>
        <P>Le DCG est un diplôme d'État de niveau bac+3 (grade licence) qui constitue la première étape du cursus d'expertise comptable : DCG → DSCG → DEC (Expert-Comptable). C'est une formation exigeante, longue, mais qui ouvre sur les postes les plus qualifiés de la filière.</P>
        <P><strong>La structure du diplôme.</strong> Le DCG se compose de 13 unités d'enseignement (UE), chacune évaluée par un examen écrit. On peut les passer toutes en même temps ou les valider progressivement — c'est ce qui rend le diplôme accessible aux candidats libres et aux salariés en reconversion. Les UE couvrent : droit des sociétés, droit fiscal, management, comptabilité, contrôle de gestion, finance d'entreprise, systèmes d'information, économie, et anglais des affaires.</P>
        <P><strong>Le niveau requis.</strong> Le DCG est nettement plus exigeant que le BTS CG, notamment sur les aspects juridiques (droit fiscal, droit des sociétés) et théoriques. Il demande une vraie capacité à lire et comprendre des textes de loi, à construire des raisonnements juridiques, et à maîtriser des notions de finance avancées. Le niveau de mathématiques requis reste raisonnable — mais la charge de travail globale est importante.</P>
        <P><strong>Les deux voies d'accès.</strong> On peut préparer le DCG en école (IGC, instituts de formation, lycées avec classe de DCG) ou en candidat libre. La voie école offre un cadre structuré et un suivi pédagogique. La voie candidat libre coûte moins cher (environ 100 € par UE d'inscription) mais demande plus d'autonomie et de discipline. De nombreux salariés préparent le DCG en candidat libre tout en travaillant — c'est tout à fait faisable avec la bonne organisation.</P>
        <P><strong>Les allègements pour les titulaires de BTS CG.</strong> Un titulaire de BTS CG bénéficie d'allègements automatiques sur plusieurs UE du DCG (UE 2 droit des sociétés, UE 3 management, UE 6 partiellement). Cela réduit significativement le nombre d'épreuves à passer et accélère le parcours.</P>
        <P><strong>Les débouchés.</strong> Le DCG ouvre sur des postes de chef comptable, de contrôleur de gestion, de responsable administratif et financier (RAF), ou de collaborateur senior en cabinet d'expertise comptable. C'est aussi le premier diplôme du cursus qui mène, via le DSCG puis le stage de 3 ans, au titre d'Expert-Comptable.</P>

        <H2>Le BUT GEA — Gestion des Entreprises et des Administrations</H2>
        <P>Le BUT GEA (anciennement DUT GEA) est un diplôme bac+3 préparé en IUT (Institut Universitaire de Technologie) en trois ans. Il a été profondément réformé en 2021 et constitue désormais une alternative sérieuse au BTS et à la licence pour les étudiants qui veulent une formation alliant théorie et pratique, avec une forte dimension professionnelle.</P>
        <P><strong>La spécificité du BUT.</strong> Le BUT GEA se décline en plusieurs parcours selon les IUT : comptabilité et finance, management des organisations, gestion des ressources humaines... Le parcours "Comptabilité et Finance" (CF) est le plus proche du BTS CG et du DCG en termes de contenu, mais avec une approche plus académique et transversale. Les étudiants réalisent plusieurs stages et un projet tutoré de longue durée — la dimension professionnelle est forte.</P>
        <P><strong>Le niveau requis.</strong> Le BUT GEA est sélectif — les IUT recrutent sur dossier (Parcoursup), avec une préférence marquée pour les bacs généraux avec de bons résultats. Les bacheliers STMG sont également admis, mais souvent en plus petit nombre. Le rythme est intensif — les trois premières semaines de la première année sont réputées difficiles, notamment pour ceux qui découvrent la comptabilité.</P>
        <P><strong>Les débouchés après le BUT.</strong> Le BUT GEA en trois ans permet d'entrer directement sur le marché du travail sur des postes de niveau bac+3 : collaborateur comptable, contrôleur de gestion junior, assistant RAF. Il permet aussi de poursuivre en licence professionnelle (bac+3 bis), en master CCA (Comptabilité Contrôle Audit, bac+5), ou de s'orienter vers le DCG.</P>

        <H2>Comparatif synthétique des trois formations</H2>
        <UL>
          <LI><strong>Durée :</strong> BTS CG = 2 ans / BUT GEA = 3 ans / DCG = 3 à 5 ans (selon le rythme)</LI>
          <LI><strong>Niveau de difficulté :</strong> BTS CG ★★☆ / BUT GEA ★★★ / DCG ★★★★</LI>
          <LI><strong>Orientation :</strong> BTS CG = très pratique / BUT GEA = pratique + théorique / DCG = théorique + juridique</LI>
          <LI><strong>Sélectivité à l'entrée :</strong> BTS CG = faible / BUT GEA = modérée / DCG = ouverte (candidat libre)</LI>
          <LI><strong>Coût :</strong> BTS CG public = gratuit / BUT GEA = gratuit / DCG candidat libre = 100€/UE</LI>
          <LI><strong>Débouchés immédiats :</strong> BTS CG = oui / BUT GEA = oui / DCG = partiellement</LI>
          <LI><strong>Progression vers Expert-Comptable :</strong> BTS CG = indirect / BUT GEA = indirect / DCG = direct</LI>
        </UL>

        <H2>Quel profil pour quelle formation ?</H2>
        <P>Voici les profils types pour chaque formation — sur la base de mes années d'accompagnement d'étudiants en comptabilité à Perpignan et dans le 66.</P>
        <P><strong>Le BTS CG est fait pour vous si :</strong></P>
        <UL>
          <LI>Vous voulez travailler rapidement — deux ans et vous êtes sur le marché.</LI>
          <LI>Vous venez d'un bac STMG ou d'un bac général sans forte appétence pour le droit et la théorie.</LI>
          <LI>Vous avez un projet professionnel clair : cabinet comptable, service comptable d'une PME, paie.</LI>
          <LI>Vous n'êtes pas sûr de vouloir poursuivre des études longues — le BTS laisse la porte ouverte.</LI>
        </UL>
        <P><strong>Le DCG est fait pour vous si :</strong></P>
        <UL>
          <LI>Vous visez à terme le titre d'Expert-Comptable — ou au moins un poste de direction financière.</LI>
          <LI>Vous avez déjà un BTS CG et voulez progresser.</LI>
          <LI>Vous êtes en reconversion et voulez un diplôme d'État reconnu, préparable en candidat libre à votre rythme.</LI>
          <LI>Vous avez une vraie appétence pour le droit, la fiscalité et les aspects théoriques de la comptabilité.</LI>
        </UL>
        <P><strong>Le BUT GEA est fait pour vous si :</strong></P>
        <UL>
          <LI>Vous sortez d'un bac général avec de bonnes notes et vous voulez une formation bac+3 complète en trois ans.</LI>
          <LI>Vous hésitez entre comptabilité, contrôle de gestion et RH — le BUT GEA offre plus de transversalité.</LI>
          <LI>Vous appréciez l'environnement académique de l'IUT et la pédagogie par projet.</LI>
          <LI>Vous envisagez de poursuivre en master CCA ou en école de commerce.</LI>
        </UL>

        <H2>La réalité du niveau demandé — ce qu'on ne vous dit pas toujours</H2>
        <P>Un point que j'aborde systématiquement avec mes étudiants : la difficulté réelle de ces formations dépend beaucoup du bagage de départ — et les étudiants qui arrivent sans base comptable sont souvent surpris par la vitesse à laquelle les premiers mois avancent.</P>
        <P>En BTS CG, les trois premiers mois sont décisifs. Les étudiants qui n'ont jamais fait de comptabilité (notamment ceux issus du bac général sans STMG) arrivent dans un cours qui suppose des bases — on parle de débit/crédit, de plan comptable, d'opérations courantes — sans qu'on les pose vraiment. Le premier trimestre ressemble à un mur pour ceux qui n'ont pas préparé en amont.</P>
        <P>En DCG, la première année est souvent sous-estimée. L'UE 1 (Introduction au droit) et l'UE 4 (Droit fiscal) sont réputées difficiles même pour les étudiants qui viennent du BTS. La charge de lecture est importante, le vocabulaire juridique est dense, et les examens ne pardonnent pas l'approximation.</P>
        <P>En BUT GEA, le premier semestre est intense en volume. Les IUT fonctionnent avec beaucoup de travaux dirigés et de contrôles continus — le rythme est soutenu et l'absentéisme pénalise fortement.</P>
        <P>Dans tous les cas, un accompagnement ciblé en début de formation — pour consolider les bases avant que le rythme s'emballe — fait souvent la différence entre une première année réussie et une première année en difficulté.</P>

        <H2>Perpignan et le 66 : les établissements et les opportunités</H2>
        <P>Dans les Pyrénées-Orientales, les opportunités de formation en comptabilité et gestion sont réelles :</P>
        <UL>
          <LI>Le <strong>lycée François Arago</strong> et d'autres lycées perpignanais proposent des BTS CG en voie scolaire.</LI>
          <LI>L'<strong>IUT de Perpignan</strong> (site de Carcassonne pour certains parcours) propose des formations de la filière GEA.</LI>
          <LI>L'<strong>Université de Perpignan Via Domitia</strong> offre des licences et masters dans les filières économie-gestion.</LI>
          <LI>Le marché local est actif : les cabinets d'expertise comptable du 66 recrutent régulièrement — notamment pour des profils BTS CG et DCG.</LI>
        </UL>
        <P>Pour le DCG en candidat libre, l'inscription se fait auprès du rectorat de l'académie de Montpellier. Les épreuves ont lieu chaque année en novembre et en juin selon les UE.</P>

        <H2>La question du financement</H2>
        <P>Pour les étudiants en formation initiale (BTS CG, BUT GEA), les frais de scolarité en établissement public sont quasi nuls. Les aides classiques (bourses CROUS, APL) s'appliquent.</P>
        <P>Pour le DCG en candidat libre, le Compte Personnel de Formation (CPF) peut financer une partie de la préparation si vous passez par un organisme de formation référencé. Pour les salariés en reconversion, des dispositifs comme le CPF de transition professionnelle ou France Travail peuvent couvrir les frais restants.</P>

        <Q>"J'avais le choix entre le BTS CG et le DCG candidat libre. On a pris le temps de regarder mon profil, mon emploi du temps, mon objectif à 5 ans — et le DCG en candidat libre s'est imposé comme l'évidence. Deux ans plus tard, je valide mes cinquième et sixième UE." — Nathalie, ancienne commerciale en reconversion, Perpignan</Q>

        <H2>Conclusion : le bon diplôme est celui qui correspond à votre projet, pas à la réputation</H2>
        <P>Il n'y a pas de formation "meilleure" que les autres dans l'absolu. Il y a la formation qui correspond à votre niveau de départ, à votre projet professionnel, à votre capacité à investir du temps et à vos contraintes personnelles.</P>
        <P>Si vous êtes lycéen en terminale à Perpignan et que vous hésitez entre ces filières, ou si vous êtes étudiant en BTS CG qui cherche à s'orienter vers le DCG, je propose une première rencontre offerte pour faire le point ensemble et construire un plan adapté.</P>
      </>
    ),
    faq: [
      { q: "Peut-on passer du BTS CG au DCG facilement ?", a: "Oui — c'est même le parcours le plus courant. Le BTS CG donne des allègements automatiques sur plusieurs UE du DCG (UE 2, UE 3, partiellement UE 6). Il reste généralement 9 à 10 UE à valider." },
      { q: "Le BUT GEA est-il mieux coté que le BTS CG par les recruteurs ?", a: "Ils sont différents, pas nécessairement hiérarchisés. Le BUT GEA (bac+3) donne accès à des postes de niveau supérieur au BTS (bac+2), mais les compétences pratiques du BTS CG sont très appréciées des cabinets comptables pour les postes d'entrée." },
      { q: "Faut-il avoir fait STMG pour réussir en BTS CG ?", a: "Non — les bacheliers généraux réussissent très bien, parfois mieux. Mais ils arrivent sans base comptable et doivent rattraper cela rapidement en première année. Un accompagnement ciblé au premier semestre est souvent décisif." },
      { q: "Combien de temps faut-il pour devenir Expert-Comptable ?", a: "DCG (3-5 ans) + DSCG (2-3 ans) + stage professionnel (3 ans) + DEC = environ 10 ans après le bac, en comptant les étapes réalistes. C'est long, mais chaque étape ouvre des débouchés intermédiaires." },
      { q: "Peut-on préparer le DCG tout seul sans formation ?", a: "Techniquement oui — le candidat libre passe les épreuves sans être inscrit dans un établissement. En pratique, la quasi-totalité des candidats libres utilisent au moins des manuels et un soutien ciblé sur les UE difficiles (droit fiscal, comptabilité approfondie)." },
      { q: "Le secteur de la comptabilité recrute-t-il encore à Perpignan ?", a: "Oui, et beaucoup. Les cabinets d'expertise comptable du 66 sont en recherche permanente de collaborateurs formés — notamment pour les profils BTS CG et DCG. C'est l'une des filières les plus sûres en termes d'emploi dans la région." },
    ],
  },
  {
    slug: "cours-particuliers-perpignan-guide-complet",
    title: "Cours particuliers à Perpignan : guide complet 2026 — comment choisir, prix et résultats",
    description: "Vous cherchez un professeur particulier à Perpignan ? Ce guide complet compare les options, explique les prix réels, les critères de choix et ce que vous pouvez attendre comme résultats. Rédigé depuis le 66.",
    date: "2026-05-29",
    category: "Méthodologie",
    readingMinutes: 12,
    cover: "/images/generated-cours-particuliers-premium.png",
    intro: "Vous cherchez un professeur particulier à Perpignan. Vous avez tapé la requête sur Google, vous avez trouvé plusieurs résultats, et vous ne savez pas par où commencer. Agence ou indépendant ? Étudiant ou professionnel ? En présentiel ou à distance ? Quel prix est normal ? Combien de séances avant de voir des résultats ? Ce guide répond à toutes ces questions — sans langue de bois, sans argument commercial. Il est rédigé depuis Perpignan, pour des familles et des étudiants des Pyrénées-Orientales. Que votre enfant soit en 5ème et commence à décrocher, ou que vous soyez en terminale à quelques semaines du bac, ou encore adulte en reconversion — vous trouverez ici les réponses pour faire le bon choix.",
    body: (
      <>
        <P>Ce guide ne vend rien. Il compare honnêtement les options disponibles à Perpignan et dans le 66, explique ce que les prix reflètent réellement, et vous donne les clés pour choisir avec discernement. Les informations sont issues de l'expérience terrain dans le département — pas de statistiques nationales appliquées à une réalité locale qui ne leur correspond pas toujours.</P>

        <H2>Le cours particulier à Perpignan : un marché qui a profondément changé</H2>
        <P>Il y a dix ans, trouver un professeur particulier à Perpignan voulait dire appeler une association étudiante, consulter une petite annonce sur un panneau de lycée, ou passer par une agence nationale avec des frais d'inscription. Le bouche-à-oreille faisait le reste. Aujourd'hui, le marché s'est profondément recomposé, et cette transformation a eu des effets contradictoires : plus de choix, mais aussi plus de confusion.</P>
        <P>Plusieurs phénomènes se sont croisés. D'un côté, l'essor des plateformes numériques a permis à des enseignants indépendants de se rendre visibles sans passer par des intermédiaires coûteux. De l'autre, des applications de cours à distance ont prétendu remplacer la relation humaine par de l'algorithmique. Entre les deux, des agences traditionnelles continuent d'envoyer des étudiants en deuxième année de licence faire cours à des élèves de terminale — avec des résultats très variables.</P>
        <P>À Perpignan, ce mouvement a une couleur particulière. La ville est de taille intermédiaire : suffisamment grande pour avoir une offre diversifiée, suffisamment petite pour que la réputation d'un professeur circule vite. Les familles du 66 — qu'elles soient à Perpignan intramuros, à Canet-en-Roussillon, à Rivesaltes ou à Saint-Cyprien — ont de plus en plus accès à des professionnels formés, expérimentés, et spécialisés. Ce changement est réel, et il s'accompagne d'une exigence plus grande des familles : elles ne cherchent plus simplement "quelqu'un qui peut aider", elles cherchent quelqu'un qui peut transformer la situation.</P>
        <P>Ce guide vous aide à naviguer dans cette offre avec lucidité.</P>

        <H2>Quelles matières ? Les besoins les plus fréquents dans les Pyrénées-Orientales</H2>
        <P>La demande de cours particuliers à Perpignan se concentre sur quelques matières avec une régularité frappante. Les mathématiques arrivent très largement en tête — à tous les niveaux, du CM2 à la terminale, en passant par les classes préparatoires et les formations supérieures. C'est la matière où le décalage entre "avoir l'impression de comprendre" et "savoir faire" est le plus fort, et c'est aussi celle où une lacune non comblée se répercute pendant des années.</P>
        <P>Vient ensuite la comptabilité et la gestion, portées par la présence de nombreuses formations dans le 66 : BTS Comptabilité et Gestion, BUT GEA, DCG, licences professionnelles. Ces filières réclament une montée en compétences rapide en première année, et beaucoup d'étudiants — notamment ceux qui arrivent d'un bac général sans comptabilité — se retrouvent en difficulté dès les premières semaines.</P>
        <UL>
          <LI><strong>Mathématiques collège</strong> — la demande explose à partir de la 5ème et atteint un pic en 3ème avant le brevet. Voir notre article sur les <a href="/blog/cours-maths-college-perpignan" className="text-primary underline underline-offset-2">cours de maths au collège à Perpignan</a> pour comprendre les enjeux spécifiques à ce niveau.</LI>
          <LI><strong>Mathématiques lycée (seconde, première, terminale)</strong> — la seconde est souvent le moment où les difficultés s'installent durablement si rien n'est fait. La <a href="/blog/cours-maths-seconde-perpignan" className="text-primary underline underline-offset-2">seconde en maths à Perpignan</a> mérite une attention particulière.</LI>
          <LI><strong>Spécialité maths en première et terminale</strong> — choisir la spécialité maths sans méthode de travail solide est un pari risqué. Nous avons détaillé le <a href="/blog/soutien-maths-premiere-terminale-perpignan" className="text-primary underline underline-offset-2">soutien en maths première et terminale</a> dans un article dédié.</LI>
          <LI><strong>Comptabilité et gestion (BTS, DCG, BUT GEA)</strong> — un secteur très demandé dans le 66. Notre guide sur le <a href="/blog/bts-cg-dcg-but-gea-formation-comptabilite-apres-bac" className="text-primary underline underline-offset-2">choix entre BTS CG, DCG et BUT GEA</a> peut vous aider à vous orienter.</LI>
          <LI><strong>Préparation aux concours et classes prépa</strong> — quelques élèves perpignanais intègrent chaque année des CPGE (classes préparatoires aux grandes écoles), souvent en dehors du 66. Le niveau attendu dépasse largement celui du lycée.</LI>
          <LI><strong>Reconversion professionnelle</strong> — une demande croissante chez les adultes qui reprennent des études comptables ou financières, souvent en parallèle d'une activité professionnelle.</LI>
        </UL>
        <P>Si votre situation correspond à l'un de ces profils, les articles de ce blog vous donnent des repères précis sur ce qui vous attend, chapitre par chapitre, niveau par niveau.</P>

        <img src="/images/generated-cours-particuliers-premium.png" alt="Bureau d'étude élégant avec manuels de mathématiques et lumière naturelle méditerranéenne" className="w-full rounded-xl my-8 object-cover" style={{maxHeight: "400px"}} />

        <H2>Le prix des cours particuliers à Perpignan en 2026</H2>
        <P>C'est la question que tout le monde pose en premier, et celle à laquelle on répond rarement de façon honnête. Voici les vrais niveaux de prix à Perpignan en 2026, selon les profils.</P>
        <H3>Les associations étudiantes et petites annonces : 10 à 18 €/h</H3>
        <P>Ce sont les options les moins chères. L'intervenant est généralement un étudiant en licence ou master, qui donne des cours pour arrondir ses fins de mois. L'avantage est le prix. Les inconvénients sont réels : disponibilité aléatoire (surtout en période d'examens universitaires, quand l'élève en a justement le plus besoin), pédagogie non formée, et risque que l'étudiant quitte le 66 en cours d'année.</P>
        <H3>Les agences nationales avec accréditation : 25 à 45 €/h nets pour les familles</H3>
        <P>Ces agences prélèvent une commission importante sur le tarif horaire. Ce que vous payez ne va pas entièrement au professeur — une part significative sert à financer la structure. La qualité des intervenants est très variable selon l'agence et selon la disponibilité dans votre secteur géographique. Certaines agences envoient des profils inadaptés faute de disponibilité, sans toujours le signaler clairement. Le crédit d'impôt de 50 % s'applique si l'agence est déclarée en tant que prestataire de services à la personne.</P>
        <H3>Les professeurs indépendants spécialisés : 35 à 65 €/h</H3>
        <P>C'est la plage tarifaire des professionnels qui exercent de façon autonome, avec une spécialisation réelle (enseignants de l'Éducation Nationale en exercice ou retraités, anciens ingénieurs, professionnels de la comptabilité). Le tarif est plus élevé, mais il reflète une expertise précise et une disponibilité assumée sur le long terme. Le crédit d'impôt de 50 % réduit le coût réel à 17,50–32,50 €/h — un niveau souvent comparable aux agences, pour un niveau d'expertise supérieur.</P>
        <Q>Le vrai coût d'un cours particulier n'est pas son prix à l'heure — c'est son prix divisé par le résultat obtenu. Une heure à 60 € qui transforme durablement la méthode de travail d'un élève est moins chère qu'une heure à 20 € qu'il faudra répéter indéfiniment sans résultat.</Q>
        <P>Consultez notre page <a href="/tarifs" className="text-primary underline underline-offset-2">tarifs</a> pour connaître les niveaux de prix pratiqués à Excellence Catalane, avec les modalités du crédit d'impôt détaillées.</P>

        <H2>Les 7 critères pour choisir le bon professeur particulier</H2>
        <P>Choisir un professeur particulier à Perpignan ne se résume pas à comparer des tarifs horaires. Voici les sept questions à poser — ou à se poser — avant de signer quoi que ce soit.</P>
        <H3>1. Quelle est sa formation et son parcours réel ?</H3>
        <P>Un professeur de mathématiques en terminale devrait avoir au minimum un niveau master en mathématiques ou en ingénierie, ou une longue expérience d'enseignement au lycée. Demandez sans gêne : quel diplôme ? Quelle expérience dans ce niveau précis ? Un étudiant en L2 de maths peut très bien aider un élève de 4ème — mais pas nécessairement un élève de terminale spécialité qui prépare un 20 au bac.</P>
        <H3>2. A-t-il l'habitude de ce niveau et de cette matière spécifique ?</H3>
        <P>La mécanique des fluides et l'algèbre linéaire n'ont rien en commun pédagogiquement. Un professeur brillant en physique n'est pas forcément efficace pour enseigner la comptabilité. La spécialisation est un gage de qualité — méfiez-vous des profils qui se présentent comme capables de tout enseigner de la 6ème à la terminale dans toutes les matières.</P>
        <H3>3. Comment se déroule la première séance ?</H3>
        <P>Un bon professeur ne commence pas par faire les devoirs avec l'élève. Il évalue d'abord les lacunes réelles — pas seulement le dernier chapitre du cours, mais les notions fondamentales sur lesquelles le chapitre repose. Cette phase de diagnostic prend du temps mais est indispensable. Si dès la première séance le professeur s'attaque aux exercices du devoir de la semaine sans vous expliquer comment il a évalué l'élève, c'est un mauvais signe.</P>
        <H3>4. Propose-t-il un suivi entre les séances ?</H3>
        <P>Les progrès ne se font pas uniquement pendant l'heure de cours. Ils se consolident dans le travail personnel qui suit. Un professeur engagé propose à minima un retour sur les exercices réalisés entre les séances, des corrections annotées, et un programme de travail clair pour la semaine. C'est ce qui fait la différence entre une présence rassurante et un vrai levier de progression.</P>
        <H3>5. Peut-il vous donner des références ou des témoignages vérifiables ?</H3>
        <P>Pas nécessairement des noms — la confidentialité est normale — mais au moins des résultats anonymisés : "j'ai suivi cet élève de septembre à juin, il est passé de 8 à 16 de moyenne en terminale". Des données concrètes valent mieux que des formules vagues sur la "passion pour l'enseignement".</P>
        <H3>6. Est-il disponible au bon moment ?</H3>
        <P>Un professeur disponible uniquement le samedi matin alors que votre enfant est épuisé en fin de semaine n'est pas le bon profil, même s'il est excellent. La régularité et le timing des séances comptent autant que leur contenu. Idéalement, les séances ont lieu le lendemain ou le surlendemain d'un cours du lycée — quand la matière est encore fraîche et les questions précises.</P>
        <H3>7. Accepte-t-il de faire un premier bilan avant de s'engager ?</H3>
        <P>Une séance d'évaluation initiale — parfois gratuite, parfois au tarif normal — est le signe d'un professionnel qui fait passer l'intérêt de l'élève avant la signature d'un contrat. Elle permet aussi à l'élève de voir si le courant passe, ce qui est loin d'être anecdotique : un bon professeur dont l'élève ne supporte pas le style pédagogique n'obtiendra pas de bons résultats.</P>

        <H2>Cours particuliers, agence, association ou application : le comparatif honnête</H2>
        <img src="/images/generated-maths-flat-lay.png" alt="Cahier de mathématiques ouvert avec formules, compas et règle sur surface élégante" className="w-full rounded-xl my-6 object-cover" style={{maxHeight: "360px"}} />
        <P>Le marché propose aujourd'hui quatre grandes formes de soutien scolaire. Elles ne sont pas équivalentes, et aucune n'est universellement supérieure — tout dépend du profil de l'élève, de ses objectifs et du budget disponible.</P>
        <H3>Les professeurs indépendants spécialisés</H3>
        <P><strong>Pour :</strong> expertise réelle dans la matière, relation suivie dans la durée, adaptabilité pédagogique, pas d'intermédiaire qui dilue la relation. <strong>Contre :</strong> tarif horaire plus élevé à première vue, trouver le bon profil demande un effort de recherche. C'est l'option qui génère le plus de résultats durables quand le profil du professeur correspond au besoin de l'élève.</P>
        <H3>Les agences traditionnelles</H3>
        <P><strong>Pour :</strong> process de mise en relation structuré, parfois une garantie de remplacement si l'intervenant ne convient pas. <strong>Contre :</strong> commission prélevée sur le tarif (vous payez plus pour une heure de cours qui revient moins à l'enseignant), qualité très variable des profils envoyés, logique de volume qui peut nuire à la personnalisation. Certaines agences sérieuses existent — mais la sélection des intervenants est rarement aussi rigoureuse qu'annoncé.</P>
        <H3>Les associations étudiantes</H3>
        <P><strong>Pour :</strong> prix très bas, proximité d'âge parfois aidante pour certains élèves. <strong>Contre :</strong> absence de formation pédagogique, turn-over élevé, risque d'indisponibilité en période clé (examens universitaires = même période que les examens du lycée). Option acceptable pour un accompagnement léger sur des niveaux simples ; déconseillée pour une préparation sérieuse au baccalauréat ou pour combler des lacunes profondes.</P>
        <H3>Les applications et plateformes de cours en ligne</H3>
        <P><strong>Pour :</strong> disponibilité 24h/24, prix souvent modique, format adapté à l'autonomie. <strong>Contre :</strong> aucune personnalisation réelle, absence de diagnostic, incapacité à identifier pourquoi un élève bloque. Une application peut compléter un suivi humain — elle ne le remplace pas. Les études sur l'apprentissage montrent régulièrement que la présence d'un interlocuteur humain qui adapte son discours en temps réel est irremplaçable pour les matières abstraites.</P>

        <H2>À quel moment commencer les cours particuliers à Perpignan ?</H2>
        <P>La réponse que personne ne veut entendre : le plus tôt possible. Pas parce que les cours particuliers sont une panacée, mais parce que les lacunes en maths et en comptabilité s'accumulent. Chaque semaine sans intervention est une semaine pendant laquelle l'élève continue d'enregistrer des notions nouvelles sur des bases instables.</P>
        <P>Les moments les plus fréquents où les familles font appel à un professeur particulier sont :</P>
        <UL>
          <LI><strong>Septembre — rentrée :</strong> après un été de décrochage ou pour repartir sur de bonnes bases dans un niveau nouveau.</LI>
          <LI><strong>Octobre-novembre :</strong> après les premières notes du premier trimestre, quand la réalité du niveau s'impose.</LI>
          <LI><strong>Janvier :</strong> après le conseil de classe du premier trimestre et les alertes des professeurs.</LI>
          <LI><strong>Mars-avril :</strong> urgence avant le bac ou le brevet. C'est possible — mais les résultats sont mécaniquement limités par le temps disponible. <a href="/blog/preparer-bac-maths-perpignan" className="text-primary underline underline-offset-2">Préparer le bac de maths à Perpignan</a> en quelques semaines demande une méthode précise et un travail intensif.</LI>
        </UL>
        <P>Commencer en septembre plutôt qu'en mars, c'est multiplier par cinq le temps de travail disponible pour le même budget annuel. C'est aussi éviter de devoir travailler dans l'urgence, ce qui est le pire contexte pédagogique possible.</P>
        <P>Si votre enfant décroche en collège et que vous ne savez pas comment réagir, lisez notre guide : <a href="/blog/enfant-decroche-maths-college-que-faire" className="text-primary underline underline-offset-2">que faire quand un enfant décroche en maths au collège</a>. Et si vous vous demandez comment l'aider à la maison, notre article <a href="/blog/aider-enfant-maths-parent-que-faire" className="text-primary underline underline-offset-2">comment aider son enfant en maths quand on n'y comprend rien</a> vous donnera des pistes concrètes.</P>

        <H2>Quelle fréquence de cours pour progresser vraiment ?</H2>
        <P>La fréquence idéale dépend de deux variables : l'urgence de la situation et la capacité de travail autonome de l'élève entre les séances. Voici ce que l'expérience terrain indique :</P>
        <UL>
          <LI><strong>1 séance de 1h30 par semaine :</strong> c'est le minimum pour maintenir une continuité pédagogique. C'est adapté aux élèves qui ont une méthode de travail autonome correcte et qui ont besoin d'un appui régulier plutôt que d'un rattrapage profond.</LI>
          <LI><strong>2 séances par semaine :</strong> recommandé pour les rattrapages de lacunes importantes ou pour les périodes de préparation aux examens. Cela permet d'avancer sur le programme actuel tout en revenant sur les bases manquantes.</LI>
          <LI><strong>Stages intensifs (vacances scolaires) :</strong> très efficaces pour les rattrapes thématiques. Une semaine de stage à plein temps peut couvrir deux mois de cours à raison d'une séance hebdomadaire — à condition que l'élève suive ensuite un programme de consolidation. Sans ce suivi, les gains disparaissent rapidement.</LI>
        </UL>
        <P>Il n'existe pas de formule universelle. Ce qui compte, c'est la régularité sur la durée — pas l'intensité ponctuelle. Un élève qui travaille avec un professeur particulier de septembre à juin, une heure et demie par semaine, obtiendra presque toujours de meilleurs résultats qu'un élève qui fait deux stages d'une semaine en décembre et en mars.</P>

        <H2>Résultats concrets : ce que vivent les élèves après quelques mois à Perpignan</H2>
        <P>Les chiffres nationaux sur l'efficacité du soutien scolaire sont souvent manipulés par les agences pour servir leurs intérêts commerciaux. Nous préférons vous montrer des trajectoires réelles — anonymisées, mais précises.</P>
        <P>Parmi les élèves accompagnés à Perpignan et dans le 66, plusieurs profils reviennent régulièrement :</P>
        <H3>L'élève en décrochage progressif depuis la 5ème</H3>
        <P>C'est l'un des cas les plus fréquents. L'élève a accumulé des lacunes depuis plusieurs années — souvent depuis les fractions et les opérations sur les relatifs au collège. Il arrive en 3ème avec une moyenne autour de 7-9, convaincu qu'il "ne comprend pas les maths". En réalité, il n'a jamais eu l'occasion de comprendre les fondations. Après un travail de fond sur plusieurs mois, ces élèves passent régulièrement dans la tranche 12-15 — suffisant pour décrocher un brevet correct et aborder la seconde avec confiance. Lisez <a href="/blog/cours-maths-college-perpignan" className="text-primary underline underline-offset-2">notre article sur le soutien au collège</a> pour comprendre la mécanique de ce type de rattrapage.</P>
        <H3>L'élève de terminale qui veut valider sa spécialité maths</H3>
        <P>Il est en spécialité maths, mais sa moyenne plafonne à 10-11. Il a choisi la spé par intérêt ou pour ses options, pas parce qu'il est "un matheux naturel". L'enjeu n'est pas de décrocher 18, mais de solidifier suffisamment pour que le bac ne soit pas un mur. Ces élèves progressent régulièrement de 3 à 5 points en quelques mois de travail structuré. Voir aussi : <a href="/blog/de-7-a-15-spe-maths-terminale-perpignan" className="text-primary underline underline-offset-2">le témoignage de Lucas, passé de 7 à 15 en spé maths</a>.</P>
        <H3>L'étudiant en BTS ou DCG en difficulté dès la première année</H3>
        <P>La première année de BTS Comptabilité et Gestion est brutale pour les bacheliers généraux qui n'ont jamais ouvert un plan comptable. La comptabilité générale, la gestion de la trésorerie, l'analyse financière — tout arrive en même temps, à un niveau qui dépasse largement le programme du lycée. Un accompagnement hebdomadaire dès le début du semestre évite la spirale du découragement. Voir notre article sur <a href="/blog/reussir-bts-comptabilite-pyrenees-orientales" className="text-primary underline underline-offset-2">réussir son BTS en comptabilité dans les Pyrénées-Orientales</a>.</P>

        <H2>Excellence Catalane : une approche différente du cours particulier à Perpignan</H2>
        <P>Excellence Catalane est un cabinet de cours particuliers indépendant, basé à Perpignan, spécialisé en mathématiques, comptabilité, contrôle de gestion et finance. Ce n'est pas une agence. Il n'y a pas d'intermédiaire entre vous et le professeur. Chaque suivi est construit sur-mesure, à partir d'un diagnostic initial qui prend le temps d'identifier les vraies lacunes — pas seulement le dernier chapitre raté.</P>
        <P>La philosophie est simple : un bon cours particulier ne vise pas à faire les devoirs à la place de l'élève. Il vise à rendre l'élève autonome — capable de comprendre seul, de chercher seul, de persévérer seul face à un problème difficile. C'est un travail de fond, qui demande de la régularité et de l'exigence. Mais c'est le seul qui fonctionne sur la durée.</P>
        <P>Les niveaux couverts vont du collège (5ème, 4ème, 3ème) jusqu'aux formations supérieures (BTS, DCG, BUT GEA, classes préparatoires). Les séances se déroulent en présentiel à Perpignan ou dans le 66, avec un programme de travail remis à l'élève après chaque séance.</P>
        <P>Si vous souhaitez discuter de la situation de votre enfant ou de votre projet de formation, la première étape est simple : <a href="/contact" className="text-primary underline underline-offset-2">prenez contact via le formulaire ou directement par téléphone</a>. Un échange de quelques minutes suffit souvent à identifier si un accompagnement personnalisé est adapté à votre situation.</P>
        <Q>L'objectif n'est pas de dépendre d'un professeur particulier indéfiniment. L'objectif est de ne plus en avoir besoin — parce que l'élève a enfin compris comment apprendre.</Q>

        <H2>Ce que les parents ne voient pas toujours : les effets collatéraux positifs</H2>
        <P>Quand on parle de cours particuliers, on pense immédiatement aux notes. Mais les effets les plus durables ne sont pas toujours ceux qu'on mesure dans un carnet de notes.</P>
        <P>Le premier effet, souvent sous-estimé, est la reconstruction de la confiance. Un élève qui ne comprend pas les maths depuis deux ans a généralement développé une conviction forte : "je suis nul en maths". Cette conviction n'est pas anodine — elle influence son comportement en classe (il ne lève plus la main), son travail à la maison (il évite ce qu'il ne comprend pas), et même ses choix d'orientation (il s'autocensure pour des filières qu'il aurait pu intégrer). Quand un professeur particulier prend le temps de lui montrer qu'il comprend — vraiment, pas par encouragement vide — cette conviction commence à se fissurer. C'est souvent le changement le plus visible pour les parents : leur enfant revient motivé, il recommence à poser des questions en classe.</P>
        <P>Le deuxième effet est l'acquisition d'une méthode de travail transférable. Un élève qui apprend à décomposer un problème de maths, à chercher la définition précise d'un terme avant de tenter de l'appliquer, à vérifier chaque étape de son raisonnement — cet élève développe des compétences qui lui seront utiles bien au-delà des maths. La logique, la rigueur, la capacité à travailler sur un problème difficile sans abandonner : ces qualités se construisent en mathématiques et se transfèrent partout.</P>
        <P>Pour les parents qui veulent comprendre comment soutenir ce travail à la maison, notre guide détaillé est disponible ici : <a href="/blog/aider-enfant-maths-parent-que-faire" className="text-primary underline underline-offset-2">comment aider son enfant en maths quand on n'y comprend rien</a>.</P>

        <H2>Préparer le brevet et le baccalauréat à Perpignan : ce que ça change</H2>
        <P>La préparation à un examen n'est pas un cours particulier ordinaire. C'est une discipline à part entière, avec ses propres règles et sa propre logique.</P>
        <P>Pour le <strong>brevet des collèges</strong>, l'enjeu principal en maths est la gestion du temps et la couverture de tous les chapitres du programme de 3ème — sans oublier les notions de 5ème et 4ème sur lesquelles les exercices peuvent porter. Un élève qui n'a travaillé que les derniers chapitres se retrouve souvent pris de court face à un exercice de géométrie ou de statistiques. Notre article sur la <a href="/blog/preparer-brevet-maths-perpignan" className="text-primary underline underline-offset-2">préparation du brevet de maths à Perpignan</a> détaille la méthode de révision à adopter.</P>
        <P>Pour le <strong>baccalauréat de mathématiques</strong>, la réforme de 2021 a transformé l'épreuve : les élèves qui n'ont pas choisi la spécialité maths passent désormais une épreuve de maths communes (ex-maths complémentaires), tandis que ceux qui ont conservé la spé affrontent une épreuve de 4 heures en juin. Dans les deux cas, la préparation doit commencer bien avant les deux dernières semaines. Voir notre guide complet sur la <a href="/blog/preparer-bac-maths-perpignan" className="text-primary underline underline-offset-2">préparation au bac de maths à Perpignan</a>.</P>
        <P>Pour les étudiants en classes préparatoires aux grandes écoles (CPGE), le niveau de travail requis est d'une autre dimension. Le rythme, la densité des contenus et l'exigence de rigueur formelle dépassent largement ce que le lycée avait préparé. Un suivi spécifique en prépa — notamment pour les MPSI, PCSI ou ECG — peut faire la différence entre un premier trimestre de survie et un premier trimestre de construction solide. Voir notre article sur les <a href="/blog/cours-maths-prepa-hec-perpignan" className="text-primary underline underline-offset-2">cours de maths en prépa à Perpignan</a>.</P>
      </>
    ),
    faq: [
      {
        q: "Combien coûte un cours particulier à Perpignan en 2026 ?",
        a: "Les tarifs varient de 15 à 65 €/h selon le profil du professeur. Un étudiant en licence facture 15-20 €/h. Un professeur indépendant expérimenté facture 35-65 €/h. Après déduction du crédit d'impôt de 50 % (pour les services à la personne déclarés), le coût réel se situe entre 17,50 et 32,50 €/h — souvent moins cher qu'une agence nationale, pour un niveau d'expertise supérieur.",
      },
      {
        q: "Le crédit d'impôt s'applique-t-il aux cours particuliers à Perpignan ?",
        a: "Oui, sous conditions. Si le professeur est déclaré en tant que prestataire de services à la personne, vous bénéficiez d'un crédit d'impôt de 50 % sur les sommes versées, dans la limite de 12 000 € par an (soit 6 000 € d'avantage fiscal). Demandez systématiquement une attestation fiscale à votre prestataire en début d'année.",
      },
      {
        q: "Combien de séances faut-il avant de voir des résultats ?",
        a: "Pour des lacunes légères (mauvaise méthode, quelques chapitres mal compris), les résultats se voient souvent en 4 à 6 séances. Pour des lacunes profondes accumulées sur plusieurs années, comptez 2 à 3 mois de travail régulier avant une progression visible sur les notes. La confiance de l'élève s'améliore généralement avant les notes — c'est souvent le premier signe positif que les parents observent.",
      },
      {
        q: "Vaut-il mieux choisir un cours particulier en présentiel ou à distance ?",
        a: "Le présentiel reste supérieur pour les élèves qui ont besoin de supervision active et pour les matières abstraites (maths, comptabilité). À distance, l'élève doit être plus autonome et discipliné. Pour les lycéens et les étudiants en formation supérieure avec une bonne autonomie, le distanciel fonctionne bien. Pour les collégiens en difficulté, le présentiel est fortement recommandé.",
      },
      {
        q: "Comment savoir si mon enfant a besoin de cours particuliers ou d'un suivi psychologique ?",
        a: "Les deux peuvent coexister. Une baisse soudaine en maths accompagnée de changements de comportement (repli, anxiété, refus d'aller à l'école) mérite une attention globale. Mais dans la grande majorité des cas, les difficultés scolaires ont une cause pédagogique — lacune non comblée, méthode inadaptée — et un suivi ciblé suffit à inverser la tendance. Commencez par un diagnostic scolaire précis avant d'aller plus loin.",
      },
      {
        q: "Peut-on commencer les cours particuliers en cours d'année scolaire ?",
        a: "Absolument. Même en mars ou en avril avant le bac, un suivi intensif et bien ciblé peut faire progresser un élève de façon significative. Le timing idéal reste septembre — mais il n'existe pas de \"trop tard\" tant qu'il reste des semaines avant l'examen. L'important est de commencer avec un diagnostic honnête plutôt que de se concentrer uniquement sur les derniers chapitres du programme.",
      },
    ],
  },
  {
    slug: "cours-de-maths-perpignan-lycee-college",
    title: "Cours de maths à Perpignan : guide complet lycée et collège — tout ce qu'il faut savoir",
    description: "Cours de maths à Perpignan au lycée et au collège : comment ça fonctionne, ce qui bloque vraiment les élèves, et comment choisir le bon accompagnement. Guide complet depuis les Pyrénées-Orientales.",
    date: "2026-05-29",
    category: "Mathématiques",
    readingMinutes: 13,
    cover: "/images/generated-cours-maths-perpignan.png",
    intro: "Les mathématiques restent la matière qui génère le plus d'angoisse chez les élèves — du collège au lycée, à Perpignan comme ailleurs. Pourtant, dans la grande majorité des cas, les difficultés ne viennent pas d'un manque de capacité. Elles viennent de lacunes accumulées, d'une méthode de travail inadaptée, ou d'un moment où l'élève a décroché sans que personne ne le remarque à temps. Ce guide fait le tour de la question : pourquoi les maths bloquent, ce qui se passe niveau par niveau, comment fonctionnent concrètement les cours de maths à Perpignan, et comment choisir le bon accompagnement pour votre enfant ou pour vous-même.",
    body: (
      <>
        <P>Il n'existe pas de recette universelle pour progresser en maths. Mais il existe des erreurs très communes — et des approches qui fonctionnent de façon répétée, pour des profils très différents. Ce guide les présente honnêtement, à partir de l'expérience terrain dans les Pyrénées-Orientales.</P>

        <H2>Pourquoi les maths posent-ils autant de difficultés au collège et au lycée ?</H2>
        <P>La première chose à comprendre, c'est que les mathématiques ne fonctionnent pas comme les autres matières. En histoire ou en SVT, on peut mémoriser un chapitre indépendamment des précédents. En maths, chaque notion nouvelle s'appuie sur les précédentes. Un élève qui n'a pas compris les fractions en CM2 aura du mal avec les équations en 5ème. Un élève qui n'a pas maîtrisé les équations du premier degré aura du mal avec les systèmes en 2nde. Et ainsi de suite, jusqu'au baccalauréat.</P>
        <P>C'est ce qu'on appelle la structure cumulative des mathématiques. Elle a une conséquence très concrète : quand un élève "décroche" en maths, ce n'est presque jamais à cause du chapitre en cours. C'est parce qu'une lacune ancienne refait surface dans un contexte nouveau. Le professeur de terminale qui pense que son élève ne comprend pas les suites arithmétiques ne voit souvent qu'une conséquence — la vraie cause est peut-être un problème avec les inégalités ou les fonctions affines, deux ans plus tôt.</P>
        <P>La deuxième raison des difficultés est la méthode de travail. Beaucoup d'élèves "apprennent" leurs maths comme ils apprennent leur leçon de géographie — en lisant le cours. Or en mathématiques, lire ne suffit pas. La compréhension se construit en faisant : en refaisant les exercices type sans regarder la correction, en cherchant de façon autonome avant de demander de l'aide, en s'expliquant à voix haute le raisonnement qu'on applique. Ces habitudes ne sont pas innées — elles s'apprennent, et elles font toute la différence.</P>
        <P>La troisième raison, enfin, est psychologique. L'anxiété mathématique est un phénomène documenté : certains élèves connaissent leur cours mais bloquent en situation d'examen. D'autres ont développé la conviction profonde qu'ils "ne sont pas faits pour les maths" — conviction qui devient auto-réalisatrice, parce qu'elle entraîne un évitement progressif de tout effort dans cette matière.</P>

        <H2>Cours de maths au collège à Perpignan : les niveaux clés et les pièges à éviter</H2>
        <P>Le collège est souvent le moment où les difficultés s'installent durablement — ou au contraire, le moment où elles sont rattrapées avant qu'il soit trop tard. Voici ce qui se passe niveau par niveau.</P>
        <H3>La 6ème et la 5ème : les fondations</H3>
        <P>Ces deux années posent les bases arithmétiques et algébriques sur lesquelles tout le reste va reposer. Les fractions, les nombres relatifs, la proportionnalité, l'introduction aux équations simples — rien de tout cela n'est anecdotique. Un élève qui arrive en 4ème sans maîtriser les opérations sur les fractions se retrouvera en difficulté sur les probabilités, les fonctions et les équations du second degré des années plus tard.</P>
        <P>Le piège de ces années : les notes restent souvent correctes parce que les contrôles portent sur des notions isolées. L'élève "passe" mais sans réellement maîtriser. C'est en 4ème ou en 3ème que la facture arrive.</P>
        <H3>La 4ème et la 3ème : l'accélération</H3>
        <P>Le programme s'accélère brutalement. Les <a href="/blog/identites-remarquables-developper-factoriser" className="text-primary underline underline-offset-2">identités remarquables</a>, le <a href="/blog/theoreme-pythagore-applications" className="text-primary underline underline-offset-2">théorème de Pythagore</a>, les systèmes d'équations, la géométrie dans l'espace, les statistiques — tout cela arrive en même temps, sur des bases parfois fragiles. C'est le niveau où les demandes de cours de maths à Perpignan explosent.</P>
        <P>La 3ème est particulièrement critique : le brevet approche, mais surtout, c'est le dernier moment pour consolider les bases avant la seconde. Un élève qui arrive en 2nde avec des lacunes importantes en algèbre ou en géométrie aura un premier trimestre très difficile. Voir notre article détaillé sur les <a href="/blog/cours-maths-college-perpignan" className="text-primary underline underline-offset-2">cours de maths au collège à Perpignan</a> pour une analyse niveau par niveau.</P>
        <H3>La préparation au brevet</H3>
        <P>Le brevet des collèges en maths est souvent sous-estimé. L'épreuve couvre l'intégralité du programme de 6ème à 3ème — pas seulement les chapitres de l'année en cours. Un élève qui n'a révisé que sa 3ème peut tomber sur un exercice de statistiques ou de fractions et se retrouver bloqué. Consultez notre guide sur la <a href="/blog/preparer-brevet-maths-perpignan" className="text-primary underline underline-offset-2">préparation au brevet de maths à Perpignan</a> pour une stratégie de révision complète.</P>
        <P>Si votre enfant décroche en ce moment et que vous ne savez pas comment réagir, notre article <a href="/blog/enfant-decroche-maths-college-que-faire" className="text-primary underline underline-offset-2">que faire quand un enfant décroche en maths au collège</a> donne des pistes concrètes sur les premières étapes à suivre.</P>

        <img src="/images/generated-cours-maths-perpignan.png" alt="Manuel de mathématiques ouvert avec démonstrations géométriques, lumière méditerranéenne, bureau élégant" className="w-full rounded-xl my-8 object-cover" style={{maxHeight: "400px"}} />

        <H2>Cours de maths au lycée à Perpignan : de la seconde à la terminale</H2>
        <P>Le lycée représente un changement de rythme et d'exigence très significatif. Le programme se densifie, l'abstraction augmente, et les cours magistraux laissent peu de place aux élèves en difficulté. Voici ce qui se joue à chaque niveau.</P>
        <H3>La seconde : le virage décisif</H3>
        <P>La classe de seconde est l'une des plus importantes de la scolarité en maths. Elle introduce des notions fondamentalement nouvelles — les fonctions, les vecteurs, les probabilités, la logique formelle — tout en supposant une maîtrise solide du collège. Beaucoup d'élèves qui "s'en sortaient" au collège se retrouvent pour la première fois vraiment en difficulté en seconde.</P>
        <P>La grande erreur est d'attendre le deuxième trimestre pour réagir. En seconde, les chapitres s'enchaînent rapidement et une lacune sur les fonctions se retrouvera dans les dérivées, les suites et l'intégration en terminale. Notre article sur les <a href="/blog/cours-maths-seconde-perpignan" className="text-primary underline underline-offset-2">cours de maths en seconde à Perpignan</a> détaille ce qui change et comment s'adapter.</P>
        <H3>La première et la terminale spécialité maths</H3>
        <P>Choisir la spécialité mathématiques en première est un engagement. Le programme est exigeant — suites, fonctions, probabilités conditionnelles, géométrie dans l'espace, nombres complexes, intégrales — et le niveau d'abstraction demandé dépasse souvent ce que les élèves anticipaient. Chaque semaine sans suivi rigoureux crée un retard qu'il devient de plus en plus difficile de combler.</P>
        <P>L'<a href="/blog/equation-second-degre-discriminant" className="text-primary underline underline-offset-2">équation du second degré</a> et la <a href="/blog/derivee-calcul-tableau-variations-lycee" className="text-primary underline underline-offset-2">dérivée</a> sont deux des chapitres où les élèves perdent le plus de points au bac — non parce qu'ils sont impossibles, mais parce qu'ils concentrent plusieurs difficultés simultanément. Un accompagnement ciblé sur ces chapitres peut faire gagner 3 à 5 points de moyenne.</P>
        <P>Pour une vision complète du parcours lycée, consultez notre article sur le <a href="/blog/soutien-maths-premiere-terminale-perpignan" className="text-primary underline underline-offset-2">soutien en maths en première et terminale à Perpignan</a>.</P>
        <H3>La préparation au bac de maths</H3>
        <P>Depuis la réforme de 2021, deux épreuves coexistent : l'épreuve de maths complémentaires (ex-tronc commun) et l'épreuve de spécialité (4 heures, en juin, coefficient élevé). Dans les deux cas, la préparation doit être structurée, progressive et commencer bien avant les deux dernières semaines. Notre guide complet sur la <a href="/blog/preparer-bac-maths-perpignan" className="text-primary underline underline-offset-2">préparation au bac de maths à Perpignan</a> vous donne le plan de travail adapté.</P>
        <P>Le témoignage de Lucas — passé de 7 à 15 en spé maths en terminale — illustre ce que peut produire un suivi sérieux sur quelques mois : <a href="/blog/de-7-a-15-spe-maths-terminale-perpignan" className="text-primary underline underline-offset-2">lire son histoire</a>.</P>

        <H2>Comment fonctionnent concrètement les cours de maths à Perpignan ?</H2>
        <P>Beaucoup de parents et d'élèves imaginent que les cours de maths particuliers ressemblent à ce qui se passe en classe — en plus petit. Ce n'est pas (ou ne devrait pas être) le cas. Un bon cours de maths particulier fonctionne très différemment d'un cours collectif.</P>
        <H3>La première séance : le diagnostic</H3>
        <P>La première séance n'est pas une séance de cours ordinaire. Elle doit servir à identifier précisément où se situent les lacunes — pas seulement sur le dernier chapitre, mais sur l'ensemble des notions fondatrices. Un professeur sérieux ne commence pas à "faire les devoirs" de la semaine avant d'avoir compris pourquoi l'élève est en difficulté. Cette phase de diagnostic peut prendre une séance entière — c'est du temps bien investi.</P>
        <H3>La séance type</H3>
        <P>Une séance de cours de maths bien conduite s'articule en général en trois temps : un retour rapide sur le travail personnel réalisé depuis la dernière séance (corrections, questions), une progression sur les notions ciblées (explication, démonstration, application guidée), et un temps de travail autonome où l'élève refait seul ce qu'il vient de voir — pour vérifier que la compréhension est réelle et pas seulement superficielle.</P>
        <P>Ce troisième temps est souvent sacrifié dans les cours particuliers mal structurés. C'est pourtant lui qui fait la différence entre "j'ai compris pendant le cours" et "je sais le refaire seul le lendemain".</P>
        <H3>Le travail entre les séances</H3>
        <P>Un bon cours de maths génère du travail personnel entre les séances. L'élève doit repartir avec des exercices précis à refaire seul, des chapitres à relire, des méthodes à appliquer. Sans ce travail intersession, les progrès sont lents et fragiles. Avec lui, chaque séance s'appuie sur un acquis réel — et la progression est exponentielle.</P>

        <H2>Ce que doit contenir un bon cours de maths : les 5 incontournables</H2>
        <UL>
          <LI><strong>Un diagnostic initial rigoureux.</strong> Avant de travailler sur le chapitre en cours, le professeur identifie les lacunes sous-jacentes. On ne soigne pas le symptôme avant d'avoir identifié la cause.</LI>
          <LI><strong>Une progression construite sur-mesure.</strong> Deux élèves de terminale en difficulté en maths n'ont pas les mêmes lacunes. L'un bute sur l'algèbre, l'autre sur le raisonnement formel, le troisième sur la lecture des graphiques. Le programme de travail doit être personnalisé.</LI>
          <LI><strong>Un équilibre entre compréhension et automatisation.</strong> Comprendre un concept est nécessaire — mais pas suffisant. En maths, certains réflexes doivent devenir automatiques (factorisation, lecture d'un tableau de variations, calcul de dérivées simples) pour que l'élève puisse se concentrer sur les parties vraiment complexes d'un problème. Ces automatismes se construisent par la répétition structurée.</LI>
          <LI><strong>Une place centrale pour le travail autonome.</strong> Pendant la séance, l'élève doit travailler seul sur des exercices — pas seulement regarder le professeur expliquer. La compréhension passive ne suffit pas en mathématiques.</LI>
          <LI><strong>Un retour régulier sur les acquis.</strong> Les notions vues plusieurs semaines avant doivent être réactivées régulièrement. Sans révisions espacées, les connaissances s'effacent rapidement. Un bon professeur de maths intègre cette dimension dans son organisation des séances.</LI>
        </UL>

        <H2>Les chapitres qui bloquent le plus les élèves en maths au lycée</H2>
        <P>Certains chapitres du programme de lycée concentrent une part disproportionnée des difficultés. Les voici, avec une explication de pourquoi ils posent problème.</P>
        <H3>Les fonctions (seconde et première)</H3>
        <P>Le passage des équations aux fonctions est conceptuellement difficile : il demande de penser une relation entre deux variables plutôt qu'une simple inconnue à trouver. Beaucoup d'élèves mémorisent des procédures sans comprendre ce que représente réellement une fonction — ce qui les bloque dès que l'exercice sort légèrement du cadre attendu.</P>
        <H3>La dérivée et ses applications</H3>
        <P>La <a href="/blog/derivee-calcul-tableau-variations-lycee" className="text-primary underline underline-offset-2">dérivée</a> est l'un des chapitres les plus redoutés. Elle combine algèbre (calcul de la dérivée d'une fonction composite), analyse (sens de variation, extremum) et lecture graphique. Un élève qui n'a pas automatisé les formules de base passe un temps considérable sur les calculs et ne peut pas se concentrer sur le raisonnement.</P>
        <H3>Les suites arithmétiques et géométriques</H3>
        <P>Ce chapitre mêle définition récurrente, définition explicite, calculs de sommes et raisonnement par récurrence — autant de facettes qui demandent d'avoir bien compris ce qu'est une suite avant d'en appliquer les formules. La confusion entre suite arithmétique et géométrique persiste souvent jusqu'au jour du bac.</P>
        <H3>Les probabilités conditionnelles</H3>
        <P>Les probabilités conditionnelles en terminale sont redoutables parce qu'elles mêlent plusieurs registres : notation formelle, tableau de contingence, arbre de probabilités, formule de Bayes. Chacun de ces outils doit être maîtrisé séparément avant d'être combiné. En cours collectif, ce chapitre est souvent expédié trop rapidement.</P>
        <H3>L'équation du second degré</H3>
        <P>L'<a href="/blog/equation-second-degre-discriminant" className="text-primary underline underline-offset-2">équation du second degré</a> arrive en première avec le discriminant, les racines et la forme factorisée — mais elle revient sous des formes camouflées tout au long du lycée (étude de signe, intersection de courbes, optimisation). Un élève qui ne maîtrise pas ce chapitre rencontre des obstacles à chaque nouveau chapitre qui le mobilise.</P>

        <H2>Cours de maths en ligne ou en présentiel à Perpignan ?</H2>
        <P>La question se pose de plus en plus, notamment depuis le développement des outils visioconférence. Voici une réponse honnête.</P>
        <P>Le présentiel reste supérieur pour les élèves de collège et de début de lycée, et pour tous ceux qui ont besoin d'une supervision active. Écrire sur du papier, pointer du doigt une erreur dans un calcul, travailler sur un tableau blanc ensemble — ces interactions perdent beaucoup en distanciel.</P>
        <P>Le distanciel fonctionne bien pour les lycéens autonomes et les étudiants du supérieur qui n'ont pas besoin d'une présence physique pour rester concentrés. Il permet aussi d'accéder à des professeurs dont le profil correspond parfaitement aux besoins, sans contrainte géographique.</P>
        <P>À Perpignan, la plupart des familles préfèrent le présentiel pour les collégiens et le début du lycée, et acceptent volontiers le distanciel pour les terminales et les étudiants en BTS ou DCG. La réalité du terrain dans le 66 montre que les résultats sont équivalents pour des élèves suffisamment autonomes — mais significativement meilleurs en présentiel pour les élèves en forte difficulté.</P>

        <H2>Ce que les parents observent après quelques semaines de cours de maths</H2>
        <P>Les effets d'un accompagnement sérieux en maths ne se lisent pas seulement dans les notes — du moins pas immédiatement. Les premières semaines produisent des changements qui précèdent la progression sur le bulletin.</P>
        <Q>Le premier changement que les parents remarquent, c'est que leur enfant parle à nouveau des maths. Il ne les évite plus. Il pose des questions. Il commence à douter moins de lui-même.</Q>
        <P>Ce changement d'attitude est le premier indicateur fiable qu'un suivi fonctionne. Les notes suivent — généralement dans les 6 à 10 semaines pour des lacunes de niveau courant, dans les 2 à 4 mois pour des lacunes plus profondes accumulées sur plusieurs années.</P>
        <P>Les parents qui accompagnent leur enfant à la maison et cherchent des outils concrets pour l'aider sans forcément maîtriser les maths eux-mêmes trouveront des pistes dans notre guide : <a href="/blog/aider-enfant-maths-parent-que-faire" className="text-primary underline underline-offset-2">comment aider son enfant en maths quand on n'y comprend rien</a>.</P>
        <P>Pour les familles qui se demandent si les cours particuliers sont la bonne option et comment les choisir, notre guide complet sur les <a href="/blog/cours-particuliers-perpignan-guide-complet" className="text-primary underline underline-offset-2">cours particuliers à Perpignan</a> fait le point sur tous les critères à considérer.</P>

        <H2>Au-delà du lycée : les maths dans le supérieur à Perpignan</H2>
        <P>Les mathématiques ne s'arrêtent pas au baccalauréat. Pour de nombreux étudiants perpignanais, elles continuent — sous des formes différentes — dans les formations supérieures.</P>
        <P>En <strong>BTS, BUT et licences professionnelles</strong>, les maths appliquées (statistiques, mathématiques financières, algèbre linéaire) reprennent des notions vues au lycée mais avec un niveau d'exigence accru et un rythme d'enseignement qui ne laisse pas de place à la consolidation. Un étudiant qui arrive en BTS avec des bases fragiles en statistiques ou en fonctions se retrouve rapidement dépassé.</P>
        <P>En <strong>classes préparatoires aux grandes écoles (CPGE)</strong>, la rupture est encore plus brutale. Le programme de maths en MPSI, PCSI ou ECG dépasse de loin ce que le lycée avait préparé — en termes de volume, d'abstraction et d'exigence formelle. Un suivi spécifique en prépa est souvent décisif pour passer le premier trimestre sans se décourager. Nous avons détaillé cette réalité dans notre article sur les <a href="/blog/cours-maths-prepa-hec-perpignan" className="text-primary underline underline-offset-2">cours de maths en classes préparatoires à Perpignan</a>.</P>

        <H2>Excellence Catalane : cours de maths à Perpignan du collège au supérieur</H2>
        <P>Excellence Catalane propose des cours de maths à Perpignan à tous les niveaux — de la 5ème jusqu'aux classes préparatoires et aux formations supérieures (BTS, DCG, BUT GEA). Ce n'est pas une agence : il n'y a pas d'intermédiaire, pas de commission, pas de profil envoyé au hasard selon les disponibilités.</P>
        <P>Chaque suivi commence par une séance de diagnostic qui permet d'identifier précisément les lacunes et de construire un programme de travail adapté. Le suivi est ensuite assuré de façon continue, avec un compte-rendu après chaque séance et un programme de travail pour la semaine.</P>
        <P>Les séances se déroulent en présentiel à Perpignan et dans le 66 (Canet-en-Roussillon, Cabestany, Saint-Estève, Le Soler, Rivesaltes, Thuir et communes environnantes) ou à distance selon les préférences et le profil de l'élève.</P>
        <P>Les tarifs, les niveaux couverts et les modalités pratiques sont disponibles sur la <a href="/tarifs" className="text-primary underline underline-offset-2">page tarifs</a>. Pour discuter de votre situation spécifique, la façon la plus directe est de <a href="/contact" className="text-primary underline underline-offset-2">nous contacter</a> — un échange de quelques minutes permet généralement de savoir si un accompagnement est adapté, et de quel type.</P>
        <Q>Un bon cours de maths ne crée pas une dépendance au professeur. Il construit une indépendance progressive de l'élève — jusqu'au moment où il n'en a plus besoin.</Q>
      </>
    ),
    faq: [
      {
        q: "À quel âge peut-on commencer des cours de maths particuliers à Perpignan ?",
        a: "Dès la 6ème, voire dès le CM2 pour des bases fragiles en fractions ou en numération. Il n'y a pas d'âge minimum — plus tôt les lacunes sont comblées, moins elles ont le temps de s'accumuler. Le plus tôt est le mieux, mais il n'est jamais trop tard non plus : nous accompagnons aussi des adultes en reconversion qui reprennent les maths depuis le début.",
      },
      {
        q: "Combien de temps faut-il pour progresser d'un niveau à l'autre en maths ?",
        a: "Pour un élève avec des lacunes récentes (un ou deux chapitres mal compris), 4 à 8 semaines de travail régulier suffisent généralement à retrouver un niveau solide. Pour des lacunes accumulées sur plusieurs années — souvent le cas chez les élèves arrivant en seconde avec des bases de collège instables — comptez 3 à 6 mois de travail structuré. La régularité hebdomadaire est clé : deux séances espacées de trois semaines sont moins efficaces qu'une séance par semaine en continu.",
      },
      {
        q: "Mon enfant a 8 de moyenne en maths en seconde. Est-ce rattrapable pour le bac ?",
        a: "Oui, dans la grande majorité des cas. Une moyenne de 8 en début de seconde reflète souvent des lacunes de collège bien identifiables et corrigeables. La seconde est précisément le bon moment pour intervenir — avant que le programme de première et terminale s'appuie sur ces bases fragilisées. Des élèves partant de 7-8 en seconde finissent avec 13-15 en terminale après un travail sérieux sur deux ans.",
      },
      {
        q: "Les cours de maths à Perpignan sont-ils éligibles au crédit d'impôt ?",
        a: "Oui, sous conditions. Les cours donnés à domicile par un prestataire déclaré en services à la personne ouvrent droit à un crédit d'impôt de 50 % sur les sommes versées. Concrètement, un cours à 50 €/h vous revient à 25 € nets après crédit d'impôt. Demandez systématiquement une attestation fiscale annuelle à votre prestataire.",
      },
      {
        q: "Comment choisir entre un cours de maths particulier et du travail en groupe à Perpignan ?",
        a: "Le travail en groupe (stages, ateliers) peut être complémentaire mais ne remplace pas le cours individuel pour les élèves vraiment en difficulté. En groupe, le professeur n'a pas le temps d'identifier les lacunes spécifiques de chaque élève — il avance au rythme du groupe. Pour des révisions ponctuelles ou un approfondissement, le groupe fonctionne. Pour rattraper des lacunes profondes ou travailler la méthode, le cours individuel est irremplaçable.",
      },
      {
        q: "Mon enfant refuse d'aller aux cours de maths particuliers. Comment le convaincre ?",
        a: "Le refus est souvent lié à l'anticipation d'une honte — avoir un professeur particulier peut faire peur du jugement. Il est utile de recadrer : ce n'est pas une sanction, c'est un outil. Beaucoup d'élèves changent d'avis après la première séance, notamment quand le professeur sait créer un espace où l'erreur est normale et le progrès immédiatement visible. L'objectif n'est pas de forcer — c'est de trouver la bonne entrée.",
      },
    ],
  },

  // ---- Services & accompagnement ----
  {
    slug: "rediger-business-plan-entreprise-services",
    title: "Rédiger un business plan pour une entreprise de services : méthode et structure",
    description: "Comment structurer un business plan convaincant pour une entreprise de services : executive summary, analyse de marché, stratégie commerciale, prévisionnel financier. Méthode complète.",
    date: "2026-05-05",
    category: "Accompagnement",
    readingMinutes: 9,
    cover: "images/generated-comptabilite-bureau.png",
    intro: "Le business plan n'est pas qu'un document à remettre à la banque. Bien construit, c'est l'outil qui force le porteur de projet à poser par écrit ses hypothèses, à les confronter à des chiffres et à anticiper les risques avant que la réalité ne le fasse à sa place. Voici comment structurer un business plan solide pour une entreprise de services.",
    body: (
      <>
        <H2>Pourquoi le business plan ne se réduit pas à la partie financière</H2>
        <P>La plupart des porteurs de projet accordent 80% de leur attention au prévisionnel financier et expédient le reste en quelques pages. C'est une erreur. Un banquier ou un investisseur cherche à comprendre si vous connaissez votre marché et si votre modèle économique est crédible — pas seulement si vos tableaux s'équilibrent. La solidité des hypothèses narratives conditionne la crédibilité des chiffres.</P>

        <H2>L'executive summary : écrivez-le en dernier, lisez-le en premier</H2>
        <P>L'executive summary est une synthèse d'une à deux pages qui récapitule l'essentiel du projet. Elle doit permettre à un lecteur de comprendre votre activité, votre marché, votre positionnement et vos indicateurs clés en cinq minutes sans ouvrir la suite du dossier.</P>
        <P>Conseil pratique : rédigez-le en tout dernier. Quand le business plan est finalisé, vous savez ce qui est vraiment important — et vous évitez de promettre dans l'executive summary des éléments que le corps du dossier ne confirme pas.</P>
        <Q>Un bon executive summary ne résume pas tout le dossier — il donne envie de lire la suite et prouve que le porteur sait aller à l'essentiel.</Q>

        <H2>La présentation de l'activité et du modèle économique</H2>
        <P>Pour une entreprise de services, cette section doit répondre à quatre questions centrales :</P>
        <UL>
          <LI>Quelle est la prestation exacte ? Qu'obtient concrètement le client à l'issue de la mission ?</LI>
          <LI>Quel est votre modèle de revenus : forfait, heure, abonnement, commission, freemium ?</LI>
          <LI>Quelle est votre différenciation réelle par rapport à l'offre existante ?</LI>
          <LI>Quelles sont vos ressources clés : compétences, certifications, réseau, outils propriétaires ?</LI>
        </UL>

        <H2>L'analyse du marché</H2>
        <P>L'analyse de marché est souvent la partie la plus bâclée — et c'est précisément là que le lecteur évalue si le porteur connaît son environnement. Elle s'articule en deux niveaux :</P>
        <P><strong>L'analyse macro</strong> passe en revue les tendances structurelles de votre secteur (outil PESTEL : Politique, Économique, Social, Technologique, Environnemental, Légal). Elle contextualise votre projet dans un environnement qui n'est pas neutre.</P>
        <P><strong>L'analyse micro</strong> cartographie vos concurrents directs et indirects : qui propose quoi, à quel prix, avec quel positionnement. L'objectif n'est pas de prouver l'absence de concurrence — c'est de montrer que vous avez un angle crédible sur le marché.</P>

        <H2>La stratégie commerciale et le prévisionnel</H2>
        <P>Comment allez-vous trouver vos premiers clients ? La stratégie commerciale détaille vos canaux d'acquisition, votre plan d'actions sur 12 mois et la justification de vos hypothèses de chiffre d'affaires. C'est le pont entre la narrative et les chiffres : sans plan commercial concret, le CA prévisionnel est une fiction.</P>
        <P>Le prévisionnel lui-même comprend a minima un compte de résultat sur 3 ans, un plan de trésorerie mensuel sur la première année, un bilan de départ et le calcul du point mort.</P>

        <H2>Accompagnement à la rédaction de business plan</H2>
        <P>Si vous souhaitez être accompagné sur la structure, la partie narrative ou le prévisionnel financier de votre business plan, <a href="/services/business-plan" className="text-primary underline underline-offset-2">découvrez notre service de rédaction de business plan</a> — 100% en ligne, France entière, devis gratuit sous 24h.</P>
      </>
    ),
    faq: [
      { q: "Combien de pages doit faire un business plan ?", a: "Entre 20 et 40 pages pour le corps du dossier, annexes financières incluses. Au-delà, les lecteurs n'iront pas au bout. En dessous de 15 pages, le projet paraît sous-documenté. La densité compte plus que le volume : chaque page doit apporter une information utile." },
      { q: "Peut-on soumettre un business plan à une banque sans comptable ?", a: "Oui, à condition que le prévisionnel financier soit rigoureux et documenté. La banque vérifie la cohérence interne des chiffres, la crédibilité des hypothèses et la capacité de remboursement — pas la signature d'un expert-comptable (qui peut intervenir en phase de création pour les déclarations, pas obligatoirement pour le BP)." },
      { q: "Quelle différence entre un business plan et un business model canvas ?", a: "Le business model canvas est un outil de réflexion rapide sur une page : il structure les blocs logiques de votre activité (valeur proposée, canaux, segments clients, revenus, coûts...). Le business plan est le document complet qui développe ces blocs avec les données de marché et les chiffres prévisionnels. Le canvas précède souvent le BP dans le processus de réflexion." },
    ],
  },

  {
    slug: "previsionnel-financier-construire-methode",
    title: "Prévisionnel financier : construire son compte de résultat, son bilan et sa trésorerie",
    description: "Comment construire un prévisionnel financier fiable pour un projet de création d'entreprise : compte de résultat, plan de trésorerie, bilan prévisionnel, scénarios. Méthode pas à pas.",
    date: "2026-05-12",
    category: "Accompagnement",
    readingMinutes: 8,
    cover: "images/generated-comptabilite-bureau.png",
    intro: "Le prévisionnel financier est souvent l'élément qui fait ou défait un dossier de financement. Des hypothèses floues, un oubli de charges sociales, un plan de trésorerie mal construit — autant de signaux qui alertent immédiatement un banquier ou un investisseur. Voici comment le construire correctement, de zéro.",
    body: (
      <>
        <H2>Ce qu'un prévisionnel doit prouver — et à qui</H2>
        <P>Trois types de lecteurs examinent le prévisionnel avec des regards différents. <strong>La banque</strong> vérifie votre capacité de remboursement et votre solde de trésorerie mois par mois — elle cherche à voir si vous tenez sans rentrer dans le rouge. <strong>BPI France / France Initiative</strong> cherchent un modèle économique cohérent avec des hypothèses documentées. <strong>Un investisseur</strong> évalue le potentiel de croissance et le point mort. Construire le prévisionnel, c'est d'abord comprendre qui le lit.</P>

        <H2>Le compte de résultat prévisionnel</H2>
        <P>Le compte de résultat prévisionnel récapitule vos revenus et vos charges sur une période donnée. Pour une création, on construit généralement N en mensuel (première année) + N+1 et N+2 en annuel. Les erreurs classiques :</P>
        <UL>
          <LI>Oublier les charges sociales du dirigeant (40-45% du revenu selon le statut juridique)</LI>
          <LI>Sous-estimer les charges fixes incompressibles (assurances, comptable, abonnements, téléphone)</LI>
          <LI>Ne pas distinguer charges variables et fixes — ce qui rend le point mort incalculable</LI>
          <LI>Projeter un CA trop ambitieux en N+1 et N+2 sans plan d'actions commercial qui le justifie</LI>
        </UL>

        <H2>Le plan de trésorerie : le document le plus regardé par les banques</H2>
        <P>Le plan de trésorerie montre mois par mois ce qui entre et ce qui sort en cash. Il est distinct du compte de résultat : on raisonne en flux décaissés réels, pas en droits constatés. Une entreprise peut être rentable sur papier et couler faute de trésorerie si ses encaissements sont trop décalés.</P>
        <Q>Un plan de trésorerie n'est pas un accessoire : c'est l'outil qui prouve que votre projet tient dans les premières semaines, même avant que les revenus arrivent.</Q>
        <P>Points de vigilance : décalages de paiement (si vous facturez à 30 jours, la trésorerie encaisse en décalage), TVA collectée à reverser, cotisations sociales versées trimestriellement, investissements initiaux.</P>

        <H2>Le bilan de départ et le plan de financement</H2>
        <P>Le bilan prévisionnel dresse l'image de votre structure financière à la clôture de l'exercice N. Pour une entreprise de services légère en immobilisations, il reste simple — mais il est attendu dans tout dossier bancaire. Le plan de financement rapproche vos besoins au démarrage (investissements + BFR + trésorerie de sécurité) des ressources (apport personnel, emprunt, subventions). Il doit être équilibré.</P>

        <H2>Scénarios et point mort</H2>
        <P>Un prévisionnel sérieux présente au minimum deux scénarios : base (vos hypothèses raisonnables) et pessimiste (si vous atteignez 70% des objectifs les six premiers mois). L'enjeu : montrer que le projet tient même dans le pire cas raisonnable. Le point mort (seuil de rentabilité) calcule le CA minimum pour couvrir l'ensemble des charges fixes — c'est l'un des premiers indicateurs qu'un banquier calcule.</P>

        <H2>Accompagnement pour votre prévisionnel</H2>
        <P>Pour construire un prévisionnel financier rigoureux et présentable, <a href="/services/previsionnel-financier" className="text-primary underline underline-offset-2">découvrez notre service de prévisionnel financier</a> — livré sur Excel avec le fichier source commenté, 3 scénarios inclus, 100% en ligne, France entière.</P>
      </>
    ),
    faq: [
      { q: "Le prévisionnel est-il obligatoire pour ouvrir un compte professionnel ?", a: "Non obligatoire, mais très souvent demandé en pratique par les banques et les organismes d'accompagnement à la création. Même sans obligation formelle, le prévisionnel signale que le porteur a structuré sa réflexion — et ça change la perception du dossier." },
      { q: "Sur combien d'années faire le prévisionnel ?", a: "3 ans est la norme pour la plupart des dossiers de financement (banques, BPI, France Initiative). Certains investisseurs demandent 5 ans, mais les projections à 4-5 ans sont par définition très incertaines — l'enjeu est de montrer une trajectoire cohérente, pas de prédire l'avenir." },
      { q: "Peut-on utiliser Google Sheets plutôt qu'Excel ?", a: "Oui, la plupart des banques et organismes acceptent tout format lisible. Excel reste la référence car il est plus robuste pour les formules complexes et plus universel à ouvrir sans problème de mise en forme. Si vous travaillez sur Google Sheets, exportez toujours en .xlsx avant de partager." },
    ],
  },

  {
    slug: "preparer-memoire-fin-etudes-methode",
    title: "Préparer son mémoire de fin d'études : problématique, plan et soutenance",
    description: "Comment préparer son mémoire de fin d'études de BTS à master : choisir son sujet, formuler sa problématique, construire le plan, mener l'enquête de terrain et réussir la soutenance.",
    date: "2026-05-19",
    category: "Accompagnement",
    readingMinutes: 8,
    cover: "images/generated-etudiant-travail.png",
    intro: "Le mémoire de fin d'études est souvent le travail le plus long et le plus stressant d'une formation. Trouver un sujet pertinent, formuler une problématique solide, construire un plan cohérent, mener les enquêtes terrain — et finalement défendre son travail devant un jury. Voici la méthode, étape par étape.",
    body: (
      <>
        <H2>Choisir son sujet : la décision la plus structurante</H2>
        <P>Le sujet du mémoire conditionne tout : la problématique, la méthode, les sources disponibles et votre niveau d'implication pendant plusieurs mois. Un bon sujet réunit trois critères : la <strong>faisabilité</strong> (les sources existent et sont accessibles), la <strong>pertinence</strong> (en lien avec la formation et les attentes du jury) et l'<strong>intérêt personnel</strong> (vous allez passer des mois dessus — choisissez quelque chose qui vous engage vraiment).</P>

        <H2>Formuler une problématique solide</H2>
        <P>La problématique n'est pas une question simple. C'est une question centrale qui met en tension deux éléments, crée un enjeu intellectuel et oriente l'ensemble du raisonnement. Elle doit être ni trop large (impossible à traiter en 60-80 pages), ni trop étroite (insuffisant pour un travail académique).</P>
        <Q>Une bonne problématique est une question à laquelle on ne sait pas encore répondre — et dont la réponse intéresse quelqu'un d'autre que vous.</Q>
        <P>Structure type : "Dans quelle mesure [phénomène] [condition ou contexte] [conséquence ou tension] ?" La réponse à cette question devient votre thèse, que le mémoire va construire et démontrer chapitre par chapitre.</P>

        <H2>Construire le plan</H2>
        <P>Deux structures dominent en gestion, management et sciences sociales :</P>
        <UL>
          <LI><strong>Plan dialectique</strong> (thèse / antithèse / synthèse) : adapté aux sujets qui appellent une prise de position après avoir examiné les deux faces d'une réalité.</LI>
          <LI><strong>Plan analytique</strong> (constat / analyse des causes / recommandations) : adapté aux mémoires professionnels qui partent d'une situation observée pour proposer des solutions.</LI>
        </UL>
        <P>Un plan solide, c'est un plan où on ne peut pas intervertir les parties sans que le raisonnement s'effondre. Chaque partie répond à une question, et sa réponse contribue à la réponse globale de la problématique.</P>

        <H2>La revue de littérature et la méthodologie</H2>
        <P>La revue de littérature montre que vous connaissez ce qui a déjà été dit sur votre sujet. Elle n'est pas une accumulation de résumés d'auteurs — c'est une mise en perspective critique qui justifie votre angle de recherche. Sources à mobiliser : revues académiques (Google Scholar, Cairn), ouvrages de référence, rapports professionnels (INSEE, observatoires sectoriels).</P>
        <P>Pour la méthodologie terrain : enquêtes quantitatives (sondages) pour mesurer des comportements ou des préférences, entretiens qualitatifs pour comprendre des motivations et des processus. Les mémoires les plus solides combinent les deux.</P>

        <H2>Préparer la soutenance</H2>
        <P>La soutenance est distincte du mémoire. Le jury a lu le document — ne lisez pas vos diapositives. Structurez une présentation de 10-15 minutes qui rappelle la problématique, les grandes conclusions et leurs implications pratiques. Préparez 15 questions difficiles et entraînez-vous à y répondre à voix haute, pas par écrit.</P>

        <H2>Accompagnement et ressources</H2>
        <P>Pour un accompagnement sur la problématique, le plan, la relecture ou la préparation à la soutenance, <a href="/services/memoire" className="text-primary underline underline-offset-2">découvrez notre service d'accompagnement mémoire</a>. Pour une prestation de rédaction intégrale, <a href="https://www.redacteurmemoire.com" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">redacteurmemoire.com</a> propose des prestations sur mesure par domaine.</P>
      </>
    ),
    faq: [
      { q: "Quelle longueur doit faire un mémoire de BTS ?", a: "Entre 30 et 50 pages pour un mémoire de BTS, hors annexes. Un mémoire de master se situe généralement entre 60 et 100 pages. Ce ne sont pas des règles universelles — les cahiers des charges varient selon les établissements. Demandez toujours à votre tuteur le cadrage précis attendu." },
      { q: "Peut-on changer de sujet en cours de rédaction ?", a: "C'est possible mais coûteux en temps. Changer de sujet à mi-parcours signifie souvent tout reprendre depuis la revue de littérature. Mieux vaut prendre du temps en amont pour choisir un sujet solide, quitte à décaler légèrement le démarrage." },
      { q: "Comment trouver des entreprises ou des professionnels pour les entretiens terrain ?", a: "LinkedIn est l'outil le plus efficace : identifiez des profils correspondant à votre cible, envoyez un message personnalisé et bref expliquant votre mémoire. Le taux de réponse est bas (5-15%) mais suffisant si vous contactez assez de monde. Les associations professionnelles, anciens étudiants de votre école et réseaux personnels sont des leviers complémentaires." },
    ],
  },

  {
    slug: "grand-oral-bac-preparation-methode",
    title: "Grand oral du bac : comment structurer sa présentation et répondre au jury",
    description: "Comment réussir le grand oral du baccalauréat : choisir son sujet, structurer une présentation de 10 minutes, préparer les questions du jury et gérer le stress de l'oral.",
    date: "2026-05-26",
    category: "Accompagnement",
    readingMinutes: 7,
    cover: "images/generated-etudiant-travail.png",
    intro: "Le grand oral du bac terrifie beaucoup de lycéens — et pourtant, c'est un exercice qui se prépare méthodiquement. La plupart des difficultés ne viennent pas d'un manque de connaissances, mais d'une présentation mal structurée et d'une gestion des questions du jury inexistante. Voici la méthode.",
    body: (
      <>
        <H2>Ce que le jury évalue — et ce qu'il n'évalue pas</H2>
        <P>Le grand oral dure 20 minutes : 10 minutes de présentation, 5 minutes d'échange sur la présentation, 5 minutes sur le projet d'orientation. Le jury est composé de deux membres qui ne sont pas nécessairement spécialistes de votre matière. Ils évaluent votre capacité à présenter un raisonnement clair, à prendre du recul et à répondre à des questions imprévues — pas votre maîtrise exhaustive du sujet.</P>
        <P>Ce qui compte vraiment : la clarté et la structure, la capacité à vulgariser sans simplifier, la réactivité face aux questions, la cohérence entre le sujet et le projet d'orientation. Ce qui ne suffit pas : avoir appris son exposé par cœur sans pouvoir déroger au script.</P>

        <H2>Choisir et formuler son sujet</H2>
        <P>Le sujet doit croiser deux spécialités (ou une spécialité et l'enseignement commun) et prendre la forme d'une question ouverte. Un bon sujet :</P>
        <UL>
          <LI>Est une vraie question (pas une affirmation déguisée)</LI>
          <LI>Permet une réponse nuancée en 10 minutes (ni trop vaste, ni trop étroit)</LI>
          <LI>Vous intéresse sincèrement — l'enthousiasme authentique se perçoit immédiatement</LI>
          <LI>Se connecte naturellement à votre projet d'orientation pour la dernière partie</LI>
        </UL>

        <H2>Structurer la présentation en 10 minutes</H2>
        <P>Une structure efficace qui fonctionne dans presque tous les contextes :</P>
        <UL>
          <LI><strong>Accroche</strong> (1 min) : chiffre surprenant, anecdote, paradoxe — quelque chose qui crée l'attention immédiatement</LI>
          <LI><strong>Partie 1</strong> (3 min) : posez le problème, définissez les termes clés, présentez l'enjeu</LI>
          <LI><strong>Partie 2</strong> (3 min) : premier angle de réponse avec exemple concret bien choisi</LI>
          <LI><strong>Partie 3</strong> (2 min) : nuance, limite, ouverture — montrez que vous pensez en complexité</LI>
          <LI><strong>Conclusion</strong> (1 min) : répondez directement à la question posée + lien avec le projet d'orientation</LI>
        </UL>
        <Q>Le jury n'attend pas un exposé parfait. Il attend quelqu'un qui pense devant lui — et qui assume ses limites avec méthode plutôt que de bluffer.</Q>

        <H2>Préparer les questions du jury</H2>
        <P>La phase d'échange (5 min) fait souvent la différence. Le jury peut creuser n'importe quel point de votre présentation — définition d'un concept, exemple alternatif, limite de votre raisonnement, contre-argument. Préparez 15-20 questions difficiles et entraînez-vous à y répondre à voix haute. Face à une question sans réponse : "C'est une limite que je n'ai pas eu le temps d'approfondir — mais je l'aborderais ainsi..." vaut infiniment mieux que le silence.</P>

        <H2>La semaine avant l'oral</H2>
        <P>Ne modifiez plus le sujet ni le plan. Répétez à voix haute en conditions réelles : debout, sans notes (ou avec une fiche très réduite), chronomètre en main. Faites au moins deux passages complets devant quelqu'un qui peut vous poser des questions. Le premier passage en conditions révèle toujours des problèmes invisibles à l'écrit.</P>

        <H2>Accompagnement pour le grand oral</H2>
        <P>Pour travailler votre présentation avec des simulations complètes et un debrief précis, <a href="/services/grand-oral" className="text-primary underline underline-offset-2">découvrez notre service de préparation au grand oral</a> — questions jury, entraînement, conseils de posture. Disponible en visio, France entière.</P>
      </>
    ),
    faq: [
      { q: "Peut-on amener des notes au grand oral ?", a: "Vous pouvez utiliser des supports visuels (fiche, tableau...) pendant le temps de préparation qui précède votre oral. Pendant la présentation, les conditions varient selon les académies. En général, vous pouvez avoir une fiche récapitulative — mais l'oral doit rester oral, pas lu. Vérifiez le règlement de votre académie." },
      { q: "Le grand oral compte pour combien au bac ?", a: "Le grand oral est une épreuve du bac général à laquelle le coefficient est de 14 (sur 100 au total). C'est une épreuve terminale qui se passe en juin. Son coefficient en fait l'une des épreuves les plus impactantes sur la note finale avec les deux épreuves de spécialité." },
      { q: "Et si on sèche sur une question du jury ?", a: "C'est normal et ça arrive à quasiment tout le monde. La bonne réponse n'est pas le silence : reformulez la question pour montrer que vous l'avez comprise, donnez la partie de réponse que vous pouvez donner, et indiquez honnêtement les limites de votre réflexion sur ce point. Les jurys valorisent l'honnêteté intellectuelle." },
    ],
  },

  // ---- Études de marché ----
  {
    slug: "etude-de-marche-zone-de-chalandise-methode",
    title: "Étude de marché et zone de chalandise : méthode complète pour créer votre activité",
    description: "Comment réaliser une étude de marché complète : analyse PESTEL, benchmark concurrentiel, zone de chalandise, analyse de la demande. Méthode et outils pour porteurs de projet et étudiants.",
    date: "2026-06-02",
    category: "Études",
    readingMinutes: 10,
    cover: "images/generated-cours-particuliers-premium.png",
    intro: "Lancer une activité sans connaître son marché, c'est jouer à la roulette. Une bonne étude de marché permet de valider (ou d'invalider) vos hypothèses de départ, d'identifier vos vrais concurrents, de comprendre qui sont vos clients potentiels et de dimensionner votre offre. Voici comment la construire de A à Z.",
    body: (
      <>
        <H2>Étude primaire et étude secondaire : les deux piliers</H2>
        <P>Une étude de marché s'appuie sur deux types de données. <strong>L'étude secondaire</strong> exploite des données existantes : statistiques INSEE, rapports de fédérations professionnelles, études de marché publiées, presse spécialisée. Elle est rapide et peu coûteuse. <strong>L'étude primaire</strong> collecte des données nouvelles directement auprès de vos cibles via sondages ou entretiens. Elle est plus longue mais produit des informations spécifiques à votre projet. Une étude solide combine les deux.</P>

        <H2>L'analyse macro-environnementale (PESTEL)</H2>
        <P>L'analyse PESTEL passe en revue les six catégories de facteurs externes qui structurent votre secteur :</P>
        <UL>
          <LI><strong>Politique</strong> : aides à la création, réglementation sectorielle, politique de la concurrence</LI>
          <LI><strong>Économique</strong> : pouvoir d'achat des ménages, conjoncture, coûts des matières premières</LI>
          <LI><strong>Social</strong> : tendances démographiques, évolutions des modes de vie, valeurs émergentes</LI>
          <LI><strong>Technologique</strong> : innovations disruptives, numérisation, nouveaux usages</LI>
          <LI><strong>Environnemental</strong> : contraintes écologiques, attentes RSE des consommateurs</LI>
          <LI><strong>Légal</strong> : normes, certifications, droit du travail, protection des données</LI>
        </UL>

        <H2>L'analyse concurrentielle</H2>
        <P>Cartographiez vos concurrents directs (même offre, même cible) et indirects (solutions alternatives que vos cibles utilisent aujourd'hui). Pour chacun, analysez le positionnement, la gamme de prix, les forces et faiblesses perçues, et la présence digitale.</P>
        <Q>Un marché sans concurrence est souvent un marché sans demande. La concurrence prouve que des clients paient pour ce que vous proposez — votre rôle est de trouver où vous différencier de façon crédible.</Q>

        <H2>La zone de chalandise</H2>
        <P>Pour toute activité avec une composante locale, la zone de chalandise délimite la zone géographique depuis laquelle vous pouvez attirer des clients. Elle se structure en trois zones concentriques :</P>
        <UL>
          <LI><strong>Zone primaire</strong> : 60-70% de vos clients potentiels, haute fréquence, grande proximité</LI>
          <LI><strong>Zone secondaire</strong> : 20-25% de clients, fréquence plus faible, distance acceptable</LI>
          <LI><strong>Zone tertiaire</strong> : attraction ponctuelle, événements ou offre très différenciée</LI>
        </UL>
        <P>Les délimitations dépendent des isochrones de temps de trajet (5, 10, 20 min selon le mode de transport), des barrières naturelles et des concurrents intercepteurs. Des outils cartographiques permettent d'estimer le potentiel de population dans la zone.</P>

        <H2>L'analyse de la demande</H2>
        <P>Qui sont vos clients cibles ? Quels sont leurs besoins, comportements et critères de choix ? Cette analyse combine données secondaires (profils sociodémographiques INSEE, études comportementales sectorielles) et données primaires collectées par sondage. Des outils comme <a href="https://www.marketlens.fr" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">MarketLens</a> permettent de créer et analyser des questionnaires en ligne facilement.</P>

        <H2>La synthèse : SWOT et recommandations</H2>
        <P>L'étude ne s'arrête pas à la collecte. Elle doit déboucher sur une synthèse stratégique : matrice SWOT (Forces / Faiblesses / Opportunités / Menaces), positionnement recommandé et axes de différenciation. Cette synthèse alimentera directement la partie "Analyse du marché" de votre business plan.</P>

        <H2>Accompagnement pour votre étude de marché</H2>
        <P>Pour un accompagnement sur votre étude de marché — analyse documentaire, zone de chalandise, benchmark ou sondages primaires — <a href="/services/etude-de-marche" className="text-primary underline underline-offset-2">découvrez notre service d'étude de marché</a>. Rapport livré en PDF et slides, France entière.</P>
      </>
    ),
    faq: [
      { q: "Combien coûte une étude de marché professionnelle ?", a: "Les cabinets spécialisés facturent entre 3 000 et 15 000 € pour une étude complète. Pour les créateurs d'entreprise et les étudiants, un accompagnement externalisé moins coûteux couvre les étapes documentaires et l'analyse de la demande à partir de données primaires collectées avec vos propres outils. Le coût final dépend du périmètre et de la profondeur demandée." },
      { q: "Une étude de marché peut-elle conclure que le projet n'est pas viable ?", a: "Oui — et c'est l'une de ses fonctions les plus utiles. Une étude qui conclut à un marché trop étroit, une concurrence trop forte ou une demande insuffisante vous évite d'investir du temps et de l'argent dans un projet condamné. Mieux vaut le savoir avant qu'après." },
      { q: "L'étude de marché est-elle obligatoire pour créer une entreprise ?", a: "Non obligatoire juridiquement, mais requise dans la pratique par la plupart des organismes d'accompagnement (BGE, CCI, France Initiative) et des banques. Un dossier de financement sans étude de marché sérieuse passe rarement. Et même sans financement, c'est un outil indispensable pour créer avec des bases solides." },
    ],
  },

  {
    slug: "enquete-qualitative-quantitative-methode",
    title: "Sondages et enquêtes : méthode pour les études quantitatives et qualitatives",
    description: "Comment concevoir et analyser un sondage quantitatif ou une enquête qualitative pour une étude de marché, un mémoire ou un projet professionnel. Méthode complète et erreurs à éviter.",
    date: "2026-06-09",
    category: "Études",
    readingMinutes: 8,
    cover: "images/generated-cours-particuliers-premium.png",
    intro: "Un sondage mal conçu produit des données inutilisables. Un entretien qualitatif mal structuré passe à côté de l'essentiel. Que ce soit pour valider un projet d'entreprise, enrichir un mémoire ou mener une enquête RH, la qualité de la collecte conditionne entièrement la qualité des conclusions. Voici la méthode.",
    body: (
      <>
        <H2>Quantitatif ou qualitatif — le choix qui précède tout</H2>
        <P>Les deux approches ne répondent pas aux mêmes questions. <strong>Le sondage quantitatif mesure</strong> : combien de personnes font X, quelle proportion préfère Y, à quel prix sont-ils prêts à acheter. Il demande suffisamment de répondants (50 minimum pour un usage exploratoire, 200+ pour un résultat représentatif). <strong>L'entretien qualitatif comprend</strong> : pourquoi les gens font X, quelles motivations profondes, quels freins, quels mots ils utilisent pour décrire leur besoin. Dix entretiens bien conduits apportent une richesse qu'un questionnaire ne peut pas capturer.</P>
        <P>Les meilleures études combinent les deux : le qualitatif génère les bonnes hypothèses, le quantitatif les valide sur un échantillon plus large.</P>

        <H2>Concevoir un questionnaire quantitatif</H2>
        <P>Les erreurs classiques qui invalident les données :</P>
        <UL>
          <LI><strong>Questions suggestives</strong> : "Êtes-vous d'accord que X est important ?" oriente la réponse avant même qu'elle soit donnée.</LI>
          <LI><strong>Questions doubles</strong> : "Êtes-vous satisfait de la qualité et du prix ?" — deux questions en une, impossible à analyser séparément.</LI>
          <LI><strong>Modalités incomplètes</strong> : proposer des choix de réponse qui n'épuisent pas toutes les possibilités (toujours prévoir une option "autre" ou "ne sait pas").</LI>
          <LI><strong>Questionnaire trop long</strong> : au-delà de 15-20 questions, le taux d'abandon grimpe fortement et les réponses de fin sont moins fiables.</LI>
        </UL>
        <Q>Règle d'or : chaque question doit avoir un objectif explicite. Si vous ne savez pas pourquoi vous posez une question, supprimez-la. Un questionnaire de 12 questions bien ciblées vaut mieux que 30 questions floues.</Q>

        <H2>Mener un entretien semi-directif</H2>
        <P>L'entretien semi-directif suit un guide de questions ouvertes — mais reste flexible. Bonnes pratiques :</P>
        <UL>
          <LI>Commencer par une question large pour mettre l'interlocuteur à l'aise ("Pouvez-vous me décrire comment vous procédez quand...")</LI>
          <LI>Relancer sur les éléments inattendus ("Vous avez dit X — pouvez-vous développer ?")</LI>
          <LI>Éviter systématiquement les questions fermées (oui/non) qui bloquent la conversation</LI>
          <LI>Enregistrer avec accord plutôt que prendre des notes — vous perdrez la moitié des informations à la main</LI>
        </UL>

        <H2>Diffuser et collecter les données</H2>
        <P>Pour un sondage en ligne, des outils comme <a href="https://www.marketlens.fr" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">MarketLens</a> permettent de créer un questionnaire structuré, de le partager par lien ou QR code et d'obtenir directement les tableaux d'analyse. La diffusion dans votre réseau (clients, prospects, communauté en ligne, groupes LinkedIn ou Facebook) reste de votre côté — vous connaissez votre cible mieux que quiconque.</P>

        <H2>Analyser les résultats</H2>
        <P>Pour le quantitatif : tris à plat (distribution de chaque variable), tris croisés (relation entre deux variables — par exemple, intention d'achat selon la tranche d'âge). Attention à la taille d'échantillon avant de tirer des conclusions sur des sous-groupes. Pour le qualitatif : analyse thématique des verbatims — regroupez les réponses par thèmes récurrents, identifiez les convergences et les divergences.</P>

        <H2>Accompagnement pour vos sondages et enquêtes</H2>
        <P>Pour concevoir votre questionnaire, analyser vos résultats ou mener des entretiens qualitatifs, <a href="/services/sondages-enquetes" className="text-primary underline underline-offset-2">découvrez notre service de sondages et enquêtes</a> — accès à MarketLens inclus, rapport de résultats commenté, France entière.</P>
      </>
    ),
    faq: [
      { q: "Combien de répondants faut-il pour un sondage valide ?", a: "Pour une étude exploratoire (mémoire, projet de création), 50 à 100 répondants permettent d'identifier des tendances. Pour une étude représentative d'un marché large, on vise 200 à 500 répondants. Le nombre idéal dépend de la taille de votre cible et du niveau de précision attendu. Un échantillon de 50 bien ciblés vaut souvent mieux que 200 mal recrutés." },
      { q: "La diffusion du questionnaire est-elle incluse dans votre service ?", a: "La mise en ligne du questionnaire sur MarketLens est incluse. La diffusion dans votre réseau (clients, prospects, réseaux sociaux, association...) reste de votre côté — vous êtes le mieux placé pour atteindre votre cible spécifique. Je vous guide sur les canaux et les techniques de relance." },
      { q: "Peut-on commander uniquement l'analyse si on a déjà collecté des données ?", a: "Oui, absolument. Si vous avez déjà un fichier de réponses (CSV, Excel, résultats Google Forms, Typeform...), je peux prendre en charge l'analyse statistique et la rédaction du rapport de résultats uniquement." },
    ],
  },

  // ---- Mathématiques ----
  {
    slug: "derivees-fonctions-terminale-spe-maths",
    title: "Fonctions dérivées en terminale spé maths : méthode complète et exercices types",
    description: "Comprendre et maîtriser les fonctions dérivées en terminale spécialité mathématiques : définition, règles de dérivation, tableau de variations, extrema locaux. Méthode et exercices commentés.",
    date: "2026-06-16",
    category: "Mathématiques",
    readingMinutes: 8,
    cover: "images/generated-maths-tableau.png",
    intro: "La dérivation est l'un des chapitres fondamentaux de la terminale spécialité mathématiques. Elle conditionne la réussite sur les fonctions, les suites, l'optimisation et les équations différentielles. Voici la méthode pour la maîtriser de fond en comble, avec les pièges classiques que l'on voit le plus souvent en cours particuliers.",
    body: (
      <>
        <H2>Qu'est-ce qu'une dérivée — intuition avant formalisme</H2>
        <P>La dérivée d'une fonction f en un point x₀ mesure le taux de variation instantané de f en ce point. Concrètement : f'(x₀) donne la pente de la tangente à la courbe de f au point d'abscisse x₀. Quand f'(x₀) {'>'} 0, la fonction monte localement. Quand f'(x₀) {'<'} 0, elle descend. Quand f'(x₀) = 0, on peut être face à un extremum — mais pas nécessairement (voir plus bas).</P>
        <P>Cette définition intuitive est la clé de tout. Beaucoup d'élèves apprennent les règles de dérivation sans comprendre ce qu'ils calculent — et butent sur les applications parce qu'ils ne voient pas le sens du résultat.</P>

        <H2>Les règles de dérivation à maîtriser en terminale</H2>
        <P><strong>Fonctions de référence</strong> : (xⁿ)' = nxⁿ⁻¹ · (eˣ)' = eˣ · (ln x)' = 1/x · (sin x)' = cos x · (cos x)' = -sin x</P>
        <P><strong>Opérations sur les fonctions</strong> :</P>
        <UL>
          <LI><strong>Somme</strong> : (u + v)' = u' + v'</LI>
          <LI><strong>Produit</strong> : (uv)' = u'v + uv' — la plus utilisée, à automatiser absolument</LI>
          <LI><strong>Quotient</strong> : (u/v)' = (u'v − uv') / v² — attention à l'ordre de la différence</LI>
          <LI><strong>Composée</strong> : (f∘g)' = g' × f'(g) — la plus redoutée, mais systématique une fois le réflexe acquis</LI>
        </UL>
        <Q>Avant de dériver, identifiez la structure de la fonction : somme, produit, quotient ou composée ? La structure dicte la règle. Ne jamais dériver en aveugle.</Q>

        <H2>Le tableau de variations : méthode pas à pas</H2>
        <P>Le tableau de variations est l'outil central de l'étude de fonction. Méthode :</P>
        <UL>
          <LI><strong>1. Calculer f'(x)</strong> sur le domaine de définition de f</LI>
          <LI><strong>2. Résoudre f'(x) = 0</strong> pour trouver les candidats aux extrema</LI>
          <LI><strong>3. Étudier le signe de f'(x)</strong> sur chaque intervalle entre les solutions</LI>
          <LI><strong>4. En déduire les variations de f</strong> : f' positive → f croissante / f' négative → f décroissante</LI>
          <LI><strong>5. Calculer les images f(x₀)</strong> aux points critiques</LI>
        </UL>
        <P>L'erreur classique : confondre "f'(x₀) = 0" et "f admet un extremum en x₀". La dérivée nulle est une condition nécessaire mais pas suffisante — il faut vérifier que le signe de f' change de part et d'autre de x₀ (si f' ne change pas de signe, c'est un point d'inflexion).</P>

        <H2>Les formes de fonctions les plus courantes au bac</H2>
        <P>En spécialité maths terminale, les fonctions à dériver au bac prennent souvent ces formes :</P>
        <UL>
          <LI>f(x) = (ax + b)eᶜˣ — règle du produit + dérivée de la composée de l'exponentielle</LI>
          <LI>f(x) = (ax² + bx + c) / (dx + e) — règle du quotient</LI>
          <LI>f(x) = ln(ax² + b) — dérivée de ln(u) avec u' en numérateur</LI>
          <LI>f(x) = √(ax + b) — dérivée de √u = u' / (2√u)</LI>
        </UL>

        <H2>Les applications de la dérivation en terminale</H2>
        <P>La dérivation est mobilisée dans plusieurs contextes du programme :</P>
        <UL>
          <LI><strong>Étude de fonctions</strong> : variations, extrema locaux, tangentes</LI>
          <LI><strong>Optimisation</strong> : maximiser un bénéfice, minimiser un coût, trouver le paramètre optimal</LI>
          <LI><strong>Suites</strong> : monotonie d'une suite définie par f(n) via le signe de f'</LI>
          <LI><strong>Équations différentielles</strong> : résoudre y' = ay ou y' = ay + b</LI>
          <LI><strong>Probabilités</strong> : densité d'une loi normale ou exponentielle</LI>
        </UL>

        <H2>Cours de maths à Perpignan ou en visio</H2>
        <P>Si la dérivation — ou d'autres chapitres de terminale spé maths — restent flous, un travail ciblé de quelques séances suffit souvent à tout remettre en place. <a href="/matieres/mathematiques" className="text-primary underline underline-offset-2">Découvrez nos cours de mathématiques à Perpignan</a> — du collège à la prépa HEC, en présentiel dans le 66 ou en visio partout en France.</P>
      </>
    ),
    faq: [
      { q: "Comment mémoriser toutes les règles de dérivation ?", a: "Par la pratique, pas par cœur. Les règles s'ancrent en les appliquant à des dizaines d'exercices variés. Commencez par les fonctions de référence (polynômes, exponentielle, logarithme), maîtrisez la règle du produit sur des exemples simples, puis attaquez la règle de la composée avec des fonctions du type e^(u) et ln(u). Deux semaines d'exercices quotidiens de 20 minutes sont plus efficaces qu'une session de mémorisation intensive." },
      { q: "La dérivée d'une somme est-elle toujours la somme des dérivées ?", a: "Oui, la dérivation est linéaire : (u + v)' = u' + v' et (λu)' = λu'. Cette propriété est simple et s'applique sans condition (sur le domaine de définition). Ce n'est en revanche pas le cas pour le produit ou le quotient — erreur très fréquente : (uv)' ≠ u'v'." },
      { q: "Qu'est-ce qu'un point d'inflexion et comment le trouver ?", a: "Un point d'inflexion est un point où la courbe change de concavité (elle passe de concave à convexe ou inversement). On le trouve en calculant f'' (la dérivée de la dérivée) et en cherchant les points où f'' change de signe. En terminale spé maths, les points d'inflexion apparaissent surtout dans les exercices sur les fonctions à deux paramètres ou les équations différentielles." },
    ],
  },
];

export const POST_BY_SLUG: Record<string, Post> = Object.fromEntries(
  POSTS.map((p) => [p.slug, p])
);

export const CATEGORIES = Array.from(new Set(POSTS.map((p) => p.category)));
