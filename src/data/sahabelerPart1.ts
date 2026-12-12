import type { SahabeEntry } from '../types/sahabe';
import {
  HADITHS_CABIR,
  HADITHS_EBU_EYYUB,
  HADITHS_EBU_ZERR,
} from './hadithsMajor';
import { TOMB_HISTORIES } from './tombHistories';

export const SAHABELER_PART_1: SahabeEntry[] = [
  {
    id: 'ebu-eyyub-el-ensari',
    name: 'Hz. Hâlid bin Zeyd Ebû Eyyûb el-Ensârî (r.a.)',
    shortName: 'Hz. Ebû Eyyûb el-Ensârî',
    titleOrKunye: 'Mihmandâr-ı Nebî • Eyüp Sultan',
    district: 'Eyüpsultan',
    status: 'kabir',
    statusLabel: 'Sahih Kabir',
    statusNote:
      'İslam tarihçilerinin ittifakıyla 668–669 (H. 49) yılındaki ilk Emevî İstanbul kuşatması sırasında surlar önünde vefat etmiş ve buraya defnedilmiştir. Kabri 1453 fethinin ardından Akşemseddin tarafından tespit edilmiştir.',
    birthYear: 'm. 576 civarı (Medine)',
    deathYear: 'H. 49 / M. 669 (İstanbul)',
    routeOrder: 1,
    shortSummary:
      'Hz. Peygamber’in Medine’ye hicretinde yedi ay boyunca evinde misafir ettiği Mihmandâr-ı Nebî; İstanbul kuşatmasında şehit düşen ve şehrin manevi merkezi kabul edilen büyük sahabi.',
    biography: [
      'Asıl adı Hâlid bin Zeyd bin Küleyb el-Ensârî’dir. Medine’nin Hazrec kabilesinin Neccâroğulları kolundandır ve anne tarafından Hz. Peygamber’in dedesi Abdülmuttalib’in ailesiyle akrabalığı vardır. Bedir, Uhud, Hendek başta olmak üzere Hz. Peygamber’in katıldığı bütün gazvelerde yer almıştır.',
      'Hz. Ali döneminde Nehrevan Savaşı’nda da ordu içinde bulunmuş, ömrünün son dönemlerinde yaşı sekseni aşmış olmasına rağmen "Genç-yaşlı demeden savaşa çıkın" ayetini (Tevbe 9/41) delil göstererek Yezîd bin Muâviye komutasındaki İstanbul seferine katılmıştır. Kuşatma sırasında hastalanarak surlar yakınında vefat etmiştir.',
    ],
    conversionToIslam: [
      'İkinci Akabe Biatı’nda (622) Medine’den Mekke’ye giden yetmiş kişilik heyet içinde yer alarak Hz. Peygamber’e bizzat biat etmiştir. Eşi Ümmü Eyyûb da Medine’de ilk iman eden hanımlardandır.',
    ],
    memoriesAndLegends: [
      'Hz. Peygamber Medine’ye hicret ettiğinde bütün Ensar onu misafir etmek için yarışmış, Peygamberimiz devesi Kasvâ’nın çöktüğü yerin yakınındaki Ebû Eyyûb’un evini seçmiştir. İki katlı evin üst katına çıkmak istemeyen Ebû Eyyûb ve eşi, Peygamberimiz’in üst katta kalması için ısrar etmiş; bir su testisi kırıldığında sular alt kata sızmasın diye kendi yorganlarıyla suyu kurulamışlardır.',
      'İstanbul kuşatmasında vefat etmeden önce "Beni düşman toprağının en ileri noktasına, atların ayaklarının ulaşabileceği en uç yere defnedin" vasiyetinde bulunmuştur. Fetihten sonra Akşemseddin’in keşfiyle kabri bulunmuş, Fatih Sultan Mehmed üzerine türbe, cami ve külliye inşa ettirmiştir.',
    ],
    hadithSection: {
      totalInSources: 'Klasik kaynaklarda yaklaşık 155 rivayet (hadisveritabani.info tarîk kaydı: 804)',
      hadithSearchTerm: 'Ebû Eyyûb',
      overview:
        'Ebû Eyyûb el-Ensârî, hadis rivayetinde son derece titiz davranması ve ömrünün önemli bir kısmını seferlerde geçirmesi sebebiyle Kütüb-i Sitte ve Müsned başta olmak üzere kaynaklarda yaklaşık 155 rivayet aktarmıştır. Rivayetleri ağırlıklı olarak ibadet, selamlaşma adabı, zikir, yemek adabı ve cihad faziletleri üzerinedir.',
      narrations: HADITHS_EBU_EYYUB,
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
      note: 'Medine’nin Neccâroğulları mahallesinde doğmuştur.',
    },
    tombLocation: {
      address: 'Merkez Mah., Cami Kebir Cd. No:1, Eyüp Sultan Külliyesi, Eyüpsultan / İstanbul',
      neighborhood: 'Merkez Mahallesi',
      mosqueOrComplex: 'Eyüp Sultan Camii ve Türbesi',
      lat: 41.047744,
      lng: 28.934235,
      visitingNote: 'Eyüp Sultan Camii iç avlusunda yer alır, her gün ziyarete açıktır.',
    },
    tombPhoto: {
      src: './images/eyup-sultan-turbesi.jpg',
      alt: 'Eyüp Sultan Türbesi’nin İznik çinili dış cephesi ve Hacet Penceresi, Eyüpsultan, İstanbul',
      caption: 'Eyüp Sultan Türbesi’nin avlu cephesi, İznik çinileri ve Hacet Penceresi',
      attribution: 'R Prazeres (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tomb_of_Ayyup_al-Ansari_DSCF7850.jpg',
    },
    tombHistory: TOMB_HISTORIES['ebu-eyyub-el-ensari'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Ebû Eyyûb el-Ensârî” maddesi (Mustafa Fayda)' },
      { title: 'Reşad Ekrem Koçu, İstanbul Ansiklopedisi', detail: '“Eyyubsultan Câmii Kebîri” maddesi, Cilt 10, s. 5446–5450 (IAM100438)', url: 'https://istanbulansiklopedisi.org/' },
      { title: 'Sahîh-i Buhârî & Sahîh-i Müslim', detail: 'Menâkıbu’l-Ensâr, Sıyâm ve Edeb bölümleri' },
      { title: 'İstanbul Sahabeleri', detail: 'Eyüp Bölgesi kaydı', url: 'https://istanbulsahabeleri.com/tr/category/eyup-bolgesi-122' },
      { title: 'Hadis Kitapları Arama Motoru', url: 'https://hadiskitaplari.com/hadis-arama-motoru' },
    ],
  },
  {
    id: 'hz-edhem',
    name: 'Hz. Edhem (Ethem Baba) (r.a.)',
    shortName: 'Hz. Edhem (Ethem Baba)',
    titleOrKunye: 'Nişanca Türbesi • Halk Rivayetinde Sakalık / 15. yy Ethem Baba',
    district: 'Eyüpsultan',
    status: 'rivayet',
    statusLabel: 'Tarihsel Not / Türbe',
    statusNote:
      'İstanbul Sahabeleri envanterinde ve türbe içi halk levhalarında Hz. Ebû Eyyûb el-Ensârî’nin sakası (H. 46 / M. 666) olarak anılsa da, Eyüpsultan Belediyesi kültür envanteri ve Osmanlı vakıf kayıtları burada medfun zâtın 15. yüzyılda yaşamış, Hacı Bayram-ı Velî müridlerinden Şeyh Oğlu Ethem Baba olduğunu belirtir.',
    deathYear: '15. yüzyıl (1460’lar) / Rivayette H. 46',
    routeOrder: 2,
    shortSummary:
      'Eyüpsultan Nişanca’da türbesi bulunan; halk rivayetinde Hz. Ebû Eyyûb’un sakası, tarihi kayıtlarda ise 15. yüzyıl mutasavvıfı Ethem Baba olarak bilinen zat.',
    biography: [
      'Eyüpsultan Nişanca Mahallesi Abdurrahman Şeref Bey Caddesi üzerinde (Arpacı Hayreddin Mescidi civarında) kendi adıyla anılan türbede medfundur.',
      'Türbe içerisindeki levhalarda H. 46 tarihli bir sahabe meşhedi ve Ebû Eyyûb el-Ensârî’nin sakası olarak kaydedilmekle birlikte, tarihi vesikalar kendisini Hacı Bayram-ı Velî’nin müridlerinden olup fethe katıldığı rivayet edilen 15. yüzyıl mutasavvıfı Şeyh Oğlu Ethem Baba olarak tanıtır.',
    ],
    conversionToIslam: [
      'Sahabe rivayetine göre Medineli Ensar’dan; tarihi kayıtlara göre ise Anadolu irfan geleneği içinde yetişmiş Osmanlı dönemi velîlerindendir.',
    ],
    memoriesAndLegends: [
      'Eyüpsultan ziyaretçilerinin tarih boyunca Ebû Eyyûb el-Ensârî’nin yakın hizmetkârı ve sakası hatırasıyla dua ettiği duraklardan biridir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda su ikramı ve hizmet faziletine dair sahih hadisler derlenmiştir.',
      overview:
        'Halk arasındaki sakalık (su dağıtma) menkıbesi sebebiyle su ikramı ve müminlere hizmet hakkındaki sahih hadisler türbe ziyaretlerinde hatırlanır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Su ikramının fazileti',
          text: 'Sa‘d bin Ubâde “Yâ Resûlallah, hangi sadaka daha faziletlidir?” diye sorunca Hz. Peygamber “Su (ikram etmek)” buyurdu.',
          source: 'Ebû Dâvûd, Zekât 41; Nesâî, Vesâyâ 9',
        },
        {
          relation: 'ilgili',
          topic: 'Müminlere hizmet ve yardım',
          text: 'Bir kimse din kardeşinin ihtiyacını gidermeye çalıştığı sürece Allah da onun yardımcısı olur.',
          source: 'Müslim, Zikir 38',
        },
        {
          relation: 'ilgili',
          topic: 'Kostantiniyye müjdesi',
          text: 'Kostantiniyye mutlaka fethedilecektir. Onu fetheden komutan ne güzel komutan, o ordu ne güzel ordudur.',
          source: 'Ahmed bin Hanbel, Müsned, IV, 335',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere / Anadolu',
      region: 'Hicaz / Türkiye',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Nişanca Mah., Abdurrahman Şeref Bey Cd., Eyüpsultan / İstanbul',
      neighborhood: 'Nişanca Mahallesi',
      mosqueOrComplex: 'Ethem Baba Türbesi',
      lat: 41.0448,
      lng: 28.9329,
      visitingNote: 'Eyüp Sultan Camii’ne yürüme mesafesinde, Arpacı Hayreddin Sokağı civarındadır.',
    },
    tombHistory: TOMB_HISTORIES['hz-edhem'],
    sources: [
      { title: 'Eyüpsultan Belediyesi Kültür Envanteri', detail: 'Ethem Baba Türbesi' },
      { title: 'İstanbul Sahabeleri', detail: 'Eyüp Bölgesi — Edhem Hz.', url: 'https://istanbulsahabeleri.com/tr/category/eyup-bolgesi-122' },
    ],
  },
  {
    id: 'muhammed-el-ensari-eyupsultan',
    name: 'Hz. Muhammed el-Ensârî (r.a.)',
    shortName: 'Hz. Muhammed el-Ensârî (Eyüpsultan)',
    titleOrKunye: 'Eyüpsultan – Defterdar Hattı Sahabe Türbesi',
    district: 'Eyüpsultan',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Osmanlı dönemi türbe kayıtlarında (Hadîkatü’l-Cevâmi ve vakıf defterleri) Eyüpsultan ile Ayvansaray sınır hattında, erken dönem İstanbul kuşatmalarına katıldığı rivayet edilen Ensârî sahabe olarak anılır. Klasik tabakat kitaplarında biyografisi sınırlıdır.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 4,
    shortSummary:
      'Eyüpsultan-Ayvansaray sınır hattında yer alan ve erken dönem İslam ordularıyla İstanbul kuşatmasına katıldığı rivayet edilen Ensar’dan mübarek zat.',
    biography: [
      'Medineli Ensar kabilesine mensup olduğu ve Hz. Hâlid bin Zeyd Ebû Eyyûb el-Ensârî ile birlikte İstanbul seferine katıldığı Osmanlı dönemi menâkıb ve türbe envanterlerinde nakledilir. İstanbul Sahabeleri kayıtlarında Hz. Câbir bin Abdullah’ın oğlu olarak da anılır.',
      'Eyüpsultan sınırına yakın bölgede adına ihya edilen türbe, yüzyıllar boyunca Haliç kıyı hattındaki sahabe ziyaret duraklarından biri olarak korunmuştur.',
    ],
    conversionToIslam: [
      'Ensar’a mensup olması sebebiyle Medine’de Hz. Peygamber’in hicreti döneminde veya hemen öncesinde İslam’la şereflendiği kabul edilir.',
    ],
    memoriesAndLegends: [
      'İstanbul’un fethinden sonra Fatih Sultan Mehmed ve II. Mahmud dönemlerinde sahabe kabirlerinin tespit ve ihyası sırasında türbesi onarılmış, çevresi hayırseverler tarafından hazire olarak düzenlenmiştir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Kütüb-i Sitte’de "Muhammed el-Ensârî" künyesiyle doğrudan müsned bir sahabe rivayeti ayırt edilememektedir; ancak İstanbul kuşatmasına katılan Ensar’ın ortak fazileti, Kostantiniyye müjdesi ve Ensar menkıbeleri bağlamında anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Kostantiniyye’nin fethi müjdesi',
          text: 'Kostantiniyye mutlaka fethedilecektir. Onu fetheden komutan ne güzel komutan, o ordu ne güzel ordudur.',
          source: 'Ahmed bin Hanbel, Müsned, IV, 335; Hâkim, Müstedrek, IV, 422',
        },
        {
          relation: 'ilgili',
          topic: 'Kayser’in şehrine ilk gazaya çıkan ordu',
          text: 'Ümmetimden Kayser’in şehrine (İstanbul’a) ilk gazaya çıkacak ordu bağışlanmıştır.',
          source: 'Buhârî, Cihâd 93',
        },
        {
          relation: 'ilgili',
          topic: 'Ensar sevgisinin iman alameti oluşu',
          text: 'İmanın alameti Ensar’ı sevmek, münafıklığın alameti ise Ensar’a buğzetmektir.',
          source: 'Buhârî, Îmân 10; Müslim, Îmân 128',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Defterdar / Eyüpsultan sınır hattı, Haliç kıyısı yakını, Eyüpsultan / İstanbul',
      neighborhood: 'Defterdar / Nişanca Civarı',
      lat: 41.0418,
      lng: 28.9385,
      visitingNote: 'Eyüpsultan ile Ayvansaray arasındaki yürüyüş aksı üzerinde yer alır.',
    },
    coordinateNote: 'Eyüpsultan–Ayvansaray sınır hattındaki yaklaşık konum işaretlenmiştir.',
    tombHistory: TOMB_HISTORIES['muhammed-el-ensari-eyupsultan'],
    sources: [
      { title: 'Hüseyin Ayvansarâyî', detail: 'Hadîkatü’l-Cevâmi (İstanbul Camileri ve Türbeleri)' },
      { title: 'Eyüpsultan Belediyesi Kültür Envanteri', detail: 'Eyüpsultan Sahabe Kabirleri' },
      { title: 'İstanbul Sahabeleri', detail: 'Eyüp Bölgesi — Muhammet El Ensari Hazretleri', url: 'https://istanbulsahabeleri.com/tr/category/eyup-bolgesi-122' },
    ],
  },
  {
    id: 'muhammedul-ensari-fatih',
    name: 'Hz. Muhammedü’l-Ensârî (r.a.)',
    shortName: 'Hz. Muhammedü’l-Ensârî (Fatih)',
    titleOrKunye: 'Ayvansaray Sahabe Türbesi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Fatih Ayvansaray Caddesi No:111 adresinde, tarihi Hatice Sultan Sıbyan Mektebi bitişiğinde yer alan türbesi Fatih Sultan Mehmed ve II. Mahmud dönemlerinde ihya edilmiştir. Klasik sahabe tabakatında kimliği hakkında kesinleşmiş müstakil kayıt azdır.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 5,
    shortSummary:
      'Ayvansaray Caddesi’nde Hatice Sultan Sıbyan Mektebi yanında yer alan; Bâbü’l-Ensârî ve Ensar Dede adlarıyla da bilinen sahabe türbesi.',
    biography: [
      'Medine’den İstanbul kuşatmasına katıldığı ve Haliç surları önünde şehit düştüğü rivayet edilen Ensar’dan bir zattır. Yerel kaynaklarda "Bâbü’l-Ensârî", "Ensar Dede" ve "Parmakkapı" isimleriyle, bazı rivayetlerde ise Hz. Câbir bin Abdullah ile Daye Süheyme’nin oğlu olarak zikredilir.',
      'Tarihi Ayvansaray Caddesi üzerinde, Hatice Sultan Sıbyan Mektebi ile yan yana bulunan türbe, Osmanlı boyunca hacca veya sefere çıkanların uğradığı önemli duraklardan biri olmuştur.',
    ],
    conversionToIslam: [
      'Medineli Ensar neslinden olduğu için İslam’ın Medine döneminde iman ettiği kabul edilir.',
    ],
    memoriesAndLegends: [
      'Rivayetlere göre Haliç surlarına yapılan ilk hücumlarda en ön saflarda yer almış ve şehadetinin ardından surların hemen dışındaki bu noktaya defnedilmiştir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Bu künyeyle klasik hadis kitaplarında müstakil bir rivayet zinciri tespit edilmemiş olmakla birlikte, İstanbul seferlerine katılan ilk mücahitlerin ve Ensar’ın fazileti hadis literatüründe geniş yer tutar.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Kayser’in şehrine ilk gaza müjdesi',
          text: 'Ümmetimden Kayser’in şehrine (İstanbul’a) ilk gazaya çıkacak ordu bağışlanmıştır.',
          source: 'Buhârî, Cihâd 93',
        },
        {
          relation: 'ilgili',
          topic: 'Ensar ve nesillerine nebevî mağfiret duası',
          text: 'Allah’ım! Ensar’a, Ensar’ın çocuklarına ve çocuklarının çocuklarına mağfiret eyle.',
          source: 'Buhârî, Menâkıbü’l-Ensâr 6; Müslim, Fezâilü’s-Sahâbe 178',
        },
        {
          relation: 'ilgili',
          topic: 'Allah yolunda yapılan sabah-akşam yürüyüşü',
          text: 'Allah yolunda bir sabah veya bir akşam yürüyüşü, dünya ve içindeki her şeyden daha hayırlıdır.',
          source: 'Buhârî, Cihâd 5; Müslim, İmâre 113',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Ayvansaray Cd. No:111, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      mosqueOrComplex: 'Hatice Sultan Sıbyan Mektebi Yanı',
      lat: 41.0389,
      lng: 28.9432,
      visitingNote: 'Ayvansaray Caddesi üzerinde, dışarıdan ve açık saatlerde içeriden ziyaret edilebilir.',
    },
    tombPhoto: {
      src: './images/muhammed-el-ensari-fatih.jpg',
      alt: 'Fatih Ayvansaray Caddesi üzerindeki Hz. Muhammedü’l-Ensârî Türbesi dış cephesi ve kitabesi',
      caption: 'Ayvansaray Caddesi No:111’deki Hz. Muhammedü’l-Ensârî Türbesi cephesi',
      attribution: 'Sadrettin (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Muhammed_El-Ensari_T%C3%BCrbesi.jpg',
    },
    tombHistory: TOMB_HISTORIES['muhammedul-ensari-fatih'],
    sources: [
      { title: 'Tarihi Yarımada Envanteri', detail: 'Muhammedü’l-Ensârî Türbesi (Ayvansaray Cd. No:111)', url: 'https://tarihiyarimada.net.tr/turbeler/' },
      { title: 'İstanbul Ansiklopedisi & İSAM', detail: '“İstanbul (Fetih ve Sahabe Kabirleri)” bahsi' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
    ],
  },
  {
    id: 'ebu-seybetil-hudri',
    name: 'Hz. Ebû Şeybetü’l-Hudrî (r.a.)',
    shortName: 'Hz. Ebû Şeybetü’l-Hudrî',
    titleOrKunye: 'Hz. Peygamber’in Sütkardeşi Rivayeti • Toklu Dede Haziresi',
    district: 'Fatih',
    status: 'kabir',
    statusLabel: 'Sahih Kabir / Türbe',
    statusNote:
      'İstanbul kuşatması sırasında yaşlı yaşına rağmen sefere katılıp sur içinde şehit düştüğü ve fetihten hemen sonra Fatih Sultan Mehmed tarafından kabrinin üzerine türbe yaptırıldığı kabul edilen başlıca sahabe kabirlerindendir.',
    deathYear: 'H. 49 / M. 669 civarı (İstanbul)',
    routeOrder: 6,
    shortSummary:
      'Eyüp Sultan’dan sonra İstanbul’da kabri tespit edilen en önemli sahabelerden; Ayvansaray’da Toklu Dede Haziresi içinde medfun.',
    biography: [
      'Medine’nin Hazrec kabilesine bağlı Benî Hudre kolundandır. Kaynaklarda Hz. Peygamber’in sütkardeşi olduğu ve yaşlılık döneminde dahi cihad azmini kaybetmeyerek İstanbul kuşatmasına katıldığı nakledilir.',
      'Kuşatma sırasında Ayvansaray surları civarında şehit düşmüş, fetihten sonra Fatih Sultan Mehmed tarafından kabri tespit edilerek üzeri türbe haline getirilmiştir. Türbedarlığını uzun süre Toklu İbrahim Dede yaptığı için çevresi "Toklu Dede Haziresi" olarak anılmıştır.',
    ],
    conversionToIslam: [
      'Medineli Benî Hudre mensubu olarak hicret yıllarında İslam’ı kabul etmiş ve Hz. Peygamber’in sohbetinde bulunmuştur.',
    ],
    memoriesAndLegends: [
      'Fatih Sultan Mehmed fetihten sonra sahabe kabirlerini arattığında, Ebû Eyyûb el-Ensârî ile birlikte Ebû Şeybetü’l-Hudrî’nin kabri de sur dibinde keşfedilmiştir. Osmanlı padişahları sefere çıkmadan önce bu türbeyi de ziyaret etmeyi âdet edinmişlerdir.',
    ],
    hadithSection: {
      totalInSources:
        'Rical kaynaklarında Ensar/Hudrî sahabi olarak kayıtlıdır (İbn Sa‘d, et-Tabakāt, V, 378); ancak hadis mecmualarında râvi kaydı (0 rivayet) bulunmamaktadır.',
      overview:
        'hadisveritabani.info rical kayıtları kendisini İbn Sa‘d’a dayanarak Ensar/Hudrî sahabisi olarak tescil etmekte ancak adına 0 rivayet göstermektedir; meşhur Kûfeli muhaddis İbn Ebî Şeybe (ö. 235) ile karıştırılmamalıdır. Aşağıda İstanbul şehitliği ve ileri yaşta cihad azmini konu alan sahih ilgili rivayetler yer almaktadır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Allah yolunda bir sabah veya akşam yürüyüşü',
          text: 'Allah yolunda bir sabah veya bir akşam yürüyüşü, dünya ve içindeki her şeyden daha hayırlıdır.',
          source: 'Buhârî, Cihâd 5; Müslim, İmâre 113',
        },
        {
          relation: 'ilgili',
          topic: 'Sınır boyunda nöbet tutmanın fazileti',
          text: 'Allah yolunda bir gün ve bir gece ribât (nöbet) tutmak, gündüzleri oruç tutup geceleri ibadetle geçirilen bir aydan daha hayırlıdır.',
          source: 'Müslim, İmâre 163',
        },
        {
          relation: 'ilgili',
          topic: 'Kayser’in şehrine ilk gazaya çıkan ordu',
          text: 'Ümmetimden Kayser’in şehrine ilk gazaya çıkacak ordu bağışlanmıştır.',
          source: 'Buhârî, Cihâd 93',
        },
        {
          relation: 'ilgili',
          topic: 'Şehitlerin cennetteki ikramı',
          text: 'Şehitlerin ruhları yeşil kuşların kursağında cennette diledikleri yerde gezer, arşın altındaki kandillere konarlar.',
          source: 'Müslim, İmâre 121; Ebû Dâvûd, Cihâd 25',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Toklu Dede Sk., Toklu Dede Haziresi, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      mosqueOrComplex: 'Toklu Dede Haziresi',
      lat: 41.0378,
      lng: 28.9419,
      visitingNote: 'Aynı hazire içinde Hz. Hamdullah el-Ensârî türbesiyle yan yanadır.',
    },
    tombPhoto: {
      src: './images/ebu-seybe-el-hudri.jpg',
      alt: 'Ayvansaray tarihi sur kemeri altındaki Hz. Ebû Şeybetü’l-Hudrî Türbesi girişi',
      caption: 'Ayvansaray’da tarihi sur kemeri içindeki Hz. Ebû Şeybetü’l-Hudrî Türbesi girişi',
      attribution: 'Sadrettin (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ebu_%C5%9Eeybe_El-Hudri_T%C3%BCrbesi_01.jpg',
    },
    tombHistory: TOMB_HISTORIES['ebu-seybetil-hudri'],
    sources: [
      { title: 'Reşad Ekrem Koçu, İstanbul Ansiklopedisi', detail: '“Ebû Şeybe el-Hudrî” maddesi (Ord. Prof. Dr. Süheyl Ünver), Cilt 9, s. 4858–4859 (IAM090520)', url: 'https://istanbulansiklopedisi.org/' },
      { title: 'Hadis Veritabanı (Rical)', detail: 'Ebû Şeybe el-Hudrî (İbn Sa‘d, et-Tabakātü’l-Kübrâ, V, 378)', url: 'https://www.hadisveritabani.info/rical' },
      { title: 'Dünden Bugüne İstanbul Ansiklopedisi', detail: '“Ebû Şeybe el-Hudrî Türbesi” maddesi' },
      { title: 'İstanbul Türbeler Müzesi Envanteri', detail: 'Ayvansaray Toklu Dede Haziresi kayıtları' },
    ],
  },
  {
    id: 'hamdullah-el-ensari',
    name: 'Hz. Hamdullah el-Ensârî (r.a.)',
    shortName: 'Hz. Hamdullah el-Ensârî',
    titleOrKunye: 'Hâmidullah / Hâmidü’l-Ensârî • Toklu Dede Haziresi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Ayvansaray’daki Toklu Dede Haziresi içinde, Ebû Şeybetü’l-Hudrî Türbesi’nin hemen arkasında yer alır. Osmanlı kayıtlarında ve İstanbul Sahabeleri envanterinde "Hâmidullah el-Ensârî" / "Hâmidü’l-Ensârî" adlarıyla da geçer.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 7,
    shortSummary:
      'Ebû Şeybetü’l-Hudrî Türbesi’nin hemen arkasında medfun olduğu kabul edilen Medineli Ensar sahabesi.',
    biography: [
      'Medineli Ensar’dan olup ilk İstanbul kuşatmalarına katıldığı ve Ayvansaray surları önünde Ebû Şeybetü’l-Hudrî ile aynı bölgede şehit düştüğü nakledilir.',
      'Türbesi, Toklu Dede Haziresi’nin iç bölümünde yer almakta olup II. Mahmud döneminde kapsamlı biçimde onarılmış ve kitabesi yenilenmiştir.',
    ],
    conversionToIslam: [
      'Ensar kabilesine mensubiyeti sebebiyle Medine’de İslam’a girmiştir.',
    ],
    memoriesAndLegends: [
      'Halk arasında Ebû Şeybetü’l-Hudrî’nin yakın silah ve dava arkadaşı olarak anılır; iki türbenin aynı hazirede yan yana bulunması da bu yoldaşlığın nişanesi kabul edilir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Doğrudan kendi adıyla Kütüb-i Sitte’de müstakil bir rivayet yer almamakla birlikte, Ensar’ın fazileti ve dava arkadaşlığı hakkındaki nebevî övgüler kaynaklarda sıkça zikredilir.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Ensar sevgisi ve iman bağı',
          text: 'İmanın alameti Ensar’ı sevmek, münafıklığın alameti ise Ensar’a buğzetmektir.',
          source: 'Buhârî, Îmân 10; Müslim, Îmân 128',
        },
        {
          relation: 'ilgili',
          topic: 'Ensar’ın Medine ve İslam’daki yeri',
          text: 'Eğer hicret olmasaydı ben de mutlaka Ensar’dan biri olurdum. İnsanlar bir vadiye, Ensar başka bir vadiye gitse ben Ensar’ın vadisini seçerdim.',
          source: 'Buhârî, Menâkıbü’l-Ensâr 2; Müslim, Zekât 139',
        },
        {
          relation: 'ilgili',
          topic: 'Allah yolunda ayakları tozlanan kimse',
          text: 'Kimin ayakları Allah yolunda tozlanırsa, Allah o ayaklara cehennem ateşini haram kılar.',
          source: 'Buhârî, Cihâd 16; Tirmizî, Fezâilü’l-Cihâd 7',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Toklu Dede Sk. (Ebû Şeybe Türbesi arkası), Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      mosqueOrComplex: 'Toklu Dede Haziresi',
      lat: 41.0377,
      lng: 28.9417,
    },
    tombPhoto: {
      src: './images/toklu-dede-haziresi.jpg',
      alt: 'Ayvansaray sur dibindeki Toklu Dede Haziresi ve tarihi mezar taşları',
      caption: 'Hz. Hamdullah el-Ensârî Türbesi’nin de bulunduğu Ayvansaray Toklu Dede Haziresi',
      attribution: 'Sadrettin (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Toklu_Dede_Haziresi_02.jpg',
    },
    tombHistory: TOMB_HISTORIES['hamdullah-el-ensari'],
    sources: [
      { title: 'Hüseyin Ayvansarâyî', detail: 'Hadîkatü’l-Cevâmi' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Hamidullah El-Ensari Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
    ],
  },
  {
    id: 'ebu-ahmed-el-ensari',
    name: 'Hz. Ebû Ahmed el-Ensârî (Ahmed el-Ensârî) (r.a.)',
    shortName: 'Hz. Ebû Ahmed el-Ensârî',
    titleOrKunye: 'Kafesçi Yumni Sokağı • Toklu Dede Haziresi Civarı',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'İstanbul Sahabeleri ve Türbeler.org kayıtlarında Fatih Ayvansaray’da (Kafesçi Yumni Sokak No:1, Toklu Dede Haziresi civarı) müstakil türbesi bulunan Ensar sahabesi olarak anılır. Bazı kaynaklarda aynı haziredeki Hamdullah el-Ensârî ile isim yakınlığına da dikkat çekilir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 8,
    shortSummary:
      'Ayvansaray Kafesçi Yumni Sokak’ta kesme küfeki söveli taş türbesi bulunan, Fatih ve II. Mahmud dönemlerinde ihya edilmiş Ensar sahabesi.',
    biography: [
      'Medineli Ensar’dan olup Hz. Ebû Eyyûb el-Ensârî ile birlikte İstanbul’un ilk İslam kuşatmasına katıldığı ve Ayvansaray surları içinde şehit düştüğü rivayet edilir.',
      'Ayvansaray Mahallesi Kafesçi Yumni Sokak No:1’deki türbesi, fetihten sonra Fatih Sultan Mehmed döneminde tespit edilerek imar edilmiş, 19. yüzyılda II. Mahmud tarafından yenilenmiştir.',
    ],
    conversionToIslam: [
      'Medineli Ensar kabilesine mensubiyeti sebebiyle İslam’ın Medine döneminde iman ettiği kabul edilir.',
    ],
    memoriesAndLegends: [
      'Toklu İbrahim Dede Haziresi etrafındaki gaza arkadaşlarıyla birlikte sur içi sahabe ziyaret güzergâhının en köklü duraklarından biridir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda Ensar ve cihad hakkındaki sahih hadisler derlenmiştir.',
      overview:
        'Kütüb-i Sitte’de bu künyeyle müstakil bir rivayet bulunmamakla birlikte, Ensar’ın fazileti ve Kostantiniyye seferini müjdeleyen hadisler bağlamında anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Ensar sevgisinin iman alameti oluşu',
          text: 'Ensar’ı ancak mümin olan sever, onlara ancak münafık olan buğzeder.',
          source: 'Buhârî, Menâkıbü’l-Ensâr 4; Müslim, Îmân 128',
        },
        {
          relation: 'ilgili',
          topic: 'Kayser’in şehrine ilk gazaya çıkan ordu',
          text: 'Ümmetimden Kayser’in şehrine ilk gazaya çıkacak ordu bağışlanmıştır.',
          source: 'Buhârî, Cihâd 93',
        },
        {
          relation: 'ilgili',
          topic: 'Allah yolunda bir sabah veya akşam yürüyüşü',
          text: 'Allah yolunda bir sabah veya bir akşam yürüyüşü, dünya ve içindeki her şeyden daha hayırlıdır.',
          source: 'Buhârî, Cihâd 5; Müslim, İmâre 113',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Kafesçi Yumni Sk. No:1, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      mosqueOrComplex: 'Ahmed el-Ensârî Türbesi (Toklu Dede Civarı)',
      lat: 41.0376,
      lng: 28.9415,
    },
    tombHistory: TOMB_HISTORIES['ebu-ahmed-el-ensari'],
    sources: [
      { title: 'Reşad Ekrem Koçu, İstanbul Ansiklopedisi', detail: '“Ebû Şeybe el-Hudrî” maddesi içinde Ahmedü’l-Ensârî kaydı (Süheyl Ünver), Cilt 9, s. 4859 (IAM090520)', url: 'https://istanbulansiklopedisi.org/' },
      { title: 'Türbeler.org', detail: 'Ahmed el-Ensârî Türbesi (Kafesçi Yumni Sk.)', url: 'https://www.turbeler.org/sahabe-i-kiramlar' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Ebu Ahmed El-Ensari Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
    ],
  },
  {
    id: 'hz-sube',
    name: 'Hz. Şu‘be (Şâbe) (r.a.)',
    shortName: 'Hz. Şu‘be (Şâbe)',
    titleOrKunye: 'Ayvansaray Sur Boyu / Şişhane Caddesi Hattı',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'İstanbul Sahabeleri ve Fatih ilçesi listelerinde "Şu‘be (Şâbe) Hz." olarak geçer; Şişhane Caddesi / Ayvansaray sur boyu hattında anılır. Bazı araştırmacılar bu ismin Osmanlıca yazımda "Şeybe" (Ebû Şeybetü’l-Hudrî) adının halk telaffuzundan kaynaklandığını belirtir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 9,
    shortSummary:
      'Fatih Ayvansaray sahabe envanterlerinde yer alan; kimliği bazı kaynaklarda Ebû Şeybe el-Hudrî ile de ilişkilendirilen mübarek zat.',
    biography: [
      'İstanbul sahabeleri listelerinde Fatih sınırları içinde medfun olduğu kaydedilen zatlardandır. Türbe ve halk rivayetlerinde adı Hz. Şu‘be olarak geçmektedir.',
      'Tarih araştırmalarında, sahabe tabakatında "Şu‘be" adıyla meşhur olan zâtın yanı sıra Osmanlıca yazımda "Şeybe" ile "Şu‘be" kelimelerinin benzerliği nedeniyle zaman zaman Ebû Şeybe el-Hudrî ile karıştırıldığına da dikkat çekilir.',
    ],
    conversionToIslam: [
      'İstanbul seferine katılan ilk İslam ordusu mensupları arasında anıldığı için sahabe veya erken dönem tâbiîn neslinden kabul edilir.',
    ],
    memoriesAndLegends: [
      'Ayvansaray sur içi mahalle halkı tarafından asırlardır hürmetle anılan ve Fatih’teki sahabe ziyaret listelerinde mutlaka yer verilen isimlerden biridir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Hadis tarihinde "Şu‘be" denildiğinde ilk akla gelen büyük muhaddis Şu‘be bin Haccâc (ö. 160/776) olsa da, İstanbul’daki bu makam erken dönem gazilerine atfedilir.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Şehitlerin ruhlarının cennetteki yeri',
          text: 'Şehitlerin ruhları yeşil kuşların kursağında cennette diledikleri yerde gezerler.',
          source: 'Müslim, İmâre 121; Ebû Dâvûd, Cihâd 25',
        },
        {
          relation: 'ilgili',
          topic: 'İstanbul fethi yolunda yapılan gaza',
          text: 'Ümmetimden Kayser’in şehrine ilk gazaya çıkacak ordu bağışlanmıştır.',
          source: 'Buhârî, Cihâd 93',
        },
        {
          relation: 'ilgili',
          topic: 'Doğru söz ve emanete riayet',
          text: 'Müslüman, elinden ve dilinden diğer Müslümanların güvende olduğu kimsedir.',
          source: 'Buhârî, Îmân 4; Müslim, Îmân 64',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      lat: 41.0381,
      lng: 28.9422,
    },
    tombPhoto: {
      src: './images/hz-sube-turbesi.jpg',
      alt: 'Ayvansaray’daki Hz. Şu‘be (Şâbe) Türbesi mermer şahidesi ve kabri',
      caption: 'Ayvansaray’da “Hazret-i Şu‘be (r.a.)” yazılı şahideyi taşıyan Hz. Şu‘be Türbesi',
      attribution: 'Ahmet Yurtbakan (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hz._%C5%9Eube_T%C3%BCrbesi.jpg',
    },
    coordinateNote: 'Yerel listelerdeki Ayvansaray sahabe hattı koordinatı esas alınmıştır.',
    tombHistory: TOMB_HISTORIES['hz-sube'],
    sources: [
      { title: 'Fatih Kaymakamlığı Kültür Envanteri', detail: 'Fatih Sahabe Türbeleri Listesi' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Şu‘be (Şâbe) Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
      { title: 'Tarihi Yarımada Envanteri', detail: 'Ayvansaray sur içi türbeleri', url: 'https://tarihiyarimada.net.tr/turbeler/' },
    ],
  },
  {
    id: 'ebu-zerr-el-gifari',
    name: 'Hz. Ebû Zerr el-Gıfârî (r.a.)',
    shortName: 'Hz. Ebû Zerr el-Gıfârî',
    titleOrKunye: 'Cündüb bin Cünâde • Zühd ve Doğruluk Önderi',
    district: 'Fatih',
    status: 'makam',
    statusLabel: 'Makam / Hatıra',
    statusNote:
      'Tarih kaynaklarının ittifakıyla Ebû Zerr el-Gıfârî (r.a.) H. 32 (M. 652) yılında Medine yakınlarındaki Rebeze’de vefat etmiştir. Ayvansaray’daki Çınarlıçeşme Mescidi yanındaki türbe 1716’da Sadrazam Şehid Ali Paşa tarafından ihya edilmiş, 1812’de Nakşıdil Valide Sultan tarafından yenilenmiş bir makamdır.',
    birthYear: 'Mekke / Gıfâr bölgesi',
    deathYear: 'H. 32 / M. 652 (Rebeze)',
    routeOrder: 10,
    shortSummary:
      'İslam’ın dördüncü veya beşinci Müslümanı, zühd ve doğruluğun sembolü büyük sahabi. Ayvansaray Çınarlıçeşme Mescidi yanında adına ihya edilmiş makamı bulunur.',
    biography: [
      'Asıl adı Cündüb bin Cünâde el-Gıfârî’dir. Gıfâr kabilesindendir. İslam’ın ilk yıllarından itibaren Mekke’de Kâbe’nin avlusunda imanını açıktan haykırmış, müşriklerin şiddetine rağmen geri adım atmamıştır.',
      'Hz. Peygamber’in vefatından sonra Şam’da ve Medine’de bulunmuş, dünyevileşmeye ve servet biriktirmeye karşı sert tavrıyla tanınmıştır. Ömrünün son yıllarını Hz. Osman’ın izniyle Rebeze köyünde inzivada geçirmiş ve H. 32’de orada vefat etmiştir.',
    ],
    conversionToIslam: [
      'Mekke’de yeni bir peygamber çıktığını duyunca kardeşi Üneys’i haber almak için göndermiş, ardından bizzat Mekke’ye gelerek Hz. Ali’nin rehberliğinde Peygamberimiz’in huzuruna çıkmış ve İslam’ı kabul etmiştir. Hemen ardından Mescid-i Harâm’a gidip yüksek sesle kelime-i şehadet getirmiştir.',
    ],
    memoriesAndLegends: [
      'Tebük Seferi sırasında devesi zayıf düşüp geri kalınca yükünü sırtına alıp yaya olarak orduya yetişmiş, Hz. Peygamber onu uzaktan görünce "Allah Ebû Zerr’e rahmet etsin; yalnız yürür, yalnız ölür ve yalnız haşrolunur" buyurmuştur. Gerçekten de Rebeze’de vefat ettiğinde yanında sadece eşi ve çocuğu vardı; o sırada yoldan geçen Abdullah bin Mes‘ûd’un kafilesi cenazesini defnetmiştir.',
      'İstanbul Ayvansaray’daki makamı, 1716’da Sadrazam Şehid Ali Paşa’nın gördüğü rüya üzerine yanındaki Çınarlıçeşme Mescidi ile birlikte ihya edilmiş, ardından 1812 yılında II. Mahmud’un annesi Nakşıdil Valide Sultan tarafından açık türbe biçiminde tamir ve tecdid ettirilmiştir.',
    ],
    hadithSection: {
      totalInSources: 'Klasik kaynaklarda 281 rivayet (hadisveritabani.info tarîk kaydı: 703)',
      hadithSearchTerm: 'Ebû Zerr',
      overview:
        'Ebû Zerr el-Gıfârî’den Kütüb-i Sitte ve Müsned’de 281 hadis rivayet edilmiştir. Özellikle kudsî hadisler, zühd, merhamet, komşuluk hukuku, işçilerin hakkı ve güzel ahlak konusundaki rivayetleri meşhurdur.',
      narrations: HADITHS_EBU_ZERR,
    },
    birthplace: {
      name: 'Gıfâr Bölgesi (Mekke – Medine arası)',
      region: 'Hicaz / Suudi Arabistan',
      lat: 22.8,
      lng: 39.2,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Çınarlıçeşme Mescidi yanı, Karabaş / Sur dibi mevkii, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      mosqueOrComplex: 'Ebû Zerr el-Gıfârî Makamı (Çınarlıçeşme Mescidi Yanı)',
      lat: 41.0372,
      lng: 28.9428,
      visitingNote: '1716’da Sadrazam Şehid Ali Paşa tarafından ihya edilip 1812’de Nakşıdil Valide Sultan tarafından yenilenen açık makam türbesidir.',
    },
    tombHistory: TOMB_HISTORIES['ebu-zerr-el-gifari'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Ebû Zer el-Gıfârî” maddesi (Ahmet Önkal)' },
      { title: 'Reşad Ekrem Koçu, İstanbul Ansiklopedisi', detail: '“Ebûzer el-Gaffârî” maddesi, Cilt 9, s. 4860–4861 (IAM090522)', url: 'https://istanbulansiklopedisi.org/' },
      { title: 'İstanbul Tarihi (İSAM)', detail: 'İstanbul’daki Sahabe Makamları' },
      { title: 'Hadis Kitapları Arama Motoru', url: 'https://hadiskitaplari.com/hadis-arama-motoru' },
    ],
  },
  {
    id: 'cabir-bin-abdullah',
    name: 'Hz. Câbir bin Abdullah el-Ensârî (r.a.)',
    shortName: 'Hz. Câbir bin Abdullah',
    titleOrKunye: 'Müksirûndan Büyük Muhaddis • Cabir Camii Makamı',
    district: 'Fatih',
    status: 'makam',
    statusLabel: 'Makam / Hatıra',
    statusNote:
      'Hz. Câbir bin Abdullah el-Ensârî (r.a.) tarihsel olarak H. 78 (M. 697) yılında Medine’de 94 yaşında vefat etmiştir. Ayvansaray’daki Atik Mustafa Paşa Camii (halk arasında Cabir Camii) içindeki türbe onun anısına kurulmuş bir makamdır.',
    birthYear: 'Hicretten 16 yıl önce (Medine)',
    deathYear: 'H. 78 / M. 697 (Medine)',
    routeOrder: 11,
    shortSummary:
      'En çok hadis rivayet eden yedi sahabeden (Müksirûn) biri. Ayvansaray’daki Atik Mustafa Paşa (Cabir) Camii içinde makamı bulunmaktadır.',
    biography: [
      'Medineli Hazrec kabilesindendir. Babası Abdullah bin Amr da sahabi olup Uhud Savaşı’nda şehit düşmüştür. Yedi veya dokuz kız kardeşine bakmak zorunda kaldığı için Bedir ve Uhud’a babasının isteğiyle katılamamış, sonraki bütün gazvelerde yer almıştır.',
      'Medine’de Mescid-i Nebevî’de kurduğu ilim halkasıyla ünlüdür. Ömrünün sonlarında gözlerini kaybetmiş, Medine’de vefat eden son sahabelerden biri olmuştur.',
    ],
    conversionToIslam: [
      'Babası Abdullah bin Amr ile birlikte İkinci Akabe Biatı’na katılan en genç sahabelerden biri olarak iman etmiştir.',
    ],
    memoriesAndLegends: [
      'Hendek Savaşı’nda Hz. Peygamber’in aç kaldığını görünce evindeki bir miktar arpa ve bir oğlağı pişirip Peygamberimiz’i birkaç kişiyle davet etmiş; ancak Peygamberimiz bütün orduyu çağırmış ve herkes doyduğu halde tencere ve hamur hiç eksilmemiştir.',
      'Ayvansaray Çember Sokak’taki Atik Mustafa Paşa Camii (Cabir Camii) minberinin sağ tarafında bulunan makam türbesi, İstanbul’un en köklü ziyaret noktalarındandır.',
    ],
    hadithSection: {
      totalInSources: 'Klasik kaynaklarda 1.540 rivayet (Müksirûn; hadisveritabani.info tarîk kaydı: 4.820)',
      hadithSearchTerm: 'Câbir bin Abdullah',
      overview:
        '1.540 hadis rivayetiyle en çok hadis aktaran yedi sahabeden (Müksirûn) biridir. Özellikle Veda Haccı menâsiki, istihare, ticaret ahlakı, Hendek mucizesi ve Uhud sonrası babasının şehadeti hakkındaki rivayetleri İslam ilim geleneğinin temel metinlerindendir.',
      narrations: HADITHS_CABIR,
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Çember Sk. No:4, Atik Mustafa Paşa (Cabir) Camii içi, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      mosqueOrComplex: 'Atik Mustafa Paşa Camii (Cabir Camii)',
      lat: 41.0384,
      lng: 28.9441,
      visitingNote: 'Caminin içinde, minberin sağ tarafında yer alır.',
    },
    tombPhoto: {
      src: './images/cabir-camii-turbe.jpg',
      alt: 'Ayvansaray Atik Mustafa Paşa (Cabir) Camii içindeki Hz. Câbir bin Abdullah makam sandukası',
      caption: 'Atik Mustafa Paşa (Cabir) Camii içinde Hz. Câbir bin Abdullah adına ihya edilen makam sandukası',
      attribution: 'Sadrettin (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Atik_Mustafa_Pa%C5%9Fa_Camii_06.jpg',
    },
    tombHistory: TOMB_HISTORIES['cabir-bin-abdullah'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Câbir b. Abdullah” maddesi (M. Yaşar Kandemir)' },
      { title: 'Tarihi Yarımada Envanteri', detail: 'Atik Mustafa Paşa / Cabir Camii kayıtları' },
      { title: 'Hadis Kitapları Arama Motoru', url: 'https://hadiskitaplari.com/hadis-arama-motoru' },
    ],
  },
  {
    id: 'cafer-bin-abdullah',
    name: 'Hz. Cafer bin Abdullah el-Ensârî (r.a.)',
    shortName: 'Hz. Cafer bin Abdullah',
    titleOrKunye: 'Hz. Hâlid’in Sakası • Hoca Kasım Günani Camii',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Ayvansaray’daki Hoca Kasım Günani Camii avlusunda kabri bulunduğu kabul edilir. Yerel kaynaklarda Hz. Ebû Eyyûb el-Ensârî’nin sakası (su dağıtıcısı) olduğu rivayet edilir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 12,
    shortSummary:
      'İstanbul kuşatmasında Hz. Ebû Eyyûb el-Ensârî’nin sakası olduğu rivayet edilen, Ayvansaray Hoca Kasım Günani Camii avlusunda medfun sahabe.',
    biography: [
      'Medineli Ensar’dan olup İstanbul seferine katılan askerlere su temin etme görevini (sakalık) üstlendiği rivayet edilir. Kuşatma sırasında surlar civarında şehit düştüğü kabul edilir.',
      'Kabri, Ayvansaray’daki tarihi Hoca Kasım Günani Camii’nin avlu/ön kısmında yer almaktadır.',
    ],
    conversionToIslam: [
      'Medine’de Ensar ailesi içinde İslam’la şereflendiği nakledilir.',
    ],
    memoriesAndLegends: [
      'Savaş meydanında yaralı ve susuz mücahitlere su taşırken şehit düştüğü için halk arasında su ikramı ve cömertlikle anılır.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Bu isimle müstakil bir hadis müsnedi bulunmamakla birlikte, su ikramı (sikâye), müminlere hizmet ve Ensar’ın faziletini bildiren sahih hadisler ziyaretlerde sıkça hatırlanır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Su ikramının fazileti',
          text: 'Sa‘d bin Ubâde “Yâ Resûlallah, annem vefat etti; hangi sadaka daha faziletlidir?” diye sorunca Hz. Peygamber “Su (ikram etmek)” buyurdu.',
          source: 'Ebû Dâvûd, Zekât 41; Nesâî, Vesâyâ 9',
        },
        {
          relation: 'ilgili',
          topic: 'Susuzlara su vermenin büyük mükâfatı',
          text: 'Her canlıya (susuzluğunu gidererek) yapılan iyilikte bir sevap vardır.',
          source: 'Buhârî, Müsâkât 9; Müslim, Selâm 153',
        },
        {
          relation: 'ilgili',
          topic: 'Mümin kardeşinin ihtiyacını gidermek',
          text: 'Kim bir müslümanın dünya sıkıntılarından birini giderirse, Allah da onun kıyamet günü sıkıntılarından birini giderir.',
          source: 'Müslim, Zikir 38',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Hoca Kasım Günani Camii avlusu, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      mosqueOrComplex: 'Hoca Kasım Günani Camii',
      lat: 41.0379,
      lng: 28.9446,
    },
    tombHistory: TOMB_HISTORIES['cafer-bin-abdullah'],
    sources: [
      { title: 'Tarihi Yarımada Envanteri', detail: 'Hoca Kasım Günani Camii ve Cafer b. Abdullah Kabri', url: 'https://tarihiyarimada.net.tr/turbeler/' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Cafer Bin Abdullah Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
    ],
  },
  {
    id: 'abdullah-el-hudri',
    name: 'Hz. Abdullah el-Hudrî (r.a.)',
    shortName: 'Hz. Abdullah el-Hudrî',
    titleOrKunye: 'Kandilli Türbe Sokağı Sahabesi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Ayvansaray Mahallesi Kandilli Türbe Sokağı’nda türbesi bulunan, Benî Hudre kabilesine mensup olduğu rivayet edilen İstanbul sahabelerindendir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 13,
    shortSummary:
      'Ayvansaray Kandilli Türbe Sokağı’nda türbesi bulunan, Medine’nin Benî Hudre koluna mensup sahabe.',
    biography: [
      'Medine’nin Hazrec kabilesine bağlı Benî Hudre kolundan olup ilk İstanbul kuşatmalarına katıldığı ve Ayvansaray bölgesinde şehit düştüğü rivayet edilir.',
      'Bulunduğu sokağa da adını veren türbesi (Kandilli Türbe Sokağı), Osmanlı döneminden bu yana Ayvansaray’ın önemli ziyaret noktalarından biridir.',
    ],
    conversionToIslam: [
      'Medine’deki Benî Hudre kabilesi içinde İslam’ın ilk yıllarında iman ettiği kabul edilir.',
    ],
    memoriesAndLegends: [
      'Türbesinde eskiden beri kandil yakıldığı için bulunduğu sokağın "Kandilli Türbe Sokağı" adını aldığı rivayet olunur.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Benî Hudre ve Ensar sahabelerinin ortak faziletleri ile sınır boyu nöbeti (ribât) hakkındaki sahih hadisler çerçevesinde anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Ribât (sınır nöbeti) tutmanın üstünlüğü',
          text: 'Allah yolunda nöbet tutulan bir gün ve bir gece, gündüzleri oruç tutup geceleri ibadetle geçirilen bir aydan daha hayırlıdır.',
          source: 'Müslim, İmâre 163',
        },
        {
          relation: 'ilgili',
          topic: 'Medine ve Ensar yurduna nebevî bereket duası',
          text: 'Allah’ım! Medine’yi bize Mekke’yi sevdirdiğin gibi, hatta daha fazla sevdir; onu sıhhatli kıl ve ölçülerine bereket ver.',
          source: 'Buhârî, Fezâilü’l-Medîne 12; Müslim, Hac 480',
        },
        {
          relation: 'ilgili',
          topic: 'Kayser’in şehrine ilk gazaya çıkan ordu',
          text: 'Ümmetimden Kayser’in şehrine ilk gazaya çıkacak ordu bağışlanmıştır.',
          source: 'Buhârî, Cihâd 93',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Kandilli Türbe Sk., Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      lat: 41.0369,
      lng: 28.9434,
    },
    tombHistory: TOMB_HISTORIES['abdullah-el-hudri'],
    sources: [
      { title: 'Fatih Kültür Envanteri', detail: 'Ayvansaray Kandilli Türbe Sokağı kayıtları' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Abdullah El Hudri Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
      { title: 'Türbeler.org', detail: 'Sahabe-i Kiram Türbeleri', url: 'https://www.turbeler.org/sahabe-i-kiramlar' },
    ],
  },
  {
    id: 'abdullah-el-ensari',
    name: 'Hz. Abdullah el-Ensârî (r.a.)',
    shortName: 'Hz. Abdullah el-Ensârî',
    titleOrKunye: 'Ayvansaray Sahabeler Haziresi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Fatih Ayvansaray’daki "Sahabeler Haziresi" hattında (Sultan Çeşmesi / Kürkçü Çeşmesi Sokak civarı) kabri/makamı bulunan Ensar sahabelerindendir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 14,
    shortSummary:
      'Ayvansaray’daki Sahabeler Haziresi hattında kabri/makamı bulunan Medineli Ensar sahabesi.',
    biography: [
      'Medineli Ensar’a mensup olup Emevîler dönemindeki İstanbul kuşatmalarına katıldığı ve sur içinde şehit düştüğü rivayet edilir.',
      'Ayvansaray’da diğer sahabe kabirleriyle aynı manevi hat üzerinde yer almaktadır.',
    ],
    conversionToIslam: [
      'Medine’de Ensar arasında İslam’ı kabul eden mücahitlerdendir.',
    ],
    memoriesAndLegends: [
      'Bölgedeki çok sayıda Ensarî sahabe kabriyle birlikte "Ayvansaray Sahabeler Haziresi" geleneğinin bir parçasıdır.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Ensar’ın fazileti, muhacirlere kardeşlikleri ve şehitlik mertebesine dair sahih hadislerle birlikte yâd edilir.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Ensar ve zürriyetine nebevî dua',
          text: 'Allah’ım! Ensar’a, Ensar’ın çocuklarına ve çocuklarının çocuklarına mağfiret eyle.',
          source: 'Müslim, Fezâilü’s-Sahâbe 178',
        },
        {
          relation: 'ilgili',
          topic: 'Ensar’ı sevmenin ölçüsü',
          text: 'Ensar’ı ancak mümin olan sever, onlara ancak münafık olan buğzeder.',
          source: 'Buhârî, Menâkıbü’l-Ensâr 4; Müslim, Îmân 128',
        },
        {
          relation: 'ilgili',
          topic: 'Allah yolunda şehit olanın mertebesi',
          text: 'Kim Allah yolunda öldürülür veya vefat ederse, onun için cennet vardır.',
          source: 'Müslim, İmâre 137',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Sultan Çeşmesi Sk. civarı, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      lat: 41.0375,
      lng: 28.9438,
    },
    tombHistory: TOMB_HISTORIES['abdullah-el-ensari'],
    sources: [
      { title: 'İstanbul Tarihi (İSAM)', detail: 'Ayvansaray Sahabe Hazireleri' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Abdullah El-Ensari Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
      { title: 'Tarihi Yarımada Envanteri', detail: 'Ayvansaray sahabe kabirleri', url: 'https://tarihiyarimada.net.tr/turbeler/' },
    ],
  },
  {
    id: 'husam-bin-abdullah',
    name: 'Hz. Hüsam bin Abdullah el-Ensârî (r.a.)',
    shortName: 'Hz. Hüsam bin Abdullah',
    titleOrKunye: 'Paşa Hamamı Caddesi Sahabesi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Ayvansaray Paşa Hamamı Caddesi No:1 civarında (tarihi bir evin bahçesi içinde, büyük bir çınar ağacı altında) kabri bulunmaktadır.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 15,
    shortSummary:
      'Ayvansaray Paşa Hamamı Caddesi’nde bir bahçe içindeki ulu çınar ağacı altında medfun olduğu kabul edilen Ensar sahabesi.',
    biography: [
      'İstanbul kuşatmalarına katılan Medineli Ensar sahabelerinden biri olarak bilinir. Türbesi, Ayvansaray’da Paşa Hamamı Caddesi ile Selma Tomruk Caddesi’nin kesiştiği noktada, müstakil bir bahçe içerisinde korunmuştur.',
    ],
    conversionToIslam: [
      'Medine döneminde İslam’ı kabul eden Ensar neslindendir.',
    ],
    memoriesAndLegends: [
      'Mahalle sakinleri tarafından asırlardır büyük bir hürmetle korunan kabrin başındaki tarihi çınar ağacı, semtin simgelerinden biri haline gelmiştir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Kendi adıyla müsned bir rivayet bilinmemekle birlikte, şehadet arzusu ve cihad hadisleri çerçevesinde anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Şehidin Allah katındaki ikramı',
          text: 'Cennete giren hiç kimse, yeryüzündeki her şey kendisinin olsa bile dünyaya dönmek istemez; yalnız şehit müstesna. O, gördüğü ikram sebebiyle dünyaya dönüp on defa şehit olmayı arzu eder.',
          source: 'Buhârî, Cihâd 21; Müslim, İmâre 109',
        },
        {
          relation: 'ilgili',
          topic: 'Ashabın izinden gidenlerin fazileti',
          text: 'Yıldızlar gökyüzünün emniyetidir; ben de ashabımın emniyetiyim. Ashabım ise ümmetimin emniyetidir.',
          source: 'Müslim, Fezâilü’s-Sahâbe 207',
        },
        {
          relation: 'ilgili',
          topic: 'Müminin kabir ve ahiret huzuru',
          text: 'Cennet bahçelerinden bir bahçe olan kabir veya cehennem çukurlarından bir çukur... (Salih müminin kabri nurla genişletilir).',
          source: 'Tirmizî, Kıyâmet 26',
        },
      ],
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Paşa Hamamı Cd. No:1, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      lat: 41.0365,
      lng: 28.9442,
      visitingNote: 'Bahçe içerisindedir; ziyaret saatleri mahalle/mülk durumuna göre değişebilir.',
    },
    tombHistory: TOMB_HISTORIES['husam-bin-abdullah'],
    sources: [
      { title: 'Tarihi Yarımada Envanteri', detail: 'Hüsam İbni Abdullah Kabri (Paşa Hamamı Cd.)', url: 'https://tarihiyarimada.net.tr/turbeler/' },
      { title: 'Fatih Kültür Envanteri', detail: 'Paşa Hamamı Cd. Hüsam bin Abdullah Türbesi' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Hüsam Bin Abdullah El Ensari Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
      { title: 'Türbeler.org', detail: 'Sahabe-i Kiram Türbeleri', url: 'https://www.turbeler.org/sahabe-i-kiramlar' },
    ],
  },
];
