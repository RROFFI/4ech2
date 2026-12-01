/* =====================================================================
   CONTENU DU SITE — à modifier ici, sans toucher à app.js.

   ▸ Publier ou masquer une correction : mettre true ou false dans
     CORRECTIONS_VISIBLES (true = la correction est visible par les élèves).
   ▸ Ajouter un lien vers le site de révision « Ligne vitale » :
     coller son adresse dans LIEN_REVISIONS (laisser '' pour ne rien afficher).
   ▸ Questions de quiz :
       qcm   { t:'qcm', q:'question', o:['BONNE réponse', 'leurre', 'leurre', …], ex:'explication', img:'fichier' (facultatif) }
             → la bonne réponse est TOUJOURS la première : le site mélange l'ordre.
       vf    { t:'vf', q:'affirmation', a:true ou false, ex:'explication' }
       ordre { t:'ordre', q:'consigne', items:['1er', '2e', …] (dans le BON ordre), ex:'explication' }
       trou  { t:'trou', q:'phrase avec [[mot]] à trouver', leurres:['mot', …], ex:'explication' }
   ===================================================================== */

window.SITE = {
  CORRECTIONS_VISIBLES: { act1: true, act2: true, act3: true, act4: true, act5: true, act6: true, chapitre: true },
  LIEN_REVISIONS: '../',   // Ligne vitale est dans le dossier parent du même dépôt (rroffi.github.io/4ech2/)

  activites: [
    /* ------------------------------------------------------------------ 1 */
    {
      id: 'act1', num: 1, couleur: '#D6336C', nom: 'Les lieux d’échanges',
      titre: 'Les substances entrent dans un être vivant loin de l’endroit où elles sont utilisées',
      resume: 'Rappels de 5e : où entrent le dioxygène, les nutriments et l’eau, et où ils sont utilisés.',
      docs: [
        { cle: 'fiche', label: 'La fiche', pdf: 'docs/act1/fiche.pdf', pages: 3, nom: 'SVT4e_Ch2_Activite1.pdf' },
        { cle: 'corrige', label: 'La correction', pdf: 'docs/act1/corrige.pdf', pages: 1, nom: 'SVT4e_Ch2_Activite1_Correction.pdf' }
      ],
      tips: [
        { type: 'piege', titre: 'Bronches ou bronchioles ?', txt: 'Les bronches sont les deux gros conduits qui partent de la trachée. Les bronchioles sont leurs petites ramifications, qui se terminent par les alvéoles.' },
        { type: 'piege', titre: 'Alvéoles ou villosités ?', txt: 'Les alvéoles sont dans les poumons : l’air et le sang y échangent des gaz. Les villosités sont dans l’intestin grêle : les nutriments y passent dans le sang.' },
        { type: 'memo', titre: 'La plante et le CO₂', txt: 'Pour fabriquer sa matière, la plante prélève du dioxyde de carbone dans l’air, pas du dioxygène. Elle a aussi besoin de lumière, d’eau et de sels minéraux.' },
        { type: 'memo', titre: 'L’idée du chapitre', txt: 'Les substances entrent loin de l’endroit où elles sont utilisées. Il faut donc une circulation pour les transporter : le sang chez l’animal, la sève chez la plante.' },
        { type: 'interro', titre: 'Pour légender un schéma', txt: 'Commence par les numéros dont tu es sûr, puis élimine. Écris les noms en entier, sans abréviation : « alvéoles pulmonaires », pas « alv. ».' }
      ],
      quiz: [
        { t: 'qcm', img: 'q-poumon.webp', q: 'Sur ce schéma, que montre le numéro 7 ?', o: ['Les alvéoles pulmonaires', 'Les bronchioles', 'La trachée', 'Le diaphragme'], ex: 'Le numéro 7 montre les petits sacs au bout des bronchioles : les alvéoles pulmonaires, où l’air et le sang échangent des gaz.' },
        { t: 'qcm', img: 'q-poumon.webp', q: 'Sur ce schéma, que montre le numéro 4 ?', o: ['La trachée', 'Les bronches', 'L’œsophage', 'Un poumon'], ex: 'Le numéro 4 montre la trachée, le tuyau qui conduit l’air de la gorge jusqu’aux bronches.' },
        { t: 'qcm', q: 'Dans les alvéoles, quel gaz passe de l’air vers le sang ?', o: ['Le dioxygène', 'Le dioxyde de carbone', 'L’azote', 'La vapeur d’eau'], ex: 'Le dioxygène passe de l’air vers le sang ; le dioxyde de carbone fait le chemin inverse.' },
        { t: 'qcm', img: 'q-alveole.webp', q: 'Une alvéole pulmonaire : quel gaz suit la flèche A ?', o: ['Le dioxyde de carbone', 'Le dioxygène', 'Des nutriments', 'De l’eau'], ex: 'La flèche A part du sang vers l’air de l’alvéole : c’est le dioxyde de carbone, que nous rejetons en expirant.' },
        { t: 'trou', q: 'Les nutriments passent dans le sang au niveau de [[l’intestin grêle]].', leurres: ['l’estomac', 'le gros intestin', 'le foie'], ex: 'C’est dans l’intestin grêle, grâce à ses villosités, que les nutriments passent dans le sang.' },
        { t: 'vf', q: 'Les replis de la paroi de l’intestin grêle s’appellent les alvéoles.', a: false, ex: 'Faux : ce sont les villosités. Les alvéoles sont dans les poumons.' },
        { t: 'qcm', q: 'Que prélève une cellule musculaire dans le sang ?', o: ['Du dioxygène et des nutriments', 'Du dioxyde de carbone et des déchets', 'Du dioxygène et des déchets', 'Seulement de l’eau'], ex: 'La cellule prélève dioxygène et nutriments ; elle rejette dans le sang du dioxyde de carbone et des déchets.' },
        { t: 'vf', q: 'Pendant un effort, les échanges entre le sang et les muscles augmentent.', a: true, ex: 'Vrai : le muscle travaille plus, il prélève plus de dioxygène et de nutriments et rejette plus de dioxyde de carbone.' },
        { t: 'vf', q: 'Pour fabriquer sa matière, une plante prélève du dioxygène dans l’air.', a: false, ex: 'Faux : elle prélève du dioxyde de carbone. C’est un piège classique.' },
        { t: 'qcm', q: 'Une plante reste plusieurs jours dans un placard fermé. Que se passe-t-il ?', o: ['Elle ne fabrique plus de sucres : il n’y a pas de lumière', 'Elle fabrique plus de sucres', 'Elle ne prélève plus d’eau du tout', 'Rien ne change'], ex: 'Sans lumière, la plante ne peut pas fabriquer sa matière (les sucres).' },
        { t: 'qcm', q: 'Pourquoi un être vivant a-t-il besoin d’une circulation ?', o: ['Les substances entrent loin de l’endroit où elles sont utilisées', 'Pour se réchauffer', 'Pour respirer plus vite', 'Pour fabriquer des sucres'], ex: 'Le dioxygène entre par les poumons et les nutriments par l’intestin, mais ils sont utilisés par toutes les cellules : il faut les transporter.' }
      ]
    },

    /* ------------------------------------------------------------------ 2 */
    {
      id: 'act2', num: 2, couleur: '#B42318', nom: 'L’organisation du cœur',
      titre: 'L’organisation du cœur',
      resume: 'Les quatre cavités du cœur, ses vaisseaux et le trajet du sang dans le cœur.',
      docs: [
        { cle: 'fiche', label: 'La fiche', pdf: 'docs/act2/fiche.pdf', pages: 3, nom: 'SVT4e_Ch2_Activite2.pdf' },
        { cle: 'corrige', label: 'La correction', pdf: 'docs/act2/corrige.pdf', pages: 1, nom: 'SVT4e_Ch2_Activite2_Correction.pdf' }
      ],
      tips: [
        { type: 'memo', titre: 'Toujours le même ordre', txt: 'Le sang traverse le cœur toujours dans le même sens : veine → oreillette → ventricule → artère.' },
        { type: 'memo', titre: 'Artère ou veine ?', txt: 'Une ARtère pARt du cœur. Une veine revient au cœur. C’est le sens du sang qui compte, jamais sa couleur.' },
        { type: 'piege', titre: 'L’artère « bleue »', txt: 'L’artère pulmonaire transporte du sang pauvre en dioxygène (en bleu). C’est quand même une artère, car elle part du cœur.' },
        { type: 'piege', titre: 'Le cœur droit est à gauche', txt: 'Sur un schéma, on regarde le cœur d’une personne placée face à soi : sa droite est à notre gauche. La partie la plus grosse, avec la pointe, c’est le cœur gauche.' },
        { type: 'interro', titre: 'Tracer le trajet', txt: 'Bleu dans le cœur droit, rouge dans le cœur gauche. Tes flèches ne traversent jamais la cloison : les deux moitiés ne communiquent pas. N’oublie pas la légende des couleurs.' }
      ],
      quiz: [
        { t: 'qcm', q: 'Le cœur est un muscle…', o: ['creux', 'plein', 'osseux', 'liquide'], ex: 'Le cœur est un muscle creux : il contient des cavités remplies de sang.' },
        { t: 'qcm', q: 'Combien de cavités le cœur contient-il ?', o: ['4', '2', '3', '6'], ex: 'Quatre : deux oreillettes en haut, deux ventricules en bas.' },
        { t: 'qcm', img: 'q-coeur.webp', q: 'Sur ce schéma, que montre le numéro 9 ?', o: ['Le ventricule gauche', 'Le ventricule droit', 'L’oreillette gauche', 'L’aorte'], ex: 'Le numéro 9 montre la grande cavité du bas, à paroi épaisse, du côté droit du schéma : le ventricule gauche.' },
        { t: 'qcm', img: 'q-coeur.webp', q: 'Sur ce schéma, que montre le numéro 5 ?', o: ['L’aorte', 'L’artère pulmonaire', 'La veine cave supérieure', 'Une veine pulmonaire'], ex: 'Le numéro 5 montre la grosse artère en forme de crosse qui part du ventricule gauche : l’aorte.' },
        { t: 'qcm', img: 'q-coeur.webp', q: 'Sur ce schéma, que montre le numéro 2 ?', o: ['L’oreillette droite', 'Le ventricule droit', 'L’oreillette gauche', 'La veine cave inférieure'], ex: 'Le numéro 2 montre la cavité du haut, du côté gauche du schéma : l’oreillette droite.' },
        { t: 'ordre', q: 'Remets dans l’ordre le trajet du sang dans le cœur droit.', items: ['Veine cave', 'Oreillette droite', 'Ventricule droit', 'Artère pulmonaire'], ex: 'Veine → oreillette → ventricule → artère : le sang arrive des organes et repart vers les poumons.' },
        { t: 'ordre', q: 'Remets dans l’ordre le trajet du sang dans le cœur gauche.', items: ['Veine pulmonaire', 'Oreillette gauche', 'Ventricule gauche', 'Aorte'], ex: 'Le sang arrive des poumons et repart vers tous les organes par l’aorte.' },
        { t: 'trou', q: 'Un vaisseau qui part du cœur est une [[artère]] ; un vaisseau qui revient au cœur est une [[veine]].', leurres: ['capillaire', 'cavité'], ex: 'Une artère part du cœur, une veine y revient.' },
        { t: 'vf', q: 'L’artère pulmonaire transporte du sang riche en dioxygène.', a: false, ex: 'Faux : elle emmène vers les poumons du sang pauvre en dioxygène. C’est pourtant bien une artère.' },
        { t: 'qcm', q: 'Pourquoi le cœur droit est-il dessiné à gauche sur les schémas ?', o: ['On le regarde comme si la personne était face à nous', 'C’est une erreur de dessin', 'Le cœur est à droite dans le corps', 'Pour gagner de la place'], ex: 'Face à quelqu’un, sa droite est à notre gauche.' },
        { t: 'vf', q: 'Les deux moitiés du cœur communiquent par un trou dans la cloison.', a: false, ex: 'Faux : la cloison sépare complètement le cœur droit du cœur gauche. Le sang riche et le sang pauvre ne se mélangent pas.' },
        { t: 'qcm', q: 'Quand une cavité du cœur se contracte, son volume…', o: ['diminue, et le sang est chassé', 'augmente', 'ne change pas', 'double'], ex: 'En se contractant, la cavité se resserre : c’est ce qui chasse le sang.' }
      ]
    },

    /* ------------------------------------------------------------------ 3 */
    {
      id: 'act3', num: 3, couleur: '#6B45D6', nom: 'La dissection',
      titre: 'Dissection d’un cœur',
      resume: 'Retrouver sur un vrai cœur ses cavités et ses vaisseaux, et comparer les deux ventricules.',
      docs: [
        { cle: 'fiche', label: 'La fiche', pdf: 'docs/act3/fiche.pdf', pages: 2, nom: 'SVT4e_Ch2_Activite3.pdf' },
        { cle: 'corrige', label: 'La correction', pdf: 'docs/act3/corrige.pdf', pages: 1, nom: 'SVT4e_Ch2_Activite3_Correction.pdf' }
      ],
      tips: [
        { type: 'memo', titre: 'Orienter un cœur', txt: 'La partie gauche du cœur est la plus grosse et porte la pointe. Bien orienté, comme une personne face à toi, elle se trouve à ta droite.' },
        { type: 'methode', titre: 'Reconnaître une artère', txt: 'Paroi épaisse et élastique qui reste ouverte quand on la coupe : c’est une artère. Paroi fine qui s’aplatit : c’est une veine.' },
        { type: 'memo', titre: 'Le ventricule le plus musclé', txt: 'Le ventricule gauche a une paroi environ trois fois plus épaisse : il envoie le sang dans tout le corps, alors que le droit l’envoie seulement aux poumons, tout près.' },
        { type: 'interro', titre: 'Si on te donne des mesures', txt: 'Compare-les (12 mm, c’est trois fois 4 mm), dis quel ventricule est le plus musclé, puis explique avec le trajet du sang : où chaque ventricule envoie-t-il le sang ?' }
      ],
      quiz: [
        { t: 'qcm', q: 'Comment reconnaît-on la partie gauche d’un cœur ?', o: ['Elle est plus grosse et porte la pointe', 'Elle est plus petite', 'Elle est de couleur plus rouge', 'C’est là qu’arrivent les veines caves'], ex: 'La partie gauche est la plus grosse et porte la pointe du cœur.' },
        { t: 'vf', q: 'Un cœur bien orienté (comme une personne face à toi) a sa partie gauche à ta droite.', a: true, ex: 'Vrai : c’est la même règle que pour les schémas.' },
        { t: 'qcm', q: 'Quel ventricule a la paroi la plus épaisse ?', o: ['Le ventricule gauche', 'Le ventricule droit', 'Les deux ont la même', 'Aucun des deux'], ex: 'La paroi du ventricule gauche est environ trois fois plus épaisse.' },
        { t: 'qcm', q: 'Pourquoi le ventricule gauche est-il plus musclé ?', o: ['Il envoie le sang vers tous les organes, plus loin', 'Il reçoit plus de sang', 'Il envoie le sang vers les poumons', 'Il travaille moins souvent'], ex: 'Il doit pousser le sang jusqu’aux organes de tout le corps : il se contracte plus fort.' },
        { t: 'qcm', q: 'Pendant la dissection, un vaisseau à paroi épaisse qui reste ouvert quand on le coupe est…', o: ['une artère', 'une veine', 'une oreillette', 'un capillaire'], ex: 'Les artères ont une paroi épaisse et élastique ; les veines, une paroi fine qui s’aplatit.' },
        { t: 'qcm', q: 'Dans quelle cavité arrive la veine cave ?', o: ['L’oreillette droite', 'L’oreillette gauche', 'Le ventricule droit', 'Le ventricule gauche'], ex: 'Les veines arrivent dans les oreillettes ; la veine cave arrive dans l’oreillette droite.' },
        { t: 'qcm', q: 'De quelle cavité part l’aorte ?', o: ['Le ventricule gauche', 'Le ventricule droit', 'L’oreillette gauche', 'L’oreillette droite'], ex: 'Les artères partent des ventricules ; l’aorte part du ventricule gauche.' },
        { t: 'trou', q: 'Ventricule droit : 4 mm. Ventricule gauche : 12 mm. La paroi du ventricule gauche est [[trois]] fois plus épaisse.', leurres: ['deux', 'quatre', 'huit'], ex: '12 ÷ 4 = 3 : trois fois plus épaisse.' },
        { t: 'vf', q: 'Pendant une dissection, on coupe en dirigeant la lame vers ses doigts.', a: false, ex: 'Faux : on coupe toujours en éloignant la lame de ses doigts.' },
        { t: 'ordre', q: 'Remets dans l’ordre les étapes de la dissection.', items: ['Orienter le cœur', 'Ouvrir le cœur droit et placer les étiquettes', 'Ouvrir le cœur gauche et placer les étiquettes', 'Mesurer l’épaisseur des ventricules', 'Ranger et nettoyer son poste'], ex: 'On oriente d’abord le cœur, on ouvre le cœur droit puis le gauche, on mesure, et on finit toujours par ranger.' }
      ]
    },

    /* ------------------------------------------------------------------ 4 */
    {
      id: 'act4', num: 4, couleur: '#1C6FD0', nom: 'La circulation sanguine',
      titre: 'La circulation sanguine',
      resume: 'Le trajet complet du sang dans le corps : la double circulation.',
      docs: [
        { cle: 'fiche', label: 'La fiche', pdf: 'docs/act4/fiche.pdf', pages: 2, nom: 'SVT4e_Ch2_Activite4.pdf' },
        { cle: 'corrige', label: 'La correction', pdf: 'docs/act4/corrige.pdf', pages: 1, nom: 'SVT4e_Ch2_Activite4_Correction.pdf' }
      ],
      tips: [
        { type: 'memo', titre: 'Le trajet en une phrase', txt: 'Cœur droit → poumons → cœur gauche → organes → cœur droit. Et on recommence.' },
        { type: 'memo', titre: 'Les deux changements de couleur', txt: 'Rouge = riche en dioxygène, bleu = pauvre en dioxygène. Le sang devient rouge dans les poumons et redevient bleu dans les organes.' },
        { type: 'piege', titre: 'Les veines « rouges »', txt: 'Les veines pulmonaires transportent du sang riche en dioxygène. Ce sont pourtant des veines, car elles arrivent au cœur.' },
        { type: 'methode', titre: 'Pour flécher un schéma', txt: 'Pars du ventricule gauche et suis le sang jusqu’à revenir à lui. Vérifie chaque vaisseau : une artère part d’un ventricule, une veine arrive dans une oreillette.' },
        { type: 'interro', titre: 'La double circulation', txt: 'Deux circuits (cœur-poumons et cœur-organes) et, à chaque tour, le sang passe deux fois par le cœur. Écris les deux idées.' }
      ],
      quiz: [
        { t: 'qcm', img: 'q-circulation.webp', q: 'Sur ce schéma, que montre le numéro 10 ?', o: ['L’aorte', 'La veine cave', 'L’artère pulmonaire', 'Une veine pulmonaire'], ex: 'Le numéro 10 part du ventricule gauche et descend vers l’organe : c’est l’aorte.' },
        { t: 'qcm', img: 'q-circulation.webp', q: 'Sur ce schéma, que montre le numéro 5 ?', o: ['La veine cave', 'L’aorte', 'Une veine pulmonaire', 'L’artère pulmonaire'], ex: 'Le numéro 5 ramène le sang de l’organe vers l’oreillette droite : c’est la veine cave.' },
        { t: 'qcm', img: 'q-circulation.webp', q: 'Sur ce schéma, que montre le numéro 7 ?', o: ['Une veine pulmonaire', 'L’artère pulmonaire', 'L’aorte', 'La veine cave'], ex: 'Le numéro 7 ramène le sang des poumons vers l’oreillette gauche : c’est une veine pulmonaire.' },
        { t: 'ordre', q: 'Remets dans l’ordre le trajet du sang, en partant de l’aorte.', items: ['Aorte', 'Organe', 'Veine cave', 'Cœur droit', 'Artère pulmonaire', 'Poumons'], ex: 'L’aorte apporte le sang à l’organe, la veine cave le ramène au cœur droit, qui l’envoie aux poumons par l’artère pulmonaire.' },
        { t: 'qcm', q: 'Où le sang se charge-t-il en dioxygène ?', o: ['Dans les poumons', 'Dans les organes', 'Dans le cœur', 'Dans l’aorte'], ex: 'Dans les poumons, le sang se charge en dioxygène et se décharge en dioxyde de carbone.' },
        { t: 'qcm', q: 'Dans un organe, le sang…', o: ['cède du dioxygène et se charge en dioxyde de carbone', 'se charge en dioxygène', 'cède du dioxyde de carbone', 'ne change pas'], ex: 'Dans les organes, le sang cède dioxygène et nutriments, et se charge en dioxyde de carbone et en déchets.' },
        { t: 'vf', q: 'Le sang qui circule dans l’aorte est riche en dioxygène.', a: true, ex: 'Vrai : il vient des poumons, en passant par le cœur gauche.' },
        { t: 'vf', q: 'Les veines pulmonaires transportent du sang pauvre en dioxygène.', a: false, ex: 'Faux : elles ramènent au cœur du sang qui vient de se charger en dioxygène dans les poumons.' },
        { t: 'qcm', q: 'À chaque tour complet, combien de fois le sang passe-t-il par le cœur ?', o: ['2 fois', '1 fois', '3 fois', '4 fois'], ex: 'Deux fois : par le cœur droit, puis par le cœur gauche.' },
        { t: 'qcm', q: 'Pourquoi parle-t-on de « double circulation » ?', o: ['Le sang fait deux circuits : cœur-poumons et cœur-organes', 'Il y a deux cœurs', 'Le sang circule deux fois plus vite', 'Il existe deux sortes de sang'], ex: 'Deux circuits, et un passage par le cœur pour chacun.' },
        { t: 'trou', q: 'Dans les organes, les vaisseaux deviennent très fins : ce sont les [[capillaires]] sanguins.', leurres: ['artères', 'alvéoles', 'villosités'], ex: 'Les capillaires sont les vaisseaux très fins où se font les échanges avec les cellules.' }
      ]
    },

    /* ------------------------------------------------------------------ 5 */
    {
      id: 'act5', num: 5, couleur: '#E8590C', nom: 'Le corps à l’effort',
      titre: 'Le corps à l’effort',
      resume: 'Comment le corps s’adapte à l’effort, et jusqu’où il peut aller.',
      docs: [
        { cle: 'fiche', label: 'La fiche', pdf: 'docs/act5/fiche.pdf', pages: 2, nom: 'SVT4e_Ch2_Activite5.pdf' },
        { cle: 'corrige', label: 'La correction', pdf: 'docs/act5/corrige.pdf', pages: 1, nom: 'SVT4e_Ch2_Activite5_Correction.pdf' }
      ],
      tips: [
        { type: 'memo', titre: 'La chaîne à retenir', txt: 'Effort → les muscles travaillent plus → ils ont besoin de plus de dioxygène et de nutriments → le cœur et la respiration accélèrent pour leur en apporter plus.' },
        { type: 'methode', titre: 'Passer à la minute', txt: 'Compté pendant 20 secondes : on multiplie par 3 (3 × 20 s = 1 minute). Compté pendant 30 secondes : on multiplie par 2. Exemple : 25 pulsations en 20 s, c’est 75 battements par minute.' },
        { type: 'methode', titre: 'Le débit ventilatoire', txt: 'C’est le volume d’air qui passe dans les poumons en une minute : fréquence respiratoire × volume inspiré à chaque inspiration. Au repos : 16 × 0,5 = 8 L par minute.' },
        { type: 'methode', titre: 'Lire une limite sur le graphique', txt: 'La limite, c’est le plateau de la courbe : même si l’effort devient plus puissant, la consommation de dioxygène n’augmente plus. Plus le plateau est haut, plus la limite est élevée.' },
        { type: 'piege', titre: 'Ne compare pas n’importe qui', txt: 'Maxime et Donia diffèrent par plusieurs choses : impossible de savoir laquelle compte. Pour trouver ce qui fait varier la limite, compare deux personnes qui ne diffèrent que par une chose : Maxime et Anne (le sexe), Anne et Véronique (l’âge).' },
        { type: 'interro', titre: 'Les unités', txt: 'Une valeur sans unité ne vaut rien : battements par minute pour le cœur, inspirations par minute pour la respiration, litres pour le volume, litres par minute pour le débit.' }
      ],
      quiz: [
        { t: 'qcm', q: 'Pendant un effort, la fréquence cardiaque…', o: ['augmente', 'diminue', 'ne change pas', 's’arrête'], ex: 'Le cœur bat plus vite pour envoyer plus de sang aux muscles.' },
        { t: 'qcm', q: 'Tu comptes 26 pulsations en 20 secondes. Quelle est ta fréquence cardiaque ?', o: ['78 battements par minute', '26 battements par minute', '52 battements par minute', '46 battements par minute'], ex: 'Une minute, c’est 3 fois 20 secondes : 26 × 3 = 78 battements par minute.' },
        { t: 'qcm', q: 'Tu comptes 9 inspirations en 30 secondes. Quelle est ta fréquence respiratoire ?', o: ['18 inspirations par minute', '9 inspirations par minute', '27 inspirations par minute', '39 inspirations par minute'], ex: 'Une minute, c’est 2 fois 30 secondes : 9 × 2 = 18 inspirations par minute.' },
        { t: 'qcm', q: 'Fréquence respiratoire : 16 par minute. Volume inspiré : 0,5 L. Quel est le débit ventilatoire ?', o: ['8 L par minute', '16,5 L par minute', '32 L par minute', '0,5 L par minute'], ex: 'Débit = fréquence × volume : 16 × 0,5 = 8 litres d’air par minute.' },
        { t: 'vf', q: 'Le volume d’air inspiré à chaque inspiration est le même au repos et pendant un effort intense.', a: false, ex: 'Faux : il passe d’environ 0,5 L au repos à 1,4 L pendant un effort intense. La respiration devient plus rapide et plus ample.' },
        { t: 'qcm', q: 'Pourquoi la respiration accélère-t-elle pendant un effort ?', o: ['Pour faire entrer plus de dioxygène dans le sang', 'Pour rejeter plus de nutriments', 'Pour refroidir le cœur', 'Pour fabriquer des sucres'], ex: 'Plus de dioxygène entre dans le sang au niveau des poumons, et plus de dioxyde de carbone est rejeté.' },
        { t: 'qcm', q: 'Pourquoi le cœur bat-il plus vite pendant un effort ?', o: ['Pour apporter plus vite dioxygène et nutriments aux muscles', 'Pour que le sang reste plus longtemps dans les poumons', 'Pour se reposer ensuite', 'Parce qu’il a froid'], ex: 'Le sang circule plus vite et apporte plus de dioxygène et de nutriments aux muscles qui travaillent.' },
        { t: 'vf', q: 'Pendant un effort, les muscles rejettent plus de dioxyde de carbone.', a: true, ex: 'Vrai : ils travaillent plus, ils produisent plus de dioxyde de carbone, que le sang emporte vers les poumons.' },
        { t: 'qcm', img: 'q-limites.webp', q: 'Sur ce graphique, que montre la partie horizontale (le plateau) d’une courbe ?', o: ['La consommation maximale de dioxygène : la limite de la personne', 'Le moment où la personne se repose', 'Que la personne consomme de moins en moins de dioxygène', 'Une erreur de mesure'], ex: 'L’effort devient plus puissant mais la consommation de dioxygène n’augmente plus : le corps est à son maximum.' },
        { t: 'qcm', img: 'q-limites.webp', q: 'D’après ce graphique, quelle est la consommation maximale de dioxygène de Maxime ?', o: ['Environ 3,3 L par minute', 'Environ 2,9 L par minute', 'Environ 1,7 L par minute', 'Environ 300 L par minute'], ex: 'La courbe bleue de Maxime forme un plateau à environ 3,3 L par minute, à partir de 250 W. 300 W, c’est la puissance de l’effort, pas une consommation.' },
        { t: 'qcm', img: 'q-limites.webp', q: 'Donia ne pratique pas de sport. Que montre sa courbe ?', o: ['Elle a la limite la plus basse et s’arrête épuisée à 200 W', 'Elle a la limite la plus élevée', 'Elle n’a pas de limite', 'Elle a la même limite que Maxime'], ex: 'Sa consommation ne dépasse pas 1,7 L par minute et elle arrête l’effort, épuisée, à 200 W.' },
        { t: 'qcm', q: 'Maxime et Anne ont 25 ans et pratiquent la même activité sportive. Maxime a une limite plus élevée. Qu’est-ce qui explique cette différence ?', o: ['Le sexe', 'L’âge', 'L’entraînement', 'Rien du tout'], ex: 'Ils ont le même âge et le même entraînement : seul le sexe les différencie.' },
        { t: 'qcm', q: 'La limite du corps à l’effort dépend…', o: ['de l’entraînement, de l’âge et du sexe', 'seulement de l’âge', 'seulement de la taille', 'de rien : elle est la même pour tout le monde'], ex: 'Les quatre courbes le montrent : Donia (pas de sport), Véronique (65 ans), Anne et Maxime (même âge, sexe différent) n’ont pas la même limite.' },
        { t: 'vf', q: 'Le corps peut s’adapter à l’effort sans aucune limite.', a: false, ex: 'Faux : la consommation de dioxygène ne peut pas dépasser un maximum, différent pour chaque personne.' },
        { t: 'ordre', q: 'Remets dans l’ordre l’explication.', items: ['Les muscles travaillent plus', 'Ils ont besoin de plus de dioxygène et de nutriments', 'Le cœur et la respiration accélèrent', 'Le sang en apporte plus aux muscles'], ex: 'Une cause, un besoin, une adaptation, un résultat.' }
      ]
    },

    /* ------------------------------------------------------------------ 6 */
    {
      id: 'act6', num: 6, couleur: '#2A873D', nom: 'Chez la plante',
      titre: 'La circulation chez la plante',
      resume: 'Les deux sèves : le trajet des sucres, puis le trajet de l’eau dans la plante.',
      docs: [
        { cle: 'fiche', label: 'La fiche', pdf: 'docs/act6/fiche.pdf', pages: 3, nom: 'SVT4e_Ch2_Activite6.pdf' },
        { cle: 'corrige', label: 'La correction', pdf: 'docs/act6/corrige.pdf', pages: 1, nom: 'SVT4e_Ch2_Activite6_Correction.pdf' },
        { cle: 'bilan', label: 'La fiche bilan', pdf: 'docs/act6/bilan.pdf', pages: 1, nom: 'SVT4e_Ch2_Activite6_Bilan.pdf' },
        { cle: 'bilan-corrige', label: 'Correction du bilan', pdf: 'docs/act6/bilan-corrige.pdf', pages: 1, nom: 'SVT4e_Ch2_Activite6_Bilan_Correction.pdf', correction: true }
      ],
      tips: [
        { type: 'memo', titre: 'Les deux sèves', txt: 'Sève brute : eau + sels minéraux, elle monte des racines vers les feuilles, dans le bois. Sève élaborée : eau + sucres, elle part des feuilles vers tous les organes, dans l’écorce.' },
        { type: 'memo', titre: 'Brute ou élaborée ?', txt: 'Brute comme « brut » : c’est l’eau du sol, pas encore transformée. Élaborée : elle a été fabriquée dans les feuilles, elle contient des sucres.' },
        { type: 'methode', titre: 'Lire l’annélation', txt: 'Le bourrelet se forme du côté d’où vient la sève, là où elle est bloquée : au-dessus de l’anneau. La sève élaborée descend donc des feuilles.' },
        { type: 'methode', titre: 'Les coupes du poireau', txt: 'Coupés en travers, les vaisseaux donnent des points ; coupés en long, des lignes. Ce sont des tubes, comme un paquet de pailles.' },
        { type: 'interro', titre: 'Raconter une expérience', txt: 'Dis ce qu’on a fait, ce qu’on observe, puis ce qu’on en conclut. Exemple : le colorant se retrouve dans les feuilles, donc l’eau monte des racines vers les feuilles.' }
      ],
      quiz: [
        { t: 'qcm', q: 'Quelle sève transporte les sucres ?', o: ['La sève élaborée', 'La sève brute', 'Les deux', 'Aucune'], ex: 'La sève élaborée contient environ 150 g de sucres par litre ; la sève brute n’en contient pas.' },
        { t: 'qcm', q: 'Que contient la sève brute ?', o: ['De l’eau et des sels minéraux', 'De l’eau et des sucres', 'Du sang', 'Seulement du dioxygène'], ex: 'La sève brute, c’est l’eau et les sels minéraux puisés dans le sol par les racines.' },
        { t: 'qcm', q: 'Où les sucres sont-ils fabriqués ?', o: ['Dans les feuilles', 'Dans les racines', 'Dans le sol', 'Seulement dans les fleurs'], ex: 'Les feuilles fabriquent les sucres grâce à la lumière, à partir d’eau et de dioxyde de carbone.' },
        { t: 'qcm', q: 'Après l’annélation, un bourrelet se forme au-dessus de l’anneau. La sève élaborée…', o: ['descend des feuilles vers les racines', 'monte des racines vers les feuilles', 'ne circule pas', 'circule dans le bois'], ex: 'Les sucres descendent et s’accumulent juste au-dessus de l’endroit où l’écorce manque.' },
        { t: 'vf', q: 'La sève élaborée circule dans l’écorce.', a: true, ex: 'Vrai : quand on retire un anneau d’écorce, les sucres ne passent plus.' },
        { t: 'vf', q: 'Après l’annélation, les feuilles fanent tout de suite.', a: false, ex: 'Faux : le bois n’est pas abîmé, la sève brute continue de monter. Les feuilles restent vertes plusieurs semaines.' },
        { t: 'qcm', q: 'Sur une coupe de poireau trempé dans de l’eau colorée, les points colorés sont…', o: ['des vaisseaux conducteurs coupés en travers', 'des gouttes de colorant tombées dessus', 'des cellules mortes', 'des graines'], ex: 'Ce sont des tubes très fins, les vaisseaux conducteurs, coupés en travers.' },
        { t: 'qcm', q: 'On coupe une feuille de poireau dans le sens de la longueur. Que voit-on ?', o: ['De fines lignes colorées', 'Des points colorés', 'Rien du tout', 'Des cercles'], ex: 'Les mêmes vaisseaux, vus sur leur longueur, dessinent des lignes.' },
        { t: 'trou', q: 'La sève brute monte des [[racines]] vers les [[feuilles]].', leurres: ['fleurs', 'graines'], ex: 'L’eau entre par les racines et monte jusqu’aux feuilles.' },
        { t: 'qcm', q: 'Pourquoi l’arbre finit-il par mourir après l’annélation ?', o: ['Ses racines ne reçoivent plus de sucres', 'Ses feuilles ne reçoivent plus d’eau', 'Son bois est abîmé', 'Il a trop de sucres'], ex: 'Sans sucres, les racines meurent, et l’arbre ne peut plus puiser d’eau dans le sol.' },
        { t: 'vf', q: 'Chez la plante comme chez l’animal, une circulation relie les lieux d’entrée des substances aux lieux où elles sont utilisées.', a: true, ex: 'Vrai : c’est l’idée de tout le chapitre.' }
      ]
    }
  ],

  /* ------------------------------------------------------------------ CHAPITRE */
  chapitre: {
    docs: [
      { cle: 'route', label: 'La feuille de route', pdf: 'docs/chapitre/feuille-de-route.pdf', pages: 2, nom: 'SVT4e_Ch2_Feuille_de_route.pdf' },
      { cle: 'schema', label: 'Le schéma bilan du chapitre', pdf: 'docs/chapitre/schema-bilan.pdf', pages: 1, nom: 'SVT4e_Ch2_Schema_bilan.pdf' },
      { cle: 'schema-corrige', label: 'Le schéma bilan complété', pdf: 'docs/chapitre/schema-bilan-corrige.pdf', pages: 1, nom: 'SVT4e_Ch2_Schema_bilan_complete.pdf', correction: true }
    ]
  }
};
