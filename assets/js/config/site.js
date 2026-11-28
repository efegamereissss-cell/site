/**
 * BLOODFANG — Tek merkezli site yapılandırması
 * ------------------------------------------------------------
 * Sürüm, indirme bağlantısı, sosyal medya ve sunucu bilgileri
 * yalnızca bu dosyadan yönetilir. Tüm arayüz bu değerleri okur.
 */

export const siteConfig = {
  game: {
    name: 'BLOODFANG',
    legalName: 'Bloodfang Online',
    tagline: 'İnsan kal. Kurt gibi savaş.',
    description:
      'Biyoteknolojiyle yeniden yazılmış bir savaşta tarafını seç. İnsan zekâsı mı, kurt içgüdüsü mü?',
    publisher: 'BLOODFANG Entertainment',
    developer: 'Nova Forge Studios',
    ageRating: '18+',
    season: 'Sezon 4 · Kanlı Ay',
    platforms: ['Windows PC', 'Steam', 'Epic Games'],
  },

  /* ------------------------------------------------------------------
   *  SÜRÜM & İNDİRME — Yalnızca buradan değiştirin
   * ------------------------------------------------------------------ */
  release: {
    version: 'v1.4.2',
    build: '2026.11.28',
    date: '28 Kasım 2026',
    size: '18.4 GB',
    platform: 'Windows 10 / 11 (64-bit)',
    checksum: '9f2c4a7e1b8d35c6ab0f4e92d7c18a5b',
  },

  download: {
    // Gerçek kurulum dosyası adresi buraya yazılır.
    // Boş bırakılırsa site kırık link vermez; bilgilendirme penceresi açılır.
    url: '',
    fileName: 'BloodFang_Setup_1.4.2.exe',
    mirrors: [
      { label: 'Ana Sunucu', note: 'EU-West', speed: 'Yüksek hız' },
      { label: 'Yedek Sunucu', note: 'EU-Central', speed: 'Standart' },
    ],
  },

  server: {
    status: 'Çevrimiçi',
    region: 'EU-West · İstanbul',
    players: 128450,
    ping: 24,
  },

  stats: [
    { value: 4.2, suffix: 'M', label: 'Kayıtlı Avcı' },
    { value: 12, suffix: '', label: 'Savaş Haritası' },
    { value: 5, suffix: '', label: 'Kurt Sınıfı' },
    { value: 7, suffix: '', label: 'Özel Silah' },
  ],

  nav: [
    { id: 'anasayfa', label: 'Ana Sayfa', href: '#anasayfa' },
    { id: 'haberler', label: 'Haberler', href: '#haberler' },
    { id: 'cephanelik', label: 'Kurtlar & Silahlar', href: '#cephanelik' },
    { id: 'haritalar', label: 'Haritalar', href: '#haritalar' },
    { id: 'indir', label: 'İndir', href: '#indir' },
  ],

  socials: [
    { id: 'discord', label: 'Discord', url: '#', icon: 'discord' },
    { id: 'youtube', label: 'YouTube', url: '#', icon: 'youtube' },
    { id: 'x', label: 'X', url: '#', icon: 'x' },
    { id: 'twitch', label: 'Twitch', url: '#', icon: 'twitch' },
  ],

  legal: [
    { label: 'Kullanım Koşulları', href: '#' },
    { label: 'Gizlilik Politikası', href: '#' },
    { label: 'Çerez Ayarları', href: '#' },
    { label: 'Ebeveyn Rehberi', href: '#' },
  ],

  supportEmail: 'destek@bloodfang.game',
};

export const categoryMeta = {
  all: { label: 'Tümü' },
  patch: { label: 'Yama Notları', tone: 'blue' },
  event: { label: 'Etkinlikler', tone: 'red' },
  campaign: { label: 'Kampanyalar', tone: 'gold' },
};
