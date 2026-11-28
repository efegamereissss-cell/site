export const weapons = [
  {
    id: 'zaitsev',
    name: 'Zaitsev',
    type: 'Keskin Nişancı',
    icon: 'sniper',
    tag: 'Efsanevi',
    accent: 'gold',
    description:
      'Uzun menzilli, tek atışta bitiren ağır nişancı tüfeği. Yavaş ama affetmez.',
    stats: { Hasar: 98, Menzil: 96, İsabet: 91, 'Atış Hızı': 28 },
    ammo: '5 / 20',
  },
  {
    id: 'em-4a1',
    name: 'EM-4A1',
    type: 'Saldırı Tüfeği',
    icon: 'rifle',
    tag: 'Standart',
    accent: 'blue',
    description:
      'Dengeli tepme ve yüksek isabet oranıyla her mesafede güvenilir tüm savaş alanı tüfeği.',
    stats: { Hasar: 72, Menzil: 68, İsabet: 80, 'Atış Hızı': 74 },
    ammo: '30 / 120',
  },
  {
    id: 'sz-550',
    name: 'SZ-550',
    type: 'Keskin Nişancı',
    icon: 'sniper',
    tag: 'Nadir',
    accent: 'cyan',
    description:
      'Hafif gövdesi ve hızlı dürbün açılışıyla hareketli nişancıların ilk tercihi.',
    stats: { Hasar: 86, Menzil: 90, İsabet: 88, 'Atış Hızı': 42 },
    ammo: '10 / 30',
  },
  {
    id: 'hke417',
    name: 'HKE417',
    type: 'Saldırı Tüfeği',
    icon: 'rifle',
    tag: 'Nadir',
    accent: 'red',
    description:
      'Yüksek kalibreli mermilerle zırh delen ağır taarruz tüfeği. Kontrolü öğrenildiğinde yıkıcı.',
    stats: { Hasar: 84, Menzil: 72, İsabet: 66, 'Atış Hızı': 58 },
    ammo: '25 / 100',
  },
  {
    id: 'de-50',
    name: 'DE-50',
    type: 'Tabanca',
    icon: 'pistol',
    tag: 'Efsanevi',
    accent: 'gold',
    description:
      'Yedek silah olmaktan çok daha fazlası. Yakın mesafede tek isabetle iş bitiren ağır tabanca.',
    stats: { Hasar: 90, Menzil: 34, İsabet: 62, 'Atış Hızı': 46 },
    ammo: '7 / 35',
  },
  {
    id: 'komando-bicagi',
    name: 'Komando Bıçağı',
    type: 'Yakın Dövüş',
    icon: 'knife',
    tag: 'Standart',
    accent: 'steel',
    description:
      'Sessiz, hızlı ve ölümcül. Sırtından yaklaşan bir kurt için en verimli son hamle.',
    stats: { Hasar: 76, Menzil: 8, İsabet: 100, 'Atış Hızı': 88 },
    ammo: '∞',
  },
  {
    id: 'mk-5g',
    name: 'MK-5G',
    type: 'Makineli Tüfek',
    icon: 'lmg',
    tag: 'Efsanevi',
    accent: 'red',
    description:
      'Baskı ateşi için tasarlanmış taşınabilir makineli tüfek. Şarjör boşalana kadar hat tutar.',
    stats: { Hasar: 80, Menzil: 78, İsabet: 58, 'Atış Hızı': 92 },
    ammo: '100 / 300',
  },
];

export const weaponFilters = [
  { id: 'all', label: 'Tümü' },
  { id: 'rifle', label: 'Tüfekler' },
  { id: 'sniper', label: 'Nişancı' },
  { id: 'sidearm', label: 'Yan Silah' },
];
