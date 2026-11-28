export const newsItems = [
  {
    id: 'kanli-ay',
    category: 'event',
    tag: 'Sezon Etkinliği',
    date: '27 Kasım 2026',
    readTime: '4 dk',
    title: 'Kanlı Ay yükseldi: Sezon 4 resmen başladı',
    excerpt:
      'Gökyüzü kızıla döndüğünde avlanma saati başlar. Yeni sezonla birlikte Kanlı Ay haritası, sezonluk ödül yolu ve gece modu yayında.',
    featured: true,
    body: [
      'Kanlı Ay, Bloodfang evreninde kurtların güçlerinin zirveye ulaştığı tek zaman dilimi. Sezon 4 boyunca tüm haritalarda gece döngüsü aktif olacak ve kurt dönüşümleri %15 daha hızlı tetiklenecek.',
      'Sezonluk ödül yolunda 80 seviye, 3 efsanevi kozmetik set ve yeni bir mitik silah kaplaması bulunuyor. Premium yolu olmayan oyuncular da sezon görevleriyle aynı ödüllerin büyük bölümünü açabilir.',
    ],
    bullets: [
      'Kanlı Ay gece döngüsü tüm haritalarda aktif',
      'Kurt dönüşüm süresi %15 azaldı',
      'Yeni sezonluk görev zinciri: 40 görev',
      'Efsanevi "Kızıl Post" kozmetik seti',
    ],
  },
  {
    id: 'yama-1-4-2',
    category: 'patch',
    tag: 'Yama 1.4.2',
    date: '26 Kasım 2026',
    readTime: '6 dk',
    title: 'Yama 1.4.2: Silah dengesi ve ağ iyileştirmeleri',
    excerpt:
      'Zaitsev ve SZ-550 için hassasiyet ayarları, İki Tapınak’ta doğma noktası düzeltmeleri ve sunucu gecikmesinde belirgin iyileşme.',
    featured: false,
    body: [
      'Topluluk geri bildirimlerini analiz ettikten sonra keskin nişancı sınıfında küçük ama etkili bir denge güncellemesi yayınlıyoruz. Zaitsev’in dürbün açma süresi 40 ms uzatıldı, SZ-550’nin yatay tepmesi azaltıldı.',
      'Ağ tarafında ise 128 tick sunuculara kademeli geçiş tamamlandı. Yüksek pingli bölgelerde hit-registration hatası %62 oranında azaldı.',
    ],
    bullets: [
      'Zaitsev: dürbün açma süresi 40 ms arttı',
      'SZ-550: yatay tepme %8 azaldı',
      'İki Tapınak: batı doğma noktası düzeltildi',
      '128 tick sunucular tüm Avrupa bölgelerinde aktif',
    ],
  },
  {
    id: 'buz-kurt',
    category: 'campaign',
    tag: 'Kampanya',
    date: '24 Kasım 2026',
    readTime: '3 dk',
    title: 'Buz Kurdu kampanyası: Donmuş izleri takip et',
    excerpt:
      'Sınırlı süreli kampanyada Buz Kurdu’nu kalıcı olarak aç, özel buz kristali kaplamalarını ve 7 günlük XP takviyesini kap.',
    featured: false,
    body: [
      '25 Kasım – 9 Aralık tarihleri arasında düzenlenecek kampanyada üç görev zincirini tamamlayan her oyuncu Buz Kurdu sınıfını kalıcı olarak envanterine ekleyecek.',
      'Kampanya görevleri tüm modlarda sayılır. Ölüm Maçı’nda 50 öldürme, Kurt vs İnsan’da 10 tur tamamlama ve Uyku Modu’nda 3 zafer yeterli.',
    ],
    bullets: [
      'Buz Kurdu kalıcı olarak açılır',
      'Buz Kristali silah kaplaması',
      '7 günlük %50 XP takviyesi',
      'Kampanya süresi: 25 Kasım – 9 Aralık',
    ],
  },
  {
    id: 'paiyen-laboratuvari',
    category: 'patch',
    tag: 'Harita Güncellemesi',
    date: '21 Kasım 2026',
    readTime: '5 dk',
    title: 'Paiyen Laboratuvarı yeniden düzenlendi',
    excerpt:
      'Karanlık koridorlar daha okunabilir hale geldi, numune tanklarına yeni etkileşim alanları eklendi ve aydınlatma tamamen yenilendi.',
    featured: false,
    body: [
      'Paiyen Laboratuvarı, Bloodfang’ın en eski haritalarından biri. Bu güncellemeyle birlikte haritanın üst katı yeniden açıldı ve kurt oyuncuları için alternatif bir tırmanma rotası eklendi.',
      'Aydınlatma sisteminde yapılan değişiklikler, karanlık köşelerde gizlenen oyuncuların silüetlerinin artık daha net seçilmesini sağlıyor.',
    ],
    bullets: [
      'Üst kat yeniden açıldı',
      'Yeni kurt tırmanma rotası',
      'Dinamik aydınlatma sistemi',
      'Ses yankı profili yenilendi',
    ],
  },
  {
    id: 'kurt-vs-insan-kupasi',
    category: 'event',
    tag: 'Turnuva',
    date: '18 Kasım 2026',
    readTime: '3 dk',
    title: 'Kurt vs İnsan Kupası: 50.000 ₺ ödül havuzu',
    excerpt:
      '5v5 formatında düzenlenecek açık turnuvada kayıtlar başladı. Final maçları canlı olarak yayınlanacak.',
    featured: false,
    body: [
      'Kurt vs İnsan Kupası, 12 Aralık’ta başlıyor. Takımlar beşer oyuncudan oluşacak ve her turda taraf değiştirilecek. Toplam ödül havuzu 50.000 ₺.',
      'Kayıtlar 30 Kasım’a kadar açık. Eleme turları çevrimiçi, yarı final ve final maçları İstanbul’daki Bloodfang Arena’da seyircili oynanacak.',
    ],
    bullets: [
      '5v5 açık turnuva',
      '50.000 ₺ ödül havuzu',
      'Kayıt son tarihi: 30 Kasım',
      'Final: İstanbul, Bloodfang Arena',
    ],
  },
  {
    id: 'uyku-modu',
    category: 'campaign',
    tag: 'Oyun Modu',
    date: '15 Kasım 2026',
    readTime: '2 dk',
    title: 'Uyku Modu hafta sonu boyunca 2x puan',
    excerpt:
      'Cuma 20:00’den Pazar 23:59’a kadar Uyku Modu’nda kazanılan tüm XP ve sezon puanları iki katına çıkıyor.',
    featured: false,
    body: [
      'Uyku Modu, Bloodfang’ın en sıra dışı deneyimi: kurtlar avlanmadan önce nefes alır, insanlar ise sessizce hazırlanır. Bu hafta sonu boyunca modda kazanılan tüm puanlar iki katına çıkıyor.',
      'Etkinlik tüm platformlarda geçerli. XP takviyesi diğer kampanya bonuslarıyla birlikte çalışır.',
    ],
    bullets: [
      'Tüm XP kazanımları 2x',
      'Sezon puanları 2x',
      'Cuma 20:00 – Pazar 23:59',
      'Tüm platformlarda geçerli',
    ],
  },
];
