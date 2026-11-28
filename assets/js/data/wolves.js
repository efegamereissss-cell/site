export const wolves = [
  {
    id: 'guc-kurdu',
    name: 'Güç Kurdu',
    role: 'Yıkıcı',
    tagline: 'Ön safta doğar, ön safta ölür.',
    description:
      'Ağır zırhı ve devasa pençeleriyle savunma hatlarını tek başına yaran kurt. Kalabalık kontrolünde rakipsizdir.',
    image: 'assets/img/wolves/power.svg',
    accent: 'red',
    ability: 'Yer Sarsıntısı',
    abilityDesc:
      'Yere vurarak çevresindeki düşmanları 1.2 saniye sersemletir ve zırhlarını %30 zayıflatır.',
    stats: { Güç: 96, Hız: 54, Dayanıklılık: 88, Yetenek: 72 },
    difficulty: 'Kolay',
    playstyle: 'Yakın dövüş',
  },
  {
    id: 'gardiyan-kurt',
    name: 'Gardiyan Kurt',
    role: 'Koruyucu',
    tagline: 'Sürüyü ayakta tutan kalkan.',
    description:
      'Takım arkadaşlarını siper edinen, hasar emen ve kritik anlarda kalkan duvarı kuran disiplinli savaşçı.',
    image: 'assets/img/wolves/guardian.svg',
    accent: 'blue',
    ability: 'Kalkan Duvarı',
    abilityDesc:
      '6 saniye boyunca önüne enerji kalkanı kurar; arkasındaki müttefikler gelen hasarın %40’ını emer.',
    stats: { Güç: 74, Hız: 48, Dayanıklılık: 98, Yetenek: 80 },
    difficulty: 'Orta',
    playstyle: 'Takım desteği',
  },
  {
    id: 'hayalet-kurt',
    name: 'Hayalet Kurt',
    role: 'Suikastçı',
    tagline: 'Gölgeye karış, nefesini tut.',
    description:
      'Görünmezlik ve sessiz hareket konusunda uzmanlaşmış kurt. Arka saflara sızar ve hedefini tek darbede indirir.',
    image: 'assets/img/wolves/ghost.svg',
    accent: 'violet',
    ability: 'Gölge Adımı',
    abilityDesc:
      '2.5 saniye görünmez olur, hareket hızı %35 artar. Saldırı yapmak görünmezliği sonlandırır.',
    stats: { Güç: 68, Hız: 94, Dayanıklılık: 46, Yetenek: 92 },
    difficulty: 'Zor',
    playstyle: 'Sızma',
  },
  {
    id: 'buz-kurdu',
    name: 'Buz Kurdu',
    role: 'Kontrol',
    tagline: 'Soğuk, en sadık müttefiktir.',
    description:
      'Buz kristalleriyle alanı kontrol eden kurt. Düşmanı yavaşlatır, kaçış yollarını kapatır ve bölgeyi domine eder.',
    image: 'assets/img/wolves/ice.svg',
    accent: 'cyan',
    ability: 'Donma Nefesi',
    abilityDesc:
      'Konik bir alana buz püskürtür; isabet eden düşmanları 3 saniye boyunca %45 yavaşlatır.',
    stats: { Güç: 70, Hız: 66, Dayanıklılık: 78, Yetenek: 95 },
    difficulty: 'Orta',
    playstyle: 'Alan kontrolü',
  },
  {
    id: 'zeki-kurt',
    name: 'Zeki Kurt',
    role: 'Stratejist',
    tagline: 'Av, başlamadan önce kazanılır.',
    description:
      'Savaş alanını analiz eden, düşman konumlarını işaretleyen ve takımına taktik avantaj sağlayan sibernetik kurt.',
    image: 'assets/img/wolves/smart.svg',
    accent: 'gold',
    ability: 'Avcı Protokolü',
    abilityDesc:
      '8 saniye boyunca yakındaki düşmanları ve zayıf noktalarını takımına gösterir; işaretli hedefler %15 fazla hasar alır.',
    stats: { Güç: 58, Hız: 82, Dayanıklılık: 60, Yetenek: 99 },
    difficulty: 'Zor',
    playstyle: 'Keşif & destek',
  },
];
