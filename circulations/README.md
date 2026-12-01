# Circulations 4e : le site du chapitre 2

Site de révision pour les élèves de 4e : « Les circulations au sein des êtres vivants ».

Pour chacune des six activités, le site propose :
- la fiche, à lire sur l'écran ou à télécharger en PDF ;
- la correction ;
- un quiz qui corrige chaque réponse tout de suite ;
- des tips (pièges à éviter, choses à retenir, méthodes).

Pour tout le chapitre, il y a aussi :
- la feuille de route ;
- le schéma bilan, à compléter, et sa version complétée ;
- un grand quiz de 15 questions tirées au hasard.

Le site n'a ni compte, ni cookie, ni publicité. Les records des quiz restent dans le navigateur de l'élève.

---

## Où est le site

Il est en ligne à l'adresse **https://rroffi.github.io/4ech2/circulations/**.

Il est rangé dans le dossier `circulations` du dépôt `4ech2`, à côté de Ligne vitale, qui reste à l'adresse https://rroffi.github.io/4ech2/. Dans la suite, les chemins comme `assets/js/data.js` se trouvent donc dans `circulations/` sur GitHub.

## Le remettre en ligne ailleurs (si besoin)

1. Connecte-toi sur github.com et clique sur **New repository**. Donne-lui un nom court, par exemple `circulations-4e`, et choisis **Public**.
2. Sur la page du dépôt, clique sur **uploading an existing file**.
3. Fais glisser **le contenu** du dossier `circulations-4e` : le fichier `index.html`, le fichier `README.md` et les dossiers `assets` et `docs`. Ne glisse pas le dossier lui-même.
4. Clique sur **Commit changes**.
5. Va dans **Settings**, puis **Pages**. Sous « Branch », choisis `main` et `/ (root)`, puis clique sur **Save**.
6. Attends une ou deux minutes et recharge la page. L'adresse du site s'affiche en haut, par exemple `https://ton-pseudo.github.io/circulations-4e/`.

Tu peux transformer cette adresse en QR-code et la coller sur la feuille de route.

---

## Masquer ou publier une correction

Toutes les corrections sont visibles au départ. Pour en masquer une jusqu'à la séance :

1. Sur GitHub, ouvre `assets/js/data.js` et clique sur le crayon (**Edit**).
2. En haut du fichier, sur la ligne `CORRECTIONS_VISIBLES`, remplace `true` par `false` pour l'activité voulue. Exemple pour masquer la correction de l'activité 3 :
   ```js
   CORRECTIONS_VISIBLES: { act1: true, act2: true, act3: false, act4: true, act5: true, act6: true, chapitre: true },
   ```
   `chapitre` correspond au schéma bilan complété.
3. Clique sur **Commit changes**. Le site est à jour au bout d'une minute environ.

Les élèves voient alors « La correction arrive bientôt » à la place de la correction.

**Attention :** masquer une correction retire seulement le bouton et l'affichage. Le fichier PDF reste en ligne : un élève qui connaît son adresse peut encore l'ouvrir. Pour qu'une correction soit vraiment inaccessible, supprime aussi ses fichiers du dépôt (`corrige.pdf` et les images `corrige-…webp` de l'activité), puis remets-les le jour voulu.

---

## Autres réglages dans `assets/js/data.js`

- **Lien vers Ligne vitale :** colle l'adresse du site dans `LIEN_REVISIONS: ''`, entre les apostrophes. Un lien « Réviser aussi sur Ligne vitale » apparaît alors en bas de chaque page.
- **Modifier ou ajouter des questions de quiz :** le format des quatre types de questions est expliqué en haut du fichier : QCM, vrai/faux, remettre dans l'ordre, texte à trous. Pour un QCM, la bonne réponse est toujours écrite en premier, car le site mélange les réponses à chaque partie.
- **Modifier les tips :** chaque tip a un type (`piege`, `memo`, `methode` ou `interro`), un titre et un texte.

Si tu changes une fiche, il faut aussi remplacer les images de ses pages (`fiche-1.webp`, `fiche-2.webp`…) et, si le nombre de pages change, la valeur `pages` dans `data.js`. Le plus simple est de me renvoyer le nouveau PDF : je te rends le dossier mis à jour.

---

## Ce que contient le dossier

```
index.html              la page du site
assets/css/style.css    la mise en forme
assets/js/data.js       le contenu : corrections visibles, quiz, tips, liste des documents
assets/js/app.js        le fonctionnement : pages, visionneuse, quiz
assets/img/             les schémas utilisés dans les quiz
assets/fonts/           les polices (Overpass et Atkinson Hyperlegible)
docs/act1 … docs/act6   pour chaque activité : la fiche et la correction en PDF, plus une image par page
docs/chapitre/          la feuille de route et le schéma bilan
```

Les interrogations et leurs corrigés ne sont pas sur le site.

## Polices

Overpass et Atkinson Hyperlegible sont distribuées sous la licence SIL Open Font License 1.1 (voir `assets/fonts/LICENCES.txt`). Elles sont incluses dans le dossier : le site ne contacte aucun service extérieur.
