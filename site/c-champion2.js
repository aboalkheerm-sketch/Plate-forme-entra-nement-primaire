/* Niveau 5 « Champion », suite : français, questionner le monde, enseignement moral et civique, histoire, géographie, sciences. */
(()=>{
const {R,champion,banque,CONJ}=CE2;
const {V,forms,subj,SUBP,SUBN,MARK,TAU}=CONJ;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* ===================== CONJUGAISON : récrire toute la phrase ===================== */
/* compléments sans « un / une / des » : la phrase négative ne change pas de déterminant */
const PH=[['prendre','le bus'],['aller','à la piscine'],['voir','la mer'],['faire','la cuisine'],['dire','la vérité'],['venir','en bus'],['être','à l’école','etre'],['avoir','le ballon','avoir'],['vouloir','le ballon rouge'],['chanter','la chanson'],['regarder','le match'],['préparer','le repas'],['jouer','au ballon'],['porter','le sac'],['laver','la voiture'],['trouver','la solution']];
const NOTE={pres:'présent',fut:'futur',imp:'imparfait',pc:'passé composé'};
const sansVirgule=a=>[...new Set(a.flatMap(x=>[x,x.replace(',','')]))];
const VOY=/^[aeiouyéèêh]/i;
function recrire(t,verbes){return ()=>{
  const pool=PH.filter(p=>verbes.includes(p[2]||p[0]));const [inf,c,k]=R.pick(pool);const v=k||inf;
  const s=R.pick(SUBP.filter(x=>!['il','elle','ils','elles'].includes(x.t)||R.chance(.5)));const s0=R.pick(SUBN.filter(x=>x.p!==s.p));
  const t0=R.pick(['pres','fut','imp','pc'].filter(x=>x!==t));const m0=R.pick(MARK[t0]),m1=MARK[t][0];
  const de=`${m0} ${s0.t} ${forms(v,t0,s0)[0]} ${c}.`;const fs=forms(v,t,s);
  const neg=R.chance(.45);
  const bonnes=fs.map(f=>{if(!neg)return `${m1} ${subj(s,f)}${f} ${c}.`;const [a,...r]=f.split(' ');return `${m1} ${s.t} ${VOY.test(a)?'n’':'ne '}${a} pas ${r.length?r.join(' ')+' ':''}${c}.`});
  return {t:'in',long:1,q:`Récris toute la phrase ${TAU[t]} avec « ${s.t} »${neg?', à la forme négative (ne … pas)':''}.\nCommence par « ${m1} »\n« ${de} »`,a:sansVirgule(bonnes),sol:bonnes[0],h:`Trouve l’infinitif du verbe, change le temps (${NOTE[t]}), puis accorde avec « ${s.t} ».${neg&&t==='pc'?' Au passé composé, « ne … pas » entoure l’auxiliaire.':''}`,x:`Le verbe est ${inf}. Phrase attendue : ${bonnes[0]}`,key:`c5-${t}-${v}-${s.p}${neg?'n':''}`};
}}
const TOUS=PH.map(p=>p[2]||p[0]),G1=['chanter','regarder','préparer','jouer','porter','laver','trouver'],IR=['prendre','aller','voir','faire','dire','venir','vouloir'];
champion('FR-PRES-EA',[recrire('pres',['etre','avoir'])]);
champion('FR-PRES-ER',[recrire('pres',G1)]);
champion('FR-PRES-IRR',[recrire('pres',IR)]);
champion('FR-FUT',[recrire('fut',TOUS)]);
champion('FR-IMP',[recrire('imp',TOUS)]);
champion('FR-PC',[recrire('pc',TOUS)]);
champion('CM1-CONJ',banque('CM1-CONJ','Trouve l’infinitif, puis le temps, puis la terminaison qui va avec le sujet.',[
 ['Écris le verbe à l’imparfait :\nEn hiver, nous (manger) ___ de la soupe.','mangions','Devant -ions, on ne met pas de e après le g : nous mangions, mais je mangeais.'],
 ['Écris le verbe à l’imparfait :\nLe vent (effacer) ___ nos traces.','effaçait','Le c prend une cédille devant a pour garder le son [s].'],
 ['Écris le verbe au présent :\nNous (lancer) ___ le ballon.','lançons','Cédille devant o : nous lançons.'],
 ['Écris le verbe au présent :\nElle (nettoyer) ___ la table.','nettoie','Les verbes en -oyer changent le y en i devant un e muet.'],
 ['Écris le verbe au présent :\nTu (jeter) ___ les papiers à la poubelle.','jettes','On double le t : je jette, tu jettes, mais nous jetons.'],
 ['Écris le verbe au présent :\nIls (appeler) ___ leur chien.','appellent','On double le l devant un e muet : ils appellent, mais nous appelons.'],
 ['Écris le verbe au futur :\nDemain, vous (pouvoir) ___ sortir plus tôt.','pourrez','Au futur, pouvoir prend deux r : vous pourrez.'],
 ['Écris le verbe au futur :\nLa semaine prochaine, j’(envoyer) ___ une carte.','enverrai','Envoyer change de radical au futur : j’enverrai.'],
 ['Écris le verbe au présent :\nNous (finir) ___ nos devoirs.','finissons','Les verbes du 2e groupe font -issons avec « nous ».'],
 ['Écris le verbe à l’imparfait :\nVous (finir) ___ toujours les premiers.','finissiez','Radical finiss- et terminaison -iez.'],
 ['Écris le verbe au passé composé :\nHier, elles (partir) ___ à huit heures.','sont parties','Avec être, le participe s’accorde avec « elles » : féminin pluriel.'],
 ['Quelle phrase est au futur ?',['Nous courrons demain.','Nous courons vite.','Nous courions hier.'],'« courrons » avec deux r : futur. « courons » : présent.'],
 ['Écris le verbe au présent :\nVous (dire) ___ toujours la vérité.','dites','Attention : vous dites (et non « disez »).'],
 ['Écris le verbe à l’imparfait :\nQuand j’étais petit, nous (rire) ___ beaucoup.','riions','Radical ri- et terminaison -ions : deux i qui se suivent.']]));

/* ===================== ORTHOGRAPHE ET GRAMMAIRE ===================== */
champion('FR-HOMO',banque('FR-HOMO','Remplace chaque mot à trous : avait ? était ? mon ? avaient ? Si la phrase a du sens, tu as trouvé.',[
 ['Complète, dans l’ordre :\nTom ___ prêté ___ vélo ___ Léa.',['a / son / à','à / son / a','a / sont / à','a / son / a'],'Tom avait prêté, son vélo à lui, à Léa.'],
 ['Complète, dans l’ordre :\nLes joueurs ___ contents ___ ils chantent.',['sont / et','son / et','sont / est','son / est'],'Les joueurs étaient contents ; « et » relie les deux parties.'],
 ['Complète, dans l’ordre :\n___ dit que les voisins ___ un nouveau chien.',['On / ont','Ont / on','On / on','Ont / ont'],'« On » = il. « ont » = avaient.'],
 ['Complète, dans l’ordre :\nSamir ___ malade ___ il ___ de la fièvre.',['est / et / a','et / est / a','est / et / à','est / est / a'],'était malade, et puis, avait de la fièvre.'],
 ['Complète, dans l’ordre :\nLes clés ___ dans ___ sac ___ dos.',['sont / son / à','son / sont / à','sont / son / a','sont / sont / à'],'étaient dans mon sac ; « à dos » : on ne peut pas dire « avait dos ».'],
 ['Complète, dans l’ordre :\n___ va ___ la piscine, mais les grands ___ cours.',['On / à / ont','Ont / à / on','On / a / ont','On / à / on'],'« On » = il ; à la piscine ; les grands avaient cours.'],
 ['Quelle phrase est bien écrite ?',['Son frère et sa sœur sont à la mer.','Sont frère et sa sœur sont à la mer.','Son frère est sa sœur sont à la mer.','Son frère et sa sœur son à la mer.'],'mon frère, et puis sa sœur, étaient à la mer.'],
 ['Quelle phrase est bien écrite ?',['Il a mis son manteau et on est partis.','Il à mis son manteau et on est partis.','Il a mis sont manteau et on est partis.','Il a mis son manteau est ont est partis.'],'avait mis, mon manteau, et puis il est parti.'],
 ['Combien y a-t-il d’erreurs dans cette phrase ?\n« Mes amis on un chat et il à faim. »','2','« ont un chat » (avaient) et « il a faim » (avait).'],
 ['Combien y a-t-il d’erreurs dans cette phrase ?\n« Elle est allée a la plage avec sont chien et sa balle. »','2','« à la plage » et « son chien » (mon chien).']]));
champion('FR-GN',banque('FR-GN','Trouve le nom principal. Tous les mots du groupe s’accordent avec lui.',[
 ['Écris au pluriel :\nun vieux cheval blanc','de vieux chevaux blancs|des vieux chevaux blancs','cheval → chevaux ; vieux ne change pas ; blanc → blancs.'],
 ['Écris au pluriel :\nun petit oiseau bleu','de petits oiseaux bleus|des petits oiseaux bleus','oiseau → oiseaux, mais bleu → bleus.'],
 ['Écris au pluriel :\nle journal régional','les journaux régionaux','Les mots en -al font leur pluriel en -aux.'],
 ['Écris au singulier :\nles beaux gâteaux','le beau gâteau','On enlève les x.'],
 ['Écris au singulier :\nles beaux arbres','le bel arbre','Devant une voyelle, beau devient « bel ».'],
 ['Écris au singulier :\nles nouveaux élèves (masculin)','le nouvel élève','Devant une voyelle, nouveau devient « nouvel ».'],
 ['Écris au féminin :\nun acteur célèbre et généreux','une actrice célèbre et généreuse','acteur → actrice ; généreux → généreuse.'],
 ['Écris au féminin pluriel :\nun voisin gentil et discret','des voisines gentilles et discrètes','gentil → gentille, discret → discrète, puis -s partout.'],
 ['Écris au pluriel :\nmon genou douloureux','mes genoux douloureux','genou prend un x ; douloureux ne change pas.'],
 ['Accorde l’adjectif « frais » :\nune boisson ___','fraîche|fraiche','frais → fraîche (on peut aussi écrire « fraiche »).'],
 ['Accorde l’adjectif « épais » :\ndes tranches ___','épaisses','Féminin : épaisse ; pluriel : épaisses.'],
 ['Accorde l’adjectif « blanc » :\nles murs de la maison sont ___','blancs','Ce sont les murs qui sont blancs, pas la maison.']]));
champion('FR-SUJV',banque('FR-SUJV','Pose la question « qui est-ce qui ? » devant le verbe. Attention aux mots placés entre le sujet et le verbe.',[
 ['Écris le verbe au présent :\nLe bruit des voitures (réveiller) ___ le bébé.','réveille','C’est le bruit qui réveille : singulier.'],
 ['Écris le verbe au présent :\nLes fenêtres de la classe (rester) ___ ouvertes.','restent','Ce sont les fenêtres : pluriel.'],
 ['Écris le verbe au présent :\nAu sommet de la tour (flotter) ___ deux drapeaux.','flottent','Le sujet est après le verbe : deux drapeaux.'],
 ['Écris le verbe au présent :\nMon frère et moi (partager) ___ la même chambre.','partageons','Mon frère et moi = nous.'],
 ['Écris le verbe au présent :\nToi et ta sœur (arriver) ___ toujours à l’heure.','arrivez','Toi et ta sœur = vous.'],
 ['Écris le verbe au présent :\nJe les (regarder) ___ jouer.','regarde','Le sujet est « je », pas « les ».'],
 ['Écris le verbe au présent :\nIl nous (montrer) ___ le chemin.','montre','Le sujet est « il », pas « nous ».'],
 ['Écris le verbe au présent :\nTout le monde (applaudir) ___ les joueurs.','applaudit','« Tout le monde » est au singulier.'],
 ['Quel est le sujet du verbe « brillent » ?\nDans le ciel noir brillent des milliers d’étoiles.',['des milliers d’étoiles','le ciel noir','Dans le ciel noir'],'Qu’est-ce qui brille ? Des milliers d’étoiles.'],
 ['Quel est le sujet du verbe « attend » ?\nDevant l’école, la mère de Yanis attend son fils.',['la mère de Yanis','Yanis','l’école'],'Qui est-ce qui attend ? La mère de Yanis.'],
 ['Écris le verbe au présent :\nLes élèves que la maîtresse interroge (répondre) ___ bien.','répondent','Ce sont les élèves qui répondent.'],
 ['Écris le verbe au présent :\nChacun des enfants (choisir) ___ un livre.','choisit','« Chacun » est au singulier.']]));
champion('FR-CLASSES',banque('FR-CLASSES','Un même mot peut changer de nature selon la phrase. Regarde ce qu’il y a devant et ce qu’il fait.',[
 ['« Le fermier ferme la porte. »\nQuelle est la nature du mot « ferme » ?',['un verbe','un nom','un adjectif'],'On peut dire « fermait » : c’est le verbe fermer.'],
 ['« La ferme est au bout du chemin. »\nQuelle est la nature du mot « ferme » ?',['un nom','un verbe','un adjectif'],'Il y a un déterminant devant : la ferme.'],
 ['« Je les vois de loin. »\nQuelle est la nature du mot « les » ?',['un pronom','un déterminant','un nom'],'« les » remplace des personnes ou des choses et se trouve devant un verbe.'],
 ['« Le rire de Léa est drôle. »\nQuelle est la nature du mot « rire » ?',['un nom','un verbe','un adjectif'],'Il y a un déterminant devant : le rire.'],
 ['« Ils parlent fort. »\nQuelle est la nature du mot « fort » ?',['un adverbe','un adjectif','un nom'],'Il précise le verbe et ne s’accorde pas : ils parlent fort (sans s).'],
 ['« Le petit dort encore. »\nQuelle est la nature du mot « petit » ?',['un nom','un adjectif','un verbe'],'Ici, « le petit » désigne un enfant : c’est un nom.'],
 ['« Je la porte sur mon dos. »\nQuelle est la nature du mot « porte » ?',['un verbe','un nom','un adjectif'],'« la » est ici un pronom : je la portais sur mon dos.'],
 ['« Nous leur parlons souvent. »\nQuelle est la nature du mot « leur » ?',['un pronom','un déterminant','un adverbe'],'« leur » remplace « à eux » : c’est un pronom.'],
 ['« Ils rangent leur chambre. »\nQuelle est la nature du mot « leur » ?',['un déterminant','un pronom','un adjectif'],'Il est devant le nom « chambre ».'],
 ['Dans quelle phrase le mot « porte » est-il un verbe ?',['Elle porte un manteau rouge.','La porte est ouverte.','Il frappe à la porte.'],'On peut dire « elle portait ».'],
 ['Dans « Hier, le vieux facteur a apporté un colis », combien y a-t-il de noms ?','2','facteur et colis. « vieux » est ici un adjectif.'],
 ['Quel mot n’a pas la même nature que les autres ?',['rapidement','rapide','lent','calme'],'« rapidement » est un adverbe, les autres sont des adjectifs.']]));
champion('FR-PHRASES',banque('FR-PHRASES','Change seulement ce qui est demandé. Pense aux petits mots (ne … pas), au trait d’union et au point final.',[
 ['Mets à la forme négative (ne … pas) :\nTom a mangé sa soupe.','Tom n’a pas mangé sa soupe.','Au passé composé, la négation entoure l’auxiliaire.'],
 ['Mets à la forme négative (ne … plus) :\nIl habite encore ici.','Il n’habite plus ici.','« encore » devient « ne … plus ».'],
 ['Mets à la forme affirmative :\nPersonne n’est venu.','Quelqu’un est venu.|Tout le monde est venu.','Le contraire de « personne » est « quelqu’un » ou « tout le monde ».'],
 ['Mets à la forme négative (ne … rien) :\nElle voit quelque chose.','Elle ne voit rien.','« quelque chose » devient « ne … rien ».'],
 ['Pose la question en inversant le sujet et le verbe :\nTu aimes le chocolat.','Aimes-tu le chocolat ?','Le verbe passe devant et on ajoute un trait d’union.'],
 ['Pose la question en inversant le sujet et le verbe :\nIl joue au tennis.','Joue-t-il au tennis ?','On ajoute -t- entre deux voyelles : joue-t-il.'],
 ['Donne l’ordre à un ami (impératif) :\nTu fermes la porte.','Ferme la porte.|Ferme la porte !','À l’impératif, « tu » disparaît et les verbes en -er perdent le s.'],
 ['Donne l’ordre à toute la classe (vous) :\nVous prenez vos cahiers.','Prenez vos cahiers.|Prenez vos cahiers !','Le pronom sujet disparaît.'],
 ['Quelle phrase est impérative ET négative ?',['Ne cours pas dans le couloir.','Tu ne cours pas dans le couloir.','Cours dans le couloir.'],'Un ordre, sans sujet écrit, avec ne … pas.'],
 ['Quelle phrase est interrogative ET négative ?',['Ne viens-tu pas avec nous ?','Viens-tu avec nous ?','Tu ne viens pas avec nous.'],'Une question avec ne … pas.']]));
champion('FR-INF',banque('FR-INF','Trouve d’abord le verbe conjugué, puis mets « il faut » devant : il faut… venir, il faut… être.',[
 ['Quel est l’infinitif du verbe conjugué ?\n« Nous buvons de l’eau. »','boire','Il faut… boire.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Vous croyez cette histoire. »','croire','Il faut… croire.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Il a plu toute la nuit. »','pleuvoir','Il faut… pleuvoir.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Elle a mis son manteau. »','mettre','Il faut… mettre.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Ils reçoivent une lettre. »','recevoir','Il faut… recevoir.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Tu as lu deux livres. »','lire','Il faut… lire.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Il faudra partir tôt. »','falloir','Il faut… falloir.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Nous écrivons une carte. »','écrire','Il faut… écrire.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Tu sauras ta poésie. »','savoir','Il faut… savoir.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Elle a ouvert la fenêtre. »','ouvrir','Il faut… ouvrir.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Je dois rentrer. »','devoir','Il faut… devoir.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Ils tiennent la corde. »','tenir','Il faut… tenir.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Vous avez couru vite. »','courir','Il faut… courir.'],
 ['Quel est l’infinitif du verbe conjugué ?\n« Il connaît la réponse. »','connaître|connaitre','Il faut… connaître.'],
 ['Quel verbe n’est PAS du même groupe que les autres ?',['finir','chanter','marcher','oublier'],'Les autres finissent par -er : premier groupe.'],
 ['Complète avec le bon mot :\nJe vais ___ mes chaussures.',['ranger','rangé','rangez'],'Après « vais », le verbe est à l’infinitif : je vais prendre → ranger.'],
 ['Complète avec le bon mot :\nIl a ___ son vélo.',['réparé','réparer','réparez'],'Avec l’auxiliaire avoir : il a pris → réparé.']]));
champion('CM1-PP',banque('CM1-PP','Avec être, le participe passé s’accorde avec le sujet. Avec avoir, il ne s’accorde pas avec le sujet.',[
 ['Écris le participe passé :\nMa mère et ma tante sont (arriver) ___ hier.','arrivées','Deux femmes : féminin pluriel.'],
 ['Écris le participe passé :\nMa sœur et mon frère sont (rentrer) ___ tard.','rentrés','Un féminin et un masculin : on accorde au masculin pluriel.'],
 ['Écris le participe passé :\nLes filles ont (gagner) ___ la course.','gagné','Avec avoir, pas d’accord avec le sujet.'],
 ['Écris le participe passé :\nLa lettre est (tomber) ___ du sac.','tombée','La lettre : féminin singulier.'],
 ['Écris le participe passé :\nNos voisines ont (déménager) ___.','déménagé','Auxiliaire avoir : pas d’accord avec le sujet.'],
 ['Écris le participe passé :\nLes fleurs sont (naître) ___ au printemps.','nées','naître → né ; fleurs : féminin pluriel.'],
 ['Quelle phrase est bien écrite ?',['Elles sont venues et elles ont chanté.','Elles sont venues et elles ont chantées.','Elles sont venu et elles ont chanté.','Elles ont venues et elles ont chanté.'],'venues : avec être, accord. chanté : avec avoir, pas d’accord.'],
 ['Quelle phrase est bien écrite ?',['Léa est restée et Tom est parti.','Léa est resté et Tom est parti.','Léa est restée et Tom est partie.','Léa a restée et Tom est parti.'],'Léa : féminin. Tom : masculin.'],
 ['Écris le participe passé :\nLa porte de la chambre est (ouvrir) ___.','ouverte','ouvrir → ouvert ; la porte : ouverte.'],
 ['Écris le participe passé :\nLes joueurs du club sont (devenir) ___ champions.','devenus','Les joueurs : masculin pluriel.']]));
champion('CM1-OBJ',banque('CM1-OBJ','COD : qui ? quoi ? sans petit mot. COI : à qui ? de quoi ? Complément circonstanciel : on peut le déplacer ou l’enlever.',[
 ['« Léa offre un livre à son père. »\nQuel est le COI ?',['à son père','un livre','Léa'],'Elle offre à qui ? À son père.'],
 ['« Léa offre un livre à son père. »\nQuel est le COD ?',['un livre','à son père','offre'],'Elle offre quoi ? Un livre.'],
 ['« Tom mange le soir. »\nQuelle est la fonction de « le soir » ?',['complément circonstanciel de temps','COD','COI'],'Il mange QUAND ? On peut déplacer : Le soir, Tom mange.'],
 ['« Tom mange une pomme. »\nQuelle est la fonction de « une pomme » ?',['COD','complément circonstanciel de temps','COI'],'Il mange QUOI ? Une pomme.'],
 ['« Nous allons à la montagne. »\n« à la montagne » répond à la question…',['où ?','à qui ?','quoi ?'],'C’est un lieu.'],
 ['« Il pense à ses vacances. »\nQuelle est la fonction de « à ses vacances » ?',['COI','complément circonstanciel de lieu','COD'],'Il pense à quoi ? On ne peut pas supprimer ce groupe sans changer le sens.'],
 ['« Dans la rue, un chien poursuit le facteur. »\nQuel est le COD ?',['le facteur','un chien','Dans la rue'],'Il poursuit qui ? Le facteur.'],
 ['Dans quelle phrase « la nuit » est-il un COD ?',['Le peintre dessine la nuit étoilée.','Le hibou chasse la nuit.','La nuit, tout est calme.'],'Il dessine quoi ? La nuit étoilée.'],
 ['« Mamie raconte une histoire aux enfants chaque soir. »\nCombien y a-t-il de compléments après le verbe ?','3','une histoire (COD), aux enfants (COI), chaque soir (temps).'],
 ['« Le chat de la voisine boit du lait. »\nQuel est le COD ?',['du lait','de la voisine','le chat'],'Il boit quoi ? Du lait. Le petit mot « du » est ici un déterminant.']]));
champion('CM1-PRO',banque('CM1-PRO','Cherche ce que le pronom remplace, puis relis la phrase.',[
 ['Remplace le groupe entre crochets par un pronom et récris la phrase :\nJe donne [mon livre] à Léa.','Je le donne à Léa.','mon livre → le, placé devant le verbe.'],
 ['Remplace le groupe entre crochets par un pronom et récris la phrase :\nTom regarde [les étoiles].','Tom les regarde.','les étoiles → les.'],
 ['Remplace le groupe entre crochets par un pronom et récris la phrase :\nElle parle [à son frère].','Elle lui parle.','à son frère → lui.'],
 ['Remplace le groupe entre crochets par un pronom et récris la phrase :\nNous allons [au stade].','Nous y allons.','Un lieu introduit par « à » → y.'],
 ['Remplace le groupe entre crochets par un pronom et récris la phrase :\nIl mange [du pain].','Il en mange.','du pain → en.'],
 ['Remplace le groupe entre crochets par un pronom et récris la phrase :\nJ’ai vu [la voisine].','Je l’ai vue.|Je l’ai vu.','la voisine → l’ devant une voyelle. Au collège, tu apprendras à écrire « vue ».'],
 ['« Quand le chien vit la fillette, il lui lécha la main. »\nQue remplace « lui » ?',['la fillette','le chien','la main'],'Il lécha la main à qui ? À la fillette.'],
 ['« Les pompiers sortent les enfants ; ils les rassurent. »\nQue remplace « les » (devant « rassurent ») ?',['les enfants','les pompiers','les voisins'],'Les pompiers rassurent les enfants.'],
 ['Complète : ces ou ses ?\nTom range ___ jouets à lui dans sa chambre.',['ses','ces','c’est'],'Les jouets sont à lui : ses.'],
 ['Complète : ces ou ses ?\nRegarde ___ nuages là-bas !',['ces','ses','c’est'],'On montre quelque chose : ces.'],
 ['Complète : ce ou se ?\nLe chat ___ cache sous ___ meuble.',['se / ce','ce / se','se / se','ce / ce'],'« se » devant un verbe, « ce » devant un nom.']]));
champion('CM1-GN',banque('CM1-GN','Repère le nom noyau, son genre et son nombre, même s’il est loin de l’adjectif.',[
 ['Accorde « public » :\nles places ___','publiques','public → publique, puis -s.'],
 ['Accorde « ancien » :\nde très ___ pierres','anciennes','ancien → ancienne, puis -s.'],
 ['Accorde « léger » :\nune veste et une écharpe ___ (l’adjectif parle des deux)','légères','Deux noms féminins : féminin pluriel.'],
 ['Accorde « vert » :\nun pull et une jupe ___ (l’adjectif parle des deux)','verts','Un masculin et un féminin : masculin pluriel.'],
 ['Quel est le nom noyau ?\n« la porte en bois de la vieille maison »',['porte','bois','maison'],'C’est une porte. Le reste donne des précisions.'],
 ['Quel est le nom noyau ?\n« un énorme gâteau au chocolat »',['gâteau','chocolat','énorme'],'C’est un gâteau.'],
 ['Écris au pluriel :\nun travail original','des travaux originaux','travail → travaux ; original → originaux.'],
 ['Écris au pluriel :\nun détail final','des détails finals|des détails finaux','détail → détails ; final accepte finals ou finaux.'],
 ['Écris au pluriel :\nun bijou précieux','des bijoux précieux','bijou prend un x ; précieux ne change pas.'],
 ['Accorde « neuf » :\nles roues de mon vélo sont ___','neuves','neuf → neuve ; les roues : neuves.'],
 ['Accorde « gros » :\nde ___ gouttes de pluie','grosses','gros → grosse, puis -s.'],
 ['Quel groupe est bien accordé ?',['des chaussures de sport usées','des chaussures de sport usés','des chaussures de sport usée'],'Ce sont les chaussures qui sont usées.']]));

/* ===================== VOCABULAIRE ===================== */
champion('FR-VOC',banque('FR-VOC','Pense à la situation où on utilise ce mot ou cette expression.',[
 ['« Avoir la main verte », c’est…',['savoir bien s’occuper des plantes','avoir de la peinture sur la main','être très malade'],'C’est une expression au sens figuré.'],
 ['« Donner sa langue au chat », c’est…',['dire qu’on ne trouve pas la réponse','nourrir son chat','parler très fort'],'On abandonne une devinette.'],
 ['« Mettre les pieds dans le plat », c’est…',['parler sans délicatesse d’un sujet gênant','marcher dans la cuisine','renverser son assiette'],'Sens figuré : être maladroit en paroles.'],
 ['« Avoir un chat dans la gorge », c’est…',['avoir la voix enrouée','avoir avalé un poil','aimer les animaux'],'On a du mal à parler clairement.'],
 ['Quel mot n’est PAS de la famille de « lait » ?',['laisser','laitier','allaiter','laiterie'],'« laisser » n’a rien à voir avec le lait.'],
 ['Quel mot n’est PAS de la famille de « dent » ?',['accident','dentiste','dentifrice','édenté'],'« accident » contient les mêmes lettres, mais n’a rien à voir avec les dents.'],
 ['Dans quelle phrase « glace » veut-il dire « miroir » ?',['Elle se regarde dans la glace.','Il mange une glace à la fraise.','La glace a recouvert le lac.'],'On se regarde dans un miroir.'],
 ['Quel mot est le plus fort ?',['terrifié','inquiet','apeuré'],'inquiet < apeuré < terrifié'],
 ['Quel mot appartient au langage soutenu ?',['une demeure','une maison','une baraque'],'baraque : familier ; maison : courant ; demeure : soutenu.'],
 ['Quel mot regroupe tous les autres ?',['ustensile','fourchette','louche','casserole'],'Fourchette, louche et casserole sont des ustensiles de cuisine.'],
 {q:'Range du moins fort au plus fort.',ord:['tiède','chaud','brûlant'],x:'tiède < chaud < brûlant'},
 {q:'Range du moins fort au plus fort.',ord:['murmurer','parler','crier','hurler'],x:'murmurer < parler < crier < hurler'}]));
champion('FR-DICO',[
 ()=>{const L=R.pick([['bague','baguette','baignoire','bal','balai'],['carotte','carré','carreau','cartable','carte'],['chat','château','chaton','chaud','chaussure'],['farce','farine','fatigue','fauteuil','faux'],['grain','grand','grange','gratter','grave'],['marché','marcher','mare','marin','marron'],['parc','parent','parfum','parler','parquet'],['plage','plaine','plaisir','plan','planche'],['prendre','préparer','présent','presque','prêt'],['tableau','tablette','tablier','tache','taille']]);const items=L;
  return {t:'ord',q:'Range ces mots dans l’ordre du dictionnaire.',items,sol:items.join(' → '),h:'Les premières lettres sont les mêmes : compare la 3e, puis la 4e, puis la 5e lettre.',x:'Ordre : '+items.join(' < '),key:'c5-dico-'+items[0]}},
 ...banque('FR-DICO','Compare lettre après lettre, en partant de la gauche.',[
 ['Les mots repères en haut de la page sont « gourmand » et « grenier ». Quel mot trouve-t-on sur cette page ?',['grain','griffe','gomme','guitare'],'gourmand < grain < grenier. « griffe » vient après « grenier ».'],
 ['Les mots repères en haut de la page sont « planète » et « plonger ». Quel mot trouve-t-on sur cette page ?',['pleurer','plage','plume','poche'],'planète < pleurer < plonger.'],
 ['Sous quel mot faut-il chercher « ils peuvent » dans le dictionnaire ?',['pouvoir','peuvent','peut'],'Les verbes sont rangés à l’infinitif.'],
 ['Sous quel mot faut-il chercher « chevaux » dans le dictionnaire ?',['cheval','chevaux','chevalier'],'Les noms sont rangés au singulier.'],
 ['Dans le dictionnaire, que veut dire l’abréviation « n. f. » ?',['nom féminin','nom familier','nouvelle forme'],'n. = nom, f. = féminin.']])]);
champion('FR-SYN',banque('FR-SYN','Remplace le mot dans la phrase : le sens doit rester exactement le même.',[
 ['« Le vent est tombé. » Ici, « est tombé » veut dire…',['s’est calmé','a chuté par terre','s’est cassé'],'Le vent ne tombe pas par terre : il s’arrête de souffler.'],
 ['« Le joueur a une tête dure : il n’écoute personne. » Ici, « avoir la tête dure » veut dire…',['être têtu','être solide','être intelligent'],'C’est le sens figuré.'],
 ['« Il a une voix douce. » Quel est le contraire de « douce » ici ?',['forte','salée','rugueuse'],'Pour une voix, le contraire est forte. Pour un tissu, ce serait rugueux.'],
 ['« Le temps est lourd avant l’orage. » Quel mot peut remplacer « lourd » ici ?',['étouffant','pesant 10 kilos','lent'],'On parle de la météo : il fait chaud et humide.'],
 ['Quel verbe précis peut remplacer « faire » ?\n« faire une maison »',['construire','cuisiner','réaliser un calcul'],'On construit une maison.'],
 ['Quel verbe précis peut remplacer « mettre » ?\n« mettre un manteau »',['enfiler','poser','verser'],'On enfile un vêtement.'],
 ['Quel verbe précis peut remplacer « dire » ?\n« dire un secret à l’oreille »',['chuchoter','hurler','réciter'],'À l’oreille, on chuchote.'],
 ['Trouve l’intrus.',['immobile','rapide','vif','véloce'],'Les autres veulent dire « qui va vite ».'],
 ['Trouve l’intrus.',['paresseux','travailleur','appliqué','sérieux'],'Les autres parlent de quelqu’un qui travaille bien.'],
 ['Quels deux mots sont des contraires ?',['ancien / moderne','ancien / vieux','moderne / récent'],'Ancien et vieux ont un sens proche ; ancien et moderne s’opposent.']]));
champion('CM1-VOC',banque('CM1-VOC','Découpe le mot : préfixe, radical, suffixe.',[
 ['Écris le nom en -esse qui vient de l’adjectif « triste ».','tristesse|la tristesse','triste → tristesse'],
 ['Écris le nom en -eur qui vient de l’adjectif « lent ».','lenteur|la lenteur','lent → lenteur'],
 ['Écris le nom en -té qui vient de l’adjectif « beau ».','beauté|la beauté','beau → beauté'],
 ['Écris l’adverbe en -ment qui vient de « doux ».','doucement','On part du féminin : douce → doucement.'],
 ['Écris l’adverbe en -ment qui vient de « prudent ».','prudemment','prudent → prudemment (deux m).'],
 ['Écris le contraire de « régulier » avec un préfixe.','irrégulier','Devant r, le préfixe in- devient ir-.'],
 ['Écris le contraire de « honnête » avec un préfixe.','malhonnête','mal- + honnête'],
 ['Que veut dire le préfixe « sur- » dans « surcharger » ?',['trop','en dessous','avant'],'Surcharger, c’est charger trop.'],
 ['Que veut dire le préfixe « pré- » dans « préhistoire » ?',['avant','après','contre'],'La préhistoire vient avant l’histoire.'],
 ['Dans quel mot « -ette » veut-il dire « petite » ?',['fillette','assiette','dette'],'Une fillette est une petite fille.'],
 ['Dans quel mot « re- » veut-il dire « encore une fois » ?',['relire','regarder','renard'],'Relire : lire encore une fois.'],
 ['Quel est le sens de « feuille » dans « Le vent emporte les feuilles d’automne » ?',['partie d’un arbre','morceau de papier','page de cahier'],'En automne, les feuilles des arbres tombent.']]));

/* ===================== LECTURE ===================== */
const TX=[
 ['La lampe oubliée','Quand Malo poussa la porte du grenier, un nuage gris le fit éternuer. Personne n’était monté là depuis des années. Il avança à tâtons, une main devant lui. Soudain, ses doigts rencontrèrent du verre froid. « Voilà donc ce que Papi cherchait partout ! » pensa-t-il. Il redescendit aussitôt, serrant l’objet contre lui comme un trésor.',[
  ['Qu’est-ce que le « nuage gris » ?',['de la poussière','de la fumée','un nuage de pluie'],'Personne n’est monté depuis des années et Malo éternue : c’est la poussière.'],
  ['Pourquoi Malo avance-t-il « une main devant lui » ?',['il fait sombre','il a mal au bras','il veut attraper une souris'],'« À tâtons » : il cherche son chemin en touchant, car il ne voit pas bien.'],
  ['Que va sûrement faire Malo après être redescendu ?',['donner l’objet à Papi','cacher l’objet','remonter au grenier'],'Papi cherchait cet objet partout.'],
  ['Que veut dire « comme un trésor » ?',['avec beaucoup de soin','en courant très vite','avec de l’or'],'On protège ce qui est précieux.']]],
 ['Le dernier penalty','Le stade retenait son souffle. Sofia posa le ballon, recula de quatre pas et ferma les yeux une seconde. En face, la gardienne sautillait sur sa ligne. Le coup de sifflet retentit. Un instant plus tard, le filet tremblait et tous les maillots verts couraient vers Sofia. La gardienne, elle, resta longtemps à genoux.',[
  ['Que s’est-il passé ?',['Sofia a marqué','la gardienne a arrêté le tir','le ballon est passé à côté'],'Le filet tremble : le ballon est entré dans le but.'],
  ['De quelle couleur est le maillot de Sofia ?',['vert','bleu','le texte ne donne aucun indice'],'Les maillots verts courent vers elle pour la féliciter : ce sont ses coéquipières.'],
  ['Que veut dire « Le stade retenait son souffle » ?',['les spectateurs étaient tendus et silencieux','il n’y avait pas de vent','le stade était vide'],'On parle des spectateurs, au sens figuré.'],
  ['Que ressent la gardienne à la fin ?',['de la déception','de la joie','de la colère contre Sofia'],'Elle reste longtemps à genoux : elle est triste d’avoir encaissé le but.']]],
 ['Le hérisson','Dès les premiers froids, le hérisson cherche un tas de feuilles. Il a beaucoup mangé en automne, et sa graisse lui servira de réserve. Son cœur ralentit et la température de son corps baisse. S’il est réveillé trop souvent, il épuise ses réserves et risque de ne pas voir le printemps. Mieux vaut donc ne pas déplacer un tas de feuilles en hiver.',[
  ['Comment appelle-t-on ce que fait le hérisson en hiver ?',['il hiberne','il migre','il déménage'],'Il dort tout l’hiver en vivant au ralenti.'],
  ['Que veut dire « risque de ne pas voir le printemps » ?',['il peut mourir','il peut devenir aveugle','il se réveille trop tard'],'C’est une façon douce de dire qu’il peut mourir.'],
  ['Pourquoi mange-t-il beaucoup en automne ?',['pour faire des réserves de graisse','parce qu’il s’ennuie','pour grandir avant l’école'],'« Sa graisse lui servira de réserve. »'],
  ['Pourquoi ne faut-il pas déplacer un tas de feuilles en hiver ?',['on pourrait réveiller un hérisson','les feuilles sont sales','les feuilles sont trop lourdes'],'Le réveiller lui fait perdre ses réserves.']]],
 ['La lettre de Karim','Chère Mamie,\nMerci pour ton colis ! Je l’ai ouvert avant même d’enlever mon manteau. Il me va presque : Maman dit que je pourrai le porter l’hiver prochain aussi, en repliant moins les manches. Les copains m’ont tous demandé qui l’avait tricoté. J’ai répondu : « Une championne. »\nKarim',[
  ['Qu’y avait-il dans le colis ?',['un pull','un ballon','un manteau acheté en magasin'],'Il a des manches et il est tricoté : c’est un pull.'],
  ['Le cadeau est…',['un peu trop grand','un peu trop petit','exactement à sa taille'],'Il faut replier les manches, et il ira encore l’hiver prochain.'],
  ['Qui est la « championne » ?',['Mamie','Maman','une joueuse de foot'],'C’est Mamie qui a tricoté le pull.'],
  ['Comment sait-on que Karim était pressé ?',['il ouvre le colis sans enlever son manteau','il écrit très vite','il court à la poste'],'Il n’a pas attendu.']]],
 ['Le phare','Autrefois, un gardien vivait dans ce phare. Chaque soir, il montait les 260 marches pour allumer la lampe. Les jours de tempête, le bateau qui apportait la nourriture ne pouvait pas accoster, et il devait se contenter de biscuits et de conserves. Depuis 1995, une machine fait le travail. Les marches, elles, n’entendent plus que les pas des visiteurs.',[
  ['Pourquoi le gardien mangeait-il des conserves les jours de tempête ?',['le bateau ne pouvait pas arriver','il adorait cela','la lampe était éteinte'],'Sans bateau, pas de nourriture fraîche.'],
  ['Que s’est-il passé en 1995 ?',['le phare est devenu automatique','le phare a été construit','le phare a été détruit'],'Une machine a remplacé le gardien.'],
  ['Où se trouve sûrement ce phare ?',['en mer, entouré d’eau','au milieu d’une ville','sur une montagne'],'Il faut un bateau pour apporter la nourriture.'],
  ['Si le gardien montait et descendait une fois par jour, combien de marches parcourait-il ?','520','260 marches pour monter et 260 pour descendre.']]],
 ['Le gâteau de Nour','Nour relut la recette deux fois. Trois œufs, le sucre, la farine… tout y était. Elle sortit fièrement le gâteau du four. Il était plat comme une assiette. Sa grande sœur jeta un coup d’œil au plan de travail et sourit en montrant un petit sachet rose, encore fermé.',[
  ['Qu’y avait-il dans le sachet rose ?',['de la levure','du poivre','des bonbons'],'La levure fait gonfler les gâteaux. Le sien est plat : elle l’a oubliée.'],
  ['Que ressent Nour au moment où elle ouvre le four ?',['de la fierté','de la peur','de l’ennui'],'« Elle sortit fièrement le gâteau du four. »'],
  ['Pourquoi la grande sœur sourit-elle ?',['elle a compris l’erreur de Nour','elle a faim','elle a mangé le sucre'],'Elle a vu le sachet encore fermé.'],
  ['Que veut dire « plat comme une assiette » ?',['le gâteau n’a pas gonflé','le gâteau est servi sur une assiette','le gâteau est très dur'],'C’est une comparaison.']]]
];
const lect=(id,textes)=>textes.flatMap(([titre,texte,qs])=>banque(id,'Les indices sont dans le texte, mais la réponse n’est pas écrite mot pour mot.',qs.map(q=>[...q.slice(0,3),{texte,titreTexte:titre}])).map((g,i)=>()=>{const q=g();q.key=`c5-${titre}-${i}`;return q}));
champion('FR-LECT',lect('FR-LECT',TX.slice(0,3)));
champion('CM1-LECT',lect('CM1-LECT',TX.slice(3)));
champion('FR-DICT',['Les petites filles jouent dans la cour.|Pluriel partout : petites, filles, jouent.','Mon frère et ma sœur sont partis à la mer.|sont (étaient) ; partis : masculin pluriel ; à avec accent.','Hier, nous avons mangé des gâteaux délicieux.|gâteaux prend un x ; mangé avec é après avons.','Il a perdu son bonnet et ses gants.|a (avait) ; son, ses : à lui.','Les oiseaux chantent quand le soleil se lève.|oiseaux avec x ; chantent avec -ent.','On a vu deux chevaux blancs près de la ferme.|cheval → chevaux ; blancs avec s.','Demain, vous irez chez vos grands-parents.|irez : futur d’aller ; grands-parents prend deux s.','Mes chaussures sont devenues trop petites.|devenues et petites s’accordent avec chaussures.','Pendant les vacances, mes cousins faisaient du vélo.|mes cousins : pluriel ; faisaient : imparfait, terminaison -aient.','Elle est contente car elle a gagné la course.|est (était) contente ; a (avait) gagné.'].map((l,i)=>()=>{const [s,x]=l.split('|');return {t:'dict',say:s.replace(/\.$/,''),q:'Écoute la phrase et écris-la.',a:sansVirgule([s]),sol:s,h:'Relis en vérifiant : les accords du groupe nominal, le verbe et son sujet, les petits mots (a / à, son / sont, et / est).',x:`On écrit : ${s} (${x})`,key:'c5-dictee-'+i}}));

/* ===================== QUESTIONNER LE MONDE, EMC, HISTOIRE, GÉOGRAPHIE, SCIENCES ===================== */
const HX='Relis bien la question, repère les mots ou les nombres utiles, puis élimine ce qui est impossible.';
const B={
'QLM-TEMPS':[
 ['Nous sommes le jeudi 26 mars. Quelle sera la date dans 8 jours ?',['vendredi 3 avril','jeudi 3 avril','vendredi 4 avril'],'Mars a 31 jours : dans 5 jours, c’est le 31 mars, puis encore 3 jours : 3 avril. 7 jours plus tard, on est jeudi, donc le 8e jour est un vendredi.'],
 ['Un roi a régné de 1643 à 1715. Combien d’années a-t-il régné ?','72','1715 − 1643 = 72 ans. C’est Louis XIV.'],
 ['En quel siècle se trouve l’année 1789 ? (écris le nombre)','18|XVIII|XVIIIe|18e','De 1701 à 1800 : le 18e siècle.'],
 ['En quel siècle se trouve l’année 1515 ? (écris le nombre)','16|XVI|XVIe|16e','De 1501 à 1600 : le 16e siècle.'],
 ['L’année 2024 était bissextile. Quelle sera la prochaine année bissextile ?','2028','Il y en a une tous les 4 ans : 2024 + 4 = 2028.'],
 ['Combien de jours y a-t-il dans les mois de juillet et d’août réunis ?','62','31 + 31 = 62.'],
 {q:'Range du plus court au plus long.',ord:['un mois','un trimestre','une année','une décennie','un siècle'],x:'1 mois < 3 mois < 12 mois < 10 ans < 100 ans'},
 ['Ma grand-mère est née en 1955 et ma mère en 1984. Quel âge avait ma grand-mère à la naissance de ma mère (cette année-là) ?','29','1984 − 1955 = 29.']],
'QLM-ESPACE':[
 ['Tu regardes vers le nord. Tu fais un demi-tour. Vers où regardes-tu ?',['le sud','l’est','l’ouest'],'Le demi-tour mène à l’opposé.'],
 ['Tu marches vers l’est et tu tournes à gauche. Vers où vas-tu ?',['le nord','le sud','l’ouest'],'Face à l’est, le nord est à ta gauche.'],
 ['Sur un plan, 1 cm représente 10 m. Deux arbres sont à 6 cm l’un de l’autre sur le plan. Quelle est la vraie distance (en m) ?','60','6 × 10 = 60 m.'],
 ['Pourquoi fait-il jour en France quand il fait nuit en Nouvelle-Zélande ?',['la Terre tourne sur elle-même et n’est éclairée que d’un côté','le Soleil s’éteint','la Lune cache le Soleil chaque nuit'],'La Nouvelle-Zélande est presque de l’autre côté de la Terre.'],
 ['Pourquoi une carte plate du monde n’est-elle jamais tout à fait exacte ?',['la Terre est presque une boule, on ne peut pas l’aplatir sans la déformer','les pays bougent chaque jour','on n’a jamais mesuré la Terre'],'Essaie d’aplatir une peau d’orange : elle se déchire.'],
 ['Le Soleil se couche. Tu le regardes en face. Où est le nord ?',['à ta droite','à ta gauche','derrière toi'],'Le Soleil se couche vers l’ouest ; face à l’ouest, le nord est à droite.'],
 ['Le Brésil se trouve sur le continent…',['américain','africain','asiatique'],'Le Brésil est en Amérique du Sud.'],
 {q:'Range du plus petit au plus grand.',ord:['un quartier','une ville','une région','un pays','un continent'],x:'Chaque espace contient le précédent.'}],
'QLM-MATIERE':[
 ['On met une bouteille en verre pleine d’eau et bien fermée au congélateur. Que risque-t-il de se passer ?',['la bouteille peut éclater, car la glace prend plus de place','l’eau disparaît','la bouteille rétrécit'],'En gelant, l’eau augmente de volume.'],
 ['On fait fondre 100 g de glace. Quelle masse d’eau obtient-on (en g) ?','100','La masse ne change pas quand la glace fond.'],
 ['On retourne un verre vide et on l’enfonce tout droit dans l’eau. Pourquoi l’eau n’entre-t-elle presque pas ?',['l’air enfermé occupe la place','le verre est trop froid','l’eau a peur du verre'],'L’air est de la matière : il prend de la place.'],
 ['Comment récupérer le sel dissous dans l’eau ?',['en laissant l’eau s’évaporer','en filtrant avec une passoire','avec un aimant'],'L’eau s’en va dans l’air, le sel reste.'],
 ['Comment récupérer des trombones en fer tombés dans du sable ?',['avec un aimant','en ajoutant de l’eau','en chauffant'],'Le fer est attiré par l’aimant, pas le sable.'],
 ['Pourquoi y a-t-il des gouttes sur une canette sortie du réfrigérateur ?',['la vapeur d’eau de l’air se condense sur la canette froide','la canette fuit','la boisson traverse le métal'],'La vapeur devient liquide au contact du froid.'],
 ['Où le linge sèche-t-il le plus vite ?',['au soleil avec du vent','à l’ombre sans vent','dans une cave humide'],'La chaleur et le vent accélèrent l’évaporation.'],
 {q:'Remets dans l’ordre le trajet de l’eau.',ord:['l’eau de la mer s’évapore','la vapeur forme des nuages','il pleut','l’eau rejoint les rivières'],x:'Puis les rivières vont à la mer et tout recommence.'}],
'QLM-VIVANT':[
 ['herbe → lapin → renard. Si tous les lapins disparaissent, que risque-t-il d’arriver ?',['les renards ont moins à manger et l’herbe pousse plus','les renards mangent l’herbe','rien ne change'],'Dans une chaîne alimentaire, chacun dépend des autres.'],
 ['Quel animal est omnivore ?',['le sanglier','la vache','le lion'],'Il mange des végétaux et des animaux.'],
 ['La chauve-souris est…',['un mammifère','un oiseau','un insecte'],'Elle a des poils et allaite ses petits.'],
 ['Une araignée a 8 pattes. Est-ce un insecte ?',['non, les insectes ont 6 pattes','oui, car elle est petite','oui, car elle tisse une toile'],'L’araignée fait partie des arachnides.'],
 ['Une graine peut-elle commencer à germer dans le noir ?',['oui, il lui faut surtout de l’eau et de la chaleur','non, jamais','oui, mais seulement en hiver'],'La lumière devient nécessaire ensuite, pour que la plante grandisse.'],
 ['Que devient la fleur du cerisier après la pollinisation ?',['une cerise','une feuille','une racine'],'La fleur se transforme en fruit, qui contient la graine.'],
 {q:'Range les étapes de la vie d’un haricot.',ord:['la graine se gonfle d’eau','la racine sort','la tige et les feuilles poussent','la fleur s’ouvre','les gousses se forment'],x:'Les gousses contiennent de nouvelles graines.'},
 ['Combien de pattes ont, à eux trois, une mouche, une araignée et un merle ?','16','6 + 8 + 2 = 16.']],
'QLM-SANTE':[
 ['Tom se couche à 21 h et se lève à 7 h. Combien d’heures dort-il ?','10','3 heures jusqu’à minuit, puis 7 heures : 10 heures.'],
 ['Pourquoi se lave-t-on les mains avec du savon plutôt qu’avec de l’eau seule ?',['le savon enlève mieux les saletés et les microbes','le savon sent bon, c’est tout','l’eau seule abîme les mains'],'Le savon décolle les microbes de la peau.'],
 ['Pourquoi le cœur bat-il plus vite quand on court ?',['les muscles ont besoin de plus d’oxygène','on a peur','il fait plus chaud dehors'],'Le sang apporte l’oxygène aux muscles.'],
 ['Un élève boit 1 verre de 20 cL cinq fois dans la journée. Combien de litres a-t-il bus ?','1','5 × 20 = 100 cL = 1 L.'],
 ['Quel aliment aide surtout à construire des os solides ?',['le fromage','la confiture','le miel'],'Les produits laitiers apportent du calcium.'],
 ['Que se passe-t-il si on ne se brosse jamais les dents ?',['des bactéries transforment les sucres en acide et font des caries','les dents deviennent plus blanches','rien'],'L’acide attaque l’émail des dents.'],
 ['Tom doit dormir 10 heures et se lève à 6 h 45. À quelle heure doit-il s’endormir ?',['20 h 45','21 h 45','16 h 45'],'De 20 h 45 à minuit : 3 h 15 ; de minuit à 6 h 45 : 6 h 45. En tout : 10 h.'],
 {q:'Range le trajet des aliments.',ord:['la bouche','l’œsophage','l’estomac','l’intestin'],x:'C’est l’appareil digestif.'}],
'QLM-OBJETS':[
 ['Dans un circuit avec une pile et une ampoule, l’ampoule ne s’allume pas. Quelle cause est possible ?',['un fil est débranché : le circuit est ouvert','le circuit est bien fermé','la pile est neuve'],'Le courant ne passe que si la boucle est fermée.'],
 ['On remplace un fil de cuivre par une ficelle. L’ampoule…',['s’éteint, car la ficelle ne conduit pas','brille plus','change de couleur'],'La ficelle est un isolant.'],
 ['Deux ampoules sont l’une après l’autre dans la même boucle. On en dévisse une. L’autre…',['s’éteint, car la boucle est coupée','brille deux fois plus','ne change pas'],'Il n’y a qu’un seul chemin pour le courant : s’il est coupé, tout s’éteint.'],
 ['Pourquoi ne faut-il jamais toucher une prise avec les mains mouillées ?',['le risque d’être électrocuté est plus grand','la prise peut rouiller','l’eau coûte cher'],'L’eau rend le passage du courant dans le corps plus facile.'],
 ['Quel objet fonctionne sans électricité ?',['un vélo sans lampe','un aspirateur','un réfrigérateur'],'C’est la force des jambes qui le fait avancer.'],
 ['Sur une balançoire à bascule, un enfant lourd et un enfant léger veulent s’équilibrer. Que doit faire le plus lourd ?',['se rapprocher du centre','s’éloigner du centre','se lever'],'Plus près du centre, son poids a moins d’effet.'],
 ['Quel matériau choisir pour le manche d’une casserole ?',['le bois, qui conduit mal la chaleur','le cuivre, qui conduit bien la chaleur','l’aluminium'],'On évite de se brûler.'],
 {q:'Range ces objets du plus ancien au plus récent.',ord:['la plume et l’encrier','la machine à écrire','l’ordinateur','le smartphone'],x:'Les objets pour écrire ont changé au fil du temps.'}],
'QLM-MONDE':[
 ['Pourquoi beaucoup de grandes villes sont-elles nées au bord d’un fleuve ?',['pour avoir de l’eau et transporter des marchandises','pour avoir plus froid','parce que le sol y est en pente'],'Le fleuve servait à boire, à arroser, à pêcher et à voyager.'],
 ['Pourquoi les toits sont-ils souvent très pentus en montagne ?',['pour que la neige glisse','pour faire joli','pour avoir plus de fenêtres'],'Trop de neige pourrait abîmer le toit.'],
 ['Que trouve-t-on surtout dans le centre d’une grande ville ?',['des immeubles, des commerces et des bureaux','des champs de blé','des forêts'],'À la campagne, il y a plus de champs.'],
 ['Un village n’a plus d’école ni de magasin. Quelle conséquence est probable ?',['les habitants font plus de trajets','les habitants marchent moins','il y a plus d’enfants'],'Il faut aller ailleurs pour l’école et les courses.'],
 ['Pourquoi installe-t-on souvent les usines près des grandes routes ?',['pour transporter facilement les marchandises','pour que ce soit calme','parce que le sol y est plus chaud'],'Les camions viennent charger et livrer.'],
 ['Quel transport pollue le moins pour aller à l’école à 1 km ?',['la marche','la voiture','la moto'],'Marcher ne consomme pas d’essence.'],
 ['Dans un désert chaud, pourquoi porte-t-on souvent des vêtements longs et amples ?',['pour se protéger du soleil et du sable','pour avoir plus chaud','pour nager'],'Le tissu protège la peau et laisse passer l’air.'],
 ['Quel paysage a été entièrement construit par des humains ?',['un port','un glacier','une grotte'],'Le glacier et la grotte sont naturels.']],
'EMC-REP':[
 ['Qui vote les lois en France ?',['les députés et les sénateurs','le maire','les juges'],'Ils forment le Parlement.'],
 ['Lina a eu 16 ans en 2024. En quelle année aura-t-elle l’âge de voter ?','2026','On vote à 18 ans : 2 ans plus tard, en 2026.'],
 ['Le maire de ma ville est élu par…',['le conseil municipal, lui-même élu par les habitants','le président','les enfants de l’école'],'Les habitants élisent les conseillers, qui élisent le maire.'],
 ['Pourquoi vote-t-on dans un isoloir ?',['pour que le vote reste secret','pour aller plus vite','pour se reposer'],'Personne ne doit pouvoir faire pression sur toi.'],
 ['Que fête-t-on le 14 juillet ?',['la fête nationale','la fin de la guerre de 14-18','le premier jour de l’été'],'Elle rappelle la prise de la Bastille (1789) et la fête de la Fédération (1790).'],
 ['Que veut dire « laïcité » à l’école publique ?',['chacun est libre de croire ou non, et l’école est neutre','tout le monde doit avoir la même religion','il est interdit de croire'],'L’école respecte tous les élèves.'],
 ['« Toute la classe a le droit de parler, chacun son tour. » Quelle valeur est surtout respectée ?',['l’égalité','la richesse','la rapidité'],'Chacun a le même droit.'],
 ['Un président est élu en 2027. En quelle année aura lieu l’élection suivante, si tout se passe normalement ?','2032','Il est élu pour 5 ans : 2027 + 5 = 2032.']],
'EMC-VIVRE':[
 ['Un camarade t’envoie une photo moqueuse d’une élève. Que fais-tu ?',['je ne la partage pas et j’en parle à un adulte','je l’envoie à un seul ami','je ris et je la garde'],'Partager, même une fois, fait du mal.'],
 ['Tu vois un élève toujours seul que d’autres insultent. La meilleure réaction est de…',['aller vers lui et prévenir un adulte','attendre que cela passe','insulter les autres à ton tour'],'Quand cela se répète, c’est du harcèlement. Le numéro 3018 peut aider.'],
 ['Pourquoi a-t-on besoin de règles dans un jeu ?',['pour que la partie soit juste pour tous','pour que les grands gagnent','pour que cela dure longtemps'],'Les règles sont les mêmes pour tout le monde.'],
 ['Tu as cassé un objet sans le vouloir. Que faire en premier ?',['le dire et proposer de réparer','accuser quelqu’un d’autre','le cacher'],'Être honnête permet de réparer la situation.'],
 ['À quoi servent les impôts ?',['à payer les écoles, les hôpitaux, les routes…','à acheter des cadeaux au maire','à rien'],'Chacun participe au bien commun.'],
 ['Deux élèves veulent le même livre. Quelle solution est la plus juste ?',['fixer un tour de rôle','le donner au plus fort','le déchirer en deux'],'Chacun pourra le lire.'],
 ['Tu n’es pas d’accord avec un ami. Que veut dire « débattre » ?',['donner ses arguments et écouter ceux de l’autre','crier plus fort','changer d’ami'],'On peut être en désaccord et se respecter.'],
 ['Laquelle de ces informations ne faut-il jamais donner à un inconnu sur Internet ?',['son adresse','sa couleur préférée','le nom d’un dessin animé'],'L’adresse est une information personnelle.']],
'CM1-HIST':[
 {q:'Range ces événements du plus ancien au plus récent.',ord:['bataille d’Alésia','baptême de Clovis','sacre de Charlemagne','prise de la Bastille'],x:'52 av. J.-C., vers 500, 800, 1789.'},
 {q:'Range ces rois du plus ancien au plus récent.',ord:['Clovis','Charlemagne','François Ier','Louis XIV','Louis XVI'],x:'Vers 500, vers 800, vers 1520, vers 1680, vers 1780.'},
 ['Pourquoi Vercingétorix se rend-il à Alésia ?',['ses hommes sont encerclés et affamés','il a perdu son cheval','César lui offre de l’or'],'L’armée de César avait construit des fortifications tout autour de la ville.'],
 ['Que permet l’édit de Nantes, signé par Henri IV en 1598 ?',['aux protestants de pratiquer leur religion dans certaines conditions','aux paysans de ne plus payer d’impôts','au roi de devenir empereur'],'Il cherche à mettre fin aux guerres de Religion.'],
 ['Pourquoi Louis XIV fait-il venir les nobles à Versailles ?',['pour mieux les surveiller et montrer sa puissance','pour leur donner son trône','parce que Paris est détruit'],'À la cour, les nobles dépendent du roi.'],
 ['Qu’abolit-on dans la nuit du 4 août 1789 ?',['les privilèges','l’école','la monnaie'],'Les nobles et le clergé perdent leurs droits particuliers.'],
 ['Que reste-t-il des Romains en France ?',['des routes, des arènes et des aqueducs','des châteaux forts','des chemins de fer'],'Par exemple les arènes de Nîmes et le pont du Gard.'],
 ['Combien d’années séparent le sacre de Charlemagne (800) et celui de Napoléon (1804) ?','1004','1804 − 800 = 1 004 ans.'],
 ['En quelle année la République est-elle proclamée pour la première fois en France ?','1792','En septembre 1792, après la fin de la monarchie.']],
'CM1-GEOG':[
 {q:'Range ces villes de la plus peuplée à la moins peuplée.',ord:['Paris','Marseille','Lyon','Strasbourg'],x:'Paris : environ 2 millions d’habitants ; Marseille : près de 900 000 ; Lyon : environ 500 000 ; Strasbourg : environ 300 000.'},
 ['Quel fleuve se jette dans la Méditerranée ?',['le Rhône','la Seine','la Loire'],'La Seine va dans la Manche, la Loire dans l’Atlantique.'],
 ['La Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte sont…',['des départements et régions d’outre-mer français','des pays voisins de la France','des villes de Bretagne'],'Elles font partie de la France, loin de l’Europe.'],
 ['Quel fleuve traverse Paris puis se jette dans la Manche ?',['la Seine','la Loire','la Garonne'],'La Loire et la Garonne se jettent dans l’océan Atlantique.'],
 ['D’où vient l’eau du robinet, avant d’arriver chez toi ?',['d’une rivière ou d’une nappe souterraine, puis d’une usine de traitement','directement de la mer','du nuage le plus proche'],'Elle est captée, nettoyée, puis transportée par des tuyaux.'],
 ['Pourquoi construit-on souvent les centrales électriques au bord d’un fleuve ou de la mer ?',['elles ont besoin de beaucoup d’eau pour refroidir','pour que les bateaux les voient','pour arroser les champs'],'L’eau sert à refroidir les machines.'],
 ['Pourquoi beaucoup de personnes vivent-elles en banlieue et travaillent-elles au centre ?',['les logements y sont souvent moins chers','il n’y a pas de routes au centre','c’est obligatoire'],'Cela provoque de nombreux trajets chaque jour.'],
 ['Pourquoi y a-t-il beaucoup d’hôtels sur les côtes et dans les Alpes ?',['ces lieux attirent les touristes','il y a beaucoup d’usines','personne n’y habite'],'Mer en été, neige en hiver.'],
 ['Combien de pays ont une frontière terrestre avec la France métropolitaine ?','8','Belgique, Luxembourg, Allemagne, Suisse, Italie, Monaco, Espagne et Andorre.']],
'CM1-SCI':[
 ['Combien de tours sur elle-même la Terre fait-elle en deux semaines ?','14','Un tour par jour : 2 × 7 = 14.'],
 ['Pourquoi y a-t-il des saisons ?',['l’axe de la Terre est penché','la Terre est plus loin du Soleil en hiver','la Lune cache le Soleil'],'Selon la période, le Soleil éclaire plus un hémisphère que l’autre.'],
 ['Quand c’est l’été en France, quelle saison est-ce en Australie ?',['l’hiver','l’été','le printemps'],'L’Australie est dans l’hémisphère sud.'],
 ['Laquelle de ces énergies est renouvelable ?',['l’énergie du vent','le pétrole','le charbon'],'Le vent ne s’épuise pas.'],
 ['On mélange de l’huile et de l’eau, puis on attend. Que voit-on ?',['l’huile remonte au-dessus de l’eau','tout devient solide','l’eau remonte au-dessus de l’huile'],'L’huile ne se mélange pas à l’eau et elle est moins dense.'],
 ['À quoi sert la photosynthèse ?',['à fabriquer la nourriture de la plante grâce à la lumière','à faire dormir la plante','à attirer les insectes'],'Elle utilise la lumière, l’eau et le dioxyde de carbone.'],
 ['Une éclipse de Soleil se produit quand…',['la Lune passe entre la Terre et le Soleil','la Terre passe entre la Lune et le Soleil','le Soleil s’éteint'],'La Lune cache alors le Soleil.'],
 ['Que font les vers de terre et les champignons dans le sol ?',['ils décomposent les feuilles mortes','ils mangent les racines vivantes seulement','ils empêchent les plantes de pousser'],'Ils rendent le sol plus riche.'],
 {q:'Range ces planètes de la plus proche à la plus éloignée du Soleil.',ord:['Mercure','Vénus','la Terre','Mars','Jupiter'],x:'Mercure est la plus proche du Soleil.'}]
};
for(const id in B)champion(id,banque(id,HX,B[id]));
})();
