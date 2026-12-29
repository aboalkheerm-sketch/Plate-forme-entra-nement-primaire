/* Atelier d’écriture : sujets et consignes. La correction est faite par l’IA (capacité sample) dans app.js. */
(()=>{
const A=[
 {n:1,s:'Décris ton animal préféré.',c:'Écris 3 phrases au présent. Dis comment il est et ce qu’il mange.',min:3},
 {n:1,s:'Raconte ta récréation d’aujourd’hui.',c:'Écris 3 phrases. Commence chaque phrase par une majuscule et termine par un point.',min:3},
 {n:1,s:'Ton plat préféré.',c:'Écris 3 phrases au présent pour expliquer pourquoi tu l’aimes.',min:3},
 {n:1,s:'Présente ton joueur de foot idéal (invente-le !).',c:'Écris 3 phrases au présent : son nom, son poste, ce qu’il sait faire.',min:3},
 {n:1,s:'Ta saison préférée.',c:'Écris 3 phrases avec au moins deux adjectifs.',min:3},
 {n:2,s:'Ce que tu feras pendant les prochaines vacances.',c:'Écris 4 phrases au futur.',min:4,temps:'futur'},
 {n:2,s:'Quand tes grands-parents étaient petits…',c:'Écris 4 phrases à l’imparfait pour imaginer leur vie d’enfant.',min:4,temps:'imparfait'},
 {n:2,s:'Le match de ton équipe.',c:'Raconte en 4 phrases au passé composé ce qui s’est passé.',min:4,temps:'passé composé'},
 {n:2,s:'Décris ta chambre.',c:'Écris 4 phrases. Utilise au moins trois mots qui disent où : sur, sous, à côté de, devant…',min:4},
 {n:2,s:'Une recette inventée.',c:'Écris 4 phrases à l’impératif pour donner les étapes (Prends…, Mélange…).',min:4,temps:'impératif'},
 {n:2,s:'Ton meilleur souvenir.',c:'Écris 4 phrases au passé composé. Dis où et quand c’était.',min:4,temps:'passé composé'},
 {n:3,s:'Le jour où ton ballon est devenu magique.',c:'Raconte en 5 phrases. Utilise des mots de liaison : d’abord, ensuite, soudain, enfin.',min:5},
 {n:3,s:'Écris une lettre à un joueur que tu admires (invente-le).',c:'5 phrases. Commence par « Cher… », pose-lui au moins une question, termine par une formule de politesse.',min:5},
 {n:3,s:'Dans 20 ans, ta vie.',c:'Écris 5 phrases au futur avec au moins deux verbes irréguliers (être, avoir, aller, faire, venir, pouvoir…).',min:5,temps:'futur'},
 {n:3,s:'Un pays imaginaire.',c:'Décris-le en 5 phrases au présent : ses paysages, ses habitants, ses règles.',min:5},
 {n:3,s:'Autrefois, au temps des châteaux forts…',c:'Écris 5 phrases à l’imparfait sur la vie d’un enfant au Moyen Âge.',min:5,temps:'imparfait'},
 {n:3,s:'Explique une règle de ton sport préféré.',c:'Écris 5 phrases claires pour quelqu’un qui ne connaît pas ce sport.',min:5},
 {n:4,s:'Raconte une aventure dans un stade la nuit.',c:'Écris 6 phrases : passé composé et imparfait, au moins un dialogue avec des guillemets.',min:6},
 {n:4,s:'Faut-il des écrans pour les enfants ?',c:'Écris 6 phrases : donne ton avis, deux raisons et un exemple. Utilise « car », « mais », « donc ».',min:6},
 {n:4,s:'Imagine la suite : « Quand Malik ouvrit le vieux coffre, une lumière bleue envahit la pièce… »',c:'Écris 6 phrases au passé. Utilise au moins trois adjectifs et deux compléments de lieu ou de temps.',min:6},
 {n:4,s:'Décris un personnage historique que tu as étudié (Vercingétorix, Charlemagne, Louis XIV…).',c:'Écris 6 phrases : qui il était, quand il a vécu, ce qu’il a fait.',min:6},
 {n:4,s:'Ton portrait de champion.',c:'Écris 6 phrases à la 1re personne avec au moins deux phrases au futur et une phrase négative.',min:6},
];
CE2.ATELIER=A;
CE2.theme({id:'FR-ATL',mat:'FR',dom:'Écriture',titre:'Atelier d’écriture',comps:['FR.ECR.TEXTE','FR.ECR.REINVEST','FR.ECR.RELIRE','FR.ECR.DESTINATAIRE'],noSeries:1,
 cours:`<p>Écrire, c’est comme un match : on se prépare, on joue, puis on regarde ce qu’on peut améliorer.</p>
<h4>Avant d’écrire</h4><p>Relis bien la consigne : combien de phrases ? à quel temps ? Pense à tes idées dans ta tête.</p>
<h4>En écrivant</h4><p>Une phrase commence par une <b>majuscule</b> et se termine par un <b>point</b>. Chaque phrase a un <b>verbe</b> conjugué et un <b>sujet</b>. Utilise des mots de liaison : <i>d’abord, ensuite, puis, soudain, enfin</i>.</p>
<h4>Après : je me relis</h4><div class="tip">✔ Majuscules et points · ✔ Accord du verbe avec le sujet · ✔ Accords dans le groupe nominal (les grand<b>s</b> joueur<b>s</b>) · ✔ Les bons homophones (a/à, et/est, son/sont, on/ont) · ✔ Le temps demandé</div>
<p>Le correcteur ne te donne pas la réponse tout de suite : il te montre où chercher. À toi de corriger !</p>`});
})();
