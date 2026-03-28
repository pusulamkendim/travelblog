import type { Language } from "@/i18n";

export interface TravelPlace {
  id: string;
  city: string;
  country: Record<Language, string>;
  lat: number;
  lng: number;
  date: string;
  description: Record<Language, string>;
  tags: string[];
  image?: string;
  blog?: {
    title: Record<Language, string>;
    excerpt: Record<Language, string>;
    content: Record<Language, string>;
    coverImage: string;
  };
  countryInfo?: {
    visa: Record<Language, string>;
    currency: string;
    language: string;
    bestTime: Record<Language, string>;
    tip: Record<Language, string>;
  };
  spotifyPlaylist?: string;
  mustVisit?: {
    name: string;
    description: Record<Language, string>;
    googleMapsUrl: string;
  }[];
  whereToStay?: {
    name: string;
    description: Record<Language, string>;
    googleMapsUrl: string;
  }[];
}

export const travels: TravelPlace[] = [
  {
    id: "delhi",
    city: "Delhi",
    country: { tr: "Hindistan", en: "India" },
    lat: 28.6139,
    lng: 77.209,
    date: "2023-09",
    description: {
      tr: "Kaotik, renkli, gürültülü ve büyüleyici. Hindistan'a ilk adım.",
      en: "Chaotic, colorful, noisy and enchanting. First step into India.",
    },
    tags: ["culture", "food", "history"],
    blog: {
      title: {
        tr: "Delhi: Kaosun İçindeki Güzellik",
        en: "Delhi: Beauty Within the Chaos",
      },
      excerpt: {
        tr: "Kırmızı Kale'den Chandni Chowk'a, Hindistan'ın kalbinde kaybolmak başka bir deneyim.",
        en: "From the Red Fort to Chandni Chowk, getting lost in the heart of India is a unique experience.",
      },
      content: {
        tr: `Delhi'ye indiğinde ilk çarpan şey koku. Baharat, tütsü, egzoz ve yasemin — hepsi bir arada. Bu şehir seni hazırlıksız yakalar.

Chandni Chowk'un dar sokaklarında yürüdüm. Her adımda farklı bir dünya: burada biri chai yapıyor, orada biri kumaş seriyor, köşede biri samosa kızartıyor. Kaos var ama bir düzeni de var.

Kırmızı Kale'nin önünde durdum. Mughal imparatorluğunun ihtişamını hissettim. Jama Masjid'in merdivenlerinde oturup şehri seyrettim — binlerce yıllık tarih, milyonlarca hikaye.

Humayun'un Türbesi'nde sessizlik buldum. Bahçelerde yürürken Taj Mahal'in ilham kaynağını gördüm. Delhi seni yorar, sonra sarar, sonra bırakmaz.`,
        en: `The first thing that hits you when you land in Delhi is the smell. Spices, incense, exhaust and jasmine — all at once. This city catches you off guard.

I walked through the narrow streets of Chandni Chowk. A different world at every step: someone making chai here, someone spreading fabric there, someone frying samosas on the corner. There's chaos but there's also order.

I stood before the Red Fort. I felt the grandeur of the Mughal Empire. I sat on the steps of Jama Masjid and watched the city — thousands of years of history, millions of stories.

I found silence at Humayun's Tomb. Walking through the gardens, I saw the inspiration for the Taj Mahal. Delhi exhausts you, then embraces you, then never lets you go.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu icin e-Vize gerekli (30 gun)", en: "e-Visa required for Turkish passport (30 days)" },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: { tr: "Ekim - Mart (kis sezonu, serin hava)", en: "October - March (winter season, cool weather)" },
      tip: { tr: "Delhi belly'den korunmak icin sadece siselenmis su icin ve sokak yemeklerinde dikkatli olun.", en: "Drink only bottled water and be careful with street food to avoid Delhi belly." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX0XUfTFmNBRM?theme=0",
    mustVisit: [
      {
        name: "Red Fort",
        description: { tr: "Mughal doneminden kalma muhteşem kırmızı kum taşı kalesi", en: "Magnificent red sandstone fort from the Mughal era" },
        googleMapsUrl: "https://maps.google.com/?q=Red+Fort+Delhi",
      },
      {
        name: "Chandni Chowk",
        description: { tr: "Asya'nın en eski ve en kalabalık çarşılarından biri", en: "One of the oldest and busiest markets in Asia" },
        googleMapsUrl: "https://maps.google.com/?q=Chandni+Chowk+Delhi",
      },
      {
        name: "Humayun's Tomb",
        description: { tr: "Taj Mahal'e ilham veren Mughal bahçe türbesi", en: "Mughal garden tomb that inspired the Taj Mahal" },
        googleMapsUrl: "https://maps.google.com/?q=Humayun+Tomb+Delhi",
      },
      {
        name: "Jama Masjid",
        description: { tr: "Hindistan'ın en büyük camilerinden biri, 17. yüzyıl", en: "One of India's largest mosques, 17th century" },
        googleMapsUrl: "https://maps.google.com/?q=Jama+Masjid+Delhi",
      },
    ],
    whereToStay: [
      {
        name: "Zostel Delhi",
        description: { tr: "Backpacker'lar icin merkezi konumda butik hostel", en: "Centrally located boutique hostel for backpackers" },
        googleMapsUrl: "https://maps.google.com/?q=Zostel+Delhi",
      },
      {
        name: "Moustache Hostel Old Delhi",
        description: { tr: "Old Delhi'nin kalbinde, Chandni Chowk'a yurueme mesafesinde", en: "In the heart of Old Delhi, walking distance to Chandni Chowk" },
        googleMapsUrl: "https://maps.google.com/?q=Moustache+Hostel+Old+Delhi",
      },
      {
        name: "Hotel Broadway",
        description: { tr: "1956'dan beri hizmet veren tarihi otel, Chor Bizarre restorani meshur", en: "Historic hotel serving since 1956, famous for Chor Bizarre restaurant" },
        googleMapsUrl: "https://maps.google.com/?q=Hotel+Broadway+Delhi",
      },
    ],
  },
  {
    id: "mandalay",
    city: "Mandalay",
    country: { tr: "Myanmar", en: "Myanmar" },
    lat: 21.9588,
    lng: 96.0891,
    date: "2025-03",
    description: {
      tr: "Altın pagodalar, U Bein Köprüsü ve Myanmar'ın kültürel başkenti.",
      en: "Golden pagodas, U Bein Bridge and Myanmar's cultural capital.",
    },
    tags: ["culture", "history", "spiritual"],
    blog: {
      title: {
        tr: "Mandalay: Altın Pagodaların Şehri",
        en: "Mandalay: City of Golden Pagodas",
      },
      excerpt: {
        tr: "U Bein Köprüsü'nde gün batımı, Mandalay Tepesi'nden manzara ve Myanmar'ın sıcak yüzü.",
        en: "Sunset at U Bein Bridge, views from Mandalay Hill and Myanmar's warm face.",
      },
      content: {
        tr: `Mandalay, Myanmar'ın ikinci büyük şehri ama büyüklüğü değil, derinliği çarpıyor.

U Bein Köprüsü'ne gün batımında gittim. Dünyanın en uzun teak ahşap köprüsü — 1.2 km. Rahipler turuncu cübbeleriyle yürüyor, balıkçılar ağ atıyor, güneş kırmızıya dönüyor.

Mandalay Tepesi'ne çıktım. 1700 basamak, terleye terleye. Ama tepeden manzara — altın pagodalar, Irrawaddy Nehri, yeşil ovalar. Buna değdi.

Mahamyatmuni Pagodası'nda sabah yüz yıkama törenini izledim. Rahipler dev Buda heykelinin yüzünü her sabah yıkıyor. Bu ritüel yüzyıllardır devam ediyor. Myanmar'da zaman farklı akıyor.`,
        en: `Mandalay is Myanmar's second largest city, but it's not the size that strikes you — it's the depth.

I went to U Bein Bridge at sunset. The world's longest teak bridge — 1.2 km. Monks walking in orange robes, fishermen casting nets, the sun turning red.

I climbed Mandalay Hill. 1700 steps, sweating all the way. But the view from the top — golden pagodas, the Irrawaddy River, green plains. It was worth it.

I watched the morning face-washing ceremony at Mahamyatmuni Pagoda. Monks wash the giant Buddha statue's face every morning. This ritual has continued for centuries. Time flows differently in Myanmar.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu icin vize gerekli (onceden basvuru)", en: "Visa required for Turkish passport (apply in advance)" },
      currency: "Myanmar Kyat (MMK)",
      language: "Burmese",
      bestTime: { tr: "Kasim - Subat (kurak sezon, serin hava)", en: "November - February (dry season, cool weather)" },
      tip: { tr: "USD nakit getirin — temiz, katlanmamis banknotlar kabul edilir.", en: "Bring USD cash — clean, unfolded banknotes are accepted." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4hpot8sYudB?theme=0",
    mustVisit: [
      {
        name: "U Bein Bridge",
        description: { tr: "Dünyanın en uzun teak ahşap köprüsü, gün batımı muhteşem", en: "The world's longest teak bridge, stunning at sunset" },
        googleMapsUrl: "https://maps.google.com/?q=U+Bein+Bridge+Mandalay",
      },
      {
        name: "Mandalay Hill",
        description: { tr: "1700 basamaklık tırmanışın ödülü: şehrin panoramik manzarası", en: "The reward for 1700 steps: a panoramic view of the city" },
        googleMapsUrl: "https://maps.google.com/?q=Mandalay+Hill",
      },
      {
        name: "Mahamyatmuni Pagoda",
        description: { tr: "Her sabah yüz yıkama töreninin yapıldığı kutsal pagoda", en: "Sacred pagoda where the daily face-washing ceremony takes place" },
        googleMapsUrl: "https://maps.google.com/?q=Mahamyatmuni+Pagoda+Mandalay",
      },
    ],
    whereToStay: [
      {
        name: "Hotel Yadanarbon",
        description: { tr: "Sehir merkezinde uygun fiyatli ve temiz otel", en: "Affordable and clean hotel in the city center" },
        googleMapsUrl: "https://maps.google.com/?q=Hotel+Yadanarbon+Mandalay",
      },
      {
        name: "Nylon Hotel",
        description: { tr: "Mandalay'in klasik butce dostu oteli, merkezi konum", en: "Mandalay's classic budget-friendly hotel, central location" },
        googleMapsUrl: "https://maps.google.com/?q=Nylon+Hotel+Mandalay",
      },
      {
        name: "Mandalay City Hotel",
        description: { tr: "Modern olanaklar, Mandalay Hill'e yakin", en: "Modern amenities, close to Mandalay Hill" },
        googleMapsUrl: "https://maps.google.com/?q=Mandalay+City+Hotel",
      },
    ],
  },
  {
    id: "bangkok",
    city: "Bangkok",
    country: { tr: "Tayland", en: "Thailand" },
    lat: 13.7563,
    lng: 100.5018,
    date: "2025-03",
    description: {
      tr: "Dijital göçebe hayatı, street food cenneti, tapınaklar ve kaos harmonisi.",
      en: "Digital nomad life, street food paradise, temples and chaos in harmony.",
    },
    tags: ["digital-nomad", "food", "culture"],
    blog: {
      title: {
        tr: "Bangkok: Kaosun İçindeki Düzeni Bulmak",
        en: "Bangkok: Finding Order Within the Chaos",
      },
      excerpt: {
        tr: "Street food, altın tapınaklar, gökdelenler ve tuk-tuk'lar. Bangkok her anlamda aşırı.",
        en: "Street food, golden temples, skyscrapers and tuk-tuks. Bangkok is extreme in every sense.",
      },
      content: {
        tr: `Bangkok'a indiğinde hava çarpar — nem, sıcak, egzoz ve yasemin çiçeği kokusu aynı anda. Bu şehir tüm duyularına saldırı başlatır.

Khao San Road'dan uzak durdum, Ari ve Thonglor semtlerinde takıldım. Coworking'lerde çalıştım, akşam sokak yemeklerini keştim. Pad Thai 40 baht, mango sticky rice 60 baht — bu fiyatlar gerçek mi?

Wat Pho'daki uzanan Buda heykeli karşısında 10 dakika oturdum. Dev altın heykel, lotus çiçekleri, tütsü kokusu... Bir an için zaman durdu.

Bangkok dijital göçebe için cennet — ucuz, lezzetli, hızlı internet, sıcak insanlar. Ama dikkat: bu şehir seni kolayca yakalar ve bırakmaz.`,
        en: `When you land in Bangkok, the air hits you — humidity, heat, exhaust and jasmine flower scent all at once. This city launches an assault on all your senses.

I stayed away from Khao San Road, hung out in Ari and Thonglor neighborhoods. Worked at coworking spaces, explored street food in the evenings. Pad Thai 40 baht, mango sticky rice 60 baht — are these prices real?

I sat for 10 minutes in front of the reclining Buddha at Wat Pho. Giant golden statue, lotus flowers, incense scent... Time stopped for a moment.

Bangkok is paradise for digital nomads — cheap, delicious, fast internet, warm people. But beware: this city easily catches you and never lets go.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu ile 30 gun vizesiz giris", en: "30-day visa-free entry for Turkish passport" },
      currency: "Thai Baht (THB)",
      language: "Thai, English",
      bestTime: { tr: "Kasim - Subat (serin sezon)", en: "November - February (cool season)" },
      tip: { tr: "BTS ve MRT metro agini kullanin, trafik cok yogun.", en: "Use the BTS and MRT metro system, traffic is very heavy." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?theme=0",
    mustVisit: [
      {
        name: "Wat Pho",
        description: { tr: "Devasa uzanan Buda heykeli ve geleneksel Tay masajının doğduğu yer", en: "Giant reclining Buddha and the birthplace of traditional Thai massage" },
        googleMapsUrl: "https://maps.google.com/?q=Wat+Pho+Bangkok",
      },
      {
        name: "Grand Palace",
        description: { tr: "Tayland krallarının görkemli sarayı ve Zümrüt Buda Tapınağı", en: "The magnificent palace of Thai kings and the Emerald Buddha Temple" },
        googleMapsUrl: "https://maps.google.com/?q=Grand+Palace+Bangkok",
      },
      {
        name: "Chatuchak Market",
        description: { tr: "15.000'den fazla tezgahıyla dünyanın en büyük hafta sonu pazarı", en: "The world's largest weekend market with over 15,000 stalls" },
        googleMapsUrl: "https://maps.google.com/?q=Chatuchak+Weekend+Market+Bangkok",
      },
      {
        name: "Khao San Road",
        description: { tr: "Backpacker'ların efsanevi buluşma noktası", en: "The legendary backpacker meeting point" },
        googleMapsUrl: "https://maps.google.com/?q=Khao+San+Road+Bangkok",
      },
    ],
    whereToStay: [
      {
        name: "NapPark Hostel",
        description: { tr: "Khao San yakininda, tasarim odullu modern hostel", en: "Award-winning modern hostel near Khao San Road" },
        googleMapsUrl: "https://maps.google.com/?q=NapPark+Hostel+Bangkok",
      },
      {
        name: "Lub d Silom",
        description: { tr: "Silom bolgesinde, BTS istasyonuna yakin sosyal hostel", en: "Social hostel in Silom area, close to BTS station" },
        googleMapsUrl: "https://maps.google.com/?q=Lub+d+Silom+Bangkok",
      },
      {
        name: "Siamese Hostel",
        description: { tr: "Khao San Road'da butik tarzda uygun fiyatli konaklama", en: "Boutique-style affordable accommodation on Khao San Road" },
        googleMapsUrl: "https://maps.google.com/?q=Siamese+Hostel+Bangkok",
      },
    ],
  },
  {
    id: "chiang-mai",
    city: "Chiang Mai",
    country: { tr: "Tayland", en: "Thailand" },
    lat: 18.7883,
    lng: 98.9853,
    date: "2025-06",
    description: {
      tr: "Dağlardaki huzurlu şehir. Coworking'ler, tapınak ziyaretleri.",
      en: "The peaceful city in the mountains. Coworking spaces, temple visits.",
    },
    tags: ["digital-nomad", "nature", "culture"],
    blog: {
      title: {
        tr: "Chiang Mai: Dağların Arasında Dijital Hayat",
        en: "Chiang Mai: Digital Life Among the Mountains",
      },
      excerpt: {
        tr: "Kuzey Tayland'ın sakin yüzü — tapınaklar, dağlar, kahve dükkanları ve dünyanın en iyi coworking alanları.",
        en: "The calm face of Northern Thailand — temples, mountains, coffee shops and the world's best coworking spaces.",
      },
      content: {
        tr: `Chiang Mai, dijital göçebelerin başkenti. Ve bunu hak ediyor — şehir tam bir denge: yeterince büyük, yeterince küçük.

Old City'nin surları içinde yürüdüm. Her 50 metrede bir tapınak var — Wat Chedi Luang, Wat Phra Singh... Rahipler turuncu cübbeleriyle sokaklarda yürüyorlar, doğal ve sade.

Punspace coworking'de çalıştım. Kahve mükemmel, internet hızlı, insanlar ilham verici. Akşam Nimmanhaemin'de yürüyüş, gece pazarında alışveriş.

Doi Suthep dağına çıktım. Altın tapınağın terasından tüm şehri gördüm — yeşil, huzurlu, küçük. Chiang Mai sana "yavaş ol" diyor ve sen dinliyorsun.`,
        en: `Chiang Mai is the capital of digital nomads. And it deserves it — the city is perfectly balanced: big enough, small enough.

I walked within the walls of Old City. A temple every 50 meters — Wat Chedi Luang, Wat Phra Singh... Monks walking the streets in orange robes, natural and simple.

I worked at Punspace coworking. Coffee is perfect, internet fast, people inspiring. Evening walks on Nimmanhaemin, shopping at the night market.

I climbed Doi Suthep mountain. From the golden temple's terrace I saw the whole city — green, peaceful, small. Chiang Mai tells you "slow down" and you listen.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1598935898639-81586f7d2129?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu ile 30 gun vizesiz giris", en: "30-day visa-free entry for Turkish passport" },
      currency: "Thai Baht (THB)",
      language: "Thai, English",
      bestTime: { tr: "Kasim - Subat (serin ve kurak sezon)", en: "November - February (cool and dry season)" },
      tip: { tr: "Scooter kiralamak ucuz ve pratik, ama uluslararasi ehliyet gerekli.", en: "Renting a scooter is cheap and practical, but international license is required." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?theme=0",
    mustVisit: [
      {
        name: "Doi Suthep",
        description: { tr: "Altın tapınağıyla ünlü kutsal dağ, şehrin panoramik manzarası", en: "Sacred mountain famous for its golden temple, panoramic city views" },
        googleMapsUrl: "https://maps.google.com/?q=Doi+Suthep+Chiang+Mai",
      },
      {
        name: "Old City Temples",
        description: { tr: "Wat Chedi Luang ve Wat Phra Singh başta olmak üzere tarihi tapınaklar", en: "Historic temples including Wat Chedi Luang and Wat Phra Singh" },
        googleMapsUrl: "https://maps.google.com/?q=Wat+Chedi+Luang+Chiang+Mai",
      },
      {
        name: "Night Bazaar",
        description: { tr: "El yapımı ürünler, sokak yemekleri ve canlı atmosfer", en: "Handmade goods, street food and lively atmosphere" },
        googleMapsUrl: "https://maps.google.com/?q=Night+Bazaar+Chiang+Mai",
      },
    ],
    whereToStay: [
      {
        name: "Stamps Backpackers",
        description: { tr: "Old City icinde, gezginler icin sosyal ve enerjik hostel", en: "Social and energetic hostel for travelers in the Old City" },
        googleMapsUrl: "https://maps.google.com/?q=Stamps+Backpackers+Chiang+Mai",
      },
      {
        name: "Green Tiger House",
        description: { tr: "Old City'nin merkezinde, huzurlu bahceli butik hostel", en: "Boutique hostel with peaceful garden in the center of Old City" },
        googleMapsUrl: "https://maps.google.com/?q=Green+Tiger+House+Chiang+Mai",
      },
      {
        name: "Hug Hostel",
        description: { tr: "Nimman bolgesinde, kafe ve restoranlara yakin modern hostel", en: "Modern hostel in Nimman area, close to cafes and restaurants" },
        googleMapsUrl: "https://maps.google.com/?q=Hug+Hostel+Chiang+Mai",
      },
    ],
  },
  {
    id: "koh-phangan",
    city: "Koh Phangan",
    country: { tr: "Tayland", en: "Thailand" },
    lat: 9.7319,
    lng: 100.0136,
    date: "2023-12",
    description: {
      tr: "Samma Karuna inzivası. Yoga, meditasyon ve iç huzur arayışı.",
      en: "Samma Karuna retreat. Yoga, meditation and the search for inner peace.",
    },
    tags: ["retreat", "yoga", "spiritual"],
    blog: {
      title: {
        tr: "Koh Phangan: Sessizliğin Sesi",
        en: "Koh Phangan: The Sound of Silence",
      },
      excerpt: {
        tr: "Samma Karuna'da bir hafta. Yoga, meditasyon, nefes çalışması — ve içsel bir yolculuk.",
        en: "A week at Samma Karuna. Yoga, meditation, breathwork — and an inner journey.",
      },
      content: {
        tr: `Koh Phangan, Tayland'ın en ruhani adalarından biri. Full Moon Party'leriyle ünlü ama asıl güzellik adanın iç kısımlarında gizli.

Samma Karuna'ya vardım — ormanın içinde, denize bakan ahşap bungalovlar. İlk gün sessizlik beni rahatsız etti. İkinci gün alışmaya başladım. Üçüncü gün sessizliği sevdim.

Sabah 6'da yoga, kahvaltıda sessiz yeme meditasyonu, öğleden sonra nefes çalışması, akşam dharma konuşması. Günler yavaş ama dolu geçti.

Son gün denize baktım ve içimde bir şeyler değişmişti. Kelimelerle anlatması zor — ama daha hafif, daha berrak hissediyordum. Koh Phangan bana susmayı ve dinlemeyi öğretti.`,
        en: `Koh Phangan is one of Thailand's most spiritual islands. Famous for Full Moon Parties, but the real beauty is hidden in the island's interior.

I arrived at Samma Karuna — wooden bungalows in the forest, overlooking the sea. The first day, silence made me uncomfortable. The second day, I started getting used to it. The third day, I loved the silence.

Yoga at 6 AM, silent eating meditation at breakfast, breathwork in the afternoon, dharma talk in the evening. Days passed slowly but fully.

On the last day I looked at the sea and something inside me had changed. Hard to put into words — but I felt lighter, clearer. Koh Phangan taught me to be quiet and listen.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu ile 30 gun vizesiz giris", en: "30-day visa-free entry for Turkish passport" },
      currency: "Thai Baht (THB)",
      language: "Thai, English",
      bestTime: { tr: "Aralik - Mart (kurak ve serin)", en: "December - March (dry and cool)" },
      tip: { tr: "Full Moon Party haricinde ada cok sakin — inziva icin ideal.", en: "The island is very quiet outside Full Moon Party — ideal for retreats." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX3rxVfibe1L0?theme=0",
    mustVisit: [
      {
        name: "Samma Karuna",
        description: { tr: "Yoga, meditasyon ve nefes calışması inziva merkezi", en: "Yoga, meditation and breathwork retreat center" },
        googleMapsUrl: "https://maps.google.com/?q=Samma+Karuna+Koh+Phangan",
      },
      {
        name: "Haad Rin Beach",
        description: { tr: "Full Moon Party'nin yapıldığı efsanevi plaj", en: "The legendary beach where Full Moon Party takes place" },
        googleMapsUrl: "https://maps.google.com/?q=Haad+Rin+Beach+Koh+Phangan",
      },
      {
        name: "Than Sadet Waterfall",
        description: { tr: "Tayland krallarının ziyaret ettiği kutsal şelale", en: "Sacred waterfall visited by Thai kings" },
        googleMapsUrl: "https://maps.google.com/?q=Than+Sadet+Waterfall+Koh+Phangan",
      },
    ],
    whereToStay: [
      {
        name: "Samma Karuna",
        description: { tr: "Yoga ve meditasyon inziva merkezi, huzurlu konaklama", en: "Yoga and meditation retreat center, peaceful accommodation" },
        googleMapsUrl: "https://maps.google.com/?q=Samma+Karuna+Koh+Phangan",
      },
      {
        name: "Haad Salad Resort",
        description: { tr: "Sessiz plajda tropikal bungalovlar", en: "Tropical bungalows on a quiet beach" },
        googleMapsUrl: "https://maps.google.com/?q=Haad+Salad+Resort+Koh+Phangan",
      },
      {
        name: "Coco Garden Bungalows",
        description: { tr: "Hindistancevizi agaclari arasinda uygun fiyatli bungalovlar", en: "Affordable bungalows among coconut trees" },
        googleMapsUrl: "https://maps.google.com/?q=Coco+Garden+Bungalows+Koh+Phangan",
      },
    ],
  },
  {
    id: "hanoi",
    city: "Hanoi",
    country: { tr: "Vietnam", en: "Vietnam" },
    lat: 21.0278,
    lng: 105.8342,
    date: "2025-10",
    description: {
      tr: "Eski mahalle, pho kokusu, motosiklet seli ve Fransız koloni mimarisi.",
      en: "Old quarter, scent of pho, motorcycle floods and French colonial architecture.",
    },
    tags: ["culture", "food", "history"],
    blog: {
      title: {
        tr: "Hanoi: Bin Yıllık Şehrin Modern Yüzü",
        en: "Hanoi: The Modern Face of a Thousand-Year-Old City",
      },
      excerpt: {
        tr: "Old Quarter'ın labirenti, Hoan Kiem Gölü'nün huzuru ve dünyanın en iyi pho'su.",
        en: "The labyrinth of the Old Quarter, the peace of Hoan Kiem Lake and the world's best pho.",
      },
      content: {
        tr: `Hanoi'ye inmek başka bir deneyim. Havalimanından şehre giderken motosiklet selini görünce "ben burada nasıl yürüyeceğim" dedim. Sonra öğrendim: sadece yürü, onlar seni bulur.

Old Quarter'da kayboldum — 36 sokak, her biri farklı bir zanaat. İpek sokağı, gümüş sokağı, ayakkabı sokağı. Dar kaldırımlarda plastik tabureye oturup bun cha yedim. Hayatımın en iyi öğle yemeği 2 dolardı.

Hoan Kiem Gölü'nün etrafında sabah yürüyüşü yaptım. Yaşlılar tai chi yapıyor, çocuklar koşuyor, çiftler selfie çekiyor. Kaplumbağa Kulesi gölün ortasında sessizce duruyor.

Egg coffee denedim — Giang Cafe'de, dar merdivenlerin üstünde, küçük bir balkonda. Kremamsı, tatlı, sıcak. Hanoi böyle — her köşede küçük bir mucize saklı.`,
        en: `Landing in Hanoi is a different experience. Seeing the motorcycle flood on the way from the airport to the city, I said "how am I going to walk here?" Then I learned: just walk, they'll find you.

I got lost in the Old Quarter — 36 streets, each a different craft. Silk street, silver street, shoe street. I sat on a plastic stool on narrow sidewalks and ate bun cha. The best lunch of my life was 2 dollars.

I took a morning walk around Hoan Kiem Lake. Elderly doing tai chi, children running, couples taking selfies. Turtle Tower stands silently in the middle of the lake.

I tried egg coffee — at Giang Cafe, up narrow stairs, on a small balcony. Creamy, sweet, warm. That's Hanoi — a small miracle hidden in every corner.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu icin e-Vize veya varisda vize (30 gun)", en: "e-Visa or visa on arrival for Turkish passport (30 days)" },
      currency: "Vietnamese Dong (VND)",
      language: "Vietnamese",
      bestTime: { tr: "Ekim - Nisan (kurak sezon)", en: "October - April (dry season)" },
      tip: { tr: "Grab uygulamasi taksi ve motosiklet icin vazgecilmez.", en: "Grab app is essential for taxis and motorbikes." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX1UnoGuyFJHe?theme=0",
    mustVisit: [
      {
        name: "Hoan Kiem Lake",
        description: { tr: "Hanoi'nin kalbindeki efsanevi göl ve Kaplumbağa Kulesi", en: "The legendary lake in the heart of Hanoi with Turtle Tower" },
        googleMapsUrl: "https://maps.google.com/?q=Hoan+Kiem+Lake+Hanoi",
      },
      {
        name: "Old Quarter",
        description: { tr: "36 farklı zanaat sokağıyla tarihi mahalle", en: "Historic quarter with 36 different craft streets" },
        googleMapsUrl: "https://maps.google.com/?q=Old+Quarter+Hanoi",
      },
      {
        name: "Ho Chi Minh Mausoleum",
        description: { tr: "Vietnam'ın kurucu liderinin anıt mezarı", en: "Mausoleum of Vietnam's founding leader" },
        googleMapsUrl: "https://maps.google.com/?q=Ho+Chi+Minh+Mausoleum+Hanoi",
      },
    ],
    whereToStay: [
      {
        name: "Old Quarter View Hanoi Hostel",
        description: { tr: "Old Quarter'da, Hoan Kiem Golu'ne yakin manzarali hostel", en: "Hostel with views in the Old Quarter, near Hoan Kiem Lake" },
        googleMapsUrl: "https://maps.google.com/?q=Old+Quarter+View+Hanoi+Hostel",
      },
      {
        name: "Hanoi Rocks Hostel",
        description: { tr: "Canli atmosferi ve rooftop bariyla unlu parti hosteli", en: "Party hostel famous for its lively atmosphere and rooftop bar" },
        googleMapsUrl: "https://maps.google.com/?q=Hanoi+Rocks+Hostel",
      },
      {
        name: "Essence Hanoi Hotel & Spa",
        description: { tr: "Old Quarter'da butik luks otel, spa hizmeti mevcut", en: "Boutique luxury hotel in the Old Quarter with spa services" },
        googleMapsUrl: "https://maps.google.com/?q=Essence+Hanoi+Hotel+Spa",
      },
    ],
  },
  {
    id: "luang-prabang",
    city: "Luang Prabang",
    country: { tr: "Laos", en: "Laos" },
    lat: 19.8856,
    lng: 102.1347,
    date: "2025-09",
    description: {
      tr: "Mekong kıyısında rahipler, tapınaklar ve zamanın durduğu şehir.",
      en: "Monks, temples and the city where time stands still on the banks of the Mekong.",
    },
    tags: ["spiritual", "culture", "nature"],
    blog: {
      title: {
        tr: "Luang Prabang: Zamanın Durduğu Yer",
        en: "Luang Prabang: Where Time Stands Still",
      },
      excerpt: {
        tr: "Mekong'un birleştiği noktada, rahiplerin sabah yürüyüşü ve dünyanın en huzurlu şehri.",
        en: "Where the Mekong converges, the monks' morning walk and the world's most peaceful city.",
      },
      content: {
        tr: `Luang Prabang'a vardığımda ilk düşüncem: "Burası gerçek mi?" Mekong ve Nam Khan nehirlerinin birleştiği noktada, yeşillikler içinde altın tapınaklar.

Sabah 5:30'da kalktım. Sokaklara çıktığımda yüzlerce rahip turuncu cübbeleriyle sessizce yürüyorlardı. Halk yol kenarında diz çökmüş, pirinç ve yiyecek sunuyor. Alms giving ceremony — her sabah, yüzyıllardır.

Kuang Si Şelalesi'ne gittim. Turkuaz su, tropikal orman, doğal havuzlar. Suyun altına daldığımda dünya durdu.

Gece pazarında Laos yemekleri denedim. Sticky rice bambu sepette, laap tavuk, Beerlao. Mekong kıyısında gün batımı izledim. Luang Prabang sana hiçbir şeye acele etmemen gerektiğini hatırlatıyor.`,
        en: `When I arrived in Luang Prabang, my first thought was: "Is this place real?" Golden temples surrounded by greenery at the confluence of the Mekong and Nam Khan rivers.

I woke up at 5:30 AM. When I stepped outside, hundreds of monks were silently walking in orange robes. Locals knelt by the road, offering rice and food. Alms giving ceremony — every morning, for centuries.

I went to Kuang Si Waterfall. Turquoise water, tropical forest, natural pools. When I dove under the water, the world stopped.

I tried Lao food at the night market. Sticky rice in bamboo basket, laap chicken, Beerlao. I watched the sunset by the Mekong. Luang Prabang reminds you that you don't need to rush anything.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1583417267826-aebc4d1542e1?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu icin varisda vize (30 gun, 40 USD)", en: "Visa on arrival for Turkish passport (30 days, 40 USD)" },
      currency: "Lao Kip (LAK)",
      language: "Lao",
      bestTime: { tr: "Kasim - Subat (kurak ve serin sezon)", en: "November - February (dry and cool season)" },
      tip: { tr: "Sabah sadaka toreninde flas kullanmayin ve sessiz olun.", en: "Don't use flash and stay quiet during the morning alms ceremony." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DWZeKCadgRdKQ?theme=0",
    mustVisit: [
      {
        name: "Kuang Si Falls",
        description: { tr: "Turkuaz suları ve doğal havuzlarıyla muhteşem şelale", en: "Stunning waterfall with turquoise waters and natural pools" },
        googleMapsUrl: "https://maps.google.com/?q=Kuang+Si+Falls+Luang+Prabang",
      },
      {
        name: "Royal Palace Museum",
        description: { tr: "Laos kraliyet ailesinin eski sarayı, şimdi müze", en: "Former palace of the Lao royal family, now a museum" },
        googleMapsUrl: "https://maps.google.com/?q=Royal+Palace+Museum+Luang+Prabang",
      },
      {
        name: "Pak Ou Caves",
        description: { tr: "Mekong kıyısında binlerce Buda heykeli barındıran mağaralar", en: "Caves housing thousands of Buddha statues along the Mekong" },
        googleMapsUrl: "https://maps.google.com/?q=Pak+Ou+Caves+Luang+Prabang",
      },
    ],
    whereToStay: [
      {
        name: "Sayo River Guest House",
        description: { tr: "Mekong Nehri manzarali, aile isletmesi huzurlu pansion", en: "Peaceful family-run guesthouse with Mekong River views" },
        googleMapsUrl: "https://maps.google.com/?q=Sayo+River+Guest+House+Luang+Prabang",
      },
      {
        name: "Mekong Riverview Hotel",
        description: { tr: "Nehir kenarinda konforlu otel, gece pazarina yurume mesafesinde", en: "Comfortable riverside hotel, walking distance to night market" },
        googleMapsUrl: "https://maps.google.com/?q=Mekong+Riverview+Hotel+Luang+Prabang",
      },
    ],
  },
  {
    id: "siem-reap",
    city: "Siem Reap",
    country: { tr: "Kamboçya", en: "Cambodia" },
    lat: 13.3671,
    lng: 103.8448,
    date: "2024-02",
    description: {
      tr: "Angkor Wat'ın kapısı. Khmer İmparatorluğu'nun ihtişamı.",
      en: "Gateway to Angkor Wat. The grandeur of the Khmer Empire.",
    },
    tags: ["history", "culture", "spiritual"],
    blog: {
      title: {
        tr: "Siem Reap: Angkor'un Gölgesinde",
        en: "Siem Reap: In the Shadow of Angkor",
      },
      excerpt: {
        tr: "Angkor Wat'ta gün doğumu, Ta Prohm'da ağaçların sardığı tapınaklar ve Khmer gülümsemesi.",
        en: "Sunrise at Angkor Wat, temples embraced by trees at Ta Prohm and the Khmer smile.",
      },
      content: {
        tr: `Angkor Wat'ı görmek için sabah 4:30'da kalktım. Karanlıkta bisikletle gittim. Havuzun kenarında beklemeye başladım ve güneş yükseldi — beş kulenin silueti yavaş yavaş belirdi. Bu anı asla unutmayacağım.

Ta Prohm'a girdim — ağaçların kökleri tapınağı sarmış, taşların arasından geçiyor. Doğa ile insan yapımının bu dansı hem güzel hem ürkütücü.

Bayon Tapınağı'nda 216 yüz bana bakıyordu. Her yöne döndüğümde başka bir gülümseme. Khmer gülümsemesi — gizemli, huzurlu, bilge.

Pub Street'te akşam Kamboçya biraları içtim. Amok fish denedim — hindistancevizli, buharda pişmiş balık. Siem Reap küçük ama derinliği büyük bir şehir.`,
        en: `I woke up at 4:30 AM to see Angkor Wat. Cycled there in the dark. I started waiting by the pool and the sun rose — the silhouette of five towers slowly appeared. I will never forget that moment.

I entered Ta Prohm — tree roots have wrapped around the temple, passing through the stones. This dance between nature and human creation is both beautiful and eerie.

At Bayon Temple, 216 faces were looking at me. Every direction I turned, another smile. The Khmer smile — mysterious, peaceful, wise.

I drank Cambodian beers on Pub Street in the evening. Tried amok fish — coconut, steamed fish. Siem Reap is a small city but with great depth.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu icin e-Vize veya varisda vize (30 gun, 30 USD)", en: "e-Visa or visa on arrival for Turkish passport (30 days, 30 USD)" },
      currency: "Cambodian Riel (KHR) / US Dollar (USD)",
      language: "Khmer",
      bestTime: { tr: "Kasim - Subat (kurak sezon, serin)", en: "November - February (dry season, cool)" },
      tip: { tr: "Angkor Wat icin 3 gunluk bilet alin, tek gun yetmez.", en: "Get a 3-day pass for Angkor Wat, one day is not enough." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX4AyFl3yqGeF?theme=0",
    mustVisit: [
      {
        name: "Angkor Wat",
        description: { tr: "Dünyanın en büyük dini yapısı, gün doğumunda büyüleyici", en: "The world's largest religious monument, magical at sunrise" },
        googleMapsUrl: "https://maps.google.com/?q=Angkor+Wat+Siem+Reap",
      },
      {
        name: "Ta Prohm",
        description: { tr: "Ağaç köklerinin sardığı gizemli tapınak, Tomb Raider film lokasyonu", en: "Mysterious temple engulfed by tree roots, Tomb Raider filming location" },
        googleMapsUrl: "https://maps.google.com/?q=Ta+Prohm+Siem+Reap",
      },
      {
        name: "Bayon Temple",
        description: { tr: "216 gizemli gülümseyen yüzüyle ünlü Khmer tapınağı", en: "Khmer temple famous for its 216 mysteriously smiling faces" },
        googleMapsUrl: "https://maps.google.com/?q=Bayon+Temple+Siem+Reap",
      },
    ],
    whereToStay: [
      {
        name: "Mad Monkey Hostel Siem Reap",
        description: { tr: "Havuzlu ve canli atmosferli populer backpacker hosteli", en: "Popular backpacker hostel with pool and lively atmosphere" },
        googleMapsUrl: "https://maps.google.com/?q=Mad+Monkey+Hostel+Siem+Reap",
      },
      {
        name: "One Stop Hostel Siem Reap",
        description: { tr: "Pub Street'e yakin, temiz ve uygun fiyatli hostel", en: "Clean and affordable hostel near Pub Street" },
        googleMapsUrl: "https://maps.google.com/?q=One+Stop+Hostel+Siem+Reap",
      },
      {
        name: "Onederz Hostel Siem Reap",
        description: { tr: "Modern tasarimli, havuzlu butik hostel", en: "Modern design boutique hostel with pool" },
        googleMapsUrl: "https://maps.google.com/?q=Onederz+Hostel+Siem+Reap",
      },
    ],
  },
  {
    id: "colombo",
    city: "Colombo",
    country: { tr: "Sri Lanka", en: "Sri Lanka" },
    lat: 6.9271,
    lng: 79.8612,
    date: "2025-10",
    description: {
      tr: "Hint Okyanusu'nun incisi. Çay plantasyonları, tapınaklar ve tropikal enerji.",
      en: "Pearl of the Indian Ocean. Tea plantations, temples and tropical energy.",
    },
    tags: ["culture", "food", "nature"],
    blog: {
      title: {
        tr: "Sri Lanka: Hint Okyanusu'nun Saklı Cenneti",
        en: "Sri Lanka: Hidden Paradise of the Indian Ocean",
      },
      excerpt: {
        tr: "Colombo'nun kaotik enerjisi, Kandy'nin yeşilliği ve Ceylon çayının anavatanı.",
        en: "Colombo's chaotic energy, Kandy's greenery and the homeland of Ceylon tea.",
      },
      content: {
        tr: `Sri Lanka'ya "küçük Hindistan" diyorlar ama bu adalet değil. Sri Lanka kendine özgü, farklı, özel.

Colombo'da Pettah pazarında kayboldum. Renk, koku, ses — her şey yoğun. Galle Face Green'de Hint Okyanusu'na baktım, akşam rüzgarı yüzüme çarptı.

Kandy'ye tren yolculuğu yaptım. Dünyanın en güzel tren rotalarından biri — çay plantasyonları, şelaleler, dağ köyleri. Pencereden dışarı uzanıp rüzgarı hissettim.

Sigiriya Kaya Kalesi'ne tırmandım. Zirvede 5. yüzyıldan kalma bir saray. Etrafında 360 derece yeşil orman. Sri Lanka seni her adımda şaşırtıyor.`,
        en: `They call Sri Lanka "little India" but that's not fair. Sri Lanka is unique, different, special.

I got lost in Pettah market in Colombo. Color, scent, sound — everything is intense. I looked at the Indian Ocean at Galle Face Green, the evening wind hit my face.

I took a train journey to Kandy. One of the world's most beautiful train routes — tea plantations, waterfalls, mountain villages. I leaned out the window and felt the wind.

I climbed Sigiriya Rock Fortress. A 5th century palace at the summit. 360 degrees of green forest around it. Sri Lanka surprises you at every step.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu icin ETA (elektronik seyahat izni) gerekli", en: "ETA (Electronic Travel Authorization) required for Turkish passport" },
      currency: "Sri Lankan Rupee (LKR)",
      language: "Sinhala, Tamil, English",
      bestTime: { tr: "Aralik - Mart (bati/guney sahil), Mayis - Eylul (dogu sahil)", en: "December - March (west/south coast), May - September (east coast)" },
      tip: { tr: "Kandy-Ella tren bileti onceden alin, cok talep gorur.", en: "Book the Kandy-Ella train ticket in advance, it's very popular." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX6GwdWRQMQpq?theme=0",
    mustVisit: [
      {
        name: "Galle Face Green",
        description: { tr: "Hint Okyanusu manzaralı şehir parkı, gün batımı için ideal", en: "Urban park with Indian Ocean views, perfect for sunset" },
        googleMapsUrl: "https://maps.google.com/?q=Galle+Face+Green+Colombo",
      },
      {
        name: "Sigiriya Rock Fortress",
        description: { tr: "5. yüzyıldan kalma kaya kalesi, UNESCO Dünya Mirası", en: "5th century rock fortress, UNESCO World Heritage Site" },
        googleMapsUrl: "https://maps.google.com/?q=Sigiriya+Rock+Fortress+Sri+Lanka",
      },
      {
        name: "Temple of the Tooth",
        description: { tr: "Buda'nın diş kalıntısını barındıran Kandy'deki kutsal tapınak", en: "Sacred temple in Kandy housing Buddha's tooth relic" },
        googleMapsUrl: "https://maps.google.com/?q=Temple+of+the+Tooth+Kandy",
      },
    ],
    whereToStay: [
      {
        name: "Colombo City Hostel",
        description: { tr: "Fort bolgesinde, sehir merkezine yakin butce dostu hostel", en: "Budget-friendly hostel in Fort area, close to city center" },
        googleMapsUrl: "https://maps.google.com/?q=Colombo+City+Hostel",
      },
      {
        name: "Prana Hostel",
        description: { tr: "Colombo 7'de, huzurlu bahceli modern hostel", en: "Modern hostel with peaceful garden in Colombo 7" },
        googleMapsUrl: "https://maps.google.com/?q=Prana+Hostel+Colombo",
      },
      {
        name: "Clock Inn Colombo",
        description: { tr: "Merkezi konumda, sosyal alanlari genis temiz hostel", en: "Centrally located clean hostel with spacious social areas" },
        googleMapsUrl: "https://maps.google.com/?q=Clock+Inn+Colombo",
      },
    ],
  },
  {
    id: "bali",
    city: "Bali",
    country: { tr: "Endonezya", en: "Indonesia" },
    lat: -8.3405,
    lng: 115.092,
    date: "2025-12",
    description: {
      tr: "Ubud'un pirinç terasları, Canggu'nun surf plajları, ruhani enerji.",
      en: "Ubud's rice terraces, Canggu's surf beaches, spiritual energy.",
    },
    tags: ["spiritual", "nature", "digital-nomad"],
    blog: {
      title: {
        tr: "Bali: Pirinç Teraslarında Kaybolmak",
        en: "Bali: Getting Lost in the Rice Terraces",
      },
      excerpt: {
        tr: "Ubud'un mistik enerjisi, Canggu'nun surf kültürü, tapınaklar ve törenler.",
        en: "Ubud's mystical energy, Canggu's surf culture, temples and ceremonies.",
      },
      content: {
        tr: `Bali'ye herkes farklı bir sebeple gelir — surf, yoga, parti, kaçış. Ben hepsini biraz yaşamak istedim.

Ubud'da kaldım ilk hafta. Tegallalang pirinç terasları gerçekten o kadar güzel — fotoğraflar yanıltmıyor. Ama asıl büyü sabah erken, turistler gelmeden önce.

Monkey Forest'ta maymunlar cebimden muzumu çaldı. Sacred Spring Temple'da arındırma töreni yaşadım — soğuk su, dua, niyet. Basit ama güçlü.

Canggu'ya geçtim — surf, açai bowl, sunset. Farklı bir enerji ama aynı Bali büyüsü. Bu adanın özel bir şeyi var — seni kendine çeviriyor, içine baktırıyor.`,
        en: `Everyone comes to Bali for a different reason — surf, yoga, party, escape. I wanted to experience a bit of everything.

I stayed in Ubud the first week. Tegallalang rice terraces really are that beautiful — photos don't deceive. But the real magic is early morning, before the tourists arrive.

Monkeys stole my banana from my pocket at Monkey Forest. I experienced a purification ceremony at Sacred Spring Temple — cold water, prayer, intention. Simple but powerful.

I moved to Canggu — surf, acai bowl, sunset. Different energy but the same Bali magic. This island has something special — it turns you inward, makes you look inside.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu ile 30 gun vizesiz giris (VOA da mevcut)", en: "30-day visa-free entry for Turkish passport (VOA also available)" },
      currency: "Indonesian Rupiah (IDR)",
      language: "Indonesian (Bahasa), Balinese",
      bestTime: { tr: "Nisan - Ekim (kurak sezon)", en: "April - October (dry season)" },
      tip: { tr: "Ubud'da scooter sart, Canggu'da ise yuruyerek her yere gidebilirsiniz.", en: "A scooter is a must in Ubud, but you can walk everywhere in Canggu." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DWTkIBORojkkS?theme=0",
    mustVisit: [
      {
        name: "Tegallalang Rice Terrace",
        description: { tr: "Ubud'un ikonik merdiven pirinç terasları", en: "Ubud's iconic stepped rice terraces" },
        googleMapsUrl: "https://maps.google.com/?q=Tegallalang+Rice+Terrace+Bali",
      },
      {
        name: "Uluwatu Temple",
        description: { tr: "Okyanus kıyısındaki uçurum tapınağı, Kecak dansı gösterileri", en: "Clifftop temple by the ocean, Kecak dance performances" },
        googleMapsUrl: "https://maps.google.com/?q=Uluwatu+Temple+Bali",
      },
      {
        name: "Sacred Monkey Forest",
        description: { tr: "Ubud'un kalbinde yüzlerce maymunun yaşadığı kutsal orman", en: "Sacred forest in the heart of Ubud home to hundreds of monkeys" },
        googleMapsUrl: "https://maps.google.com/?q=Sacred+Monkey+Forest+Ubud+Bali",
      },
    ],
    whereToStay: [
      {
        name: "Kos One Hostel Bali",
        description: { tr: "Kuta'da, plaja yakin sosyal atmosferli hostel", en: "Social hostel in Kuta, close to the beach" },
        googleMapsUrl: "https://maps.google.com/?q=Kos+One+Hostel+Bali",
      },
      {
        name: "Puri Garden Hotel & Hostel",
        description: { tr: "Ubud'da, pirinc teraslar arasinda huzurlu konaklama", en: "Peaceful accommodation among rice terraces in Ubud" },
        googleMapsUrl: "https://maps.google.com/?q=Puri+Garden+Hotel+Ubud+Bali",
      },
      {
        name: "The Farm Hostel",
        description: { tr: "Canggu'da, sorfculer icin ideal modern hostel", en: "Modern hostel in Canggu, ideal for surfers" },
        googleMapsUrl: "https://maps.google.com/?q=The+Farm+Hostel+Canggu+Bali",
      },
    ],
  },
  {
    id: "yogyakarta",
    city: "Yogyakarta",
    country: { tr: "Endonezya", en: "Indonesia" },
    lat: -7.7956,
    lng: 110.3695,
    date: "2026-01",
    description: {
      tr: "Borobudur ve Prambanan tapınakları. Java'nın kültürel kalbi.",
      en: "Borobudur and Prambanan temples. The cultural heart of Java.",
    },
    tags: ["history", "culture", "spiritual"],
    blog: {
      title: {
        tr: "Yogyakarta: Java'nın Ruhu",
        en: "Yogyakarta: The Soul of Java",
      },
      excerpt: {
        tr: "Borobudur'da gün doğumu, Prambanan'ın Hindu zarafeti ve Javan kültürünün derinliği.",
        en: "Sunrise at Borobudur, Hindu elegance of Prambanan and the depth of Javanese culture.",
      },
      content: {
        tr: `Yogyakarta — ya da herkesin dediği gibi "Jogja" — Java'nın kültürel kalbi. Bali'nin turistik yoğunluğundan sonra buranın sakinliği iyi geldi.

Borobudur'a gün doğumunda gittim. Dünyanın en büyük Budist tapınağı. Sis içinde yükselen stupalar, uzakta Merapi Yanardağı'nın silueti. Bu manzara karşısında sadece sustum.

Prambanan'a akşamüstü gittim. Hindu tapınağının zarafeti farklı — sivri kuleler, detaylı kabartmalar, Ramayana hikayesi taşlara kazınmış.

Malioboro sokağında batik alışverişi yaptım. Gudeg yedim — tatlımsı jackfruit yahnisi, Java'ya özgü. Jogja küçük şehir ama kültürel derinliği İstanbul'la yarışır.`,
        en: `Yogyakarta — or "Jogja" as everyone calls it — is the cultural heart of Java. After Bali's tourist density, the calmness here was welcome.

I went to Borobudur at sunrise. The world's largest Buddhist temple. Stupas rising through mist, the silhouette of Mount Merapi in the distance. I just stood silent before this view.

I went to Prambanan in the late afternoon. The elegance of the Hindu temple is different — pointed towers, detailed reliefs, the Ramayana story carved into stone.

I shopped for batik on Malioboro street. Ate gudeg — sweet jackfruit stew, unique to Java. Jogja is a small city but its cultural depth rivals Istanbul's.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?w=800&q=80",
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu ile 30 gun vizesiz giris (VOA da mevcut)", en: "30-day visa-free entry for Turkish passport (VOA also available)" },
      currency: "Indonesian Rupiah (IDR)",
      language: "Indonesian (Bahasa), Javanese",
      bestTime: { tr: "Mayis - Eylul (kurak sezon)", en: "May - September (dry season)" },
      tip: { tr: "Borobudur gun dogumu turu onceden rezervasyon gerektirir.", en: "Borobudur sunrise tour requires advance reservation." },
    },
    spotifyPlaylist: "https://open.spotify.com/embed/playlist/37i9dQZF1DX2UgsUIg75Vg?theme=0",
    mustVisit: [
      {
        name: "Borobudur",
        description: { tr: "Dünyanın en büyük Budist tapınağı, gün doğumunda büyüleyici", en: "The world's largest Buddhist temple, magical at sunrise" },
        googleMapsUrl: "https://maps.google.com/?q=Borobudur+Temple+Yogyakarta",
      },
      {
        name: "Prambanan",
        description: { tr: "9. yüzyıldan kalma görkemli Hindu tapınak kompleksi", en: "Magnificent 9th century Hindu temple complex" },
        googleMapsUrl: "https://maps.google.com/?q=Prambanan+Temple+Yogyakarta",
      },
      {
        name: "Malioboro Street",
        description: { tr: "Batik alışverişi ve sokak yemekleriyle ünlü ana cadde", en: "Main street famous for batik shopping and street food" },
        googleMapsUrl: "https://maps.google.com/?q=Malioboro+Street+Yogyakarta",
      },
    ],
    whereToStay: [
      {
        name: "Greenhost Boutique Hotel",
        description: { tr: "Eko-dostu butik otel, Prawirotaman bolgesinde", en: "Eco-friendly boutique hotel in Prawirotaman area" },
        googleMapsUrl: "https://maps.google.com/?q=Greenhost+Boutique+Hotel+Yogyakarta",
      },
      {
        name: "Ostic House",
        description: { tr: "Prawirotaman'da aile isletmesi, sicak atmosferli pansion", en: "Family-run guesthouse in Prawirotaman with warm atmosphere" },
        googleMapsUrl: "https://maps.google.com/?q=Ostic+House+Yogyakarta",
      },
      {
        name: "Otu Hostel By Ostic",
        description: { tr: "Modern tasarimli, genclere yonelik uygun fiyatli hostel", en: "Modern design affordable hostel for young travelers" },
        googleMapsUrl: "https://maps.google.com/?q=Otu+Hostel+Yogyakarta",
      },
    ],
  },
  {
    id: "rishikesh",
    city: "Rishikesh",
    country: { tr: "Hindistan", en: "India" },
    lat: 30.0869,
    lng: 78.2676,
    date: "2023-09",
    description: {
      tr: "Dünyanın yoga başkenti Rishikesh'te yoga eğitmenliği eğitimi aldım. Ganj Nehri kıyısında mantralar, meditasyonlar ve derin bir içsel dönüşüm yaşadım.",
      en: "I completed my yoga teacher training in Rishikesh, the yoga capital of the world. Mantras, meditations, and a deep inner transformation on the banks of the Ganges.",
    },
    tags: ["spiritual", "yoga", "nature"],
    blog: {
      title: {
        tr: "Rishikesh: Ganj'ın Kıyısında Yoga Öğretmeni Olmak",
        en: "Rishikesh: Becoming a Yoga Teacher on the Banks of the Ganges",
      },
      excerpt: {
        tr: "526 fotoğraf, sayısız mantra ve bir ömür boyu sürecek dönüşüm. Rishikesh beni başka bir insan olarak geri gönderdi.",
        en: "526 photos, countless mantras, and a lifetime transformation. Rishikesh sent me back as a different person.",
      },
      content: {
        tr: `Rishikesh'e ilk adımımı attığımda, havadaki tütsü kokusu ve uzaktan gelen mantra sesleri beni sardı. Laxman Jhula'nın üzerinden Ganj'a bakarken, bu şehrin neden binlerce yıldır arayış içindeki ruhları kendine çektiğini anladım. Nehrin turkuaz suları Himalaya'dan süzülüp geliyor, her damlasında bir arınma vaadi taşıyordu. Burada sıradan bir turist olarak değil, bir öğrenci olarak bulunuyordum — yoga eğitmenliği yolculuğum başlamak üzereydi.

Bir ay boyunca her sabah saat beşte kalktım. Pranayama ile güne başlıyor, asana pratiği yapıyor, felsefe dersleri alıyor, akşamları Triveni Ghat'ta Ganga Aarti törenine katılıyordum. Parmarth Niketan ashramının sade odasında yatarken, İstanbul'daki konfor bölgemden ne kadar uzakta olduğumu düşünüyordum. Ama bu uzaklık tam da ihtiyacım olan şeydi. Beatles Ashram'ın yıkıntıları arasında dolaşırken, arayışın evrensel bir dil olduğunu hissettim.

Ram Jhula çevresindeki kafelerde chai içip diğer yogilerle sohbet etmek günlük ritüelim oldu. Hindistan'ın her yerinden, dünyanın her köşesinden insanlar aynı amaçla buradaydı: kendini bulmak, nefes almayı yeniden öğrenmek. Ganj kıyısında meditasyon yaparken nehrin sesi tüm düşünceleri susturuyordu. O an sadece su vardı, sadece nefes vardı, sadece şimdi vardı.

526 fotoğrafla döndüm Rishikesh'ten ama asıl taşıdığım şey fotoğraflara sığmayacak kadar büyüktü. Bir yoga eğitmeni sertifikasıyla değil, hayata bakış açım tamamen değişmiş olarak ayrıldım. Rishikesh bana öğretti ki gerçek yolculuk dışarıda değil, içeride başlıyor. Bu şehre borçluyum — beni ben yapan en önemli duraklardan biri burası.`,
        en: `The moment I set foot in Rishikesh, the scent of incense and distant mantras enveloped me. Looking down at the Ganges from Laxman Jhula, I understood why this city has drawn seeking souls for thousands of years. The turquoise waters of the river flow down from the Himalayas, carrying a promise of purification in every drop. I was not here as an ordinary tourist but as a student — my yoga teacher training journey was about to begin.

For a month, I woke up at five every morning. I started each day with pranayama, practiced asanas, attended philosophy classes, and joined the Ganga Aarti ceremony at Triveni Ghat in the evenings. Lying in the simple room of the Parmarth Niketan ashram, I thought about how far I was from my comfort zone in Istanbul. But that distance was exactly what I needed. Wandering through the ruins of the Beatles Ashram, I felt that seeking is a universal language.

Drinking chai at cafes around Ram Jhula and chatting with other yogis became my daily ritual. People from all over India, from every corner of the world, were here for the same purpose: to find themselves, to relearn how to breathe. While meditating by the Ganges, the sound of the river silenced all thoughts. In that moment, there was only water, only breath, only now.

I returned from Rishikesh with 526 photos, but what I truly carried was far too large to fit in photographs. I did not leave with just a yoga teacher certificate — my entire perspective on life had changed. Rishikesh taught me that the real journey begins not outside but within. I owe this city — it is one of the most important stops that made me who I am.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=800&q=80",
    },
    countryInfo: {
      visa: {
        tr: "e-Vize gerekli (30 gün)",
        en: "e-Visa required (30 days)",
      },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: {
        tr: "Eylül - Kasım arası en ideal dönem",
        en: "September to November is the ideal period",
      },
      tip: {
        tr: "Ashramlarda erken rezervasyon yapın, yoga eğitimi sezonunda yerler hızla doluyor.",
        en: "Book ashrams early — spots fill up fast during yoga training season.",
      },
    },
    mustVisit: [
      {
        name: "Laxman Jhula",
        description: {
          tr: "Ganj üzerindeki ikonik asma köprü, şehrin simgesi ve fotoğraf noktası.",
          en: "The iconic suspension bridge over the Ganges, a symbol of the city and a photo spot.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Laxman+Jhula+Rishikesh",
      },
      {
        name: "Parmarth Niketan Ashram",
        description: {
          tr: "Ganj kıyısındaki en büyük ashramlardan biri, akşam Ganga Aarti töreni muhteşem.",
          en: "One of the largest ashrams on the Ganges, the evening Ganga Aarti ceremony is magnificent.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Parmarth+Niketan+Rishikesh",
      },
      {
        name: "Beatles Ashram",
        description: {
          tr: "Beatles'ın 1968'de meditasyon yaptığı terk edilmiş ashram, grafitilerle dolu mistik bir atmosfer.",
          en: "The abandoned ashram where the Beatles meditated in 1968, filled with graffiti and a mystical atmosphere.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Beatles+Ashram+Rishikesh",
      },
      {
        name: "Triveni Ghat",
        description: {
          tr: "Her akşam ateş ve mantralarla yapılan Ganga Aarti töreninin merkezi.",
          en: "The center of the nightly Ganga Aarti ceremony with fire and mantras.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Triveni+Ghat+Rishikesh",
      },
    ],
    whereToStay: [
      {
        name: "Parmarth Niketan Ashram",
        description: {
          tr: "Otantik ashram deneyimi, sade odalar, günlük yoga ve meditasyon programı dahil.",
          en: "Authentic ashram experience with simple rooms, daily yoga and meditation included.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Parmarth+Niketan+Rishikesh",
      },
      {
        name: "Tapovan Area Guesthouses",
        description: {
          tr: "Yoga okullarına yakın, uygun fiyatlı pansiyonlar ve kafeler bölgesi.",
          en: "Budget-friendly guesthouses and cafes near yoga schools.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Tapovan+Rishikesh",
      },
      {
        name: "Divine Ganga Cottage",
        description: {
          tr: "Ganj manzaralı, temiz ve huzurlu bir konaklama seçeneği.",
          en: "A clean and peaceful accommodation with Ganges views.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Divine+Ganga+Cottage+Rishikesh",
      },
    ],
  },
  {
    id: "uttarkashi",
    city: "Uttarkashi",
    country: { tr: "Hindistan", en: "India" },
    lat: 30.7268,
    lng: 78.4354,
    date: "2023-09",
    description: {
      tr: "Himalaya'nın derinliklerinde Gangotri buzuluna trekking yaptım. Ganj'ın doğduğu yere, Gomukh'a kadar yürüdüm.",
      en: "I trekked deep into the Himalayas to the Gangotri glacier. I walked all the way to Gomukh, the birthplace of the Ganges.",
    },
    tags: ["trekking", "nature", "spiritual"],
    blog: {
      title: {
        tr: "Uttarkashi: Ganj'ın Doğduğu Yere Yürümek",
        en: "Uttarkashi: Walking to the Birthplace of the Ganges",
      },
      excerpt: {
        tr: "Himalaya'nın kalbine doğru her adımda nefesim kesildi — hem yükseklikten hem güzellikten.",
        en: "Every step toward the heart of the Himalayas took my breath away — both from altitude and beauty.",
      },
      content: {
        tr: `Rishikesh'ten sonra daha derine gitme ihtiyacı hissettim — hem coğrafi hem ruhani anlamda. Uttarkashi, Himalaya'nın kucağında küçük bir kasaba, Ganj'ın kaynağına giden yolun başlangıç noktası. Buraya vardığımda hava serinlemiş, dağların beyaz zirveleri gökyüzüne dokunuyordu. Kasabanın dar sokaklarında yürürken, buranın sadece bir geçiş noktası değil, kendi başına bir deneyim olduğunu anladım.

Gangotri Tapınağı'na ulaştığımda, Himalaya trekking'inin gerçek boyutunu kavramaya başladım. Burası 3.000 metrenin üzerinde ve hava ince. Tapınağın önünde akan Bhagirathi Nehri'nin sesi kulaklarımda çınlarken, ertesi gün başlayacak Gomukh yürüyüşü için hazırlandım. Nehru Dağcılık Enstitüsü'nün yakınlarındaki kamp alanında geceyi geçirdim, gökyüzünde sayamayacağım kadar çok yıldız vardı.

Gomukh buzuluna giden trek hayatımın en zorlu ama en ödüllendirici deneyimlerinden biriydi. 4.000 metrede buzulun ağzından çıkan Ganj'ın ilk damlalarını gördüğümde gözlerim doldu. Rishikesh'te kıyısında meditasyon yaptığım nehir, burada bir buzul mağarasından doğuyordu. Bu bağlantıyı görmek, suyun yolculuğunu kendi yolculuğumla özdeşleştirmek derin bir anlam taşıyordu.

370 fotoğraf çektim bu trekking boyunca ama hiçbiri o anki hissi yakalayamadı. Himalaya'da küçülüyorsunuz, önemsizleşiyorsunuz — ve bu his inanılmaz özgürleştirici. Uttarkashi bana doğanın karşısında tevazu duymayı, bedenimin sınırlarını zorlamayı ve her adımın bir meditasyon olabileceğini öğretti.`,
        en: `After Rishikesh, I felt the need to go deeper — both geographically and spiritually. Uttarkashi is a small town in the lap of the Himalayas, the starting point of the path to the source of the Ganges. When I arrived, the air had cooled and the white peaks of the mountains touched the sky. Walking through the narrow streets, I realized this was not just a transit point but an experience in itself.

When I reached the Gangotri Temple, I began to grasp the true scale of Himalayan trekking. This is above 3,000 meters and the air is thin. With the sound of the Bhagirathi River ringing in my ears, I prepared for the Gomukh trek the next day. I spent the night at a campsite near the Nehru Institute of Mountaineering, and the sky held more stars than I could count.

The trek to Gomukh glacier was one of the most challenging yet rewarding experiences of my life. When I saw the first drops of the Ganges emerging from the mouth of the glacier at 4,000 meters, my eyes filled with tears. The river I had meditated beside in Rishikesh was born here from an ice cave. Seeing this connection, mapping the journey of the water onto my own journey, held a profound meaning.

I took 370 photos during this trek but none of them captured the feeling of that moment. In the Himalayas, you become small, insignificant — and that feeling is incredibly liberating. Uttarkashi taught me humility before nature, pushing the limits of my body, and that every step can be a meditation.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
    },
    countryInfo: {
      visa: {
        tr: "e-Vize gerekli (30 gün)",
        en: "e-Visa required (30 days)",
      },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: {
        tr: "Mayıs - Haziran ve Eylül - Ekim trekking için en uygun",
        en: "May to June and September to October are best for trekking",
      },
      tip: {
        tr: "Yükseklik hastalığına karşı en az bir gün aklimatizasyon yapın ve bol su için.",
        en: "Allow at least one day for acclimatization against altitude sickness and drink plenty of water.",
      },
    },
    mustVisit: [
      {
        name: "Gangotri Temple",
        description: {
          tr: "Ganj'ın kutsal kaynağına adanmış 3.100 metredeki antik tapınak.",
          en: "Ancient temple at 3,100 meters dedicated to the sacred source of the Ganges.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Gangotri+Temple+Uttarkashi",
      },
      {
        name: "Gomukh Glacier",
        description: {
          tr: "Ganj Nehri'nin doğduğu buzul ağzı, 4.000 metrede kutsal bir nokta.",
          en: "The glacier mouth where the Ganges is born, a sacred point at 4,000 meters.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Gomukh+Glacier",
      },
      {
        name: "Nehru Institute of Mountaineering",
        description: {
          tr: "Hindistan'ın en prestijli dağcılık enstitüsü, çevresindeki doğa yürüyüşleri harika.",
          en: "India's most prestigious mountaineering institute with wonderful nature walks around it.",
        },
        googleMapsUrl:
          "https://maps.google.com/?q=Nehru+Institute+of+Mountaineering+Uttarkashi",
      },
    ],
    whereToStay: [
      {
        name: "Uttarkashi Town Guesthouses",
        description: {
          tr: "Kasaba merkezinde sade ama sıcak aile pansiyonları, trek öncesi dinlenmek için ideal.",
          en: "Simple but warm family guesthouses in town center, ideal for resting before the trek.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Uttarkashi+Town",
      },
      {
        name: "Gangotri GMVN Tourist Bungalow",
        description: {
          tr: "Gangotri'de devlet tarafından işletilen konaklama, temiz ve güvenilir.",
          en: "Government-run accommodation in Gangotri, clean and reliable.",
        },
        googleMapsUrl:
          "https://maps.google.com/?q=GMVN+Tourist+Bungalow+Gangotri",
      },
    ],
  },
  {
    id: "goa",
    city: "Goa (Arambol)",
    country: { tr: "Hindistan", en: "India" },
    lat: 15.6687,
    lng: 73.7044,
    date: "2023-10",
    description: {
      tr: "Goa'nın en hippie köşesi Arambol'da deniz, yoga ve özgür ruhlarla dolu günler geçirdim.",
      en: "I spent days filled with sea, yoga, and free spirits in Arambol, Goa's most hippie corner.",
    },
    tags: ["beach", "culture", "yoga"],
    blog: {
      title: {
        tr: "Goa Arambol: Hippilerin Kutsal Sahili",
        en: "Goa Arambol: The Sacred Beach of the Hippies",
      },
      excerpt: {
        tr: "Himalaya'dan inen ruhum, Arambol'un sıcak kumlarında eridi. Gün batımında davul çalan insanlar, Sweet Lake'te yüzme ve sonsuz özgürlük hissi.",
        en: "My soul descending from the Himalayas melted into Arambol's warm sands. Drumming at sunset, swimming in Sweet Lake, and an endless feeling of freedom.",
      },
      content: {
        tr: `Himalaya'nın soğuğundan Goa'nın tropik sıcağına geçiş, sadece bir iklim değişikliği değildi — ruh halimin de tam tersi yöne evrilmesiydi. Arambol sahiline vardığımda, kumda yalınayak yürüyen insanları, palmiye ağaçlarının altında akustik gitar çalan gezginleri ve gün batımında bir araya gelen davul çemberlerini gördüm. Burası Goa'nın turist kalabalığından uzak, özgür ruhların buluşma noktasıydı.

Sweet Lake, Arambol'un gizli cenneti. Sahilin hemen arkasındaki kayaları aşıp tatlı su gölüne ulaştığınızda, palmiyelerle çevrili bu doğal havuzda yüzmek zamanı durduruyor. Göl kenarında acroyoga yapan çiftler, meditasyon eden yalnız gezginler ve çamur banyosu yapıp gülen gruplar — herkes kendi ritüelini yaşıyordu. Ben de bu akışa kendimi bıraktım.

Chapora Fort'a gün batımını izlemeye gittim bir akşam. Bollywood filmi Dil Chahta Hai'den meşhur olan bu kalenin tepesinden Goa'nın tüm kıyı şeridini görebiliyorsunuz. Turuncu gökyüzü, altında sakin okyanus ve yanınızda dünyanın her yerinden gelmiş insanlar — o an Hindistan'ın neden bu kadar bağımlılık yaptığını bir kez daha anladım.

Anjuna Flea Market'te el yapımı takılar, Hint kumaşları ve vintage giysiler arasında kayboldum. Arambol bana gösterdi ki huzur her zaman dağ tepesinde ya da ashramda aranmak zorunda değil. Bazen sıcak kumda, tuzlu denizde ve gün batımında çalınan bir djembe'nin ritminde de bulunabilir.`,
        en: `The transition from the cold of the Himalayas to the tropical heat of Goa was not just a climate change — it was my mood evolving in the opposite direction. When I arrived at Arambol beach, I saw people walking barefoot in the sand, travelers playing acoustic guitar under palm trees, and drum circles gathering at sunset. This was the meeting point of free spirits, far from Goa's tourist crowds.

Sweet Lake is Arambol's hidden paradise. When you cross the rocks just behind the beach and reach the freshwater lake, swimming in this natural pool surrounded by palms stops time. Couples doing acroyoga by the lake, solo travelers meditating, groups laughing while taking mud baths — everyone was living their own ritual. I let myself flow into this current.

One evening I went to Chapora Fort to watch the sunset. From the top of this fort, made famous by the Bollywood film Dil Chahta Hai, you can see Goa's entire coastline. The orange sky, the calm ocean below, and people from all over the world beside you — in that moment I understood once again why India is so addictive.

I got lost among handmade jewelry, Indian fabrics, and vintage clothes at the Anjuna Flea Market. Arambol showed me that peace does not always have to be sought on mountaintops or in ashrams. Sometimes it can also be found in warm sand, salty sea, and the rhythm of a djembe playing at sunset.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    },
    countryInfo: {
      visa: {
        tr: "e-Vize gerekli (30 gün)",
        en: "e-Visa required (30 days)",
      },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: {
        tr: "Ekim - Mart arası, yağmur mevsimi dışı en ideal",
        en: "October to March, outside monsoon season is ideal",
      },
      tip: {
        tr: "Arambol'da uzun kalmak istiyorsanız aylık kiralık ev bulmak çok kolay ve ucuz.",
        en: "If you want to stay long in Arambol, finding monthly rental houses is very easy and cheap.",
      },
    },
    mustVisit: [
      {
        name: "Arambol Beach",
        description: {
          tr: "Goa'nın en bohemik sahili, gün batımı davul çemberleri ve yoga ile ünlü.",
          en: "Goa's most bohemian beach, famous for sunset drum circles and yoga.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Arambol+Beach+Goa",
      },
      {
        name: "Sweet Lake",
        description: {
          tr: "Sahilin arkasındaki tatlı su gölü, çamur banyosu ve doğal yüzme alanı.",
          en: "Freshwater lake behind the beach, mud baths and natural swimming area.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Sweet+Lake+Arambol+Goa",
      },
      {
        name: "Chapora Fort",
        description: {
          tr: "Panoramik okyanus manzaralı tarihi kale, gün batımı için muhteşem.",
          en: "Historic fort with panoramic ocean views, stunning for sunsets.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Chapora+Fort+Goa",
      },
      {
        name: "Anjuna Flea Market",
        description: {
          tr: "Her Çarşamba kurulan renkli pazar, el yapımı ürünler ve Hint kumaşları.",
          en: "Colorful market every Wednesday with handmade goods and Indian fabrics.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Anjuna+Flea+Market+Goa",
      },
    ],
    whereToStay: [
      {
        name: "Arambol Beach Huts",
        description: {
          tr: "Sahil kenarında basit bambu kulübeler, dalga sesleriyle uyanmak paha biçilemez.",
          en: "Simple bamboo huts by the beach — waking up to the sound of waves is priceless.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Arambol+Beach+Huts+Goa",
      },
      {
        name: "Lotus Sutra Arambol",
        description: {
          tr: "Yoga odaklı butik konaklama, günlük dersler ve sağlıklı yemek menüsü.",
          en: "Yoga-focused boutique stay with daily classes and a healthy food menu.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Lotus+Sutra+Arambol+Goa",
      },
    ],
  },
  {
    id: "hampi",
    city: "Hampi",
    country: { tr: "Hindistan", en: "India" },
    lat: 15.335,
    lng: 76.46,
    date: "2023-11",
    description: {
      tr: "UNESCO Dünya Mirası Hampi'de Vijayanagara İmparatorluğu'nun muhteşem kalıntıları arasında zamanda yolculuk yaptım.",
      en: "I traveled through time among the magnificent ruins of the Vijayanagara Empire in UNESCO World Heritage Hampi.",
    },
    tags: ["history", "culture", "nature"],
    blog: {
      title: {
        tr: "Hampi: Kayaların Arasında Kaybolmuş İmparatorluk",
        en: "Hampi: An Empire Lost Among the Boulders",
      },
      excerpt: {
        tr: "Dev kayaların arasında yükselen antik tapınaklar, taş savaş arabaları ve gün doğumunda Matanga Tepesi — Hampi gerçeküstü bir rüya gibi.",
        en: "Ancient temples rising among giant boulders, stone chariots, and Matanga Hill at sunrise — Hampi is like a surreal dream.",
      },
      content: {
        tr: `Hampi'ye gece treniyle vardım. Sabahın ilk ışıklarında pencereden baktığımda, dev kayaların arasından yükselen tapınak kuleleri gördüm ve gözlerime inanamadım. Bu yer gerçek olamayacak kadar güzeldi — sanki bir fantastik filmin setine adım atmıştım. 14. yüzyılda kurulan Vijayanagara İmparatorluğu'nun başkenti olan Hampi, bugün UNESCO koruması altında, zamanın durduğu bir açık hava müzesi.

Virupaksha Tapınağı'nın önünde durduğumda, hâlâ aktif olan bu tapınağın yüzyıllardır kesintisiz ibadet gördüğünü öğrendim. Tapınak fili Lakshmi'nin her sabah nehirde yıkandığını izlemek, Hampi'nin günlük mucizelerinden sadece biriydi. Hampi Bazaar'ın taş sütunları arasında yürürken, bir zamanlar bu caddenin dünyanın en zengin ticaret merkezlerinden biri olduğunu hayal etmek zor değildi.

Matanga Tepesi'ne gün doğumu için tırmandım. Karanlıkta başlayan yürüyüş, tepede turuncu bir ışık patlamasıyla ödüllendirildi. 360 derece Hampi manzarası — kayalar, tapınaklar, palmiyeler ve Tungabhadra Nehri — hepsi altın rengine bürünmüştü. O an 174 fotoğrafımın en değerlisini çektim. Vittala Tapınağı'ndaki taş savaş arabası ise Hampi'nin simgesi; müzikal sütunları parmağınızla vurduğunuzda farklı notalar çıkarıyor.

Hampi'nin nehir ötesi tarafına coracle — yuvarlak bambu kayıkla — geçtim. Bu tarafta turistler azalıyor, pirinç tarlaları ve küçük köyler başlıyor. Bir çiftçi ailesiyle çay içip sohbet ettik, dil bilmeden gülümsemelerle anlaştık. Hampi sadece tarihi değil, insani sıcaklığıyla da kalbimi çaldı.`,
        en: `I arrived in Hampi by night train. When I looked out the window in the first light of morning, I saw temple towers rising among giant boulders and could not believe my eyes. This place was too beautiful to be real — as if I had stepped onto a fantasy film set. Hampi, the capital of the Vijayanagara Empire founded in the 14th century, is today an open-air museum under UNESCO protection where time has stopped.

Standing before Virupaksha Temple, I learned that this still-active temple has seen uninterrupted worship for centuries. Watching the temple elephant Lakshmi being bathed in the river every morning was just one of Hampi's daily miracles. Walking among the stone pillars of Hampi Bazaar, it was not hard to imagine that this street was once one of the world's wealthiest trading centers.

I climbed Matanga Hill for sunrise. The walk that began in darkness was rewarded with an orange explosion of light at the top. The 360-degree view of Hampi — boulders, temples, palms, and the Tungabhadra River — was all bathed in gold. In that moment I took the most valuable of my 174 photos. The stone chariot at Vittala Temple is Hampi's icon; when you tap its musical pillars with your fingers, they produce different notes.

I crossed to the other side of the river in a coracle — a round bamboo boat. On this side, tourists thin out and rice paddies and small villages begin. I drank tea with a farmer's family and we communicated through smiles without knowing each other's language. Hampi stole my heart not just with its history but with its human warmth.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&q=80",
    },
    countryInfo: {
      visa: {
        tr: "e-Vize gerekli (30 gün)",
        en: "e-Visa required (30 days)",
      },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: {
        tr: "Ekim - Şubat, serin ve kuru mevsim en rahat dönem",
        en: "October to February, cool and dry season is the most comfortable period",
      },
      tip: {
        tr: "Nehrin karşı tarafında kalın, daha sakin ve otantik bir deneyim yaşarsınız.",
        en: "Stay on the other side of the river for a quieter and more authentic experience.",
      },
    },
    mustVisit: [
      {
        name: "Virupaksha Temple",
        description: {
          tr: "Hampi'nin en eski ve hâlâ aktif tapınağı, 7. yüzyıldan beri ayakta.",
          en: "Hampi's oldest and still active temple, standing since the 7th century.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Virupaksha+Temple+Hampi",
      },
      {
        name: "Matanga Hill",
        description: {
          tr: "Hampi'nin en yüksek noktası, gün doğumu için 360 derece manzara.",
          en: "Hampi's highest point with 360-degree views, perfect for sunrise.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Matanga+Hill+Hampi",
      },
      {
        name: "Vittala Temple & Stone Chariot",
        description: {
          tr: "İkonik taş savaş arabası ve müzikal sütunlarıyla Hampi'nin en ünlü tapınağı.",
          en: "Hampi's most famous temple with its iconic stone chariot and musical pillars.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Vittala+Temple+Hampi",
      },
      {
        name: "Hampi Bazaar",
        description: {
          tr: "Virupaksha Tapınağı'na uzanan tarihi çarşı caddesi, taş sütunlar arasında yürüyüş.",
          en: "Historic market street leading to Virupaksha Temple, walking among stone pillars.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Hampi+Bazaar",
      },
    ],
    whereToStay: [
      {
        name: "Hippie Island (Virupapur Gaddi)",
        description: {
          tr: "Nehrin karşı tarafında gezginlerin buluşma noktası, uygun fiyatlı kulübeler ve kafeler.",
          en: "Traveler meeting point across the river with budget huts and cafes.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Virupapur+Gaddi+Hampi",
      },
      {
        name: "Goan Corner",
        description: {
          tr: "Hippie Island'ın popüler konaklaması, pirinç tarlası manzaralı odalar.",
          en: "Popular stay on Hippie Island with rooms overlooking rice paddies.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Goan+Corner+Hampi",
      },
    ],
  },
  {
    id: "mysuru",
    city: "Mysuru",
    country: { tr: "Hindistan", en: "India" },
    lat: 12.2958,
    lng: 76.6394,
    date: "2023-11",
    description: {
      tr: "Saraylar şehri Mysuru'da Hint kraliyet kültürünü, baharatları ve ipeği keşfettim.",
      en: "I explored Indian royal culture, spices, and silk in the palace city of Mysuru.",
    },
    tags: ["culture", "history", "food"],
    blog: {
      title: {
        tr: "Mysuru: Saraylar, İpek ve Sandal Ağacı Kokulu Şehir",
        en: "Mysuru: The City of Palaces, Silk, and Sandalwood",
      },
      excerpt: {
        tr: "Hindistan'ın en zarif şehri Mysuru, saray ışıkları, renkli pazarları ve eşsiz mutfağıyla büyüledi.",
        en: "India's most elegant city Mysuru enchanted me with palace lights, colorful markets, and unique cuisine.",
      },
      content: {
        tr: `Hampi'nin ham güzelliğinden sonra Mysuru'ya geçmek, ormanın içinden bir saraya adım atmak gibiydi. Mysore Sarayı'nı ilk gördüğümde, Indo-Saracenic mimarinin bu şaheserinin neden Hindistan'ın en çok ziyaret edilen turistik yerlerinden biri olduğunu anladım. Ama asıl büyü Pazar akşamları — saray 97.000 ampulle aydınlatılıyor ve altın gibi parlıyor. O manzarayı görmek için bile Mysuru'ya gelmeye değer.

Devaraja Market Hindistan'ın en canlı, en renkli pazarlarından biri. Taze çiçek tezgahları, baharat yığınları, sandal ağacı ürünleri ve ipek kumaşlar — duyularınızın tamamı aynı anda bombardımana uğruyor. Burada bir esnafla baharat konuşurken, zerdeçal ve karabiberin tıbbi kullanımları hakkında bir saat sohbet ettik. Hindistan'da bir pazarda bile ders alıyorsunuz.

Chamundi Tepesi'ne 1.000 basamak çıktım. Tepedeki Chamundeshwari Tapınağı'ndan Mysuru'nun tamamını kuşbakışı görebiliyorsunuz. Yolun yarısında devasa Nandi heykeli — Shiva'nın kutsal boğası — sizi karşılıyor. Merdivenlerden çıkarken yanımda yürüyen yaşlı bir Hintli kadın, benden çok daha hızlıydı. Gülümseyerek "her gün çıkıyorum" dedi.

Brindavan Bahçeleri'ni akşam ziyaret ettim, müzikli çeşme gösterisi Bollywood filmlerinden fırlamış gibiydi. Mysuru'da sadece 126 fotoğraf çeksem de her biri özenle seçilmiş karelerdi. Bu şehir Hindistan'ın kaotik güzelliği içinde bir düzen adası — temiz, sakin, zarif ve lezzetli. Mysore dosa'sını tatmadan Hindistan'dan ayrılmayın.`,
        en: `After Hampi's raw beauty, moving to Mysuru was like stepping from a forest into a palace. When I first saw Mysore Palace, I understood why this masterpiece of Indo-Saracenic architecture is one of India's most visited tourist sites. But the real magic comes on Sunday evenings — the palace is illuminated with 97,000 bulbs and glows like gold. That sight alone is worth coming to Mysuru for.

Devaraja Market is one of India's most vibrant and colorful markets. Fresh flower stalls, piles of spices, sandalwood products, and silk fabrics — all your senses are bombarded simultaneously. While discussing spices with a vendor there, we chatted for an hour about the medicinal uses of turmeric and black pepper. In India, you learn lessons even in a market.

I climbed 1,000 steps to Chamundi Hill. From the Chamundeshwari Temple at the top, you can see all of Mysuru from a bird's eye view. Halfway up, the colossal Nandi statue — Shiva's sacred bull — greets you. An elderly Indian woman walking beside me on the stairs was much faster than I was. She smiled and said, "I climb every day."

I visited Brindavan Gardens in the evening — the musical fountain show looked like it jumped out of a Bollywood film. Although I took only 126 photos in Mysuru, each was a carefully chosen frame. This city is an island of order within India's chaotic beauty — clean, calm, elegant, and delicious. Do not leave India without tasting Mysore dosa.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800&q=80",
    },
    countryInfo: {
      visa: {
        tr: "e-Vize gerekli (30 gün)",
        en: "e-Visa required (30 days)",
      },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: {
        tr: "Ekim - Şubat arası serin ve konforlu, Dasara festivali (Ekim) muhteşem",
        en: "October to February is cool and comfortable, Dasara festival (October) is spectacular",
      },
      tip: {
        tr: "Pazar akşamları sarayın ışıklandırma gösterisini kaçırmayın, ücretsiz.",
        en: "Do not miss the palace illumination on Sunday evenings — it is free.",
      },
    },
    mustVisit: [
      {
        name: "Mysore Palace",
        description: {
          tr: "Indo-Saracenic mimari şaheseri, Pazar akşamları 97.000 ampulle aydınlatılıyor.",
          en: "An Indo-Saracenic architectural masterpiece, illuminated with 97,000 bulbs on Sunday evenings.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Mysore+Palace+Mysuru",
      },
      {
        name: "Chamundi Hill",
        description: {
          tr: "1.000 basamaklık tırmanış, tepede tapınak ve şehrin panoramik manzarası.",
          en: "A 1,000-step climb with a temple at the top and panoramic city views.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Chamundi+Hill+Mysuru",
      },
      {
        name: "Devaraja Market",
        description: {
          tr: "Yüz yıllık geleneksel pazar, çiçekler, baharatlar ve ipek kumaşlar.",
          en: "Century-old traditional market with flowers, spices, and silk fabrics.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Devaraja+Market+Mysuru",
      },
      {
        name: "Brindavan Gardens",
        description: {
          tr: "Müzikli çeşme gösterisiyle ünlü botanik bahçesi, akşam ziyareti şart.",
          en: "Botanical garden famous for its musical fountain show — evening visit is a must.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Brindavan+Gardens+Mysuru",
      },
    ],
    whereToStay: [
      {
        name: "Mysuru City Center Hotels",
        description: {
          tr: "Saray ve pazara yürüme mesafesinde, orta segment oteller çok uygun fiyatlı.",
          en: "Walking distance to palace and market, mid-range hotels are very affordable.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Hotels+near+Mysore+Palace",
      },
      {
        name: "Green Hotel Mysuru",
        description: {
          tr: "Eski bir sarayda butik otel, geliri hayır kurumlarına gidiyor.",
          en: "Boutique hotel in a former palace, profits go to charity.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Green+Hotel+Mysuru",
      },
    ],
  },
  {
    id: "gokarna",
    city: "Gokarna",
    country: { tr: "Hindistan", en: "India" },
    lat: 14.55,
    lng: 74.32,
    date: "2023-11",
    description: {
      tr: "Goa'nın sakin alternatifi Gokarna'da Om Beach'te yoga yapıp, gizli sahilleri keşfettim.",
      en: "I did yoga at Om Beach and explored hidden beaches in Gokarna, Goa's tranquil alternative.",
    },
    tags: ["beach", "nature", "spiritual"],
    blog: {
      title: {
        tr: "Gokarna: Goa'nın Huzurlu Kardeşi",
        en: "Gokarna: Goa's Peaceful Sibling",
      },
      excerpt: {
        tr: "Om şeklindeki sahilde yoga, uçurumlardan gizli koylara yürüyüş ve Hindistan'ın en huzurlu deniz kasabası.",
        en: "Yoga on the Om-shaped beach, cliff walks to hidden coves, and India's most peaceful seaside town.",
      },
      content: {
        tr: `Goa'dan güneye doğru birkaç saat otobüs yolculuğuyla Gokarna'ya ulaştım. İlk izlenimim "Goa, 20 yıl önceki haliyle böyle olmalıydı" oldu. Arambol'un enerjisi güzeldi ama Gokarna'nın sessizliği bambaşka bir huzur sunuyordu. Kasabanın merkezindeki Mahabaleshwar Tapınağı, buranın sadece bir sahil kasabası değil, aynı zamanda önemli bir Hindu hac merkezi olduğunu hatırlatıyordu.

Om Beach adını havadan bakıldığında Om sembolüne benzeyen şeklinden alıyor. Bu sahilde sabah yogası yapmak, dalga seslerinin nefes ritmiyle birleştiği sihirli bir deneyimdi. Kumda yalınayak yürürken, buranın enerjisinin neden bu kadar farklı olduğunu anlıyorsunuz — kutsal geometri sadece bir kavram değil, burada doğa tarafından çizilmiş.

Kudle Beach'e sahil boyunca yürüdüm. Palmiye ağaçlarının gölgesinde hamak sallanan küçük kulübeler, basit ama mutlu bir yaşam sunuyordu. Yarım Ay Sahili'ne (Half Moon Beach) ulaşmak için kayalıkları aşmak gerekiyor — ödül ise neredeyse bomboş, el değmemiş bir sahil. Burada bir öğleden sonra kitap okuyarak geçirdim, tek sesler dalgalar ve kuşlardı.

120 fotoğraf çektim Gokarna'da ve her birinde bir sadelik, bir dinginlik var. Bu kasaba bana hatırlattı ki bazen en güzel şeyler en sakin yerlerde gizli. Goa'nın partilerine doyduysanız, ruhunuzu dinlendirmek istiyorsanız Gokarna tam sizlik bir yer. Hindistan'ın gizli cenneti.`,
        en: `I reached Gokarna from Goa with a few hours' bus journey south. My first impression was "this must be what Goa was like 20 years ago." Arambol's energy was beautiful but Gokarna's silence offered a completely different peace. The Mahabaleshwar Temple in the town center reminded me that this was not just a beach town but also an important Hindu pilgrimage center.

Om Beach gets its name from its shape, which resembles the Om symbol when seen from above. Doing morning yoga on this beach was a magical experience where the sound of waves merged with the rhythm of breath. Walking barefoot on the sand, you understand why the energy here is so different — sacred geometry is not just a concept, here it is drawn by nature itself.

I walked along the coast to Kudle Beach. Small huts with hammocks swaying in the shade of palm trees offered a simple but happy life. To reach Half Moon Beach, you need to cross rocky cliffs — the reward is an almost empty, untouched beach. I spent an afternoon there reading a book, the only sounds being waves and birds.

I took 120 photos in Gokarna and each carries a simplicity, a serenity. This town reminded me that sometimes the most beautiful things are hidden in the quietest places. If you have had enough of Goa's parties and want to rest your soul, Gokarna is exactly your kind of place. India's hidden paradise.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=80",
    },
    countryInfo: {
      visa: {
        tr: "e-Vize gerekli (30 gün)",
        en: "e-Visa required (30 days)",
      },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: {
        tr: "Ekim - Mart arası, deniz sakin ve hava güneşli",
        en: "October to March, sea is calm and weather is sunny",
      },
      tip: {
        tr: "Half Moon Beach'e yürüyüş için bol su alın, yolda satış noktası yok.",
        en: "Bring plenty of water for the walk to Half Moon Beach — there are no shops along the way.",
      },
    },
    mustVisit: [
      {
        name: "Om Beach",
        description: {
          tr: "Om sembolü şeklindeki ikonik sahil, yoga ve gün batımı için mükemmel.",
          en: "The iconic Om-shaped beach, perfect for yoga and sunsets.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Om+Beach+Gokarna",
      },
      {
        name: "Kudle Beach",
        description: {
          tr: "Palmiye gölgesinde hamak ve kulübelerle sakin bir sahil deneyimi.",
          en: "A calm beach experience with hammocks and huts in the shade of palms.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Kudle+Beach+Gokarna",
      },
      {
        name: "Half Moon Beach",
        description: {
          tr: "Kayalıkları aşarak ulaşılan gizli ve el değmemiş küçük sahil.",
          en: "A hidden, untouched small beach reached by crossing cliffs.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Half+Moon+Beach+Gokarna",
      },
      {
        name: "Mahabaleshwar Temple",
        description: {
          tr: "Kasabanın kalbindeki antik Shiva tapınağı, önemli Hindu hac merkezi.",
          en: "Ancient Shiva temple in the heart of town, an important Hindu pilgrimage center.",
        },
        googleMapsUrl:
          "https://maps.google.com/?q=Mahabaleshwar+Temple+Gokarna",
      },
    ],
    whereToStay: [
      {
        name: "Kudle Beach Shacks",
        description: {
          tr: "Sahil kenarında uygun fiyatlı kulübeler, sade ama sahile sıfır.",
          en: "Budget-friendly shacks right on the beach, simple but beachfront.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Kudle+Beach+Gokarna",
      },
      {
        name: "Namaste Cafe (Om Beach)",
        description: {
          tr: "Om Beach'in ikonik kafesi ve konaklaması, manzara muhteşem.",
          en: "Om Beach's iconic cafe and accommodation with stunning views.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Namaste+Cafe+Om+Beach+Gokarna",
      },
      {
        name: "Zostel Gokarna",
        description: {
          tr: "Genç gezginler için sosyal hostel, hem özel oda hem dormitory seçeneği.",
          en: "Social hostel for young travelers with both private rooms and dorms.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Zostel+Gokarna",
      },
    ],
  },
  {
    id: "varkala",
    city: "Varkala",
    country: { tr: "Hindistan", en: "India" },
    lat: 8.7379,
    lng: 76.7163,
    date: "2023-11",
    description: {
      tr: "Kerala'nın uçurum sahili Varkala'da Ayurveda tedavisi aldım, kırmızı kayalıkların üzerinden okyanusa baktım.",
      en: "I received Ayurvedic treatments in Varkala, Kerala's cliff beach, gazing at the ocean from red cliffs.",
    },
    tags: ["beach", "nature", "spiritual"],
    blog: {
      title: {
        tr: "Varkala: Kerala'nın Uçurumdan Okyanusu Seyreden Sahili",
        en: "Varkala: Kerala's Cliff Beach Overlooking the Ocean",
      },
      excerpt: {
        tr: "Kırmızı kayalıkların kenarında Ayurveda masajları, papanasam sahilinde arınma ve tropik Kerala lezzetleri.",
        en: "Ayurvedic massages on the edge of red cliffs, purification on Papanasam beach, and tropical Kerala flavors.",
      },
      content: {
        tr: `Kerala'ya girdiğimde Hindistan'ın başka bir ülkeye dönüştüğünü hissettim. Hindistan'ın en yüksek okuryazarlık oranına sahip eyaleti, temiz yolları, palmiye ormanları ve backwater kanallarıyla bambaşka bir dünya. Varkala'ya ulaştığımda ise bu dünya bir de uçurumla buluştu. Kırmızı-turuncu kayalıkların kenarında yürürken aşağıda Arap Denizi dalgalanıyordu. Bu manzara Bali'yi, Portekiz'i hatırlatıyordu ama kendine has bir Hint sıcaklığı taşıyordu.

Papanasam Beach — adı "günahları yıkayan" anlamına geliyor. Hinduların kutsal saydığı bu sahilde dalgalarla yıkandığınızda, geçmişin tüm yüklerinden arındığınıza inanılıyor. İnancınız ne olursa olsun, o denize girdiğinizde bir hafiflik hissediyorsunuz. Janardanaswamy Tapınağı sahilin hemen üstünde, 2.000 yıllık tarihiyle bu arınma inancının ne kadar köklü olduğunu gösteriyor.

Uçurum boyunca sıralanan Ayurveda merkezlerinde bir haftalık panchakarma tedavisi aldım. Her sabah şifalı yağlarla masaj, bitkisel ilaçlar ve özel beslenme programı. Vücudumdaki aylardır biriken yol yorgunluğunu burada bıraktım. Akşamları uçurumun kenarındaki kafelerde Kerala mutfağının en güzel örneklerini tattım — fish curry, appam, payasam.

73 fotoğrafla küçük bir koleksiyon oluşturdum Varkala'dan ama her biri bir huzur anını yakalıyor. Bu kasaba Hindistan yolculuğumun dinlenme durağıydı. Rishikesh ruhumu uyandırdı, Himalaya bedenimi zorladı, Goa beni dans ettirdi, Hampi tarihle tanıştırdı — Varkala ise hepsini sindirmem için bana alan açtı.`,
        en: `When I entered Kerala, I felt India transform into another country. The state with India's highest literacy rate is a completely different world with its clean roads, palm forests, and backwater canals. When I reached Varkala, this world met a cliff. Walking along the edge of red-orange cliffs, the Arabian Sea surged below. This landscape recalled Bali and Portugal but carried a uniquely Indian warmth.

Papanasam Beach — its name means "destroyer of sins." It is believed that when you bathe in the waves of this beach that Hindus consider sacred, you are purified of all past burdens. Whatever your belief, you feel a lightness when you enter that sea. The Janardanaswamy Temple sits right above the beach, its 2,000-year history showing how deeply rooted this purification belief is.

I took a week-long panchakarma treatment at the Ayurvedic centers lined along the cliff. Every morning, massage with healing oils, herbal medicines, and a special nutrition program. I left behind the months of travel fatigue that had accumulated in my body. In the evenings, I tasted the finest examples of Kerala cuisine at cafes on the cliff's edge — fish curry, appam, payasam.

I created a small collection of 73 photos from Varkala, but each captures a moment of peace. This town was the resting stop of my India journey. Rishikesh awakened my soul, the Himalayas challenged my body, Goa made me dance, Hampi introduced me to history — and Varkala gave me space to digest it all.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    },
    countryInfo: {
      visa: {
        tr: "e-Vize gerekli (30 gün)",
        en: "e-Visa required (30 days)",
      },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: {
        tr: "Ekim - Mart arası, monsun sonrası sıcak ve güneşli",
        en: "October to March, warm and sunny after monsoon",
      },
      tip: {
        tr: "Ayurveda tedavisi için en az bir hafta ayırın, tek seansta etkisini göremezsiniz.",
        en: "Set aside at least a week for Ayurvedic treatment — you cannot see its effect in a single session.",
      },
    },
    mustVisit: [
      {
        name: "Varkala Cliff",
        description: {
          tr: "Okyanus manzaralı kırmızı kayalıklar, kafeler ve Ayurveda merkezleri ile dolu.",
          en: "Red cliffs with ocean views, lined with cafes and Ayurvedic centers.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Varkala+Cliff+Kerala",
      },
      {
        name: "Papanasam Beach",
        description: {
          tr: "Günahları yıkayan kutsal sahil, uçurumun hemen altında yüzme alanı.",
          en: "Sacred beach that washes away sins, swimming area right below the cliff.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Papanasam+Beach+Varkala",
      },
      {
        name: "Janardanaswamy Temple",
        description: {
          tr: "2.000 yıllık Vishnu tapınağı, sahilin hemen üstünde kutsal bir mekan.",
          en: "2,000-year-old Vishnu temple, a sacred site right above the beach.",
        },
        googleMapsUrl:
          "https://maps.google.com/?q=Janardanaswamy+Temple+Varkala",
      },
    ],
    whereToStay: [
      {
        name: "Varkala Cliff-edge Guesthouses",
        description: {
          tr: "Uçurumun kenarında okyanus manzaralı pansiyonlar, fiyatlar çok uygun.",
          en: "Ocean-view guesthouses on the cliff edge with very reasonable prices.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Varkala+Cliff+Kerala",
      },
      {
        name: "Zostel Varkala",
        description: {
          tr: "Genç gezginler için sosyal hostel, uçuruma yürüme mesafesinde.",
          en: "Social hostel for young travelers, walking distance to the cliff.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Zostel+Varkala",
      },
      {
        name: "Ayurvedic Resort Varkala",
        description: {
          tr: "Konaklama ve tedavi bir arada, tam pansiyon Ayurveda paketleri mevcut.",
          en: "Accommodation and treatment combined, full-board Ayurveda packages available.",
        },
        googleMapsUrl:
          "https://maps.google.com/?q=Ayurvedic+Resort+Varkala+Kerala",
      },
    ],
  },
  {
    id: "kodaikanal",
    city: "Kodaikanal",
    country: { tr: "Hindistan", en: "India" },
    lat: 10.2381,
    lng: 77.4892,
    date: "2023-11",
    description: {
      tr: "Tamil Nadu'nun sisli dağ kasabası Kodaikanal'da bulutların arasında yürüdüm, göl kenarında huzur buldum.",
      en: "I walked among the clouds and found peace by the lake in Kodaikanal, Tamil Nadu's misty hill station.",
    },
    tags: ["nature", "trekking"],
    blog: {
      title: {
        tr: "Kodaikanal: Bulutların Üzerindeki Saklı Cennet",
        en: "Kodaikanal: The Hidden Paradise Above the Clouds",
      },
      excerpt: {
        tr: "Tropik Hindistan'ın ortasında serin bir dağ kasabası, sisli ormanlar ve yıldız şeklindeki göl.",
        en: "A cool hill station in the middle of tropical India, misty forests, and a star-shaped lake.",
      },
      content: {
        tr: `Güney Hindistan'ın kavurucu sıcağından kaçmak istiyorsanız cevap Kodaikanal. Sahilden dağa doğru otobüs tırmanırken, sıcaklık her virajda birkaç derece düşüyor. Kasabaya vardığımda üzerime bir hırka geçirmem gerekti — Kerala'nın tropik sıcağından sonra bu serinlik inanılmaz ferahlatıcıydı. Kodaikanal, 2.100 metrede bir yayla kasabası ve "ormanların hediyesi" anlamına geliyor.

Kodai Gölü kasabanın kalbi. Yıldız şeklindeki bu yapay göl, çevresindeki ağaçlarla birlikte bir resim gibi. Göl kenarında bisiklet kiraladım ve yavaşça turu tamamladım. Sislerin arasından beliren ağaçlar, suyun üzerinde süzülen kuşlar ve uzakta dağ siluetleri — her şey bir rüya gibi bulanık ve güzeldi. Coaker's Walk boyunca yürürken, ayaklarımın altında bulutlar görünüyordu.

Pillar Rocks doğal kayalık formasyonları müthiş bir manzara sunuyor. Üç devasa kaya sütunu vadinin içinden yükseliyor, çevresi yeşil ormanlarla kaplı. Bryant Park'ta oturdum ve tropik bitki çeşitliliğini inceledim — Hindistan'ın botanik zenginliği burada bile kendini gösteriyordu. Parkta satılan ev yapımı çikolata ve taze eukaliptus yağı Kodaikanal'ın simgesi haline gelmiş.

43 fotoğrafla küçük ama değerli bir koleksiyon oluşturdum. Kodaikanal, Hindistan yolculuğumun son duraklarından biriydi ve mükemmel bir final noktası oldu. Sahillerin, tapınakların ve şehirlerin yoğunluğundan sonra dağın sessizliği, sisin kucaklayıcı örtüsü ve serin hava tam da ihtiyacım olan şeydi. Bu kasaba kanıtlıyor ki Hindistan sadece kaos ve renk değil, huzur ve sadelik de olabiliyor.`,
        en: `If you want to escape the scorching heat of South India, the answer is Kodaikanal. As the bus climbs from the coast toward the mountains, the temperature drops a few degrees with every turn. When I arrived at the town, I needed to put on a jacket — after Kerala's tropical heat, this coolness was incredibly refreshing. Kodaikanal is a plateau town at 2,100 meters and its name means "gift of the forest."

Kodai Lake is the heart of the town. This star-shaped artificial lake with the trees around it looks like a painting. I rented a bicycle by the lake and slowly completed the loop. Trees emerging through the mist, birds gliding over the water, and mountain silhouettes in the distance — everything was dreamy, blurred, and beautiful. Walking along Coaker's Walk, I could see clouds beneath my feet.

Pillar Rocks natural formations offer a spectacular view. Three massive rock pillars rise from within the valley, surrounded by green forests. I sat in Bryant Park and studied the tropical plant diversity — India's botanical richness showed itself even here. Homemade chocolate and fresh eucalyptus oil sold in the park have become symbols of Kodaikanal.

I created a small but precious collection of 43 photos. Kodaikanal was one of the last stops of my India journey and made a perfect finale. After the intensity of beaches, temples, and cities, the silence of the mountain, the embracing veil of mist, and the cool air were exactly what I needed. This town proves that India is not just chaos and color — it can also be peace and simplicity.`,
      },
      coverImage:
        "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=800&q=80",
    },
    countryInfo: {
      visa: {
        tr: "e-Vize gerekli (30 gün)",
        en: "e-Visa required (30 days)",
      },
      currency: "Indian Rupee (INR)",
      language: "Hindi, English",
      bestTime: {
        tr: "Ekim - Mart arası serin ve açık hava, Nisan - Haziran da popüler",
        en: "October to March is cool and clear, April to June is also popular",
      },
      tip: {
        tr: "Sıcak kıyafet getirin, geceleri sıcaklık 10 derecenin altına düşebilir.",
        en: "Bring warm clothing — temperatures can drop below 10 degrees at night.",
      },
    },
    mustVisit: [
      {
        name: "Kodai Lake",
        description: {
          tr: "Yıldız şeklindeki göl, bisiklet turu ve tekne gezisi için ideal.",
          en: "Star-shaped lake, ideal for cycling and boating.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Kodai+Lake+Kodaikanal",
      },
      {
        name: "Coaker's Walk",
        description: {
          tr: "Bulutların üzerinde yürüyüş parkuru, vadinin muhteşem manzarası.",
          en: "Walking trail above the clouds with magnificent valley views.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Coakers+Walk+Kodaikanal",
      },
      {
        name: "Pillar Rocks",
        description: {
          tr: "Vadiden yükselen üç devasa kaya sütunu, doğal bir harika.",
          en: "Three massive rock pillars rising from the valley, a natural wonder.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Pillar+Rocks+Kodaikanal",
      },
      {
        name: "Bryant Park",
        description: {
          tr: "Tropik bitkilerle dolu botanik bahçesi, huzurlu bir yürüyüş alanı.",
          en: "Botanical garden full of tropical plants, a peaceful walking area.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Bryant+Park+Kodaikanal",
      },
    ],
    whereToStay: [
      {
        name: "Kodaikanal Town Hotels",
        description: {
          tr: "Göl kenarında ve kasaba merkezinde her bütçeye uygun seçenekler.",
          en: "Options for every budget near the lake and town center.",
        },
        googleMapsUrl:
          "https://maps.google.com/?q=Hotels+near+Kodai+Lake+Kodaikanal",
      },
      {
        name: "Zostel Kodaikanal",
        description: {
          tr: "Dağ manzaralı hostel, ortak alanları ve şöminesi ile sıcak bir atmosfer.",
          en: "Hostel with mountain views, a warm atmosphere with common areas and fireplace.",
        },
        googleMapsUrl: "https://maps.google.com/?q=Zostel+Kodaikanal",
      },
    ],
  },  {
    id: "mae-hong-son",
    city: "Mae Hong Son",
    country: { tr: "Tayland", en: "Thailand" },
    lat: 19.301,
    lng: 97.966,
    date: "2025-06",
    description: {
      tr: "Tayland'ın en uzak ve en büyüleyici köşesi. Dağların arasına gizlenmiş, 1864 virajlık yolun sonunda bambaşka bir dünya.",
      en: "Thailand's most remote and enchanting corner. Hidden among the mountains, a different world at the end of 1,864 curves."
    },
    tags: ["nature", "culture", "trekking"],
    blog: {
      title: {
        tr: "Mae Hong Son: 1864 Virajın Ardındaki Gizli Cennet",
        en: "Mae Hong Son: The Hidden Paradise Beyond 1,864 Curves"
      },
      excerpt: {
        tr: "Tayland'ın turist haritasında neredeyse hiç yer almayan Mae Hong Son, beni 200'den fazla fotoğraf çekmeye iten bir büyüye sahipti.",
        en: "Mae Hong Son, barely on Thailand's tourist map, held a magic that drove me to take over 200 photos."
      },
      content: {
        tr: `Mae Hong Son'a ulaşmak başlı başına bir macera. Chiang Mai'den başlayan yol, tam 1864 virajdan geçerek sizi Tayland'ın Myanmar sınırındaki bu küçük dağ kasabasına getiriyor. Yol boyunca manzara o kadar etkileyici ki, her virajda durup fotoğraf çekmek istiyorsunuz. Bulutların arasından geçtiğiniz anlar, tropik ormanların içinden süzüldüğünüz patikalar... Burası Tayland'ın bildiğiniz hiçbir yerine benzemiyor.

İlk durağım Tham Lod Mağarası oldu. Bambu bir sal ile mağaranın içinden geçerken, binlerce yıllık sarkıt ve dikitlerin arasında kayboldum. Mağaranın içindeki nehir, sizi karanlığın ve ışığın dans ettiği başka bir boyuta taşıyor. Akşamları mağaranın girişinde toplanan milyonlarca yarasa, doğanın en etkileyici gösterilerinden birini sunuyor.

Su Tong Pae Köprüsü'nde gün doğumunu izlemek, bu yolculuğun en ruhani anlarından biriydi. Sabah sisinin arasından yükselen bambu köprü, pirinç tarlalarının üzerinden geçerek bir manastıra ulaşıyor. Karen köylerini ziyaret etmek, farklı bir kültürün kapısını araladı; el dokuması kumaşlar, geleneksel evler ve sıcacık gülümsemeler...

Wat Phra That Doi Kong Mu tapınağı, kasabanın tepesinden tüm vadiyi kucaklayan bir manzara sunuyor. Gün batımında burada oturup, bulutların dağların arasında dans edişini izlemek zamansız bir deneyim. Mae Hong Son, dijital göçebe olarak internetin zayıf olmasının bile bir nimet olduğu nadir yerlerden biri.`,
        en: `Getting to Mae Hong Son is an adventure in itself. The road from Chiang Mai passes through exactly 1,864 curves before delivering you to this small mountain town on Thailand's Myanmar border. The scenery along the way is so stunning that you want to stop and photograph every turn.

My first stop was Tham Lod Cave. Floating through the cave on a bamboo raft, I lost myself among stalactites and stalagmites thousands of years old. The river inside the cave transports you to another dimension where darkness and light dance together. In the evenings, millions of bats gathering at the cave entrance put on one of nature's most spectacular shows.

Watching sunrise at Su Tong Pae Bridge was one of the most spiritual moments of this trip. The bamboo bridge rises through the morning mist, crossing over rice paddies to reach a monastery. Visiting Karen villages opened a door to a different culture; hand-woven fabrics, traditional homes, and the warmest smiles.

Wat Phra That Doi Kong Mu temple offers a view that embraces the entire valley from the top of town. Sitting here at sunset, watching clouds dance between the mountains, is a timeless experience. Mae Hong Son is one of those rare places where even weak internet feels like a blessing.`
      },
      coverImage: "https://images.unsplash.com/photo-1506665531195-3566af2b4dfa?w=800&q=80"
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu ile 30 gun vizesiz giris", en: "30-day visa-free entry for Turkish passport" },
      currency: "Thai Baht (THB)",
      language: "Thai, English",
      bestTime: { tr: "Kasim - Subat (serin sezon)", en: "November - February (cool season)" },
      tip: { tr: "Motosiklet kiralamak sart, toplu tasima neredeyse yok.", en: "Renting a motorbike is essential as public transport is almost nonexistent." },
    },
    mustVisit: [
      {
        name: "Tham Lod Cave",
        description: { tr: "Bambu sal ile geçilen devasa mağara, akşam yarasa gösterisi unutulmaz", en: "Massive cave explored by bamboo raft, evening bat exodus is unforgettable" },
        googleMapsUrl: "https://maps.google.com/?q=Tham+Lod+Cave+Pang+Mapha",
      },
      {
        name: "Su Tong Pae Bridge",
        description: { tr: "Pirinç tarlaları üzerinden geçen 500 metrelik bambu köprü", en: "500-meter bamboo bridge crossing rice paddies" },
        googleMapsUrl: "https://maps.google.com/?q=Su+Tong+Pae+Bridge+Mae+Hong+Son",
      },
      {
        name: "Wat Phra That Doi Kong Mu",
        description: { tr: "Kasabanın tepesindeki tapınak, panoramik vadi manzarası", en: "Temple atop the town's hill with panoramic valley views" },
        googleMapsUrl: "https://maps.google.com/?q=Wat+Phra+That+Doi+Kong+Mu",
      },
    ],
    whereToStay: [
      {
        name: "Fern Resort",
        description: { tr: "Doganin icinde ekolojik bungalovlar, sessiz ve huzurlu", en: "Ecological bungalows immersed in nature, quiet and peaceful" },
        googleMapsUrl: "https://maps.google.com/?q=Fern+Resort+Mae+Hong+Son",
      },
      {
        name: "Sang Tong Huts",
        description: { tr: "Kasaba merkezine yakin, butce dostu bambu kulubeler", en: "Budget-friendly bamboo huts near town center" },
        googleMapsUrl: "https://maps.google.com/?q=Sang+Tong+Huts+Mae+Hong+Son",
      },
    ],
  },
  {
    id: "pai",
    city: "Pai",
    country: { tr: "Tayland", en: "Thailand" },
    lat: 19.3585,
    lng: 98.4402,
    date: "2025-07",
    description: {
      tr: "Dağların arasına sıkışmış küçük kasaba, Tayland'ın en rahat ve özgür ruhlu yeri.",
      en: "Small town nestled among mountains, Thailand's most laid-back and free-spirited place."
    },
    tags: ["nature", "culture", "digital-nomad"],
    blog: {
      title: {
        tr: "Pai: Dağların Arasında Özgür Ruhların Buluşma Noktası",
        en: "Pai: Where Free Spirits Meet Among the Mountains"
      },
      excerpt: {
        tr: "762 virajlık yolun sonunda, zamanın yavaşladığı ve herkesin gülümsediği bir kasaba.",
        en: "At the end of 762 curves, a town where time slows down and everyone smiles."
      },
      content: {
        tr: `Pai'ye Mae Hong Son'dan geldiğim için virajlara alışmıştım ama kasabaya varınca farklı bir enerji hissettim. Ana cadde küçük kafeler, yoga stüdyoları, dövme dükkânları ve vintage kıyafet mağazalarıyla dolu. Burası 60'ların hippi kültürünü Güneydoğu Asya'nın sıcaklığıyla harmanlayan benzersiz bir yer.

Pai Kanyonu, kasabanın en ikonik noktası. Dar sırtlar boyunca yürürken iki yanınızdaki uçurumlar adrenalin verirken, manzara gözlerinizi kamaştırıyor. Gün batımında burada olmak şart. Ertesi gün Pai Kaplıcalarına gittim. Ormanın içindeki doğal sıcak su havuzlarında saatlerce otururken, yoga pratiğimden sonra kaplıca mükemmel bir tamamlayıcı oldu.

Çin Köyü beni şaşırttı. Dağın tepesinde, Tayland'ın ortasında Çin mimarisiyle inşa edilmiş bir köy, çay bahçeleri ve muhteşem manzaralar. Land Split ise doğanın garip bir mucizesi; bir gece ansızın ikiye ayrılan arazi, şimdi balık havuzları ve küçük bir kafeyle misafirlerini ağırlıyor.

Pai'de dijital göçebe olarak çalışmak kolay. Kafeler iyi internet sunuyor ve fiyatlar çok uygun. Sabah yoga, öğleden sonra çalışma, akşam gece pazarında Pad Thai... Bu rutin beni birkaç hafta boyunca tuttu. Pai, hızlı yaşamdan kaçmak isteyen herkes için bir sığınak.`,
        en: `Coming from Mae Hong Son, I was used to the curves, but arriving in Pai I felt a different energy. The main street is filled with small cafes, yoga studios, tattoo shops, and vintage clothing stores. This is a unique place blending 60s hippie culture with Southeast Asian warmth.

Pai Canyon is the town's most iconic spot. Walking along narrow ridges with cliffs on both sides gives you an adrenaline rush while the views dazzle. Being here at sunset is a must. The next day I went to Pai Hot Springs. Sitting for hours in the natural hot water pools surrounded by forest, the hot springs were the perfect complement after yoga.

The Chinese Village surprised me. On a mountaintop in the middle of Thailand, a village built with Chinese architecture, tea gardens, and stunning views. Land Split is one of nature's strange miracles; land that split in two overnight now hosts fish ponds and a small cafe.

Working as a digital nomad in Pai is quite easy. The cafes offer good internet and prices are very affordable. Morning yoga, afternoon work, evening Pad Thai at the night market... This routine kept me going for several weeks. Pai is a refuge for anyone wanting to escape the fast life.`
      },
      coverImage: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800&q=80"
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu ile 30 gun vizesiz giris", en: "30-day visa-free entry for Turkish passport" },
      currency: "Thai Baht (THB)",
      language: "Thai, English",
      bestTime: { tr: "Kasim - Subat (serin ve kuru sezon)", en: "November - February (cool and dry season)" },
      tip: { tr: "Motosiklet sart. Gece pazarini kacirmayin. Chiang Mai'den minibusle 3-4 saat.", en: "A motorbike is essential. Don't miss the night market. 3-4 hours by minivan from Chiang Mai." },
    },
    mustVisit: [
      {
        name: "Pai Canyon",
        description: { tr: "Dar sırtlar boyunca yürüyüş ve muhteşem gün batımı manzarası", en: "Walk along narrow ridges with stunning sunset views" },
        googleMapsUrl: "https://maps.google.com/?q=Pai+Canyon",
      },
      {
        name: "Pai Hot Springs",
        description: { tr: "Ormanın içinde doğal sıcak su havuzları", en: "Natural hot water pools in the forest" },
        googleMapsUrl: "https://maps.google.com/?q=Pai+Hot+Springs",
      },
      {
        name: "Chinese Village (Santichon)",
        description: { tr: "Dağ tepesinde Çin mimarili köy, çay bahçeleri ve panoramik manzara", en: "Hilltop village with Chinese architecture, tea gardens, and panoramic views" },
        googleMapsUrl: "https://maps.google.com/?q=Chinese+Village+Santichon+Pai",
      },
    ],
    whereToStay: [
      {
        name: "Pai Circus Hostel",
        description: { tr: "Gezginlerle tanismak icin en iyi adres, canli atmosfer", en: "The best address to meet fellow travelers, lively atmosphere" },
        googleMapsUrl: "https://maps.google.com/?q=Pai+Circus+Hostel",
      },
      {
        name: "Pai Village Boutique Resort",
        description: { tr: "Kasaba merkezine yurume mesafesinde, havuzlu resort", en: "Resort with pool, walking distance to town center" },
        googleMapsUrl: "https://maps.google.com/?q=Pai+Village+Boutique+Resort",
      },
    ],
  },
  {
    id: "ko-samui",
    city: "Ko Samui",
    country: { tr: "Tayland", en: "Thailand" },
    lat: 9.512,
    lng: 100.0134,
    date: "2024-02",
    description: {
      tr: "Tayland Körfezi'nin en büyük adalarından biri, tropikal ada hayatının en konforlu hali.",
      en: "One of the largest islands in the Gulf of Thailand, the most comfortable version of tropical island life."
    },
    tags: ["beach", "nature", "food"],
    blog: {
      title: {
        tr: "Ko Samui: Tropikal Konforun ve Lezzetlerin Adası",
        en: "Ko Samui: The Island of Tropical Comfort and Flavors"
      },
      excerpt: {
        tr: "Ko Phangan'ın komşusu Ko Samui, daha gelişmiş altyapısı ve muhteşem sahilleriyle her seferinde geri dönmek istediğim bir ada.",
        en: "Ko Phangan's neighbor Ko Samui, with its more developed infrastructure and stunning beaches, is an island I want to return to every time."
      },
      content: {
        tr: `Ko Samui'ye Ko Phangan'dan feribot ile geçtim ve ilk izlenimim "burada her şey bir kademe daha gelişmiş" oldu. Sahil boyunca yürürken hâlâ o tropikal huzuru, palmiye ağaçlarının hışırtısını ve turkuaz denizin büyüsünü hissediyorsunuz. Birden fazla ziyaretimde her seferinde yeni bir köşe keşfettim.

Big Buddha Tapınağı, adanın simgesi olan 12 metrelik altın Buda heykeli ile sizi karşılıyor. Sabah erken saatlerde, turistler gelmeden önce burada meditasyon yapmak ruhani bir deneyim. Ang Thong Ulusal Parkı ise tekne turuyla ulaşılan, 42 adadan oluşan bir cennet.

Fisherman's Village, her Cuma gecesi düzenlenen yürüyüş pazarıyla adanın en atmosferik bölgesi. Taze ızgara balık, som tam salatası ve bir hindistancevizi suyu ile gün batımını izlemek ritüele dönüştü. Na Muang Şelalesi de adanın iç kesimlerinde keşfedilmeyi bekleyen doğal bir harika.

Ko Samui, dijital göçebe hayatımın önemli duraklarından biri oldu. Ko Phangan'ın sakin atmosferinden sonra, Samui'nin biraz daha kozmopolit yapısı güzel bir denge sağlıyor. Adanın güney sahillerinde hâlâ sakin köşeler bulabilmeniz en sevdiğim şey.`,
        en: `I crossed to Ko Samui from Ko Phangan by ferry, and my first impression was "everything here is a level more developed." Walking along the beach, you still feel that tropical peace, the rustle of palm trees, and the magic of turquoise sea. Across multiple visits, I discovered a new corner each time.

Big Buddha Temple greets you with its iconic 12-meter golden Buddha statue. Meditating here in the early morning, before tourists arrive, is a spiritual experience. Ang Thong National Park is a paradise of 42 islands reached by boat tour.

Fisherman's Village is the island's most atmospheric area with its Friday night walking market. Watching the sunset with fresh grilled fish, som tam salad, and a coconut water became a ritual. Na Muang Waterfall is another natural wonder in the island's interior.

Ko Samui became one of the important stops in my digital nomad life in Thailand. After Ko Phangan's calm atmosphere, Samui's slightly more cosmopolitan character provides a nice balance. Finding quiet corners on the island's southern beaches is what I love most.`
      },
      coverImage: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80"
    },
    countryInfo: {
      visa: { tr: "Turk pasaportu ile 30 gun vizesiz giris", en: "30-day visa-free entry for Turkish passport" },
      currency: "Thai Baht (THB)",
      language: "Thai, English",
      bestTime: { tr: "Aralik - Nisan (kurak sezon)", en: "December - April (dry season)" },
      tip: { tr: "Songthaew ucuz ulasim saglar, pazarlik yapin. Ko Phangan feribotu 30 dakika.", en: "Songthaew provides cheap transport, bargain. Ferry to Ko Phangan is 30 minutes." },
    },
    mustVisit: [
      {
        name: "Big Buddha Temple (Wat Phra Yai)",
        description: { tr: "Adanın simgesi 12 metrelik altın Buda heykeli", en: "The island's iconic 12-meter golden Buddha statue" },
        googleMapsUrl: "https://maps.google.com/?q=Big+Buddha+Temple+Ko+Samui",
      },
      {
        name: "Ang Thong National Marine Park",
        description: { tr: "42 adadan oluşan deniz parkı, zümrüt lagünler", en: "Marine park of 42 islands with emerald lagoons" },
        googleMapsUrl: "https://maps.google.com/?q=Ang+Thong+National+Marine+Park",
      },
      {
        name: "Fisherman's Village (Bophut)",
        description: { tr: "Eski balıkçı köyü, Cuma gecesi yürüyüş pazarı", en: "Old fishing village with Friday night walking market" },
        googleMapsUrl: "https://maps.google.com/?q=Fishermans+Village+Bophut+Ko+Samui",
      },
    ],
    whereToStay: [
      {
        name: "Coco Palm Beach Resort",
        description: { tr: "Maenam sahilinde sakin resort, uzun konaklama icin ideal", en: "Quiet resort on Maenam beach, ideal for long stays" },
        googleMapsUrl: "https://maps.google.com/?q=Coco+Palm+Beach+Resort+Ko+Samui",
      },
      {
        name: "Lub d Koh Samui",
        description: { tr: "Modern hostel konsepti, dijital gocebeler icin birebir", en: "Modern hostel concept, perfect for digital nomads" },
        googleMapsUrl: "https://maps.google.com/?q=Lub+d+Koh+Samui+Chaweng+Beach",
      },
    ],
  },
  {
    id: "sapa",
    city: "Sa Pa",
    country: { tr: "Vietnam", en: "Vietnam" },
    lat: 22.3364,
    lng: 103.8438,
    date: "2025-10",
    description: {
      tr: "Pirinç terasları, H'mong köyleri ve dağ yürüyüşleriyle Vietnam'ın kuzeyindeki büyüleyici kasaba.",
      en: "Enchanting northern Vietnamese town with rice terraces, H'mong villages and mountain trekking."
    },
    tags: ["nature", "trekking", "culture"],
    blog: {
      title: {
        tr: "Sa Pa: Bulutların Üzerinde Pirinç Terasları",
        en: "Sa Pa: Rice Terraces Above the Clouds"
      },
      excerpt: {
        tr: "Vietnam'ın kuzeyinde, bulutların arasında süzülen pirinç terasları ve H'mong köylerinde zaman durdu.",
        en: "Time stood still among the rice terraces floating in the clouds and H'mong villages of northern Vietnam."
      },
      content: {
        tr: `Sa Pa'ya gece treniyle Hanoi'den ulaştığımda, sabahın ilk ışıklarıyla birlikte penceremden süzülen bulut denizi beni karşıladı. Vietnam'ın kaotik şehirlerinden sonra burada nefes almak başlı başına bir meditasyondu.

Muong Hoa Vadisi'ne doğru yürüyüşe çıktığımda, katman katman uzanan pirinç terasları yeşilin her tonunu sergiliyordu. H'mong kadınları geleneksel kıyafetleriyle tarlalarda çalışıyor, çocuklar patika yollardan koşarak geçiyordu. Bir köyde durdum, yerel bir ailenin evinde çay içtim. Gülümsemeler ve el işaretleriyle dolu bir öğleden sonra.

Fansipan Dağı'na yürüyerek çıkmaya karar verdim. Zorlu ama ödüllendirici bir tırmanıştı. 3.143 metrede, Indoçin'in çatısında duruyordum. Bulutların altında kalan vadiler ve sonsuz dağ silsileleri... Yoga pratiğimde öğrendiğim nefes tekniklerini burada uygulamak bambaşka bir deneyimdi.

Sa Pa bana doğayla yeniden bağ kurmanın ve yavaşlamanın güzelliğini hatırlattı. 63 fotoğrafla döndüm ama hiçbiri orada hissettiğim huzuru tam olarak yansıtamıyor.`,
        en: `When I arrived in Sa Pa by night train from Hanoi, a sea of clouds greeted me with the first light of morning. After the chaos of Vietnam's cities, simply breathing here was a meditation in itself.

When I set out hiking toward Muong Hoa Valley, the layered rice terraces displayed every shade of green. H'mong women worked the fields in traditional clothing while children dashed along the footpaths. I stopped at a village and drank tea in a local family's home. An afternoon filled with smiles and hand gestures.

I decided to climb Fansipan Mountain on foot. It was a challenging but rewarding ascent. At 3,143 meters, I was standing on the roof of Indochina. Valleys hidden beneath the clouds and endless mountain ranges... Practicing the breathing techniques I learned in yoga here was an entirely different experience.

Sa Pa reminded me of the beauty of reconnecting with nature and slowing down. I returned with 63 photos, but none can fully capture the peace I felt there.`
      },
      coverImage: "https://images.unsplash.com/photo-1570366583862-f91883984fde?w=800&q=80"
    },
    countryInfo: {
      visa: { tr: "e-Vize veya varisda vize (30 gun)", en: "e-Visa or visa on arrival (30 days)" },
      currency: "Vietnamese Dong (VND)",
      language: "Vietnamese",
      bestTime: { tr: "Eylul - Kasim (hasat sezonu, pirinc teraslari altin rengi)", en: "September - November (harvest season, golden rice terraces)" },
      tip: { tr: "Gece trenini tercih edin, sabah manzarasiyla uyanmak muhtesem.", en: "Take the night train — waking up to the morning view is incredible." },
    },
    mustVisit: [
      {
        name: "Fansipan Mountain",
        description: { tr: "3.143 metre ile Indoçin'in en yüksek noktası", en: "The highest point in Indochina at 3,143 meters" },
        googleMapsUrl: "https://maps.google.com/?q=Fansipan+Mountain+Sapa",
      },
      {
        name: "Muong Hoa Valley",
        description: { tr: "Katman katman pirinç terasları ve H'mong köyleri", en: "Layered rice terraces and H'mong villages" },
        googleMapsUrl: "https://maps.google.com/?q=Muong+Hoa+Valley+Sapa",
      },
      {
        name: "Cat Cat Village",
        description: { tr: "Sa Pa'ya en yakın H'mong köyü, geleneksel kültür", en: "The nearest H'mong village to Sa Pa, traditional culture" },
        googleMapsUrl: "https://maps.google.com/?q=Cat+Cat+Village+Sapa",
      },
    ],
    whereToStay: [
      {
        name: "Topas Ecolodge",
        description: { tr: "Dag manzarali ekolojik konaklama, havuzlu bungalovlar", en: "Eco-lodge with mountain views and bungalows with pools" },
        googleMapsUrl: "https://maps.google.com/?q=Topas+Ecolodge+Sapa",
      },
      {
        name: "Sapa Hostel",
        description: { tr: "Butce dostu, merkezi konumda, gezginlerle tanisin", en: "Budget-friendly, centrally located, meet fellow travelers" },
        googleMapsUrl: "https://maps.google.com/?q=Sapa+Hostel+Sapa",
      },
    ],
  },
  {
    id: "kandy",
    city: "Kandy",
    country: { tr: "Sri Lanka", en: "Sri Lanka" },
    lat: 7.2906,
    lng: 80.6337,
    date: "2025-10",
    description: {
      tr: "Sri Lanka'nın kültürel başkenti, Diş Tapınağı, çay plantasyonları ve spiritüel atmosfer.",
      en: "Cultural capital of Sri Lanka with the Temple of the Tooth, tea plantations and spiritual atmosphere."
    },
    tags: ["culture", "spiritual", "nature"],
    blog: {
      title: {
        tr: "Kandy: Buda'nın Dişinin Korunduğu Kutsal Şehir",
        en: "Kandy: The Sacred City Guarding Buddha's Tooth"
      },
      excerpt: {
        tr: "Sri Lanka'nın kalbinde, çay kokan tepeler arasında spiritüel bir yolculuk.",
        en: "A spiritual journey among tea-scented hills in the heart of Sri Lanka."
      },
      content: {
        tr: `Kandy'ye tren ile ulaşmak, Sri Lanka deneyiminin en güzel başlangıcı. Colombo'dan kalkan tren, yeşilin binbir tonundaki çay plantasyonlarından geçerek sizi bu kadim şehre taşıyor. Pencereden içeri dolan rüzgâr, çay yapraklarının taze kokusunu getiriyordu.

Diş Tapınağı'nı ziyaret ettiğimde, akşam puja törenine denk geldim. Davulların ritmik sesi tapınağın duvarlarında yankılanıyor, tütsü dumanları havada süzülüyordu. Bir yoga ve meditasyon eğitmeni olarak, bu kolektif dua atmosferinin enerjisini derinden hissettim.

Ertesi gün çay plantasyonlarına çıktım. Yeşilin sonsuz tonları arasında, kadınlar ustalıkla çay yapraklarını topluyordu. Botanik bahçesi bambaşka bir dünyaydı — dev palmiyeler, orkideler ve yüz yıllık ağaçlar.

Kandy'de geçirdiğim günler, iç dünyamla dış dünyam arasında bir köprü kurdu. Sabahları göl kenarında meditasyon, öğleden sonra tapınaklar, akşamları yerel mutfağın baharatlı lezzetleri.`,
        en: `Arriving in Kandy by train is the most beautiful way to begin your Sri Lanka experience. The train from Colombo carries you through tea plantations in a thousand shades of green to this ancient city. The breeze through the window brought the fresh scent of tea leaves.

When I visited the Temple of the Tooth, I happened upon the evening puja ceremony. The rhythmic sound of drums echoed off the temple walls, incense smoke drifted through the air. As a yoga and meditation teacher, I deeply felt the energy of this collective prayer atmosphere.

The next day I headed to the tea plantations. Among endless shades of green, women skillfully picked tea leaves. The botanical garden was another world entirely — giant palms, orchids, and century-old trees.

The days I spent in Kandy built a bridge between my inner and outer worlds. Mornings meditating by the lake, afternoons exploring temples, evenings sampling the spicy flavors of local cuisine.`
      },
      coverImage: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&q=80"
    },
    countryInfo: {
      visa: { tr: "ETA (elektronik seyahat izni) gerekli", en: "ETA required" },
      currency: "Sri Lankan Rupee (LKR)",
      language: "Sinhala, Tamil, English",
      bestTime: { tr: "Ocak - Nisan (kuru sezon)", en: "January - April (dry season)" },
      tip: { tr: "Colombo-Kandy tren yolculugu kacirmayın. Cay plantasyonlarini ziyaret edin.", en: "Don't miss the Colombo-Kandy train journey. Visit the tea plantations." },
    },
    mustVisit: [
      {
        name: "Temple of the Tooth",
        description: { tr: "Buda'nın dişinin korunduğu kutsal tapınak", en: "Sacred temple housing Buddha's tooth relic" },
        googleMapsUrl: "https://maps.google.com/?q=Temple+of+the+Tooth+Kandy",
      },
      {
        name: "Royal Botanical Gardens",
        description: { tr: "60 hektarlık tropikal botanik bahçesi", en: "60-hectare tropical botanical gardens" },
        googleMapsUrl: "https://maps.google.com/?q=Royal+Botanical+Gardens+Peradeniya+Kandy",
      },
      {
        name: "Tea Plantations",
        description: { tr: "Seylan çayının doğduğu yer, fabrika turları mevcut", en: "Birthplace of Ceylon tea, factory tours available" },
        googleMapsUrl: "https://maps.google.com/?q=Tea+Plantations+Kandy",
      },
    ],
    whereToStay: [
      {
        name: "Clock Inn Kandy",
        description: { tr: "Merkezi konumda butce dostu hostel", en: "Budget-friendly hostel in central location" },
        googleMapsUrl: "https://maps.google.com/?q=Clock+Inn+Kandy",
      },
      {
        name: "Theva Residency",
        description: { tr: "Tepe ustunde luks konaklama, sehir ve dag manzarasi", en: "Luxury hilltop accommodation with city and mountain views" },
        googleMapsUrl: "https://maps.google.com/?q=Theva+Residency+Kandy",
      },
    ],
  },
  {
    id: "galle",
    city: "Galle",
    country: { tr: "Sri Lanka", en: "Sri Lanka" },
    lat: 6.0535,
    lng: 80.221,
    date: "2025-10",
    description: {
      tr: "Hollanda kalesi, tropikal plajlar ve sörf kültürüyle Sri Lanka'nın güney sahil cenneti.",
      en: "Sri Lanka's southern coastal paradise with Dutch fort, tropical beaches and surf culture."
    },
    tags: ["history", "beach", "culture"],
    blog: {
      title: {
        tr: "Galle: Hollanda Kalesinden Sörf Dalgalarına",
        en: "Galle: From Dutch Fort Walls to Surf Waves"
      },
      excerpt: {
        tr: "Sri Lanka'nın güney kıyısında tarih, okyanus ve sörf kültürünün buluştuğu büyüleyici kasaba.",
        en: "An enchanting town where history, ocean and surf culture converge on Sri Lanka's southern coast."
      },
      content: {
        tr: `Galle'ye Kandy'den güneye doğru inerken, manzara dağlardan okyanus kıyısına dönüştü. İlk durağım tarihi Galle Kalesi oldu — UNESCO listesindeki bu Hollanda kalesi, 17. yüzyıldan kalma surlarıyla okyanusu kucaklıyor. Kalenin dar sokaklarında butik kafeler, sanat galerileri ve el işi dükkânları keşfettim.

Hikkaduwa'ya geçtiğimde bambaşka bir enerji karşıladı beni. Sörf tahtaları, reggae müzik ve deniz kaplumbağaları… İlk sörf denememi yaptım ve yoga pratiğimin ne kadar işe yaradığını fark ettim. Deniz kaplumbağası merkezini ziyaret ettiğimde, yavruların okyanusa bırakılışını izlemek içimi umutla doldurdu.

Unawatuna plajı favorim oldu. Küçük bir koy içinde turkuaz sular, palmiye gölgesinde hamaklar. Sabahları plajda yoga yaptım, öğleden sonra snorkeling ile mercan resiflerini keşfettim. Akşamları sahildeki restoranlarda taze deniz ürünleri yedim.

Galle ve çevresi, Sri Lanka'nın çok katmanlı güzelliğini tek bir bölgede sunuyor. Tarihi kale, sörf plajları, deniz kaplumbağaları ve saklı koylar… Güney kıyısının tuzlu rüzgârını asla unutmayacağım.`,
        en: `Descending south from Kandy to Galle, the landscape transformed from mountains to ocean coastline. My first stop was the historic Galle Fort — this UNESCO-listed Dutch fort embraces the ocean with its 17th-century ramparts. I discovered boutique cafes, art galleries, and handicraft shops in the fort's narrow streets.

Moving to Hikkaduwa, an entirely different energy greeted me. Surfboards, reggae music, and sea turtles… I tried surfing for the first time and realized how much my yoga practice helped. Visiting the sea turtle hatchery, watching hatchlings released into the ocean filled me with hope.

Unawatuna beach became my favorite. Turquoise waters in a small cove, hammocks under palm shade. Mornings I practiced yoga on the beach, afternoons explored coral reefs with snorkeling. Evenings I ate fresh seafood at restaurants along the shore.

Galle and surroundings present Sri Lanka's multilayered beauty in a single region. Historic fort, surf beaches, sea turtles, and hidden coves… I will never forget the salty breeze of the southern coast.`
      },
      coverImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"
    },
    countryInfo: {
      visa: { tr: "ETA (elektronik seyahat izni) gerekli", en: "ETA required" },
      currency: "Sri Lankan Rupee (LKR)",
      language: "Sinhala, Tamil, English",
      bestTime: { tr: "Aralik - Mart (guney kiyisi kuru sezonu)", en: "December - March (south coast dry season)" },
      tip: { tr: "Galle Kalesi'nde gun batimi kacirilmaz. Hikkaduwa'da deniz kaplumbagasi merkezini ziyaret edin.", en: "Sunset at Galle Fort is unmissable. Visit the sea turtle hatchery in Hikkaduwa." },
    },
    mustVisit: [
      {
        name: "Galle Fort",
        description: { tr: "UNESCO 17. yüzyıl Hollanda kalesi, butik dükkânlar ve okyanus manzarası", en: "UNESCO 17th-century Dutch fort with boutique shops and ocean views" },
        googleMapsUrl: "https://maps.google.com/?q=Galle+Fort+Galle",
      },
      {
        name: "Unawatuna Beach",
        description: { tr: "Korunaklı koyda turkuaz sular, snorkeling ve sakin atmosfer", en: "Turquoise waters in a sheltered cove with snorkeling and calm atmosphere" },
        googleMapsUrl: "https://maps.google.com/?q=Unawatuna+Beach+Galle",
      },
      {
        name: "Hikkaduwa Beach",
        description: { tr: "Sörf, mercan resifleri ve canlı plaj atmosferi", en: "Surfing, coral reefs, and vibrant beach atmosphere" },
        googleMapsUrl: "https://maps.google.com/?q=Hikkaduwa+Beach",
      },
    ],
    whereToStay: [
      {
        name: "Fort Bazaar",
        description: { tr: "Galle Kalesi icinde tarihi binada butik otel", en: "Boutique hotel in a historic building inside Galle Fort" },
        googleMapsUrl: "https://maps.google.com/?q=Fort+Bazaar+Galle",
      },
      {
        name: "Hikkaduwa Beach Hostel",
        description: { tr: "Sorfcu kulturunun merkezi, butce dostu", en: "Hub of surf culture, budget-friendly" },
        googleMapsUrl: "https://maps.google.com/?q=Beach+Hostel+Hikkaduwa",
      },
    ],
  },
  {
    id: "nong-khiaw",
    city: "Nong Khiaw",
    country: { tr: "Laos", en: "Laos" },
    lat: 20.5697,
    lng: 102.6117,
    date: "2025-09",
    description: {
      tr: "Nam Ou nehri kıyısında saklı cennet, mağaralar, kayaking ve dağ yürüyüşleri.",
      en: "Hidden paradise on the banks of the Nam Ou River with caves, kayaking and mountain treks."
    },
    tags: ["nature", "trekking", "culture"],
    blog: {
      title: {
        tr: "Nong Khiaw: Nam Ou Nehri'nde Zamanın Durduğu Yer",
        en: "Nong Khiaw: Where Time Stands Still on the Nam Ou River"
      },
      excerpt: {
        tr: "Laos'un kuzeyinde, kireçtaşı dağları arasında saklı bir nehir köyünde kayboldum.",
        en: "I got lost in a hidden river village among limestone mountains in northern Laos."
      },
      content: {
        tr: `Nong Khiaw'a Luang Prabang'dan minibüsle ulaştım. Nam Ou nehri, kireçtaşı dağlarının arasından turkuaz bir şerit gibi akıyordu. Köprüden aşağı baktığımda, balıkçı kayıkları suyun üzerinde süzülüyordu. Güneydoğu Asya'nın en saf hallerinden biriydi.

Pha Tok Mağarası'na yürüyerek çıktım. Vietnam Savaşı sırasında yerel halkın sığınak olarak kullandığı bu devasa mağaranın girişinde durdum. İçerisi serin ve karanlıktı. Mağaradan çıkıp vadiye bakan seyir noktasına ulaştığımda, yeşilin içinde kaybolan nehir manzarası meditasyonun ta kendisiydi.

100 Şelale yürüyüşü, en zorlu ama en ödüllendirici deneyimdi. Rehberle birlikte nehir boyunca yürüyerek, kayaların arasından tırmanarak ve şelalelerin içinden geçerek ilerledik. Doğanın ham gücüyle yüz yüze gelmek, şehir hayatının tüm katmanlarını soyup atmak gibiydi.

Akşamları nehir kenarındaki bungalovumun verandasında, karşı kıyıdaki dağların siluetini izledim. Nong Khiaw bana seyahatin doğanın kucağında en saf haliyle yaşandığını gösterdi. Bazen kaybolmak, aslında kendini bulmaktır.`,
        en: `I reached Nong Khiaw by minibus from Luang Prabang. The Nam Ou River flowed like a turquoise ribbon between limestone mountains. Looking down from the bridge, fishing boats glided across the water. This was one of the purest corners of Southeast Asia.

I hiked up to Pha Tok Cave, an enormous cavern locals used as shelter during the Vietnam War. Inside it was cool and dark. When I emerged and reached the viewpoint overlooking the valley, the river view lost in greenery was meditation itself.

The 100 Waterfalls Trek was the most challenging but most rewarding experience. With a guide, we walked along the river, climbed between rocks, and passed through waterfalls. Coming face to face with the raw power of nature was like peeling away all the layers of city life.

In the evenings I sat on the veranda of my riverside bungalow, watching the silhouette of mountains on the opposite bank. Nong Khiaw showed me that travel is experienced in its purest form in the embrace of nature. Sometimes getting lost is actually finding yourself.`
      },
      coverImage: "https://images.unsplash.com/photo-1583417267826-aebc4d1542e1?w=800&q=80"
    },
    countryInfo: {
      visa: { tr: "Varisda vize (30 gun, 40 USD)", en: "Visa on arrival (30 days, 40 USD)" },
      currency: "Lao Kip (LAK)",
      language: "Lao",
      bestTime: { tr: "Ekim - Mart (kuru sezon)", en: "October - March (dry season)" },
      tip: { tr: "100 Selale yuruyusu icin rehber tutun. Nakit Kip bulundurun, ATM yok.", en: "Hire a guide for the 100 Waterfalls Trek. Carry cash Kip, there are no ATMs." },
    },
    mustVisit: [
      {
        name: "Pha Tok Cave",
        description: { tr: "Vietnam Savaşı sığınağı olarak kullanılmış devasa mağara", en: "Enormous cave used as shelter during the Vietnam War" },
        googleMapsUrl: "https://maps.google.com/?q=Pha+Tok+Cave+Nong+Khiaw",
      },
      {
        name: "100 Waterfalls Trek",
        description: { tr: "Şelaleler arasında macera dolu yürüyüş", en: "Adventurous trek among waterfalls" },
        googleMapsUrl: "https://maps.google.com/?q=100+Waterfalls+Nong+Khiaw",
      },
      {
        name: "Nam Ou River",
        description: { tr: "Kayaking ve tekne turları için muhteşem nehir", en: "Magnificent river for kayaking and boat tours" },
        googleMapsUrl: "https://maps.google.com/?q=Nam+Ou+River+Nong+Khiaw",
      },
    ],
    whereToStay: [
      {
        name: "Nong Khiaw Riverside",
        description: { tr: "Nehir kenarinda bungalovlar, verandadan dag manzarasi", en: "Riverside bungalows with mountain views from the veranda" },
        googleMapsUrl: "https://maps.google.com/?q=Nong+Khiaw+Riverside",
      },
      {
        name: "Mandala Ou Resort",
        description: { tr: "Nam Ou nehrine bakan ekolojik resort", en: "Eco-resort overlooking the Nam Ou River" },
        googleMapsUrl: "https://maps.google.com/?q=Mandala+Ou+Resort+Nong+Khiaw",
      },
    ],
  },
  {
    id: "phnom-penh",
    city: "Phnom Penh",
    country: { tr: "Kamboçya", en: "Cambodia" },
    lat: 11.5564,
    lng: 104.9282,
    date: "2024-01",
    description: {
      tr: "Kamboçya'nın başkenti, Kızıl Kmer tarihi, Kraliyet Sarayı ve nehir kenarı yaşamı.",
      en: "Cambodia's capital with Khmer Rouge history, Royal Palace and riverside living."
    },
    tags: ["history", "culture", "food"],
    blog: {
      title: {
        tr: "Phnom Penh: Karanlık Tarihten Yeniden Doğan Başkent",
        en: "Phnom Penh: A Capital Reborn from Dark History"
      },
      excerpt: {
        tr: "Kamboçya'nın acı dolu geçmişi ve umut dolu bugünü arasında yürüdüğüm bir başkent.",
        en: "A capital where I walked between Cambodia's painful past and hopeful present."
      },
      content: {
        tr: `Phnom Penh'e ilk adımımı attığımda, şehrin enerjisi beni sardı. Motosikletlerin korna sesleri, sokak yemeklerinin baharatlı kokuları ve Mekong Nehri'nin kıyısında uzanan geniş bulvar. Riverside bölgesinde gün batımında nehrin üzerindeki altın ışık beni büyüledi.

Tuol Sleng Müzesi'ni ve Ölüm Tarlaları'nı ziyaret etmek, hayatımın en ağır deneyimlerinden biriydi. Kızıl Kmer rejiminin iki milyona yakın insanı katlettiği bu yerler, insanlığın en karanlık yüzüyle yüzleşmek demek. Tuol Sleng'de duvarlardaki fotoğraflara bakarken gözlerim doldu. Bu ziyaret, minnettarlık ve bilinçli yaşam hakkında derin bir ders verdi.

Kraliyet Sarayı ve Gümüş Pagoda, şehrin diğer yüzünü gösterdi. Altın kuleler, süslü tapınaklar ve bakımlı bahçeler. Merkez Pazar'da Art Deco binasının altında yerel yaşamın nabzını tuttum — taze meyveler, baharatlar, ipek kumaşlar.

Phnom Penh'te geçirdiğim günler, acı ve güzelliğin nasıl bir arada var olabileceğini öğretti. Lok lak, Riverside'da akşam yürüyüşleri ve beklenmedik sohbetler... Bu şehir, geçmişin yasını tutarken geleceğe umutla bakan bir halkın gücünü yansıtıyor.`,
        en: `When I first set foot in Phnom Penh, the city's energy enveloped me. Motorcycle horns, spicy aromas of street food, and the wide boulevard along the Mekong River. The golden light over the river at sunset in the Riverside area enchanted me.

Visiting Tuol Sleng Museum and the Killing Fields was one of the heaviest experiences of my life. These places where the Khmer Rouge regime killed nearly two million people mean confronting humanity's darkest face. My eyes welled up looking at photographs on the walls at Tuol Sleng. This visit delivered a profound lesson about gratitude and conscious living.

The Royal Palace and Silver Pagoda revealed the city's other face. Golden towers, ornate temples, and manicured gardens. At Central Market, beneath the Art Deco building, I felt the pulse of local life — fresh fruits, spices, silk fabrics.

The days in Phnom Penh taught me how pain and beauty can coexist. Lok lak, evening walks along the Riverside, and unexpected conversations... This city reflects the strength of a people who mourn the past while looking to the future with hope.`
      },
      coverImage: "https://images.unsplash.com/photo-1565538420870-da08ff96a207?w=800&q=80"
    },
    countryInfo: {
      visa: { tr: "e-Vize veya varisda vize (30 gun, 30 USD)", en: "e-Visa or visa on arrival (30 days, 30 USD)" },
      currency: "Cambodian Riel (KHR) / US Dollar (USD)",
      language: "Khmer",
      bestTime: { tr: "Kasim - Subat (serin ve kuru sezon)", en: "November - February (cool and dry season)" },
      tip: { tr: "USD her yerde gecerli. Tuol Sleng ve Killing Fields'i ayni gun ziyaret edin, sesli rehber alin.", en: "USD accepted everywhere. Visit Tuol Sleng and Killing Fields same day, get the audio guide." },
    },
    mustVisit: [
      {
        name: "Royal Palace",
        description: { tr: "Kamboçya kraliyetinin görkemli sarayı ve Gümüş Pagoda", en: "The magnificent palace of Cambodian royalty and Silver Pagoda" },
        googleMapsUrl: "https://maps.google.com/?q=Royal+Palace+Phnom+Penh",
      },
      {
        name: "Tuol Sleng Genocide Museum",
        description: { tr: "Kızıl Kmer rejiminin S-21 hapishanesi", en: "The Khmer Rouge regime's S-21 prison" },
        googleMapsUrl: "https://maps.google.com/?q=Tuol+Sleng+Genocide+Museum+Phnom+Penh",
      },
      {
        name: "Killing Fields (Choeung Ek)",
        description: { tr: "Soykırım kurbanlarının anıldığı yer", en: "Memorial for genocide victims" },
        googleMapsUrl: "https://maps.google.com/?q=Killing+Fields+Choeung+Ek+Phnom+Penh",
      },
      {
        name: "Central Market (Phsar Thmei)",
        description: { tr: "Art Deco mimarisiyle ünlü merkez pazar", en: "Central market famous for Art Deco architecture" },
        googleMapsUrl: "https://maps.google.com/?q=Central+Market+Phnom+Penh",
      },
    ],
    whereToStay: [
      {
        name: "Mad Monkey Hostel",
        description: { tr: "Riverside bolgesinde enerjik hostel, cati bari", en: "Energetic hostel in Riverside area with rooftop bar" },
        googleMapsUrl: "https://maps.google.com/?q=Mad+Monkey+Hostel+Phnom+Penh",
      },
      {
        name: "Eighty8 Backpackers",
        description: { tr: "Butce dostu, temiz ve guler yuzlu ekip", en: "Budget-friendly, clean, and friendly staff" },
        googleMapsUrl: "https://maps.google.com/?q=Eighty8+Backpackers+Phnom+Penh",
      },
    ],
  },
];
