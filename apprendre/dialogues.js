// Scènes vidéo : dialogues de la vie courante joués par des avatars 3D.
// persos[].avatar : apparence du personnage (peau, coiffure, couleurs, accessoires)
// persos[].voix   : hauteur de la voix (1 = normale)
// lignes : [indice du personnage, texte turc, sous-titre français]
// decor3d : cafe, restaurant, marche, taxi, hotel, pharmacie, magasin, rue, parc
const DIALOGUES = [
  {
    titre: "Au café", tr: "Kafede", decor: "☕", decor3d: "cafe", fond: ["#8d5524", "#e0a96d"], sol: "#c9a27e", mur: "#f1dcc0",
    persos: [
      { nom: "Serveur", voix: 0.8, avatar: { peau: "#d9a066", cheveux: "#1b1209", coiffure: "court", haut: "#ffffff", tablier: "#2b2b2b", moustache: true, bas: "#222" } },
      { nom: "Cliente", voix: 1.25, avatar: { peau: "#f3cfb3", cheveux: "#6b3e26", coiffure: "long", haut: "#e5677d", yeux: "#3a6b35", bas: "#3d405b" } }
    ],
    lignes: [
      [0, "Hoş geldiniz! Ne alırsınız?", "Bienvenue ! Que prendrez-vous ?"],
      [1, "Bir çay lütfen.", "Un thé, s'il vous plaît."],
      [0, "Şekerli mi?", "Avec du sucre ?"],
      [1, "Hayır, şekersiz. Teşekkürler.", "Non, sans sucre. Merci."],
      [0, "Başka bir şey?", "Autre chose ?"],
      [1, "Bir de simit lütfen.", "Et un simit, s'il vous plaît."],
      [0, "Tabii, hemen geliyor.", "Bien sûr, ça arrive tout de suite."],
      [1, "Hesap lütfen. Ne kadar?", "L'addition, s'il vous plaît. C'est combien ?"],
      [0, "Toplam elli lira.", "Cinquante livres au total."],
      [1, "Buyurun. Kolay gelsin!", "Tenez. Bon courage !"]
    ]
  },
  {
    titre: "Se présenter", tr: "Tanışma", decor: "🤝", decor3d: "parc", fond: ["#1e6091", "#9ad1d4"], sol: "#8cc084",
    persos: [
      { nom: "Ayşe", voix: 1.25, avatar: { peau: "#e8b98f", cheveux: "#120c08", coiffure: "chignon", haut: "#e63946", yeux: "#2b1a10", bas: "#1d3557" } },
      { nom: "Lucas", voix: 0.85, avatar: { peau: "#f6d7bd", cheveux: "#c9a227", coiffure: "court", haut: "#3a86ff", lunettes: "#333", yeux: "#3b6ea5", bas: "#495057" } }
    ],
    lignes: [
      [0, "Merhaba! Benim adım Ayşe. Senin adın ne?", "Bonjour ! Je m'appelle Ayşe. Comment t'appelles-tu ?"],
      [1, "Merhaba Ayşe! Benim adım Lucas.", "Bonjour Ayşe ! Je m'appelle Lucas."],
      [0, "Memnun oldum. Nerelisin?", "Enchantée. D'où viens-tu ?"],
      [1, "Ben Fransızım. Paris'ten geliyorum.", "Je suis français. Je viens de Paris."],
      [0, "Çok güzel! Türkçe biliyor musun?", "Super ! Tu parles turc ?"],
      [1, "Biraz biliyorum. Öğreniyorum.", "Un peu. J'apprends."],
      [0, "Aferin! Türkçen çok iyi.", "Bravo ! Ton turc est très bon."],
      [1, "Teşekkür ederim! Görüşürüz!", "Merci ! À bientôt !"]
    ]
  },
  {
    titre: "Au marché", tr: "Pazarda", decor: "🍅", decor3d: "marche", fond: ["#2d6a4f", "#b7e4c7"], sol: "#cdb38f",
    persos: [
      { nom: "Vendeur", voix: 0.8, avatar: { peau: "#c68642", cheveux: "#2a1a0e", coiffure: "casquette", chapeau: "#2a9d8f", haut: "#f1faee", tablier: "#2a9d8f", moustache: true } },
      { nom: "Cliente", voix: 1.2, avatar: { peau: "#f1c27d", cheveux: "#b5401f", coiffure: "long", haut: "#ffb703", yeux: "#5a3e2b" } }
    ],
    lignes: [
      [0, "Buyurun abla, ne istersiniz?", "Je vous écoute madame, que voulez-vous ?"],
      [1, "Domatesler ne kadar?", "Combien coûtent les tomates ?"],
      [0, "Kilosu otuz lira.", "Trente livres le kilo."],
      [1, "Çok pahalı! İndirim var mı?", "C'est très cher ! Vous faites une réduction ?"],
      [0, "Peki, size yirmi beş lira olsun.", "D'accord, pour vous ce sera vingt-cinq livres."],
      [1, "Tamam, iki kilo alayım.", "D'accord, j'en prends deux kilos."],
      [0, "Başka bir şey ister misiniz?", "Voulez-vous autre chose ?"],
      [1, "Hayır, bu kadar. Teşekkürler.", "Non, ce sera tout. Merci."]
    ]
  },
  {
    titre: "En taxi", tr: "Takside", decor: "🚕", decor3d: "taxi", fond: ["#f4a261", "#ffe8a3"], sol: "#8d99ae",
    persos: [
      { nom: "Chauffeur", voix: 0.75, avatar: { peau: "#d4a373", cheveux: "#3b2f2f", coiffure: "casquette", chapeau: "#264653", haut: "#6c757d", barbe: true } },
      { nom: "Voyageur", voix: 1.1, avatar: { peau: "#8d5524", cheveux: "#0d0d0d", coiffure: "boucles", haut: "#fb8500", yeux: "#2b1a10", bas: "#264653" } }
    ],
    lignes: [
      [0, "İyi günler, nereye gidiyorsunuz?", "Bonjour, où allez-vous ?"],
      [1, "Havalimanına lütfen.", "À l'aéroport, s'il vous plaît."],
      [0, "Tamam. Bavulunuz var mı?", "D'accord. Vous avez une valise ?"],
      [1, "Evet, bir bavulum var. Ne kadar sürer?", "Oui, j'ai une valise. Ça prend combien de temps ?"],
      [0, "Yaklaşık kırk dakika.", "Environ quarante minutes."],
      [1, "Lütfen biraz yavaş gidin.", "Allez un peu plus lentement, s'il vous plaît."],
      [0, "Merak etmeyin. İyi yolculuklar!", "Ne vous inquiétez pas. Bon voyage !"]
    ]
  },
  {
    titre: "À l'hôtel", tr: "Otelde", decor: "🏨", decor3d: "hotel", fond: ["#3c096c", "#c77dff"], sol: "#d6c7b0", mur: "#e9dfd0",
    persos: [
      { nom: "Réceptionniste", voix: 1.2, avatar: { peau: "#f2d0b1", cheveux: "#e0c068", coiffure: "chignon", haut: "#1d3557", foulard: "#e63946", yeux: "#3b6ea5" } },
      { nom: "Client", voix: 0.85, avatar: { peau: "#c58c5c", cheveux: "#1a1a1a", coiffure: "court", haut: "#d4a373", lunettes: "#6b4f2a", barbe: true } }
    ],
    lignes: [
      [0, "Hoş geldiniz! Rezervasyonunuz var mı?", "Bienvenue ! Avez-vous une réservation ?"],
      [1, "Evet, Dupont adına.", "Oui, au nom de Dupont."],
      [0, "Pasaportunuzu alabilir miyim?", "Puis-je avoir votre passeport ?"],
      [1, "Tabii, buyurun.", "Bien sûr, tenez."],
      [0, "Odanız üçüncü katta, numara üç yüz on iki.", "Votre chambre est au troisième étage, numéro trois cent douze."],
      [1, "Kahvaltı saat kaçta?", "À quelle heure est le petit-déjeuner ?"],
      [0, "Sabah yediden ona kadar.", "De sept heures à dix heures du matin."],
      [1, "Teşekkür ederim.", "Merci."],
      [0, "Rica ederim. İyi tatiller!", "Je vous en prie. Bonnes vacances !"]
    ]
  },
  {
    titre: "Demander son chemin", tr: "Yol sormak", decor: "🕌", decor3d: "rue", fond: ["#023e8a", "#90e0ef"], sol: "#cbbfa9",
    persos: [
      { nom: "Touriste", voix: 1.1, avatar: { peau: "#fbe0d0", cheveux: "#c1440e", coiffure: "long", haut: "#2a9d8f", yeux: "#3a6b35" } },
      { nom: "Passant", voix: 0.75, avatar: { peau: "#d9a679", cheveux: "#d9d9d9", coiffure: "chauve", haut: "#7f5539", moustache: true, lunettes: "#444" } }
    ],
    lignes: [
      [0, "Affedersiniz, Ayasofya nerede?", "Excusez-moi, où est Sainte-Sophie ?"],
      [1, "Düz gidin, sonra sağa dönün.", "Allez tout droit, puis tournez à droite."],
      [0, "Uzak mı?", "C'est loin ?"],
      [1, "Hayır, yürüyerek beş dakika.", "Non, cinq minutes à pied."],
      [0, "Çok teşekkür ederim!", "Merci beaucoup !"],
      [1, "Rica ederim. İyi günler!", "De rien. Bonne journée !"]
    ]
  },
  {
    titre: "Au restaurant", tr: "Lokantada", decor: "🥙", decor3d: "restaurant", fond: ["#9d0208", "#f48c06"], sol: "#a47148", mur: "#f2e2c4",
    persos: [
      { nom: "Serveur", voix: 0.85, avatar: { peau: "#e0ac69", cheveux: "#2b1d14", coiffure: "toque", haut: "#ffffff", barbe: true, bas: "#222" } },
      { nom: "Cliente", voix: 1.2, avatar: { peau: "#f5d5c0", cheveux: "#2e1a12", coiffure: "boucles", haut: "#7b2cbf", lunettes: "#c1121f" } }
    ],
    lignes: [
      [0, "İyi akşamlar! Kaç kişisiniz?", "Bonsoir ! Vous êtes combien ?"],
      [1, "İki kişiyiz.", "Nous sommes deux."],
      [0, "Buyurun, şu masaya oturun. İşte menü.", "Je vous en prie, asseyez-vous à cette table. Voici le menu."],
      [1, "Ne tavsiye edersiniz?", "Que nous conseillez-vous ?"],
      [0, "Adana kebabımız çok lezzetli.", "Notre kebab Adana est délicieux."],
      [1, "Tamam, iki Adana kebap ve iki ayran lütfen.", "D'accord, deux kebabs Adana et deux ayrans, s'il vous plaît."],
      [0, "Tatlı ister misiniz?", "Voulez-vous un dessert ?"],
      [1, "Evet, bir künefe alalım.", "Oui, prenons un künefe."],
      [0, "Afiyet olsun!", "Bon appétit !"],
      [1, "Çok lezzetliydi, elinize sağlık!", "C'était délicieux, merci beaucoup !"]
    ]
  },
  {
    titre: "Acheter des vêtements", tr: "Mağazada", decor: "👕", decor3d: "magasin", fond: ["#6d597a", "#e5c1d0"], sol: "#d8d0c8", mur: "#f7ede2",
    persos: [
      { nom: "Vendeuse", voix: 1.2, avatar: { peau: "#e8b98f", cheveux: "#3d2314", coiffure: "long", haut: "#2b2d42", foulard: "#ffb4a2" } },
      { nom: "Client", voix: 0.9, avatar: { peau: "#f6d7bd", cheveux: "#5c3d2e", coiffure: "court", haut: "#90be6d", yeux: "#4a2c17" } }
    ],
    lignes: [
      [0, "Merhaba, yardımcı olabilir miyim?", "Bonjour, je peux vous aider ?"],
      [1, "Bu ceketi deneyebilir miyim?", "Puis-je essayer cette veste ?"],
      [0, "Tabii. Hangi beden?", "Bien sûr. Quelle taille ?"],
      [1, "Orta beden.", "Taille moyenne."],
      [0, "Buyurun, deneme kabini orada.", "Tenez, la cabine d'essayage est là-bas."],
      [1, "Biraz büyük. Daha küçüğü var mı?", "Elle est un peu grande. Vous avez plus petit ?"],
      [0, "Evet, işte küçük beden.", "Oui, voici la petite taille."],
      [1, "Bu tam oldu. Ne kadar?", "Celle-ci est parfaite. C'est combien ?"],
      [0, "Bin iki yüz lira.", "Mille deux cents livres."],
      [1, "Kartla ödeyebilir miyim?", "Je peux payer par carte ?"],
      [0, "Tabii. Güle güle giyin!", "Bien sûr. Portez-la bien !"]
    ]
  },
  {
    titre: "À la pharmacie", tr: "Eczanede", decor: "💊", decor3d: "pharmacie", fond: ["#0b6e4f", "#a7e8bd"], sol: "#e2e8e4", mur: "#eef6f2",
    persos: [
      { nom: "Pharmacienne", voix: 1.15, avatar: { peau: "#c68642", cheveux: "#0f0a06", coiffure: "long", haut: "#48cae4", blouse: "#ffffff", lunettes: "#555" } },
      { nom: "Client", voix: 0.9, avatar: { peau: "#f1c27d", cheveux: "#7a4b2a", coiffure: "boucles", haut: "#d62828" } }
    ],
    lignes: [
      [0, "Merhaba, nasıl yardımcı olabilirim?", "Bonjour, comment puis-je vous aider ?"],
      [1, "Başım çok ağrıyor.", "J'ai très mal à la tête."],
      [0, "Ateşiniz var mı?", "Avez-vous de la fièvre ?"],
      [1, "Hayır, yok. Sadece yorgunum.", "Non. Je suis juste fatigué."],
      [0, "Bu ilacı günde iki kez alın.", "Prenez ce médicament deux fois par jour."],
      [1, "Teşekkürler. Ne kadar?", "Merci. C'est combien ?"],
      [0, "Yetmiş lira. Geçmiş olsun!", "Soixante-dix livres. Prompt rétablissement !"]
    ]
  }
];
