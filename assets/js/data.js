/* Ligne vitale — contenu du site de révision (4e, chapitre 2 : les circulations au sein des êtres vivants).
   Chaque station correspond à une activité du chapitre. Le vocabulaire est celui des bilans.

   Types d'exercices :
   qcm    { q, o:[bonne réponse, …autres], ex }            les options sont mélangées à l'affichage
   vf     { q, items:[[affirmation, vrai?, explication]] }
   label  { q, img, alt, chips:[légende du n°1, n°2, …] }
   order  { q, items:[dans le bon ordre], ex }
   sort   { q, bins:[…], items:[[texte, n° du bac]] }
   fill   { q, text:'… [[mot]] …', extra:[intrus] }
   match  { q, pairs:[[mot, définition]] }
   path   { q, start, startState, steps:[{ o:[bonne, …], state?, hint }] }
   hotspot{ q, img, alt, targets:[{ q, zones:[[cx,cy,rx,ry] en %], ok, ko }] }
   chart  { q, chart, qs:[{ q, o, ex }] }
*/
window.LV_DATA = {
  stations: [
    /* ------------------------------------------------------------------ 1 */
    {
      id: 'echanges', act: 1, name: 'Poumons', theme: 'Les lieux d’échanges', color: '#D6336C',
      essentiel: {
        points: [
          'Pour fonctionner, les cellules ont besoin de dioxygène et de nutriments. Elles rejettent du dioxyde de carbone et des déchets.',
          'Le dioxygène de l’air passe dans le sang au niveau des alvéoles pulmonaires. Le dioxyde de carbone fait le chemin inverse.',
          'Les nutriments, issus de la digestion, passent dans le sang au niveau des villosités de l’intestin grêle.',
          'Chez la plante, l’eau et les sels minéraux entrent par les racines ; le dioxyde de carbone entre par les feuilles, où les sucres sont fabriqués grâce à la lumière.',
          'Les endroits où les substances entrent sont loin des cellules qui les utilisent : une circulation les relie.'
        ],
        fig: { img: 'alveole.webp', alt: 'Une alvéole pulmonaire entourée d’un vaisseau sanguin : le dioxygène passe de l’air dans le sang, le dioxyde de carbone du sang dans l’air.', cap: 'Une alvéole pulmonaire et son vaisseau sanguin : un lieu d’échanges.' },
        mots: ['Lieu d’échanges', 'Alvéole pulmonaire', 'Villosité', 'Nutriments']
      },
      exos: [
        { t: 'label', q: 'Légende l’appareil respiratoire.', img: 'poumon.webp', alt: 'Appareil respiratoire avec 9 numéros.',
          chips: ['Bouche', 'Fosses nasales', 'Poumon', 'Trachée', 'Bronches', 'Bronchioles', 'Alvéoles pulmonaires', 'Diaphragme', 'Cœur'] },
        { t: 'qcm', q: 'Où le dioxygène passe-t-il de l’air dans le sang ?',
          o: ['Dans les alvéoles pulmonaires', 'Dans la trachée', 'Dans les bronches', 'Dans le cœur'],
          ex: 'L’air descend jusqu’aux alvéoles : leur paroi très fine, entourée de vaisseaux sanguins, laisse passer le dioxygène dans le sang.' },
        { t: 'label', q: 'Légende l’appareil digestif.', img: 'digestif.webp', alt: 'Appareil digestif avec 9 numéros.',
          chips: ['Bouche', 'Œsophage', 'Estomac', 'Intestin grêle', 'Gros intestin', 'Anus', 'Glandes salivaires', 'Foie', 'Pancréas'] },
        { t: 'qcm', q: 'Où les nutriments passent-ils dans le sang ?',
          o: ['Au niveau des villosités de l’intestin grêle', 'Dans l’estomac', 'Dans le gros intestin', 'Dans l’œsophage'],
          ex: 'Les replis de l’intestin grêle, les villosités, offrent une très grande surface : c’est là que les nutriments passent dans le sang.' },
        { t: 'label', q: 'Légende les échanges entre le sang et une cellule de muscle.', img: 'cellule.webp', alt: 'Un vaisseau sanguin, une cellule et quatre flèches numérotées.',
          chips: ['Dioxygène', 'Nutriments', 'Dioxyde de carbone', 'Déchets', 'Cytoplasme', 'Noyau', 'Membrane'] },
        { t: 'sort', q: 'Chez la plante : par où chaque élément entre-t-il ?', bins: ['Par les racines', 'Par les feuilles'],
          items: [['Eau', 0], ['Sels minéraux', 0], ['Dioxyde de carbone', 1], ['Lumière', 1]] },
        { t: 'qcm', q: 'Pourquoi les êtres vivants ont-ils besoin d’une circulation ?',
          o: ['Les substances entrent loin des cellules qui les utilisent', 'Le sang doit rester chaud', 'Il faut fabriquer des nutriments', 'Les poumons sont dans la poitrine'],
          ex: 'Le dioxygène entre par les poumons et les nutriments par l’intestin grêle, mais toutes les cellules du corps en ont besoin : le sang les leur apporte.' }
      ]
    },
    /* ------------------------------------------------------------------ 2 */
    {
      id: 'coeur', act: 2, name: 'Cœur', theme: 'L’organisation du cœur', color: '#B42318',
      essentiel: {
        points: [
          'Le cœur est un muscle creux. Une cloison le partage en deux moitiés qui ne communiquent pas : le cœur droit et le cœur gauche.',
          'Chaque moitié a une oreillette, qui reçoit le sang des veines, et un ventricule, qui se contracte et chasse le sang dans une artère.',
          'Le sang traverse toujours le cœur dans le même sens : veine, oreillette, ventricule, artère.',
          'Une artère part du cœur ; une veine revient au cœur. Ce n’est pas la couleur du sang qui compte.',
          'Le cœur droit envoie un sang pauvre en dioxygène vers les poumons ; le cœur gauche envoie un sang riche en dioxygène vers tous les organes.',
          'Un schéma montre le cœur vu de face : le cœur droit est donc dessiné à gauche.'
        ],
        fig: { img: 'coeur-legende.webp', alt: 'Schéma du cœur en coupe, vu de face, avec ses quatre cavités et ses vaisseaux légendés.', cap: 'Le cœur en coupe, vu de face.' },
        mots: ['Cavité', 'Cloison', 'Oreillette', 'Ventricule', 'Artère', 'Veine']
      },
      exos: [
        { t: 'label', q: 'Légende le schéma du cœur.', img: 'coeur-numeros.webp', alt: 'Cœur en coupe avec 9 numéros.',
          chips: ['Veine cave supérieure', 'Artère pulmonaire', 'Oreillette droite', 'Ventricule droit', 'Veine cave inférieure', 'Aorte', 'Veine pulmonaire', 'Oreillette gauche', 'Ventricule gauche'] },
        { t: 'qcm', q: 'Le cœur est un muscle…',
          o: ['creux, à quatre cavités', 'plein, sans cavité', 'creux, à deux cavités', 'creux, à six cavités'],
          ex: 'Deux oreillettes et deux ventricules : quatre cavités, partagées en deux moitiés par la cloison.' },
        { t: 'order', q: 'Remets dans l’ordre le trajet du sang dans le cœur droit.',
          items: ['Veines caves', 'Oreillette droite', 'Ventricule droit', 'Artère pulmonaire'],
          ex: 'Le sang arrive par une veine dans l’oreillette, passe dans le ventricule, puis repart par une artère.' },
        { t: 'order', q: 'Remets dans l’ordre le trajet du sang dans le cœur gauche.',
          items: ['Veines pulmonaires', 'Oreillette gauche', 'Ventricule gauche', 'Aorte'],
          ex: 'Même ordre que dans le cœur droit : veine, oreillette, ventricule, artère.' },
        { t: 'sort', q: 'Artère ou veine ?', bins: ['Artère', 'Veine'],
          items: [['Aorte', 0], ['Artère pulmonaire', 0], ['Veine cave', 1], ['Veine pulmonaire', 1], ['Vaisseau qui part du cœur', 0], ['Vaisseau qui revient au cœur', 1]] },
        { t: 'vf', q: 'Vrai ou faux ?', items: [
          ['Une artère transporte toujours du sang riche en dioxygène.', false, 'L’artère pulmonaire transporte du sang pauvre en dioxygène vers les poumons.'],
          ['Le cœur droit et le cœur gauche communiquent à travers la cloison.', false, 'La cloison sépare complètement les deux moitiés.'],
          ['Les ventricules chassent le sang dans les artères.', true, 'En se contractant, chaque ventricule envoie le sang dans une artère.'],
          ['Les oreillettes reçoivent le sang des artères.', false, 'Les oreillettes reçoivent le sang des veines.'],
          ['Sur un schéma vu de face, le cœur droit est dessiné à gauche.', true, 'On représente le cœur d’une personne placée face à nous.']
        ] },
        { t: 'qcm', q: 'Vers où le cœur droit envoie-t-il le sang ?',
          o: ['Vers les poumons', 'Vers tous les organes', 'Directement vers le cœur gauche', 'Vers l’intestin grêle'],
          ex: 'Le ventricule droit envoie le sang dans l’artère pulmonaire, qui mène aux poumons.' }
      ]
    },
    /* ------------------------------------------------------------------ 3 */
    {
      id: 'dissection', act: 3, name: 'Labo', theme: 'La dissection du cœur', color: '#6B45D6',
      essentiel: {
        points: [
          'Pour orienter un cœur, on le place comme si la personne était face à soi : sa partie gauche se retrouve à notre droite.',
          'La partie gauche est la plus grosse et porte la pointe du cœur. Un sillon blanc marque la limite entre les deux moitiés.',
          'En ouvrant le cœur, on retrouve les oreillettes, les ventricules et les vaisseaux : veines caves, artère pulmonaire, veines pulmonaires et aorte.',
          'La paroi du ventricule gauche est bien plus épaisse que celle du ventricule droit : il envoie le sang dans tout le corps, alors que le ventricule droit l’envoie seulement aux poumons, tout proches.',
          'Pendant le TP : des gants, tout se fait dans la bassine, on coupe en éloignant la lame de ses doigts, puis on range et on nettoie son poste.'
        ],
        fig: { img: 'coeur-orientation.webp', alt: 'Photo d’un cœur de mammifère orienté, vu de face, avec sa partie droite, sa partie gauche, son sillon et sa pointe.', cap: 'Un cœur bien orienté, vu de face.' },
        mots: ['Ventricule', 'Cloison', 'Aorte']
      },
      exos: [
        { t: 'hotspot', q: 'Ce cœur est vu de face. Touche la photo à l’endroit demandé.', img: 'coeur-photo.webp', alt: 'Photo d’un cœur de mammifère vu de face.',
          targets: [
            { q: 'Touche la partie gauche du cœur.', zones: [[86, 62, 13, 22]], ok: 'Oui : la partie gauche, la plus grosse, est à ta droite.', ko: 'Le cœur est face à toi : sa partie gauche est de ton côté droit.' },
            { q: 'Touche la pointe du cœur.', zones: [[66, 95, 14, 6]], ok: 'C’est bien la pointe, tout en bas, du côté gauche du cœur.', ko: 'Cherche tout en bas du cœur.' },
            { q: 'Touche la partie droite du cœur.', zones: [[27, 60, 22, 22]], ok: 'Oui : la partie droite, plus petite, est de ton côté gauche.', ko: 'La partie droite du cœur est de ton côté gauche.' }
          ] },
        { t: 'qcm', q: 'Tu tiens un cœur bien orienté, face à toi. Sa partie gauche est…',
          o: ['à ta droite', 'à ta gauche', 'en haut', 'en bas'],
          ex: 'C’est comme une personne en face de toi : sa main gauche est de ton côté droit.' },
        { t: 'qcm', q: 'Quel ventricule a la paroi la plus épaisse ?',
          o: ['Le ventricule gauche', 'Le ventricule droit', 'Ils ont la même épaisseur'],
          ex: 'À la dissection, la paroi du ventricule gauche est bien plus épaisse.' },
        { t: 'qcm', q: 'Pourquoi la paroi du ventricule gauche est-elle plus épaisse ?',
          o: ['Il envoie le sang dans tout le corps, beaucoup plus loin', 'Il reçoit plus de sang des veines', 'Il contient du sang pauvre en dioxygène', 'Il est relié aux poumons'],
          ex: 'Le ventricule gauche chasse le sang dans l’aorte, vers tous les organes : il lui faut un muscle plus puissant.' },
        { t: 'sort', q: 'Cœur droit ou cœur gauche ?', bins: ['Cœur droit', 'Cœur gauche'],
          items: [['Oreillette droite', 0], ['Ventricule droit', 0], ['Artère pulmonaire', 0], ['Veines caves', 0],
                  ['Oreillette gauche', 1], ['Ventricule gauche', 1], ['Aorte', 1], ['Veines pulmonaires', 1]] },
        { t: 'order', q: 'Remets dans l’ordre les étapes du TP.',
          items: ['Mettre des gants et orienter le cœur', 'Disséquer le cœur droit', 'Photographier et légender le cœur droit', 'Disséquer le cœur gauche', 'Photographier et légender le cœur gauche', 'Jeter le cœur et nettoyer le poste'],
          ex: 'On oriente d’abord, puis on travaille moitié par moitié, et on termine toujours par le rangement.' },
        { t: 'vf', q: 'Vrai ou faux ?', items: [
          ['Je coupe en éloignant la lame de mes doigts.', true, 'C’est la règle de sécurité principale.'],
          ['La pointe du cœur est du côté droit.', false, 'La pointe est du côté gauche du cœur.'],
          ['La partie gauche du cœur est la plus grosse.', true, 'Elle contient le ventricule gauche, le plus musclé.'],
          ['À la fin, je jette le cœur et je nettoie les instruments.', true, 'Le poste doit être rendu propre.']
        ] }
      ]
    },
    /* ------------------------------------------------------------------ 4 */
    {
      id: 'circulation', act: 4, name: 'Organes', theme: 'La double circulation', color: '#1C6FD0',
      essentiel: {
        points: [
          'Le sang circule toujours dans des vaisseaux : c’est un circuit fermé.',
          'Circuit des poumons : cœur droit, artère pulmonaire, poumons, veines pulmonaires, cœur gauche. Dans les poumons, le sang se charge en dioxygène et se décharge en dioxyde de carbone.',
          'Circuit des organes : cœur gauche, aorte, organes, veines caves, cœur droit.',
          'Dans les organes, les vaisseaux deviennent très fins : ce sont les capillaires sanguins. Le sang y cède dioxygène et nutriments, et se charge en dioxyde de carbone et en déchets.',
          'À chaque tour, le sang passe deux fois par le cœur : c’est une double circulation.'
        ],
        fig: { img: 'circulation-legende.webp', alt: 'Schéma de la double circulation : poumons en haut, cœur au milieu, un organe en bas, reliés par les vaisseaux.', cap: 'La circulation sanguine chez l’Homme.' },
        mots: ['Capillaire', 'Aorte', 'Double circulation']
      },
      exos: [
        { t: 'label', q: 'Légende le schéma de la circulation sanguine.', img: 'circulation-numeros.webp', alt: 'Schéma de la circulation avec 10 numéros.',
          chips: ['Poumons', 'Artère pulmonaire', 'Oreillette droite', 'Ventricule droit', 'Veine cave', 'Organe', 'Veine pulmonaire', 'Oreillette gauche', 'Ventricule gauche', 'Aorte'] },
        { t: 'path', q: 'Le voyage du globule rouge : à chaque arrêt, choisis où il va ensuite, jusqu’à revenir à son point de départ.',
          start: 'Ventricule gauche', startState: 'riche',
          steps: [
            { o: ['Aorte', 'Artère pulmonaire', 'Oreillette gauche'], hint: 'Le ventricule gauche chasse le sang dans la plus grosse artère du corps.' },
            { o: ['Capillaires d’un organe', 'Poumons', 'Veine pulmonaire'], state: 'pauvre', hint: 'L’aorte conduit le sang vers les organes.' },
            { o: ['Veine cave', 'Aorte', 'Veine pulmonaire'], hint: 'Pour revenir au cœur droit, le sang passe par les veines caves.' },
            { o: ['Oreillette droite', 'Oreillette gauche', 'Ventricule gauche'], hint: 'Les veines caves arrivent dans le cœur droit, par l’oreillette.' },
            { o: ['Ventricule droit', 'Oreillette gauche', 'Aorte'], hint: 'De l’oreillette, le sang descend dans le ventricule de la même moitié.' },
            { o: ['Artère pulmonaire', 'Aorte', 'Veine cave'], hint: 'Le ventricule droit envoie le sang vers les poumons.' },
            { o: ['Capillaires des poumons', 'Capillaires d’un organe', 'Oreillette droite'], state: 'riche', hint: 'L’artère pulmonaire mène aux poumons.' },
            { o: ['Veine pulmonaire', 'Artère pulmonaire', 'Veine cave'], hint: 'Le sang revient des poumons au cœur par les veines pulmonaires.' },
            { o: ['Oreillette gauche', 'Oreillette droite', 'Ventricule droit'], hint: 'Les veines pulmonaires arrivent dans le cœur gauche.' },
            { o: ['Ventricule gauche', 'Ventricule droit', 'Aorte'], hint: 'De l’oreillette gauche, le sang passe dans le ventricule gauche.' }
          ] },
        { t: 'sort', q: 'Riche ou pauvre en dioxygène ?', bins: ['Riche en dioxygène', 'Pauvre en dioxygène'],
          items: [['Sang de l’aorte', 0], ['Sang des veines pulmonaires', 0], ['Sang du ventricule gauche', 0],
                  ['Sang des veines caves', 1], ['Sang de l’artère pulmonaire', 1], ['Sang du ventricule droit', 1]] },
        { t: 'qcm', q: 'Dans les poumons, le sang…',
          o: ['se charge en dioxygène et se décharge en dioxyde de carbone', 'se charge en dioxyde de carbone', 'se charge en nutriments', 'ne change pas'],
          ex: 'C’est dans les alvéoles pulmonaires que le sang redevient riche en dioxygène.' },
        { t: 'qcm', q: 'Que sont les capillaires sanguins ?',
          o: ['Des vaisseaux très fins, au contact des cellules des organes', 'Les cavités du cœur', 'Les plus gros vaisseaux du corps', 'Des cellules du sang'],
          ex: 'C’est à travers la paroi très fine des capillaires que se font les échanges avec les cellules.' },
        { t: 'fill', q: 'Complète le bilan.',
          text: 'Le sang quitte le cœur droit par l’[[artère pulmonaire]] et va aux [[poumons]], où il se charge en [[dioxygène]]. Il revient au cœur gauche par les [[veines pulmonaires]], puis repart vers les organes par l’[[aorte]]. Dans les [[capillaires]] des organes, il cède dioxygène et nutriments. Il revient au cœur droit par les [[veines caves]]. Il passe donc deux fois par le cœur : c’est une [[double]] circulation.',
          extra: ['oreillette', 'intestin grêle'] },
        { t: 'qcm', q: 'Combien de fois le sang passe-t-il par le cœur pendant un tour complet du corps ?',
          o: ['Deux fois', 'Une fois', 'Trois fois', 'Quatre fois'],
          ex: 'Une fois par le cœur droit, une fois par le cœur gauche : c’est la double circulation.' }
      ]
    },
    /* ------------------------------------------------------------------ 5 */
    {
      id: 'effort', act: 5, name: 'Muscles', theme: 'Le corps à l’effort', color: '#E8590C',
      essentiel: {
        points: [
          'Pendant un effort, les muscles travaillent plus : ils consomment plus de dioxygène et de nutriments, et rejettent plus de dioxyde de carbone.',
          'Le corps s’adapte : le cœur bat plus vite (la fréquence cardiaque augmente) et la respiration s’accélère.',
          'Chaque minute, plus de sang arrive aux muscles : il leur apporte plus de dioxygène et de nutriments, et emporte plus de dioxyde de carbone.',
          'Le corps a des limites : la fréquence cardiaque ne peut pas dépasser un maximum, qui baisse avec l’âge. On l’estime souvent par le calcul 220 − âge.',
          'Cette limite varie d’une personne à l’autre ; l’entraînement permet de fournir des efforts plus longs et plus intenses.'
        ],
        fig: { chart: 'fc', cap: 'Exemple : la fréquence cardiaque de Léa avant, pendant et après une course.' },
        mots: ['Fréquence cardiaque', 'Capillaire']
      },
      exos: [
        { t: 'chart', q: 'Voici la fréquence cardiaque de Léa avant, pendant et après une course.', chart: 'fc', qs: [
          { q: 'Quelle est la fréquence cardiaque de Léa au repos ?', o: ['Environ 72 battements par minute', 'Environ 165 battements par minute', 'Environ 110 battements par minute'], ex: 'Pendant les 4 premières minutes, la courbe reste vers 72 battements par minute.' },
          { q: 'Pendant combien de minutes Léa court-elle ?', o: ['6 minutes, de la 4e à la 10e', '10 minutes', '15 minutes'], ex: 'La fréquence monte à partir de la 4e minute et redescend après la 10e.' },
          { q: 'Que se passe-t-il après la 10e minute ?', o: ['La fréquence cardiaque redescend : c’est la récupération', 'La fréquence cardiaque continue de monter', 'La fréquence cardiaque tombe à zéro'], ex: 'Quand l’effort s’arrête, le cœur ralentit progressivement.' }
        ] },
        { t: 'order', q: 'Remets dans l’ordre ce qui se passe pendant un effort.',
          items: ['Les muscles travaillent davantage', 'Ils ont besoin de plus de dioxygène et de nutriments', 'Le cœur bat plus vite et la respiration s’accélère', 'Plus de sang riche en dioxygène arrive aux muscles'],
          ex: 'Les besoins des muscles augmentent d’abord ; le cœur et la respiration s’adaptent pour y répondre.' },
        { t: 'vf', q: 'Vrai ou faux ?', items: [
          ['Pendant l’effort, la fréquence cardiaque augmente.', true, 'Le cœur bat plus vite pour envoyer plus de sang aux muscles.'],
          ['Pendant l’effort, les muscles consomment moins de dioxygène.', false, 'Ils en consomment beaucoup plus.'],
          ['Pendant l’effort, la respiration s’accélère.', true, 'Plus de dioxygène entre dans le sang au niveau des poumons.'],
          ['La fréquence cardiaque peut augmenter sans limite.', false, 'Elle ne peut pas dépasser un maximum.'],
          ['Après l’effort, la fréquence cardiaque redescend peu à peu.', true, 'C’est la récupération.']
        ] },
        { t: 'qcm', q: 'On estime la fréquence cardiaque maximale par le calcul 220 − âge. Quelle est celle d’un élève de 14 ans ?',
          o: ['206 battements par minute', '234 battements par minute', '180 battements par minute', '220 battements par minute'],
          ex: '220 − 14 = 206 battements par minute.' },
        { t: 'qcm', q: 'Qui a la fréquence cardiaque maximale la plus basse ?',
          o: ['Une grand-mère de 70 ans', 'Un élève de 13 ans', 'Une professeure de 35 ans'],
          ex: 'La fréquence maximale baisse avec l’âge : 220 − 70 = 150 battements par minute.' },
        { t: 'qcm', q: 'Pourquoi le cœur accélère-t-il pendant un effort ?',
          o: ['Pour apporter plus vite plus de dioxygène et de nutriments aux muscles', 'Pour refroidir les muscles', 'Parce que le sang devient plus épais', 'Pour fabriquer des nutriments'],
          ex: 'Plus le cœur bat vite, plus le sang circule vite : les muscles reçoivent davantage de dioxygène et de nutriments.' }
      ]
    },
    /* ------------------------------------------------------------------ 6 */
    {
      id: 'plante', act: 6, name: 'Plante', theme: 'Les deux sèves', color: '#2A873D',
      essentiel: {
        points: [
          'Les poils absorbants des racines prélèvent dans le sol l’eau et les sels minéraux : ils forment la sève brute.',
          'La sève brute monte des racines jusqu’aux feuilles dans des vaisseaux conducteurs situés dans le bois. L’expérience du poireau le montre : le colorant ajouté à l’eau se retrouve dans ces vaisseaux.',
          'Dans les feuilles, grâce à la lumière, la plante fabrique des sucres à partir d’eau et de dioxyde de carbone.',
          'Dissous dans l’eau, les sucres forment la sève élaborée. Elle circule dans d’autres vaisseaux, situés dans l’écorce, et va vers tous les organes : fleurs, fruits, tige, racines.',
          'Si l’on retire un anneau d’écorce (annélation), un bourrelet riche en sucres se forme au-dessus : la sève élaborée descend par l’écorce. Les racines n’en reçoivent plus et l’arbre finit par mourir.'
        ],
        fig: { img: 'plante-bilan.webp', alt: 'Un tournesol : la sève brute monte des racines aux feuilles, la sève élaborée part des feuilles vers les autres organes, avec un zoom sur la tige et un zoom sur une racine.', cap: 'Les deux sèves dans la plante.' },
        extra: ['poireau', 'annelation'],
        mots: ['Vaisseaux conducteurs', 'Sève brute', 'Sève élaborée', 'Annélation']
      },
      exos: [
        { t: 'sort', q: 'Sève brute ou sève élaborée ?', bins: ['Sève brute', 'Sève élaborée'],
          items: [['Eau + sels minéraux', 0], ['Eau + sucres', 1], ['Monte des racines vers les feuilles', 0], ['Part des feuilles vers tous les organes', 1], ['Circule dans le bois', 0], ['Circule dans l’écorce', 1]] },
        { t: 'qcm', q: 'Un poireau a trempé 24 heures dans de l’eau colorée. On le coupe en travers. Qu’observe-t-on ?',
          o: ['De petits points colorés, jusque dans les feuilles', 'Le poireau est coloré en entier, de façon uniforme', 'Aucune trace de colorant', 'Du colorant seulement dans la base'],
          ex: 'Le colorant suit l’eau : il monte dans des vaisseaux, qui apparaissent comme des points sur une coupe en travers.' },
        { t: 'qcm', q: 'Coupée dans la longueur, une feuille du poireau montre de fines lignes colorées. Les points colorés de la coupe en travers sont donc…',
          o: ['des tubes : les vaisseaux conducteurs', 'des cellules isolées', 'des gouttes de colorant', 'des trous dans la feuille'],
          ex: 'Des points en travers et des lignes en long : ce sont des tubes, les vaisseaux conducteurs.' },
        { t: 'qcm', q: 'Un litre de sève contient environ 150 g de sucres. De quelle sève s’agit-il ?',
          o: ['La sève élaborée', 'La sève brute'],
          ex: 'La sève brute ne contient presque pas de sucres ; la sève élaborée transporte ceux fabriqués par les feuilles.' },
        { t: 'qcm', q: 'Après une annélation, un bourrelet riche en sucres se forme juste au-dessus de l’anneau. Qu’en déduit-on ?',
          o: ['La sève élaborée descend, et elle passe par l’écorce', 'La sève brute monte par l’écorce', 'La sève élaborée monte par le bois', 'L’arbre fabrique trop de bois'],
          ex: 'Les sucres s’accumulent au-dessus de l’anneau : ils descendaient par l’écorce, qui a été retirée.' },
        { t: 'qcm', q: 'Pourquoi l’arbre annelé finit-il par mourir ?',
          o: ['Ses racines ne reçoivent plus de sucres', 'Ses feuilles ne reçoivent plus d’eau', 'Il perd toute sa sève brute', 'Le bourrelet l’empoisonne'],
          ex: 'La sève brute monte toujours par le bois, mais les racines, privées de sucres, finissent par mourir.' },
        { t: 'fill', q: 'Complète le bilan.',
          text: 'Les poils absorbants des [[racines]] prélèvent l’eau et les sels minéraux : c’est la sève [[brute]]. Elle monte jusqu’aux feuilles dans les vaisseaux du [[bois]]. Dans les feuilles, grâce à la [[lumière]], la plante fabrique des [[sucres]]. Ils forment la sève [[élaborée]], qui circule dans l’[[écorce]] vers tous les organes.',
          extra: ['sang', 'poumons'] }
      ]
    }
  ],

  /* ---------------------------------------------------------------- les mots du chapitre */
  mots: [
    ['Lieu d’échanges', 'Endroit où des substances passent entre le milieu et l’être vivant.'],
    ['Alvéole pulmonaire', 'Petit sac des poumons où le dioxygène passe dans le sang.'],
    ['Villosité', 'Repli de l’intestin grêle où les nutriments passent dans le sang.'],
    ['Nutriments', 'Petites molécules issues de la digestion, utilisées par les cellules.'],
    ['Cavité', 'Espace creux à l’intérieur d’un organe.'],
    ['Cloison', 'Paroi qui sépare le cœur droit du cœur gauche.'],
    ['Oreillette', 'Cavité du cœur qui reçoit le sang des veines.'],
    ['Ventricule', 'Cavité du cœur qui chasse le sang dans une artère.'],
    ['Artère', 'Vaisseau qui part du cœur.'],
    ['Veine', 'Vaisseau qui revient au cœur.'],
    ['Capillaire', 'Vaisseau très fin, au contact des cellules.'],
    ['Aorte', 'Artère qui part du ventricule gauche, vers tous les organes.'],
    ['Double circulation', 'Le sang passe deux fois par le cœur à chaque tour.'],
    ['Fréquence cardiaque', 'Nombre de battements du cœur par minute.'],
    ['Hypothèse', 'Explication possible d’un problème, qu’il faut vérifier.'],
    ['Vaisseaux conducteurs', 'Tubes très fins qui transportent la sève dans la plante.'],
    ['Sève brute', 'Eau et sels minéraux, qui montent des racines vers les feuilles.'],
    ['Sève élaborée', 'Eau et sucres, qui vont des feuilles vers tous les organes.'],
    ['Annélation', 'On retire un anneau d’écorce tout autour d’un tronc.']
  ],

  /* ---------------------------------------------------------------- données du graphique */
  charts: {
    fc: { title: 'Fréquence cardiaque de Léa', unit: 'battements par minute', xlabel: 'temps (minutes)',
          values: [72, 71, 73, 72, 96, 130, 150, 158, 163, 165, 165, 130, 104, 92, 85, 80],
          effort: [4, 10] }
  }
};
