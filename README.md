# 🥗 Menu de la semaine — version test 2

App iPhone (page web installable, plein écran) hébergée sur GitHub Pages, qui **lit et écrit directement
dans le fichier Excel « Menu » de ton OneDrive**. Interface et ergonomie reprises du modèle « Budget » (sans le bouton + central de la barre du bas),
avec la charte verte et le logo de l'app Menu. Pas de verrouillage par code.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | L'app entière (style, écrans, logique, lecture/écriture de l'Excel) |
| `config.js` | Ton identifiant Microsoft (« ID d'application (client) » d'Azure) et le nom du fichier Excel |
| `manifest.webmanifest` | Nom, icône, plein écran, couleurs |
| `sw.js` | Copie de l'app sur le téléphone pour l'ouverture sans réseau |
| `icon.png` | Le logo, 512 × 512 px |
| `data/initial.json` | Copie de secours des recettes, utilisée tant que OneDrive n'est pas relié |

Bibliothèque externe : JSZip 3.10.1 (cdnjs), pour ouvrir le fichier Excel. Rien d'autre.

## Publier sur GitHub

1. Dans le dépôt **Menu** : « Add file › Upload files », dépose `index.html`, `config.js`, `manifest.webmanifest`,
   `sw.js`, `icon.png`, `README.md`, puis `initial.json` dans le dossier `data`. « Commit changes ».
2. Les anciens fichiers `app.js`, `styles.css`, `onedrive.js` et `icon-180.png` ne servent plus : tu peux les supprimer.
3. Attends 1 à 2 minutes, ferme complètement l'app et rouvre-la.
4. Ne redépose jamais un `config.js` vide par-dessus le tien.
5. Si `sw.js` change un jour, augmente son numéro (`menu-v1` → `menu-v2`).

## Installer sur l'iPhone

Safari → `https://loulouteker.github.io/Menu/` → Partager → « Sur l'écran d'accueil ».
Pour un nouveau logo : supprime l'icône de l'écran d'accueil et rajoute-la depuis Safari.

## Connexion à l'Excel

- Azure : application inscrite pour les **comptes personnels**, plateforme **Application monopage (SPA)**,
  adresse de retour `https://loulouteker.github.io/Menu/`.
- L'app demande l'autorisation **Files.ReadWrite** (+ offline_access) : Microsoft la propose à la première connexion.
- Le fichier est cherché à la racine de OneDrive sous le nom `Menu.xlsx` (réglable dans `config.js`) ;
  s'il n'y est pas, l'app le cherche par son nom.

## Ce que l'app lit et écrit

- **Lit** : les recettes (« Fiches recettes »), les listes (« Paramètres ») et le planning des onglets « SEMAINE 1 » à « SEMAINE 4 ».
  Elle retrouve seule les bonnes cases d'après les titres et les listes déroulantes du fichier.
- **Écrit** : seulement les cases du planning (noms de plats) et celles des fiches recettes modifiées.
  Formules, listes déroulantes et mise en forme restent intactes ; Excel recalcule tout à l'ouverture
  (dont sa propre liste de courses).
- **Quand** : à l'ouverture, au retour dans l'app après plus d'une minute, et quand on tire l'écran vers le bas.
- **Conflits** : si le fichier a changé entre-temps, l'app recommence jusqu'à 3 fois au lieu d'écraser.
  Fichier ouvert dans Excel → message « Fermez-le sur l'ordinateur ».
- **Hors ligne** : les ajouts sont gardés avec l'étiquette orange « en attente » et partent dès que le réseau revient.
- **Restent sur le téléphone** : les notes du jour, les cases cochées et les ajouts de la liste de courses, les portions choisies.
- **Limites du fichier** : 2 plats au petit-déjeuner, au déjeuner et au goûter, 4 au dîner (comme les cases de l'Excel).
  Les 100 fiches de l'Excel sont toutes utilisées : une nouvelle recette créée dans l'app reste « sur ce téléphone »
  jusqu'à ce qu'une fiche se libère (par exemple après une suppression).
