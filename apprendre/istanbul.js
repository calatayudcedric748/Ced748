// =====================================================================
// Istanbul : scènes propres à la ville + carte interactive
// =====================================================================

const SCENES_ISTANBUL = [
  S("En vapur vers Kadıköy", "Vapurda", "⛴️", "bateau", ["#0077b6", "#90e0ef"], ["mehmet", "camille"], "bogaz/", [
    [1, "Affedersiniz, bu vapur Kadıköy'e gidiyor mu?", "Excusez-moi, ce ferry va à Kadıköy ?"],
    [0, "Evet, yirmi dakika sürer. İlk defa mı biniyorsunuz?", "Oui, ça prend vingt minutes. C'est la première fois que vous le prenez ?"],
    [1, "Evet! Manzara inanılmaz.", "Oui ! La vue est incroyable."],
    [0, "Martılara simit atmayı unutmayın!", "N'oubliez pas de lancer du simit aux mouettes !"],
    [1, "Çay da satıyorlar mı?", "Ils vendent du thé aussi ?"],
    [0, "Tabii, çaycı birazdan gelir. Vapurda çay bir gelenektir.", "Bien sûr, le vendeur de thé va passer. Le thé sur le ferry, c'est une tradition."],
    [1, "Şu büyük cami hangisi?", "Quelle est cette grande mosquée, là-bas ?"],
    [0, "Süleymaniye Camii. Mimar Sinan'ın eseri.", "La mosquée Süleymaniye. C'est l'œuvre de l'architecte Sinan."]
  ]),
  S("Croisière sur le Bosphore", "Boğaz turu", "🌉", "bateau", ["#03045e", "#00b4d8"], ["guide", "thomas"], "bogaz/", [
    [0, "Hoş geldiniz! Şimdi Boğaziçi'nde yolculuk ediyoruz.", "Bienvenue ! Nous naviguons maintenant sur le Bosphore."],
    [1, "Sağdaki saray hangisi?", "Quel est le palais à droite ?"],
    [0, "Dolmabahçe Sarayı. Atatürk burada vefat etti.", "Le palais de Dolmabahçe. Atatürk y est mort."],
    [1, "Sol taraf Asya mı?", "Le côté gauche, c'est l'Asie ?"],
    [0, "Evet! Bir kıyı Avrupa, diğeri Asya.", "Oui ! Une rive est en Europe, l'autre en Asie."],
    [1, "Şu köprünün adı ne?", "Comment s'appelle ce pont ?"],
    [0, "Boğaziçi Köprüsü. Gece ışıkları çok güzel.", "Le pont du Bosphore. Ses lumières sont magnifiques la nuit."],
    [1, "Ne kadar güzel bir şehir!", "Quelle belle ville !"]
  ]),
  S("Visiter une mosquée", "Camiyi ziyaret", "🕌", "monument", ["#1d3557", "#a8dadc"], ["hasan", "julie"], "sultanahmet/", [
    [1, "Affedersiniz, camiye girebilir miyim?", "Excusez-moi, je peux entrer dans la mosquée ?"],
    [0, "Tabii kızım, ama namaz saatinde değil.", "Bien sûr ma fille, mais pas à l'heure de la prière."],
    [1, "Nasıl giyinmem lazım?", "Comment dois-je m'habiller ?"],
    [0, "Başınızı örtün ve ayakkabılarınızı çıkarın.", "Couvrez-vous la tête et enlevez vos chaussures."],
    [1, "Eşarbım yok...", "Je n'ai pas de foulard…"],
    [0, "Girişte ücretsiz veriyorlar.", "On en donne gratuitement à l'entrée."],
    [1, "İçeride fotoğraf çekebilir miyim?", "Je peux prendre des photos à l'intérieur ?"],
    [0, "Evet, ama sessiz olun ve flaş kullanmayın.", "Oui, mais restez silencieuse et n'utilisez pas le flash."]
  ]),
  S("Le marchand de tapis", "Halıcıda", "🧶", "magasin", ["#9d0208", "#ffba08"], ["kemal", "pierre"], "kapalicarsi/", [
    [0, "Buyurun, içeri gelin! Bir çay içer misiniz?", "Entrez, je vous en prie ! Vous boirez bien un thé ?"],
    [1, "Teşekkürler. Sadece bakıyorum.", "Merci. Je regarde seulement."],
    [0, "Bu halı el yapımı, yüz yıllık bir desen.", "Ce tapis est fait main, c'est un motif centenaire."],
    [1, "Çok güzel. Yün mü, ipek mi?", "Il est très beau. En laine ou en soie ?"],
    [0, "Yün. İpek olanlar daha pahalı.", "En laine. Ceux en soie sont plus chers."],
    [1, "Fransa'ya kargo yapıyor musunuz?", "Vous l'expédiez en France ?"],
    [0, "Tabii, iki haftada evinizde olur.", "Bien sûr, il sera chez vous en deux semaines."],
    [1, "Biraz düşüneyim, sonra gelirim.", "Je vais réfléchir un peu, je reviendrai."]
  ]),
  S("Vélo aux îles des Princes", "Adalarda bisiklet", "🚲", "parc", ["#2a9d8f", "#e9c46a"], ["elif", "hugo"], "adalar/", [
    [0, "Adada araba yok, her yere bisikletle gidiyoruz!", "Il n'y a pas de voitures sur l'île, on va partout à vélo !"],
    [1, "Harika! Bisikleti nereden kiralıyoruz?", "Génial ! On loue les vélos où ?"],
    [0, "İskelenin yanında, saatlik kiralanıyor.", "À côté de l'embarcadère, à l'heure."],
    [1, "Tepeye çıkmak zor mu?", "C'est dur de monter la colline ?"],
    [0, "Biraz yokuş var, ama manzarası muhteşem.", "Ça monte un peu, mais la vue est magnifique."],
    [1, "Şu eski ahşap evler çok güzel.", "Ces vieilles maisons en bois sont très belles."],
    [0, "Evet, çoğu yüz yıllık köşk.", "Oui, la plupart sont des demeures centenaires."],
    [1, "Dönüşte denize girelim mi?", "Au retour, on se baigne ?"],
    [0, "Tabii, mayonu unutmadın, değil mi?", "Bien sûr, tu n'as pas oublié ton maillot, j'espère ?"]
  ]),
  S("Sandwich au poisson", "Balık ekmek", "🐟", "marche", ["#0096c7", "#ffd166"], ["poisson", "karim"], "eminonu/", [
    [0, "Balık ekmek! Sıcak sıcak balık ekmek!", "Sandwich au poisson ! Tout chaud !"],
    [1, "Bir tane lütfen. İçinde ne var?", "Un, s'il vous plaît. Qu'est-ce qu'il y a dedans ?"],
    [0, "Izgara uskumru, soğan, marul ve domates.", "Du maquereau grillé, de l'oignon, de la salade et de la tomate."],
    [1, "Limon da koyar mısınız?", "Vous pouvez mettre du citron aussi ?"],
    [0, "Tabii! Turşu suyu da ister misiniz?", "Bien sûr ! Vous voulez aussi du jus de pickles ?"],
    [1, "Turşu suyu mu? Hiç içmedim.", "Du jus de pickles ? Je n'en ai jamais bu."],
    [0, "Deneyin, balıkla çok yakışır!", "Goûtez, ça va très bien avec le poisson !"],
    [1, "Mmm, ekşi ama güzel!", "Mmm, c'est acide mais bon !"]
  ]),
  S("Kumpir à Ortaköy", "Ortaköy'de kumpir", "🥔", "marche", ["#ff7b00", "#ffea00"], ["vendeur", "sophie"], "ortakoy/", [
    [0, "Kumpir ister misiniz? En büyüğü bizde!", "Vous voulez un kumpir ? Les plus gros, c'est chez nous !"],
    [1, "Kumpir ne?", "C'est quoi, un kumpir ?"],
    [0, "Fırında patates, içine tereyağı ve kaşar.", "Une pomme de terre au four, avec du beurre et du fromage dedans."],
    [1, "Hangi malzemeleri koyabilirim?", "Qu'est-ce que je peux mettre dedans ?"],
    [0, "Mısır, zeytin, sosis, rus salatası, turşu... Hepsi!", "Du maïs, des olives, des saucisses, de la salade russe, des pickles… Tout !"],
    [1, "Mısır, zeytin ve turşu olsun.", "Du maïs, des olives et des pickles."],
    [0, "Ketçap, mayonez?", "Ketchup, mayonnaise ?"],
    [1, "Biraz mayonez. Köprü manzarasıyla yiyeceğim!", "Un peu de mayonnaise. Je vais le manger avec vue sur le pont !"]
  ]),
  S("L'antiquaire de Balat", "Balat'ta antikacı", "🏺", "magasin", ["#e76f51", "#2a9d8f"], ["hasan", "ines"], "balat/", [
    [1, "Merhaba, bu renkli evler çok güzel!", "Bonjour, ces maisons colorées sont magnifiques !"],
    [0, "Balat'a hoş geldiniz! İstanbul'un en eski mahallelerinden biri.", "Bienvenue à Balat ! C'est l'un des plus vieux quartiers d'Istanbul."],
    [1, "Bu eski radyo kaç yaşında?", "Quel âge a cette vieille radio ?"],
    [0, "Altmış yıllık, hâlâ çalışıyor!", "Soixante ans, et elle marche encore !"],
    [1, "Şu fincan takımı da çok güzel.", "Ce service à café est très joli aussi."],
    [0, "Türk kahvesi fincanları. Gümüş zarflı.", "Des tasses à café turc. Avec des supports en argent."],
    [1, "İkisini birlikte alsam indirim olur mu?", "Si je prends les deux, vous me faites une réduction ?"],
    [0, "Sizin için olur. Güle güle kullanın!", "Pour vous, d'accord. Profitez-en bien !"]
  ])
];

