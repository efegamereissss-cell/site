export const maps = [
  {
    id: 'giris',
    name: 'Giriş',
    subtitle: 'Sınır Kapısı',
    description:
      'Terk edilmiş biyoteknoloji tesisinin ana girişi. Dar koridorlar, yüksek rampalar ve keskin dönüşlerle yakın dövüşün merkezi.',
    image: 'assets/img/maps/entrance.svg',
    accent: 'red',
    size: 'Küçük',
    players: '8–16',
    modes: ['Ölüm Maçı', 'Kurt vs İnsan'],
    highlight: 'Dar koridorlar, hızlı çatışma',
  },
  {
    id: 'paiyen',
    name: 'Paiyen Laboratuvarı',
    subtitle: 'Numune Bölümü',
    description:
      'Kurt deneylerinin yapıldığı üç katlı laboratuvar. Kırık tanklar, asit buharı ve dikey hareket imkânlarıyla katmanlı bir savaş alanı.',
    image: 'assets/img/maps/lab.svg',
    accent: 'cyan',
    size: 'Orta',
    players: '12–24',
    modes: ['Kurt vs İnsan', 'Uyku Modu'],
    highlight: 'Dikey hareket, pusu noktaları',
  },
  {
    id: 'iki-tapinak',
    name: 'İki Tapınak',
    subtitle: 'Sisli Vadi',
    description:
      'Karşılıklı iki tapınağın arasındaki sisli avlu. Uzun görüş hatları ve geniş açık alanlar nişancıları ödüllendirir.',
    image: 'assets/img/maps/temples.svg',
    accent: 'gold',
    size: 'Büyük',
    players: '16–32',
    modes: ['Ölüm Maçı', 'Uyku Modu'],
    highlight: 'Uzun menzil, simetrik denge',
  },
];

export const modes = [
  {
    id: 'olum-maci',
    name: 'Ölüm Maçı',
    icon: 'skull',
    accent: 'red',
    desc: 'Takım yok, kural yok. Süre dolana kadar en çok öldüren oyuncu kazanır. Hızlı ısınma ve refleks testi.',
    meta: 'Serbest · 8–16 oyuncu',
  },
  {
    id: 'kurt-vs-insan',
    name: 'Kurt vs İnsan',
    icon: 'versus',
    accent: 'blue',
    desc: 'Beşer kişilik iki takım: biyoteknoloji askerleri ve dönüşmüş kurtlar. Asimetrik güçler, tek hedef.',
    meta: '5v5 · Rekabetçi',
  },
  {
    id: 'uyku-modu',
    name: 'Uyku Modu',
    icon: 'moon',
    accent: 'gold',
    desc: 'Işıklar kapanır, sesler yükselir. Kurtlar avlanmadan önce nefes alır; insanlar sessizce hazırlanır.',
    meta: 'Özel · 4–12 oyuncu',
  },
];
