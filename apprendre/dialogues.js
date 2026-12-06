// Scènes animées : dialogues de la vie courante, voix turque + sous-titres français.
// Chaque réplique : [indice du personnage, texte turc, sous-titre français]
const DIALOGUES = [
  {
    titre: "Au café", tr: "Kafede", decor: "☕", fond: ["#8d5524", "#c68642"],
    persos: [{ nom: "Serveur", emoji: "🧑‍🍳", voix: 0.8 }, { nom: "Cliente", emoji: "👩", voix: 1.2 }],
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
    titre: "Se présenter", tr: "Tanışma", decor: "🤝", fond: ["#1e6091", "#52b69a"],
    persos: [{ nom: "Ayşe", emoji: "👧", voix: 1.25 }, { nom: "Lucas", emoji: "👦", voix: 0.85 }],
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
    titre: "Au marché", tr: "Pazarda", decor: "🍅", fond: ["#2d6a4f", "#95d5b2"],
    persos: [{ nom: "Vendeur", emoji: "👨", voix: 0.8 }, { nom: "Cliente", emoji: "👩‍🦰", voix: 1.2 }],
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
    titre: "En taxi", tr: "Takside", decor: "🚕", fond: ["#f9a826", "#ffd166"],
    persos: [{ nom: "Chauffeur", emoji: "🧔", voix: 0.75 }, { nom: "Voyageur", emoji: "🧑", voix: 1.1 }],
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
    titre: "À l'hôtel", tr: "Otelde", decor: "🏨", fond: ["#5a189a", "#9d4edd"],
    persos: [{ nom: "Réceptionniste", emoji: "👩‍💼", voix: 1.2 }, { nom: "Client", emoji: "👨‍🦱", voix: 0.85 }],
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
    titre: "Demander son chemin", tr: "Yol sormak", decor: "🕌", fond: ["#003566", "#4895ef"],
    persos: [{ nom: "Touriste", emoji: "🧑‍🦰", voix: 1.1 }, { nom: "Passant", emoji: "👴", voix: 0.75 }],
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
    titre: "À la pharmacie", tr: "Eczanede", decor: "💊", fond: ["#0b6e4f", "#40916c"],
    persos: [{ nom: "Pharmacienne", emoji: "👩‍⚕️", voix: 1.15 }, { nom: "Client", emoji: "🧑", voix: 0.9 }],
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