// Lieux des 9 premières scènes
// ===================== Nouveaux quartiers =====================
SCENES_ISTANBUL.push(
  S("Visiter la forteresse", "Rumeli Hisarı'nda", "🏰", "monument", ["#5c4033", "#d4a373"], ["guide", "hugo"], "rumelihisari/", [
    [0, "Bu kale 1452'de, sadece dört ayda yapıldı.", "Cette forteresse a été construite en 1452, en seulement quatre mois."],
    [1, "Dört ayda mı? İnanılmaz!", "En quatre mois ? Incroyable !"],
    [0, "Fatih Sultan Mehmet, İstanbul'u fethetmeden önce yaptırdı.", "Mehmet le Conquérant l'a fait construire avant de conquérir Istanbul."],
    [1, "Kulelere çıkabilir miyiz?", "On peut monter dans les tours ?"],
    [0, "Evet, ama merdivenler dik. Dikkatli olun.", "Oui, mais les escaliers sont raides. Faites attention."],
    [1, "Yukarıdan köprü de görünüyor mu?", "On voit aussi le pont d'en haut ?"],
    [0, "Tabii, Fatih Sultan Mehmet Köprüsü tam karşınızda.", "Bien sûr, le pont Fatih Sultan Mehmet est juste en face de vous."]
  ]),
  S("Pêcher sur le quai", "Sahilde balık tutmak", "🎣", "plage", ["#023e8a", "#48cae4"], ["hasan", "thomas"], "rumelihisari/", [
    [1, "Günaydın amca, balık var mı bugün?", "Bonjour monsieur, il y a du poisson aujourd'hui ?"],
    [0, "Biraz var. Üç istavrit tuttum.", "Un peu. J'ai attrapé trois chinchards."],
    [1, "Hangi yemi kullanıyorsunuz?", "Quel appât utilisez-vous ?"],
    [0, "Karides. Sabah erken saatler en iyisi.", "De la crevette. Tôt le matin, c'est le meilleur moment."],
    [1, "Denemek istiyorum ama oltam yok.", "J'aimerais essayer, mais je n'ai pas de canne à pêche."],
    [0, "Al, benimkini dene. Yavaşça çek, acele etme.", "Tiens, essaie la mienne. Tire doucement, ne te presse pas."],
    [1, "Bir şey var! Tuttum galiba!", "Il y a quelque chose ! Je crois que j'en ai attrapé un !"]
  ]),
  S("Glace au bord du Bosphore", "Bebek'te dondurma", "🍦", "cafe", ["#ff8fab", "#ffe5ec"], ["vendeuse", "camille"], "bebek/", [
    [0, "Hoş geldiniz! Hangi tadı istersiniz?", "Bienvenue ! Quel parfum voulez-vous ?"],
    [1, "Fıstıklı ve kaymaklı lütfen.", "Pistache et crème, s'il vous plaît."],
    [0, "Külahta mı, kapta mı?", "En cornet ou en pot ?"],
    [1, "Külahta. Kaç top alabilirim?", "En cornet. Je peux prendre combien de boules ?"],
    [0, "İki top doksan lira, üç top yüz otuz lira.", "Deux boules, quatre-vingt-dix livres ; trois boules, cent trente livres."],
    [1, "İki top yeterli. Sahilde yemek istiyorum.", "Deux boules, ça suffit. Je veux la manger au bord de l'eau."],
    [0, "Çok güzel bir fikir. Afiyet olsun!", "Très bonne idée. Bon appétit !"]
  ]),
  S("Courir le long de la côte", "Sahilde koşu", "🏃", "plage", ["#2a9d8f", "#e9f5db"], ["deniz", "ines"], "bebek/", [
    [0, "Her sabah burada mı koşuyorsun?", "Tu cours ici tous les matins ?"],
    [1, "Haftada üç kez. Manzara çok motive edici.", "Trois fois par semaine. La vue est très motivante."],
    [0, "Ben Arnavutköy'e kadar koşuyorum. Beş kilometre.", "Moi, je cours jusqu'à Arnavutköy. Cinq kilomètres."],
    [1, "Beraber koşalım mı? Ama yavaş!", "On court ensemble ? Mais lentement !"],
    [0, "Tamam! Sonra simit ve çay, söz mü?", "D'accord ! Et après, simit et thé, promis ?"],
    [1, "Söz! Bu en güzel ödül.", "Promis ! C'est la meilleure récompense."]
  ]),
  S("Thé au café Pierre Loti", "Pierre Loti'de çay", "🫖", "cafe", ["#6a4c93", "#f1e3c8"], ["serveur", "julie"], "eyup/", [
    [1, "Merhaba, manzaralı bir masa var mı?", "Bonjour, vous avez une table avec vue ?"],
    [0, "Var, buyurun. Haliç'in tamamını görebilirsiniz.", "Oui, je vous en prie. Vous pouvez voir toute la Corne d'Or."],
    [1, "Pierre Loti kimdi?", "Qui était Pierre Loti ?"],
    [0, "Fransız bir yazardı. İstanbul'u çok severdi, burada çay içerdi.", "C'était un écrivain français. Il adorait Istanbul et buvait du thé ici."],
    [1, "Ne güzel! O zaman bir çay lütfen.", "C'est beau ! Alors un thé, s'il vous plaît."],
    [0, "Semaverden taze çay geliyor.", "Un thé frais du samovar arrive."]
  ]),
  S("Prendre le téléphérique", "Teleferiğe binmek", "🚡", "gare", ["#3a86ff", "#caf0f8"], ["guichet", "karim"], "eyup/", [
    [1, "Teleferik nereden kalkıyor?", "D'où part le téléphérique ?"],
    [0, "Hemen şuradan. İstanbulkart'ınız var mı?", "Juste là. Vous avez une İstanbulkart ?"],
    [1, "Evet, var. Yolculuk ne kadar sürüyor?", "Oui. Le trajet dure combien de temps ?"],
    [0, "Sadece üç dakika ama manzarası harika.", "Seulement trois minutes, mais la vue est magnifique."],
    [1, "Dönüşte yürüyerek inebilir miyim?", "Au retour, je peux redescendre à pied ?"],
    [0, "Tabii, mezarlığın içinden güzel bir yol var.", "Bien sûr, il y a un joli chemin à travers le cimetière."]
  ]),
  S("Au palais de Beylerbeyi", "Beylerbeyi Sarayı'nda", "🏛️", "musee", ["#bc6c25", "#fefae0"], ["guide", "sophie"], "beylerbeyi/", [
    [0, "Bu saray sultanların yazlık sarayıydı.", "Ce palais était la résidence d'été des sultans."],
    [1, "İçeride fotoğraf çekebilir miyim?", "Je peux prendre des photos à l'intérieur ?"],
    [0, "Maalesef hayır, ama bahçede çekebilirsiniz.", "Malheureusement non, mais vous pouvez dans le jardin."],
    [1, "Şu avizeler çok büyük!", "Ces lustres sont immenses !"],
    [0, "Bohem kristalinden. Fransız imparatoriçe Eugénie de burada kaldı.", "En cristal de Bohême. L'impératrice française Eugénie a séjourné ici."],
    [1, "Gerçekten mi? Hiç bilmiyordum.", "Vraiment ? Je ne le savais pas du tout."]
  ]),
  S("Petit-déjeuner sous le pont", "Köprü altında kahvaltı", "🍳", "restaurant", ["#e76f51", "#fff1e6"], ["serveuse", "pierre"], "beylerbeyi/", [
    [0, "Günaydın! Serpme kahvaltı mı istersiniz?", "Bonjour ! Vous voulez un petit-déjeuner turc complet ?"],
    [1, "Serpme kahvaltı nedir?", "C'est quoi, un « serpme kahvaltı » ?"],
    [0, "Masaya birçok küçük tabak geliyor: peynir, zeytin, bal, kaymak, menemen...", "On apporte plein de petites assiettes : fromage, olives, miel, crème, menemen…"],
    [1, "Harika, iki kişilik lütfen. Bir de çay.", "Parfait, pour deux personnes s'il vous plaît. Et du thé."],
    [0, "Çay sınırsız. Bitince söyleyin!", "Le thé est à volonté. Dites-moi quand c'est fini !"],
    [1, "Bu manzarayla kahvaltı bir rüya gibi.", "Un petit-déjeuner avec cette vue, c'est comme un rêve."]
  ]),
  S("Sur la colline de Çamlıca", "Çamlıca Tepesi'nde", "⛰️", "monument", ["#386641", "#d8f3dc"], ["kemal", "camille"], "camlica/", [
    [1, "Burası İstanbul'un en yüksek yeri mi?", "C'est l'endroit le plus haut d'Istanbul ?"],
    [0, "Neredeyse. Buradan iki kıtayı da görürsünüz.", "Presque. D'ici, on voit les deux continents."],
    [1, "Şu büyük cami yeni mi?", "Cette grande mosquée est récente ?"],
    [0, "Evet, Çamlıca Camii. Türkiye'nin en büyük camisi.", "Oui, la mosquée de Çamlıca. C'est la plus grande mosquée de Turquie."],
    [1, "Ya şu uzun kule?", "Et cette grande tour ?"],
    [0, "Televizyon kulesi. Tepesinde bir restoran var.", "C'est la tour de télévision. Il y a un restaurant au sommet."]
  ]),
  S("Pique-nique en famille", "Ailece piknik", "🧺", "plage", ["#80b918", "#f1f7ed"], ["fatma", "julie"], "camlica/", [
    [0, "Kızım, gel otur! Börek yaptım.", "Ma fille, viens t'asseoir ! J'ai fait du börek."],
    [1, "Çok teşekkür ederim, çok naziksiniz.", "Merci beaucoup, vous êtes très gentille."],
    [0, "Ispanaklı mı seversin, peynirli mi?", "Tu préfères aux épinards ou au fromage ?"],
    [1, "İkisini de denemek istiyorum!", "Je veux goûter les deux !"],
    [0, "Al bakalım. Bir de dolma var, annemin tarifi.", "Tiens. Il y a aussi des dolmas, la recette de ma mère."],
    [1, "Türk misafirperverliği gerçekten harika.", "L'hospitalité turque est vraiment formidable."]
  ]),
  S("Coucher de soleil à Moda", "Moda'da gün batımı", "🌅", "plage", ["#f77f00", "#fcbf49"], ["can", "sophie"], "moda/", [
    [0, "Gün batımını izlemek için en güzel yer burası.", "C'est le plus bel endroit pour regarder le coucher du soleil."],
    [1, "Haklısın, gökyüzü turuncu oldu.", "Tu as raison, le ciel est devenu orange."],
    [0, "Şuradaki adalar Prens Adaları.", "Les îles là-bas, ce sont les îles des Princes."],
    [1, "Hafta sonu oraya gidelim mi?", "On y va ce week-end ?"],
    [0, "Olur! Cumartesi sabah vapura bineriz.", "D'accord ! On prendra le ferry samedi matin."],
    [1, "Şimdi de bir çay içelim mi?", "Et maintenant, on boit un thé ?"]
  ]),
  S("Au salon de thé historique", "Tarihi çay bahçesinde", "🍰", "cafe", ["#9c6644", "#ede0d4"], ["serveur", "thomas"], "moda/", [
    [1, "Bu pastane çok eski mi?", "Cette pâtisserie est très ancienne ?"],
    [0, "Yetmiş yıllık. Dondurmamız çok meşhur.", "Elle a soixante-dix ans. Notre glace est très célèbre."],
    [1, "O zaman bir dondurma ve bir Türk kahvesi.", "Alors une glace et un café turc."],
    [0, "Kahveniz şekerli mi olsun, sade mi?", "Votre café, sucré ou nature ?"],
    [1, "Orta şekerli lütfen.", "Moyennement sucré, s'il vous plaît."],
    [0, "Kahvenin yanında lokum da veriyoruz.", "Avec le café, on vous sert aussi un loukoum."]
  ]),
  S("Shopping avenue Bağdat", "Bağdat Caddesi'nde alışveriş", "👜", "magasin", ["#7b2cbf", "#e0aaff"], ["vendeuse", "ines"], "bagdat/", [
    [1, "Bu çantanın başka rengi var mı?", "Vous avez ce sac dans une autre couleur ?"],
    [0, "Siyah ve kahverengi var. Bakmak ister misiniz?", "Il y a du noir et du marron. Vous voulez voir ?"],
    [1, "Kahverengiyi görebilir miyim?", "Je peux voir le marron ?"],
    [0, "Tabii. Gerçek deri, Türkiye'de üretildi.", "Bien sûr. C'est du vrai cuir, fabriqué en Turquie."],
    [1, "Çok güzel. Kartla ödeyebilir miyim?", "Il est très beau. Je peux payer par carte ?"],
    [0, "Tabii. Taksit de yapabiliriz.", "Bien sûr. On peut aussi le faire en plusieurs fois."]
  ]),
  S("Louer un vélo", "Bisiklet kiralamak", "🚲", "rue", ["#06d6a0", "#e8fff6"], ["technicien", "hugo"], "bagdat/", [
    [1, "Merhaba, bir saatliğine bisiklet kiralamak istiyorum.", "Bonjour, je voudrais louer un vélo pour une heure."],
    [0, "Saatlik altmış lira. Kask da veriyoruz.", "C'est soixante livres de l'heure. On vous donne aussi un casque."],
    [1, "Sahil yolunda bisiklet yolu var mı?", "Il y a une piste cyclable sur la route côtière ?"],
    [0, "Var, Caddebostan'dan Bostancı'ya kadar.", "Oui, de Caddebostan jusqu'à Bostancı."],
    [1, "Harika. Kimliğimi bırakmam lazım mı?", "Super. Je dois laisser ma pièce d'identité ?"],
    [0, "Evet, döndüğünüzde geri veririm. İyi sürüşler!", "Oui, je vous la rends à votre retour. Bonne balade !"]
  ])
);

