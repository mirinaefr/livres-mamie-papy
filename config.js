// =====================================================================
// CONFIGURATION DE livres-mamie-papy.com : c'est le seul fichier à modifier.
// Il sert à toutes les pages du site.
// - tagAmazon : l'identifiant de suivi Partenaires Amazon créé pour CE site
//   (il finit par -21). Créé le 3 décembre 2026 dans Partenaires Amazon.
// - Pour chaque livre :
//     asin  : l'identifiant Amazon du livre (sert à fabriquer le lien) ;
//     lien  : facultatif, un lien complet (par exemple un lien court
//             SiteStripe) ; s'il est rempli, il remplace le lien fabriqué ;
//     image : facultatif, chemin d'une couverture depuis la racine du site,
//             par exemple "/img/mamie.jpg". Uniquement une couverture dont
//             l'éditeur ou l'auteur t'a donné l'autorisation, ou une image
//             fournie par l'API d'Amazon Partenaires. Jamais une image copiée
//             depuis Amazon ou un autre site.
// - Si asin et lien sont vides, le bouton du livre disparaît.
// =====================================================================
const CONFIG = {
  tagAmazon: "livresmamiepapy-21",
  domaineAmazon: "https://www.amazon.fr",
  contact: "contact@livres-mamie-papy.com",
  textes: {
    bouton: "Voir sur Amazon",
    mentionCourte: "Lien affilié"
  },
  livres: {

    // Page : Livres à remplir
    "mamie-koprivova": { asin: "8090724000", lien: "", image: "" },  // Mamie, parle-nous de toi
    "mamie-collin": { asin: "B0C5PNKQ6X", lien: "", image: "" },  // Mamie raconte ton Histoire
    "mamie-generations": { asin: "B08JL6M43V", lien: "", image: "" },  // Mamie raconte ton histoire : 130 questions
    "mamie-lafont": { asin: "B0G4GB7HWR", lien: "", image: "" },  // Mamie, raconte nous ton histoire
    "mamie-memoria": { asin: "B0GP15Z1T6", lien: "", image: "" },  // Mamie, raconte-nous ton histoire
    "mamie-jolly": { asin: "B0CV5VND86", lien: "", image: "" },  // Mamie raconte-moi ton histoire : le grand livre de mémoire familiale
    "papy-koprivova": { asin: "8090724019", lien: "", image: "" },  // Papy, parle-nous de toi
    "papy-collin": { asin: "B0C5PJG4Z5", lien: "", image: "" },  // Papy raconte ton histoire
    "papy-generations": { asin: "B08HGPYYLR", lien: "", image: "" },  // Papy raconte ton histoire : carnet à compléter
    "papy-lafont": { asin: "B0FQ5HKSWN", lien: "", image: "" },  // Papy raconte nous ton histoire
    "papy-histoire": { asin: "B0DJMJDFR5", lien: "", image: "" },  // L'Histoire de Papy : ses souvenirs, son héritage
    "famille-bunel": { asin: "2350773000", lien: "", image: "" },  // Papy ! Mamie ! Raconte-moi tes souvenirs

    // Page : Jeux en gros caractères
    "mm-ratel": { asin: "B0G4BSPVX7", lien: "", image: "" },  // Mots Mêlés Géants : 10 000 mots en grandes grilles
    "mm-a4-100": { asin: "B08K3WF249", lien: "", image: "" },  // Mots mêlés adultes gros caractères : 100 grilles
    "mm-ludis": { asin: "B0H6X9FLLV", lien: "", image: "" },  // Mots Mêlés Gros Caractères Seniors : 100 grilles
    "mm-ma-mamie": { asin: "B0BJH4QQ9Z", lien: "", image: "" },  // Les Mots Mêlés de ma Mamie
    "mm-special-mamie": { asin: "B0BC9F8Y9R", lien: "", image: "" },  // Mots Mêlés Spécial Mamie : 60 grilles
    "mm-pour-mamie-bm": { asin: "B09RMBJJC3", lien: "", image: "" },  // Mots Mêlés pour Mamie
    "sudoku-tres-facile": { asin: "B0CTC75GTY", lien: "", image: "" },  // Sudoku très facile adulte et senior
    "sudoku-kezaco": { asin: "B08JF5DHWZ", lien: "", image: "" },  // Sudoku adulte senior : 100 grilles faciles
    "sudoku-musso": { asin: "1097887723", lien: "", image: "" },  // 200 grilles de sudoku facile pour les seniors
    "sudoku-puzzgame": { asin: "B0BYRNBSJ9", lien: "", image: "" },  // Sudoku grand format séniors et adultes : 200 grilles
    "mf-plume-case": { asin: "B0HM5H5RL5", lien: "", image: "" },  // Mots fléchés gros caractères : 100 grilles faciles, volume 1
    "mf-amls": { asin: "B0HMFS2RP9", lien: "", image: "" },  // Mots fléchés gros caractères pour seniors : 86 grilles force 3

    // Page : Jeux de mémoire
    "mem-70": { asin: "B0C1J6PXPH", lien: "", image: "" },  // 70 exercices mémoire pour senior, vol. 1
    "mem-100": { asin: "B0BW3BDL5N", lien: "", image: "" },  // 100 exercices et jeux de mémoire pour seniors, vol. 1
    "mem-ludika": { asin: "B0FNR4QH6J", lien: "", image: "" },  // Jeux et exercices pour entraîner sa mémoire : seniors actifs
    "mem-500": { asin: "B0F3NMBJR2", lien: "", image: "" },  // Exercices et jeux de mémoire pour seniors : 500 défis
  }
};
