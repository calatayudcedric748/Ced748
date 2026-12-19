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
    chargement: "Construction du quartier…"
  },
  style: "istanbul",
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
      <text x="120" y="28">KARADENİZ</text><text x="110" y="540">MARMARA DENİZİ</text>
      <text x="262" y="210" transform="rotate(-78 262 210)">Boğaziçi</text><text x="70" y="318" transform="rotate(35 70 318)">Haliç</text>
    </g>
    <g class="carte-etiquette-continent"><text x="40" y="250">AVRUPA</text><text x="310" y="270">ASYA</text></g>`,
  quartiers: [
    { id: "havalimani", nom: "Havalimanı", emoji: "✈️", x: 70, y: 110 },
    { id: "sariyer", nom: "Sarıyer", emoji: "🌲", x: 226, y: 98 },
    { id: "levent", nom: "Levent", emoji: "🏢", x: 176, y: 196 },
    { id: "nisantasi", nom: "Nişantaşı", emoji: "🛍️", x: 146, y: 262 },
    { id: "ortakoy", nom: "Ortaköy", emoji: "🌉", x: 208, y: 256 },
    { id: "besiktas", nom: "Beşiktaş", emoji: "⚽", x: 220, y: 312 },
    { id: "taksim", nom: "Taksim", emoji: "🚋", x: 150, y: 314 },
    { id: "galata", nom: "Galata", emoji: "🗼", x: 176, y: 362 },
    { id: "balat", nom: "Balat", emoji: "🏘️", x: 92, y: 356 },
    { id: "kapalicarsi", nom: "Kapalıçarşı", emoji: "🧿", x: 98, y: 452 },
    { id: "eminonu", nom: "Eminönü", emoji: "🐟", x: 146, y: 418 },
    { id: "sultanahmet", nom: "Sultanahmet", emoji: "🕌", x: 202, y: 448 },
    { id: "bogaz", nom: "Vapur", emoji: "⛴️", x: 238, y: 414 },
    { id: "uskudar", nom: "Üsküdar", emoji: "🫖", x: 282, y: 360 },
    { id: "kadikoy", nom: "Kadıköy", emoji: "🎨", x: 286, y: 446 },
    { id: "adalar", nom: "Adalar", emoji: "🏝️", x: 320, y: 528 }
  ]
};