const LIEUX_DEPART_IST = {
  "Au café": "galata", "Se présenter": "sultanahmet", "Au marché": "kadikoy", "En taxi": "taksim", "À l'hôtel": "sultanahmet",
  "Demander son chemin": "sultanahmet", "Au restaurant": "eminonu", "Acheter des vêtements": "nisantasi", "À la pharmacie": "besiktas"
};
DIALOGUES.forEach(d => { d.lieu = LIEUX_DEPART_IST[d.titre] || "taksim"; });
DIALOGUES.push(...SCENES_PLUS, ...SCENES_COMMUNES, ...SCENES_ISTANBUL);
DIALOGUES.forEach(d => { if (!d.lieu) d.lieu = d.ist; });

const CARTE = {
  ville: "Istanbul",
  cle: "turc-rencontres-v1",
  textes: {
    titre: "Carte d'Istanbul", sousTitre: "Promène-toi dans la ville et rencontre ses habitants",
    carte: "🗺️ Carte", liste: "📋 Toutes les scènes", rencontres: "rencontres", toi: "Toi",
    choisir: "Touche un quartier pour voir qui tu peux y rencontrer.", avec: "Avec", vue: "✓ Vue", nouvelle: "Nouvelle",
    termine: "Quartier terminé !",
    balade: "Se promener à", baladeAide: "Rue en 3D : marche et va parler aux habitants", retour: "← Carte",
    parler: "Parler à", astuce: "Utilise le joystick (ou les flèches) pour marcher. Touche un habitant pour aller le voir.",
    chargement: "Construction du quartier…",
    quartiers: "quartiers", legNeuf: "À découvrir", legEnCours: "En cours", legFini: "Terminé",
    doubleTouche: "💡 Astuce : touche deux fois un quartier sur la carte pour t'y promener directement."
  },
  style: "istanbul",
  boussole: { x: 36, y: 562 },
  joueur: { voix: 1, avatar: { peau: "#f3cfb3", cheveux: "#6b3e26", coiffure: "court", haut: "#e63946", bas: "#264653", yeux: "#3a6b35" } },
  fond: "#f4ecd8", eau: "#8ecdf0",
  // décor de la carte (SVG, viewBox 0 0 400 600)
  svg: `
    <rect width="400" height="600" fill="#f4ecd8"/>
    <circle cx="140" cy="120" r="55" fill="#cfe5b5"/><circle cx="95" cy="160" r="35" fill="#cfe5b5"/>
    <circle cx="330" cy="150" r="45" fill="#cfe5b5"/><circle cx="300" cy="330" r="22" fill="#cfe5b5"/>
    <path d="M0,0 H400 V55 C360,62 330,48 300,40 C288,36 280,30 274,24 C250,42 200,52 150,48 C100,44 50,58 0,52 Z" fill="var(--eau)"/>
    <path d="M276,30 C268,80 258,120 250,160 C242,200 236,230 232,260 C228,300 238,330 236,360 C234,385 232,405 234,432" fill="none" stroke="var(--eau)" stroke-width="18" stroke-linecap="round"/>
    <path d="M234,394 C205,385 185,382 160,372 C135,362 115,345 95,330 C80,318 70,300 62,290" fill="none" stroke="var(--eau)" stroke-width="11" stroke-linecap="round"/>
    <path d="M0,472 C60,462 130,466 175,458 C205,452 225,440 236,426 C248,445 270,468 300,474 C340,480 375,488 400,494 V600 H0 Z" fill="var(--eau)"/>
    <ellipse cx="318" cy="545" rx="16" ry="9" fill="#f4ecd8"/><ellipse cx="346" cy="560" rx="10" ry="6" fill="#f4ecd8"/><ellipse cx="296" cy="565" rx="8" ry="5" fill="#f4ecd8"/>
    <line x1="221" y1="300" x2="250" y2="296" stroke="#c0392b" stroke-width="3"/>
    <line x1="236" y1="190" x2="262" y2="186" stroke="#c0392b" stroke-width="3"/>
    <line x1="203" y1="376" x2="200" y2="396" stroke="#7f8c8d" stroke-width="3"/>
    <g class="carte-etiquette-mer">
      <text x="196" y="28">KARADENİZ</text><text x="110" y="540">MARMARA DENİZİ</text>
      <text x="262" y="210" transform="rotate(-78 262 210)">Boğaziçi</text><text x="118" y="345" transform="rotate(38 118 345)">Haliç</text>
    </g>
    <g class="carte-etiquette-continent"><text x="40" y="250">AVRUPA</text><text x="316" y="234">ASYA</text></g>`,
  quartiers: [
    { id: "havalimani", nom: "Havalimanı", emoji: "✈️", x: 70, y: 110 },
    { id: "sariyer", nom: "Sarıyer", emoji: "🌲", x: 226, y: 98 },
    { id: "levent", nom: "Levent", emoji: "🏢", x: 176, y: 196 },
    { id: "nisantasi", nom: "Nişantaşı", emoji: "🛍️", x: 146, y: 262, et: "g" },
    { id: "ortakoy", nom: "Ortaköy", emoji: "🌉", x: 208, y: 256 },
    { id: "besiktas", nom: "Beşiktaş", emoji: "⚽", x: 222, y: 318 },
    { id: "taksim", nom: "Taksim", emoji: "🚋", x: 150, y: 314, et: "g" },
    { id: "galata", nom: "Galata", emoji: "🗼", x: 180, y: 366, et: "g" },
    { id: "balat", nom: "Balat", emoji: "🏘️", x: 92, y: 356 },
    { id: "kapalicarsi", nom: "Kapalıçarşı", emoji: "🧿", x: 98, y: 452 },
    { id: "eminonu", nom: "Eminönü", emoji: "🐟", x: 146, y: 418 },
    { id: "sultanahmet", nom: "Sultanahmet", emoji: "🕌", x: 202, y: 448 },
    { id: "bogaz", nom: "Vapur", emoji: "⛴️", x: 238, y: 414 },
    { id: "uskudar", nom: "Üsküdar", emoji: "🫖", x: 282, y: 360 },
    { id: "kadikoy", nom: "Kadıköy", emoji: "🎨", x: 286, y: 446 },
    { id: "adalar", nom: "Adalar", emoji: "🏝️", x: 320, y: 528 },
    { id: "rumelihisari", nom: "Rumeli Hisarı", emoji: "🏰", x: 212, y: 162, et: "g" },
    { id: "bebek", nom: "Bebek", emoji: "🍦", x: 228, y: 212, et: "d" },
    { id: "eyup", nom: "Eyüp", emoji: "🚡", x: 40, y: 282 },
    { id: "beylerbeyi", nom: "Beylerbeyi", emoji: "🏛️", x: 284, y: 292 },
    { id: "camlica", nom: "Çamlıca", emoji: "⛰️", x: 330, y: 330 },
    { id: "moda", nom: "Moda", emoji: "🌅", x: 336, y: 482, et: "d" },
    { id: "bagdat", nom: "Bağdat Cd.", emoji: "👜", x: 360, y: 416 }
  ]
};
