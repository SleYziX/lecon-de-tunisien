// Une phrase par ligne : transcription | arabe | français | remarque (facultative)
// Ajouter des phrases à la fin d'un chapitre seulement : la progression est liée à leur position.
const CHAPITRES=[
{k:'quo',t:'Au quotidien',c:'#1668b8',role:'un voisin tunisien bavard et gentil que je croise en bas de chez moi',l:['Saluer et prendre des nouvelles','Se faire comprendre','Raconter sa journée','Demander et répondre'],p:`
3aslema, chna7welek ?|عسلامة، شنحوالك؟|Salut, comment vas-tu ?|« 3aslema » sert à dire bonjour à toute heure.
Labes, el 7amdoullah|لاباس، الحمد لله|Ça va, Dieu merci
W enti, labes 3lik ?|وإنتي، لاباس عليك؟|Et toi, ça va ?|« Enti » s'emploie pour un homme comme pour une femme.
Twa7achtek barcha|توحّشتك برشة|Tu m'as beaucoup manqué|« Barcha » veut dire beaucoup ou très : le mot tunisien par excellence.
Chneya jdidek ?|شنيّة جديدك؟|Quoi de neuf ?
Nchoufek ghodwa, nchallah|نشوفك غدوة، إن شاء الله|À demain, si Dieu veut
Ma fhemtech, 3awed men fadhlek|ما فهمتش، عاود من فضلك|Je n'ai pas compris, répète s'il te plaît|La négation entoure le verbe : ma … ch.
A7ki belchwaya, men fadhlek|احكي بالشويّة، من فضلك|Parle doucement, s'il te plaît
Chnowa ma3neha hedhi ?|شنوّة معناها هاذي؟|Qu'est-ce que ça veut dire ?
Kifech t9oulou hedha bettounsi ?|كيفاش تقولو هاذا بالتونسي؟|Comment dites-vous ça en tunisien ?
Na7ki chwaya tounsi|نحكي شويّة تونسي|Je parle un peu tunisien
9a3ed net3allem|قاعد نتعلّم|Je suis en train d'apprendre|Une femme dit « 9a3da net3allem ».
9addech elwa9t tawa ?|قدّاش الوقت توّا؟|Quelle heure est-il maintenant ?
Njim nji ba3d chwaya|نجّم نجي بعد شويّة|Je peux venir dans un petit moment
Elyoum 3andi barcha khedma|اليوم عندي برشة خدمة|Aujourd'hui j'ai beaucoup de travail|« 3andi » : j'ai. « 3andek » : tu as.
Tawa narja3 lel dar|توّا نرجع للدار|Je rentre à la maison maintenant
Ena ta3eb, n7eb nerta7|أنا تاعب، نحب نرتاح|Je suis fatigué, je veux me reposer|Une femme dit « ta3ba ».
Chnowa bech ta3mel ellila ?|شنوّة باش تعمل الليلة؟|Que vas-tu faire ce soir ?|« Bech » devant le verbe marque le futur.
Njim nes'lek 3la 7aja ?|نجّم نسألك على حاجة؟|Je peux te demander quelque chose ?
Mouch mochkla|موش مشكلة|Pas de problème
Ey, m3ak el 7a9|إي، معاك الحق|Oui, tu as raison
Le, ma n7ebbech|لا، ما نحبّش|Non, je ne veux pas
Ma na3rafch|ما نعرفش|Je ne sais pas
Y3aychek, 3awentni barcha|يعيّشك، عاونتني برشة|Merci, tu m'as beaucoup aidé|« Y3aychek » : merci ou s'il te plaît, selon le moment.`,
d:[['Sami','3aslema, chna7welek ?','عسلامة، شنحوالك؟','Salut, comment vas-tu ?'],['Leïla','Labes, el 7amdoullah. Chneya jdidek ?','لاباس، الحمد لله. شنيّة جديدك؟','Ça va, Dieu merci. Quoi de neuf ?'],['Sami','Elyoum 3andi barcha khedma, ena ta3eb.','اليوم عندي برشة خدمة، أنا تاعب.','Aujourd’hui j’ai beaucoup de travail, je suis fatigué.'],['Leïla','Chnowa bech ta3mel ellila ?','شنوّة باش تعمل الليلة؟','Que vas-tu faire ce soir ?'],['Sami','Tawa narja3 lel dar, n7eb nerta7.','توّا نرجع للدار، نحب نرتاح.','Je rentre maintenant, je veux me reposer.']]},
{k:'fam',t:'La famille',c:'#c4392f',role:'ma tante tunisienne, chaleureuse, qui m’appelle pour prendre des nouvelles de toute la famille',l:['Présenter les siens','Prendre des nouvelles','À table','À la maison'],p:`
Hedhi 3ayelti|هاذي عايلتي|Voici ma famille
3andi khou w okht|عندي خو وأخت|J'ai un frère et une sœur
Khouya essghir ya9ra|خويا الصغير يقرا|Mon petit frère fait des études|« Ya9ra » : il lit, ou il étudie.
Okhti elkbira m3arsa|أختي الكبيرة معرّسة|Ma grande sœur est mariée
Baba ykhdem w ommi fel dar|بابا يخدم وأمّي في الدار|Mon père travaille et ma mère est à la maison
9addech 3omrou weldek ?|قدّاش عمرو ولدك؟|Quel âge a ton fils ?|Pour une fille : « 9addech 3morha bentek ? »
Chna7welha ommek ?|شنحوالها أمّك؟|Comment va ta mère ?
Sallemli 3la bouk|سلّملي على بوك|Passe le bonjour à ton père|« Baba » : mon père. « Bouk » : ton père.
Rabbi yfadhlek|ربّي يفضّلك|Que Dieu te garde|Un remerciement affectueux, très courant en famille.
Nkallemkom kol jom3a|نكلّمكم كل جمعة|Je vous appelle chaque semaine|« Jom3a » veut dire semaine, et aussi vendredi.
Wa9tech bech tjiw tzourouna ?|وقتاش باش تجيو تزورونا؟|Quand viendrez-vous nous voir ?
Ennes elkol labes|الناس الكل لاباس|Tout le monde va bien
Ija koul m3ana|إيجا كول معانا|Viens manger avec nous.
Elmekla bnina barcha|الماكلة بنينة برشة|Le repas est délicieux
Y3aychek, chba3t|يعيّشك، شبعت|Merci, je n'ai plus faim
Zidni chwaya, y3aychek|زيدني شويّة، يعيّشك|Ressers-moi un peu, s'il te plaît
Chkoun tayyeb elkosksi ?|شكون طيّب الكسكسي؟|Qui a préparé le couscous ?
Ya3tik essa77a|يعطيك الصحّة|Bravo, merci pour ton travail|Mot à mot : « qu'Il te donne la santé ». Se dit à qui a cuisiné ou travaillé.
Yezzi mel 7ess|يزّي من الحسّ|Arrête de faire du bruit|« Yezzi » : ça suffit.
Hayya nemchiw|هيّا نمشيو|Allez, on y va
Barra or9od, 3andek 9raya ghodwa|برّا ارقد، عندك قراية غدوة|Va dormir, tu as école demain
3awenni fel koujina|عاونّي في الكوجينة|Aide-moi à la cuisine
Win 7attit elmfete7 ?|وين حطّيت المفاتح؟|Où as-tu mis les clés ?
Mabrouk 3likom !|مبروك عليكم!|Félicitations à vous !`,
d:[['Tante','Chna7welha ommek ?','شنحوالها أمّك؟','Comment va ta mère ?'],['Moi','Labes, el 7amdoullah. Ennes elkol labes.','لاباس، الحمد لله. الناس الكل لاباس.','Bien, Dieu merci. Tout le monde va bien.'],['Tante','Wa9tech bech tjiw tzourouna ?','وقتاش باش تجيو تزورونا؟','Quand viendrez-vous nous voir ?'],['Moi','Fessif, nchallah.','في الصيف، إن شاء الله.','Cet été, si Dieu veut.'],['Tante','Behi, sallemli 3la bouk !','باهي، سلّملي على بوك!','D’accord, passe le bonjour à ton père !']]},
{k:'mar',t:'Au marché',c:'#c27a0a',role:'un marchand de fruits et légumes au marché central de Tunis, qui aime plaisanter et négocier',l:['Demander et acheter','Négocier','Payer','Au souk'],p:`
B9addech elkilo ?|بقدّاش الكيلو؟|C'est combien le kilo ?
A3tini kilo tmatem|أعطيني كيلو طماطم|Donne-moi un kilo de tomates
N7eb noss kilo zitoun|نحب نصّ كيلو زيتون|Je voudrais un demi-kilo d'olives|« N7eb » : je veux, et aussi j'aime.
3andek khobz skhoun ?|عندك خبز سخون؟|Tu as du pain chaud ?
Chnowa a7la ghalla 3andek ?|شنوّة أحلى غلّة عندك؟|Quels sont tes meilleurs fruits ?|« Ghalla » : les fruits en général.
Hedha yezzi, y3aychek|هاذا يزّي، يعيّشك|Ça suffit, merci
Ghali barcha !|غالي برشة!|C'est très cher !
Na99es chwaya fessoum|نقّص شويّة في السوم|Baisse un peu le prix
Chnowa ekher soum ?|شنوّة آخر سوم؟|Quel est ton dernier prix ?
Na3tik 3achra dnanir|نعطيك عشرة دنانير|Je te donne dix dinars
Behi, nekhou zouz|باهي، ناخو زوز|D'accord, j'en prends deux|« Zouz » : deux. « Behi » : bien, d'accord.
Tawa nchouf w narja3lek|توّا نشوف ونرجعلك|Je regarde et je reviens te voir|La façon polie de partir sans acheter.
Njim nkhalles bel karta ?|نجّم نخلّص بالكارتة؟|Je peux payer par carte ?
Ma 3andich sarf|ما عنديش صرف|Je n'ai pas de monnaie
9addech elkol ?|قدّاش الكل؟|Combien ça fait en tout ?
A3tini sachi, y3aychek|أعطيني ساشي، يعيّشك|Donne-moi un sac, s'il te plaît
Famma ghalta fel 7seb|فمّا غلطة في الحساب|Il y a une erreur dans le compte|« Famma » : il y a.
Rabbi y3inek|ربّي يعينك|Bon courage|À dire au vendeur en partant.
Nlawwej 3la souriya bidha|نلوّج على سوريّة بيضا|Je cherche une chemise blanche
Njim n9isha ?|نجّم نقيسها؟|Je peux l'essayer ?
3andek 9yes akbar ?|عندك قياس أكبر؟|Tu as une taille plus grande ?
Sghir 3liya|صغير عليّا|C'est trop petit pour moi
Famma loun ekher ?|فمّا لون آخر؟|Il y a une autre couleur ?
Hedhi makhdouma bel yed ?|هاذي مخدومة باليد؟|C'est fait à la main ?`,
d:[['Moi','B9addech elkilo ?','بقدّاش الكيلو؟','C’est combien le kilo ?'],['Marchand','B arb3a dnanir.','بأربعة دنانير.','Quatre dinars.'],['Moi','Ghali barcha ! Na99es chwaya.','غالي برشة! نقّص شويّة.','C’est très cher ! Baisse un peu.'],['Marchand','Behi, thletha dnanir, ekher soum.','باهي، ثلاثة دنانير، آخر سوم.','D’accord, trois dinars, dernier prix.'],['Moi','A3tini zouz kilo, y3aychek.','أعطيني زوز كيلو، يعيّشك.','Donne-moi deux kilos, s’il te plaît.']]},
{k:'tra',t:'Le travail',c:'#0d3f78',role:'mon nouveau collègue tunisien, curieux, pendant la pause',l:['Parler de son métier','Entre collègues','Retards et problèmes','L’entretien d’embauche'],p:`
Chnowa tekhdem ?|شنوّة تخدم؟|Que fais-tu dans la vie ?
Nekhdem fi charika|نخدم في شركة|Je travaille dans une entreprise
Bdit nekhdem eljom3a elli fetet|بديت نخدم الجمعة اللي فاتت|J'ai commencé à travailler la semaine dernière
Nlawwej 3la khedma|نلوّج على خدمة|Je cherche du travail
Nebda ettes3a mta3 essbe7|نبدا التسعة متاع الصباح|Je commence à neuf heures du matin|« Mta3 » : de, qui appartient à.
Nkammel elkhamsa|نكمّل الخمسة|Je finis à cinq heures
Njim nkallmek d9i9a ?|نجّم نكلّمك دقيقة؟|Je peux te parler une minute ?
3andna ejtime3 ghodwa|عندنا اجتماع غدوة|Nous avons une réunion demain
Eb3athli mail|ابعثلي مايل|Envoie-moi un mail
Elkhedma 7adhra|الخدمة حاضرة|Le travail est prêt
Mazelt ma kammaltech|مازلت ما كمّلتش|Je n'ai pas encore terminé
N7eb n3awnek|نحب نعاونك|Je veux t'aider
Bech nwakher chwaya|باش نوخّر شويّة|Je vais être un peu en retard
Same7ni, jit mwakher|سامحني، جيت موخّر|Pardon, je suis arrivé en retard|Une femme dit « mwakhra ».
Famma mochkla fel ordinateur|فمّا مشكلة في الأورديناتور|Il y a un problème avec l'ordinateur|Beaucoup de mots français vivent dans le tunisien.
Elyoum ma nejjemch nji|اليوم ما نجّمش نجي|Aujourd'hui je ne peux pas venir
N7eb nekhou 3otla|نحب ناخو عطلة|Je voudrais prendre un congé
Elpatron mouch hna|الباترون موش هنا|Le patron n'est pas là|« Mouch » : ne … pas, devant un nom, un adjectif ou un lieu.
Jit 3la khater elkhedma|جيت على خاطر الخدمة|Je viens pour l'emploi|« 3la khater » : pour, parce que.
3andi khamsa snin khebra|عندي خمسة سنين خبرة|J'ai cinq ans d'expérience
Na7ki fransi mli7|نحكي فرنسي مليح|Je parle bien français
9addech echchahriya ?|قدّاش الشهريّة؟|Quel est le salaire ?|De « chhar », le mois.
Wa9tech njim nebda ?|وقتاش نجّم نبدا؟|Quand puis-je commencer ?
Nestanna fi jawebkom|نستنّى في جوابكم|J'attends votre réponse`,
d:[['Collègue','3aslema, enti jdid houni ?','عسلامة، إنتي جديد هوني؟','Salut, tu es nouveau ici ?'],['Moi','Ey, bdit nekhdem eljom3a elli fetet.','إي، بديت نخدم الجمعة اللي فاتت.','Oui, j’ai commencé la semaine dernière.'],['Collègue','Mar7be bik ! 3andna ejtime3 ghodwa.','مرحبا بيك! عندنا اجتماع غدوة.','Bienvenue ! Nous avons une réunion demain.'],['Moi','Behi. Eb3athli mail, y3aychek.','باهي. ابعثلي مايل، يعيّشك.','D’accord. Envoie-moi un mail, s’il te plaît.'],['Collègue','Mouch mochkla.','موش مشكلة.','Pas de problème.']]},
{k:'adm',t:'Papiers et administration',c:'#7a2f5d',role:'un agent au guichet de la municipalité, poli mais pressé, à qui je demande un document',l:['Au guichet','Remplir un formulaire','Le passeport','Banque et logement'],p:`
7ajti b madhmoun wleda|حاجتي بمضمون ولادة|J'ai besoin d'un extrait de naissance
Mnin nechri tenber ?|منين نشري تنبر؟|Où puis-je acheter un timbre fiscal ?|« Mnin » : d'où, à quel endroit.
Chkoun ekher wa7ed fessaff ?|شكون آخر واحد في الصفّ؟|Qui est le dernier dans la file ?
Chnouma lewra9 elli yelzmouni ?|شنومة الوراق اللي يلزموني؟|Quels papiers me faut-il ?
Hak bita9et etta3rif|هاك بطاقة التعريف|Voici ma carte d'identité|« Hak » : tiens, voici.
Yelzemni noskha ?|يلزمني نسخة؟|Il me faut une photocopie ?
Kifech n3ammer elwar9a hedhi ?|كيفاش نعمّر الورقة هاذي؟|Comment remplir ce papier ?
Win nsa77a7 ?|وين نصحّح؟|Où dois-je signer ?
Esmi w la9bi maktoubin houni|إسمي ولقبي مكتوبين هوني|Mon prénom et mon nom sont écrits ici|« Esm » : prénom. « La9ab » : nom de famille.
Tnajjem t3awenni na9raha ?|تنجّم تعاونّي نقراها؟|Peux-tu m'aider à la lire ?
Famma ghalta fel esm|فمّا غلطة في الإسم|Il y a une erreur dans le prénom
Enti win mawloud ?|إنتي وين مولود؟|Où es-tu né ?|À une femme : « mawlouda ».
N7eb njadded elpaspor|نحب نجدّد الباسبور|Je voudrais renouveler le passeport
9addech yelzem wa9t ?|قدّاش يلزم وقت؟|Combien de temps faut-il ?
Wa9tech ya7dher ?|وقتاش يحضر؟|Quand sera-t-il prêt ?
3andi rendez-vous m3a el3achra|عندي رنديفو مع العشرة|J'ai rendez-vous à dix heures
Dhaya3t elpaspor mte3i|ضيّعت الباسبور متاعي|J'ai perdu mon passeport|« Mte3i » : à moi. « Mte3ek » : à toi.
Hezz war9tek w arja3 ghodwa|هزّ ورقتك وارجع غدوة|Prends ton papier et reviens demain|Une phrase que tu risques d'entendre au guichet.
N7eb n7ell compte|نحب نحلّ كونت|Je voudrais ouvrir un compte
N7eb nab3ath flous l Tounes|نحب نبعث فلوس لتونس|Je voudrais envoyer de l'argent en Tunisie|« Tounes » désigne à la fois Tunis et la Tunisie.
Nlawwej 3la dar lel kré|نلوّج على دار للكراء|Je cherche une maison à louer
9addech elkré fechchhar ?|قدّاش الكراء في الشهر؟|Quel est le loyer par mois ?
Fatouret eddhaw ghalia|فاتورة الضوّ غالية|La facture d'électricité est chère|« Dhaw » : la lumière, et l'électricité.
Win n9addem elmatlab ?|وين نقدّم المطلب؟|Où dois-je déposer la demande ?`,
d:[['Moi','3aslema, 7ajti b madhmoun wleda.','عسلامة، حاجتي بمضمون ولادة.','Bonjour, j’ai besoin d’un extrait de naissance.'],['Agent','3andek bita9et etta3rif ?','عندك بطاقة التعريف؟','Vous avez la carte d’identité ?'],['Moi','Ey, hak. Yelzemni tenber ?','إي، هاك. يلزمني تنبر؟','Oui, tenez. Il me faut un timbre ?'],['Agent','Le. Sa77a7 houni, y3aychek.','لا. صحّح هوني، يعيّشك.','Non. Signez ici, s’il vous plaît.'],['Moi','Behi. Wa9tech ya7dher ?','باهي. وقتاش يحضر؟','D’accord. Quand sera-t-il prêt ?']]},
{k:'caf',t:'Café et restaurant',c:'#a3471c',role:'un serveur dans un café de La Marsa',l:['Commander','Goûts et allergies','L’addition','Sortir entre amis'],p:`
9ahwa direct, y3aychek|قهوة ديراكت، يعيّشك|Un café au lait, s'il te plaît|« Direct » : c'est ainsi que l'on commande un café au lait.
N7eb tay bel na3na3|نحب تاي بالنعناع|Je voudrais un thé à la menthe
9addech men wa7ed entouma ?|قدّاش من واحد إنتوما؟|Combien de personnes êtes-vous ?
A7na arb3a|أحنا أربعة|Nous sommes quatre
A3tina elmenu|أعطينا المينو|Donne-nous la carte
Chnowa tensa7ni nekel ?|شنوّة تنصحني ناكل؟|Qu'est-ce que tu me conseilles de manger ?
Bla harissa, y3aychek|بلا هريسة، يعيّشك|Sans harissa, s'il te plaît|« Bla » : sans.
Hedha 7ar barcha|هاذا حار برشة|C'est très piquant
Ma nekelch ella7m|ما ناكلش اللحم|Je ne mange pas de viande
Zid chwaya mel7|زيد شويّة ملح|Ajoute un peu de sel
3andi 7asasiya mel 3dham|عندي حساسيّة من العظم|Je suis allergique aux œufs|« 3dham » : les œufs, en tunisien.
Bared, tnajjem tsakhnou ?|بارد، تنجّم تسخّنو؟|C'est froid, tu peux le réchauffer ?
El7seb, y3aychek|الحساب، يعيّشك|L'addition, s'il te plaît
Ena nkhalles|أنا نخلّص|C'est moi qui paie
Kol chay kan behi|كل شي كان باهي|Tout était bon
Chnowa code elwifi ?|شنوّة كود الويفي؟|Quel est le code du wifi ?
Win ettwalet ?|وين التوالات؟|Où sont les toilettes ?
Khalli elbe9i 3andek|خلّي الباقي عندك|Garde la monnaie
Hayya nechrbou 9ahwa|هيّا نشربو قهوة|Allons boire un café
Nestannek fel 9ahwa|نستنّاك في القهوة|Je t'attends au café|« 9ahwa » désigne la boisson et le lieu.
Tji m3ana ellila ?|تجي معانا الليلة؟|Tu viens avec nous ce soir ?
Ma nejjemch, 3andi 9adhya|ما نجّمش، عندي قضية|Je ne peux pas, j'ai une course à faire
Ne7kiw men ba3d|نحكيو من بعد|On en parle plus tard
Tfarrejt fel match ?|تفرّجت في الماتش؟|Tu as regardé le match ?`,
d:[['Serveur','3aslema, chnowa techreb ?','عسلامة، شنوّة تشرب؟','Bonjour, que veux-tu boire ?'],['Moi','N7eb tay bel na3na3, y3aychek.','نحب تاي بالنعناع، يعيّشك.','Je voudrais un thé à la menthe, s’il te plaît.'],['Serveur','W tekel 7aja ?','وتاكل حاجة؟','Et tu manges quelque chose ?'],['Moi','Ey, brika, ama bla harissa.','إي، بريكة، أما بلا هريسة.','Oui, une brik, mais sans harissa.'],['Serveur','7adher, d9i9a w njik.','حاضر، دقيقة ونجيك.','Entendu, une minute et j’arrive.']]},
{k:'dep',t:'Se déplacer',c:'#0b7285',role:'un chauffeur de taxi de Tunis qui aime discuter pendant le trajet',l:['Demander son chemin','Taxi, louage et bus','Le voyage','Les imprévus'],p:`
Win elma7atta ?|وين المحطّة؟|Où est la station ?
Emchi toul, w ba3d dour 3al ymin|امشي طول، وبعد دور عاليمين|Va tout droit, puis tourne à droite
Dour 3al ysar|دور عاليسار|Tourne à gauche
B3id men houni ?|بعيد من هوني؟|C'est loin d'ici ?
9rib, khamsa d9aye9 3la se9ik|قريب، خمسة دقايق على ساقيك|C'est près, cinq minutes à pied|« 3la se9ik » : à pied, mot à mot « sur tes jambes ».
Dho3t, tnajjem t3awenni ?|ضعت، تنجّم تعاونّي؟|Je suis perdu, tu peux m'aider ?
Hezzni lel médina|هزّني للمدينة|Emmène-moi à la médina
7ell elcompteur, y3aychek|حلّ الكونتور، يعيّشك|Mets le compteur, s'il te plaît
A9ef houni|أقف هوني|Arrête-toi ici
Famma blasa fel louage ?|فمّا بلاصة في اللواج؟|Il y a une place dans le louage ?|Le louage : taxi collectif entre les villes, qui part une fois plein.
Wa9tech tokhrej elkar ?|وقتاش تخرج الكار؟|Quand part le bus ?
9addech etteskra l Sousa ?|قدّاش التسكرة لسوسة؟|Combien coûte le billet pour Sousse ?
Ettayara twakhret|الطيّارة توخّرت|L'avion a pris du retard
Ma l9itch valizti|ما لقيتش فاليزتي|Je n'ai pas trouvé ma valise
3andi réservation|عندي ريزرفاسيون|J'ai une réservation
No93dou jom3a fi Tounes|نقعدو جمعة في تونس|Nous restons une semaine en Tunisie
Jina men Fransa elbere7|جينا من فرنسا البارح|Nous sommes arrivés de France hier
Mraw7in nhar essebt|مروّحين نهار السبت|Nous rentrons samedi
Elkarhba wa9fet|الكرهبة وقفت|La voiture s'est arrêtée|« Karhba » : voiture, un mot typiquement tunisien.
Win a9reb kiosque essence ?|وين أقرب كيوسك إيسانس؟|Où est la station-service la plus proche ?
Ethniya msakra|الثنيّة مسكّرة|La route est fermée
Rod belek !|ردّ بالك!|Fais attention !
Ena mazroub|أنا مزروب|Je suis pressé|Une femme dit « mazrouba ».
Nousel ba3d noss se3a|نوصل بعد نصّ ساعة|J'arrive dans une demi-heure`,
d:[['Moi','3aslema, hezzni lel médina.','عسلامة، هزّني للمدينة.','Bonjour, emmène-moi à la médina.'],['Chauffeur','Tfadhel, arkeb.','تفضّل، اركب.','Je t’en prie, monte.'],['Moi','B3id men houni ? Ena mazroub.','بعيد من هوني؟ أنا مزروب.','C’est loin d’ici ? Je suis pressé.'],['Chauffeur','Le, 9rib. 3achra d9aye9.','لا، قريب. عشرة دقايق.','Non, c’est près. Dix minutes.'],['Moi','Behi, a9ef houni, y3aychek.','باهي، أقف هوني، يعيّشك.','Très bien, arrête-toi ici, s’il te plaît.']]},
{k:'san',t:'Santé et émotions',c:'#34449c',role:'un médecin tunisien calme et rassurant qui me demande ce que j’ai (simple jeu de rôle de langue, sans conseil médical)',l:['Chez le médecin','À la pharmacie','En cas d’urgence','Dire ce que l’on ressent'],p:`
Ena mridh, n7eb nchouf tbib|أنا مريض، نحب نشوف طبيب|Je suis malade, je veux voir un médecin|Une femme dit « mridha ».
Rasi youja3 fiya|راسي يوجع فيّا|J'ai mal à la tête
Kerchi touja3 fiya|كرشي توجع فيّا|J'ai mal au ventre|« Kerch » est féminin, d'où « touja3 ».
3andi skhana|عندي سخانة|J'ai de la fièvre
Men wa9tech hakka ?|من وقتاش هكّا؟|Depuis quand c'est comme ça ?
Mel bere7 fel lil|من البارح في الليل|Depuis hier soir
Win a9reb farmasi ?|وين أقرب فرمسي؟|Où est la pharmacie la plus proche ?
3andek dwe lel ko7a ?|عندك دوا للكحّة؟|Tu as un médicament pour la toux ?
9addech men marra fennhar ?|قدّاش من مرّة في النهار؟|Combien de fois par jour ?
9bal elmekla walla ba3dha ?|قبل الماكلة ولّا بعدها؟|Avant le repas ou après ?
Nekhou fi dwe ekher|ناخو في دوا آخر|Je prends un autre médicament
Rabbi yechfik|ربّي يشفيك|Bon rétablissement
3awnouni !|عاونوني!|Aidez-moi !
Kallem elis3af !|كلّم الإسعاف!|Appelle les secours !|En Tunisie, le SAMU répond au 190.
Ta7 w twajja3|طاح وتوجّع|Il est tombé et s'est fait mal
Ma nejjemch netnaffes|ما نجّمش نتنفّس|Je n'arrive pas à respirer
Win essbitar ?|وين السبيطار؟|Où est l'hôpital ?
Tawa wallit khir|توّا ولّيت خير|Je vais mieux maintenant
Chbik ?|شبيك؟|Qu'est-ce que tu as ?
Ena fer7an barcha|أنا فرحان برشة|Je suis très content|Une femme dit « fer7ana ».
Ena m9alla9|أنا مقلّق|Je suis contrarié|Une femme dit « m9al9a ».
Ma tkhafech, kol chay behi|ما تخافش، كل شي باهي|N'aie pas peur, tout va bien
T3ebt mel khedma|تعبت من الخدمة|Je suis fatigué du travail
Khoudh ra7tek|خوذ راحتك|Prends ton temps`,
d:[['Médecin','Chbik ? Chnowa youja3 fik ?','شبيك؟ شنوّة يوجع فيك؟','Qu’avez-vous ? Où avez-vous mal ?'],['Moi','Rasi youja3 fiya w 3andi skhana.','راسي يوجع فيّا وعندي سخانة.','J’ai mal à la tête et j’ai de la fièvre.'],['Médecin','Men wa9tech hakka ?','من وقتاش هكّا؟','Depuis quand ?'],['Moi','Mel bere7 fel lil.','من البارح في الليل.','Depuis hier soir.'],['Médecin','Ma tkhafech. Rabbi yechfik.','ما تخافش. ربّي يشفيك.','N’ayez pas peur. Bon rétablissement.']]}
];
const SONS=[['3','ع','Une contraction au fond de la gorge','3aslema','عسلامة','bonjour'],['7','ح','Un h soufflé, comme sur une vitre','7out','حوت','poisson'],['9','ق','Un k prononcé très en arrière','9ahwa','قهوة','café'],['kh','خ','La jota espagnole, le ch de Bach','khobz','خبز','pain'],['gh','غ','Le r français de Paris','ghodwa','غدوة','demain'],['r','ر','Un r roulé, comme en italien','barcha','برشة','beaucoup'],['ch','ش','Comme dans chat','chkoun','شكون','qui'],['dh','ذ / ض','Le th anglais de this','hedha','هاذا','ceci'],['th','ث','Le th anglais de think','thletha','ثلاثة','trois'],['ou','و','Toujours ou, jamais o-u','Tounes','تونس','Tunis, Tunisie']];
