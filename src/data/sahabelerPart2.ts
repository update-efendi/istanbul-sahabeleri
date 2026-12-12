import type { SahabeEntry } from '../types/sahabe';
import {
  HADITHS_AMR_BIN_AS,
  HADITHS_EBUD_DERDA,
  HADITHS_EBU_SAID,
  HADITHS_KAB,
  HADITHS_SUFYAN_UYEYNE,
} from './hadithsMajor';
import { TOMB_HISTORIES } from './tombHistories';

export const SAHABELER_PART_2: SahabeEntry[] = [
  {
    id: 'hasan-ve-huseyin-kardesler',
    name: 'Hasan ve Hüseyin Kardeşler (r.a.)',
    shortName: 'Hasan ve Hüseyin Kardeşler',
    titleOrKunye: 'Fatih Suriçi Sahabe & Mücahit Kabirleri',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Fatih ilçesi kültür envanterinde (Hoca Kasım Günani / Ayvansaray civarı) birlikte medfun oldukları kaydedilen iki kardeş mücahit/sahabe kabridir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 16,
    shortSummary:
      'Fatih suriçi bölgesinde yan yana medfun oldukları rivayet edilen ve halk tarafından hürmetle ziyaret edilen iki kardeş mübarek zat.',
    biography: [
      'İstanbul kuşatmaları sırasında aynı safta omuz omuza çarpışırken şehit düştükleri rivayet edilen iki kardeştir. Fatih’teki tarihi hazire ve türbe envanterlerinde isimleri daima birlikte anılır.',
    ],
    conversionToIslam: [
      'Erken dönem İslam ordularıyla sefere katılan mücahitler arasında yer alırlar.',
    ],
    memoriesAndLegends: [
      'İki kardeşin savaş meydanında da kabirde de birbirinden ayrılmadığı anlatılır; ziyaretçiler tarafından kardeşlik ve vefa sembolü olarak yâd edilirler.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Doğrudan kendi adlarına müstakil bir hadis rivayeti bulunmamakla birlikte, Allah yolunda kardeşlik, birbirini sevme ve şehadet hadisleri bağlamında anılırlar.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Müminlerin tek bir vücut gibi kardeşliği',
          text: 'Müminler birbirini sevmede, birbirine merhamet etmede ve birbirini korumada tek bir vücut gibidir.',
          source: 'Buhârî, Edeb 27; Müslim, Birr 66',
        },
        {
          relation: 'ilgili',
          topic: 'Allah için birbirini sevenlerin gölgelenmesi',
          text: 'Hiçbir gölgenin bulunmadığı kıyamet gününde Allah’ın arşının gölgesinde barındıracağı yedi sınıftan biri de Allah için birbirini seven, bu sevgi üzere bir araya gelip bu sevgi üzere ayrılan iki kişidir.',
          source: 'Buhârî, Ezân 36; Müslim, Zekât 91',
        },
        {
          relation: 'ilgili',
          topic: 'Allah yolunda şehitlik arzusu',
          text: 'Kim Allah’tan samimiyetle şehitlik dilerse, yatağında ölse bile Allah onu şehitlerin derecesine ulaştırır.',
          source: 'Müslim, İmâre 157',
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
      address: 'Ayvansaray / Hoca Kasım Günani çevresi, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      lat: 41.0374,
      lng: 28.9451,
    },
    coordinateNote: 'Fatih Kaymakamlığı envanterindeki Hoca Kasım Günani çevresi esas alınmıştır.',
    tombHistory: TOMB_HISTORIES['hasan-ve-huseyin-kardesler'],
    sources: [
      { title: 'Fatih Kaymakamlığı Kültür Envanteri', detail: 'Fatih’teki Türbeler' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Hasan ve Hüseyin Kardeşler Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
      { title: 'Tarihi Yarımada Envanteri', detail: 'Fatih sahabe kabirleri', url: 'https://tarihiyarimada.net.tr/turbeler/' },
    ],
  },
  {
    id: 'hz-kab',
    name: 'Hz. Ka‘b (r.a.)',
    shortName: 'Hz. Ka‘b',
    titleOrKunye: 'Ayvansaray – Yavedut Hattı Sahabe Türbesi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Makam / Rivayet',
    statusNote:
      'Ayvansaray sur dibi / Yavedut Camii civarında yer alan türbe, II. Mahmud döneminde yenilenmiştir. Halk arasında ünlü şair sahabi Ka‘b bin Mâlik ile ilişkilendirilse de, Ka‘b bin Mâlik Medine’de vefat etmiştir; burası kuşatmaya katılan adaşına ait bir kabir veya makam kabul edilir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 17,
    shortSummary:
      'Ayvansaray–Defterdar hattında sur dibinde bulunan, II. Mahmud döneminde yenilenmiş sahabe türbesi.',
    biography: [
      'İstanbul kuşatmasına katıldığı rivayet edilen Hz. Ka‘b adına Ayvansaray ile Defterdar sınırına yakın sur dibinde sade, dikdörtgen planlı bir türbe inşa edilmiştir.',
      'Halk arasında Tebük Seferi’nde imtihanıyla tanınan ve vahiy kâtipliği yapan Ka‘b bin Mâlik (r.a.) ile özdeşleştirilse de, tarih kaynakları Ka‘b bin Mâlik’in H. 50 yılında Medine’de vefat ettiğini kaydeder.',
    ],
    conversionToIslam: [
      'Ka‘b bin Mâlik (r.a.) İkinci Akabe Biatı’na katılarak İslam’ı kabul etmiş seçkin Ensar şairlerindendir.',
    ],
    memoriesAndLegends: [
      'Ka‘b bin Mâlik’in Tebük Seferi’ne katılamayıp doğruyu söylemesi üzerine 50 gün süren imtihanın ardından Tevbe Suresi 118. ayetle tövbesinin kabul edilmesi İslam tarihinin en ibretli kıssalarındandır.',
    ],
    hadithSection: {
      totalInSources: 'Ka‘b bin Mâlik (r.a.) bağlamında klasik kaynaklarda ~80 rivayet (hadisveritabani.info tarîk kaydı: 156)',
      hadithSearchTerm: 'Ka’b bin Mâlik',
      overview:
        'İstanbul’daki türbe halk arasında büyük sahabi Ka‘b bin Mâlik ile anıldığından, aşağıda Ka‘b bin Mâlik’in Kütüb-i Sitte’de râvisi olduğu başlıca hadisler ile doğruluk ve İstanbul seferi hakkındaki ilgili rivayetler yer almaktadır.',
      narrations: HADITHS_KAB,
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Ayvansaray Mah., Yavedut / Sur dibi hattı, Fatih / İstanbul',
      neighborhood: 'Ayvansaray Mahallesi',
      lat: 41.0394,
      lng: 28.9408,
    },
    tombPhoto: {
      src: './images/hz-kab-turbesi.jpg',
      alt: 'Ayvansaray’daki dikdörtgen küfeki ve tuğla örgülü Hz. Ka‘b Türbesi dış cephesi',
      caption: 'Ayvansaray’da Sultan II. Mahmud ve Abdülmecid dönemlerinde ihya edilen Hz. Ka‘b Türbesi',
      attribution: 'Sadrettin (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Kab_Bin_Malik_Tomb_01.jpg',
    },
    tombHistory: TOMB_HISTORIES['hz-kab'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Kâ‘b b. Mâlik” maddesi' },
      { title: 'İstanbul Tarihi (İSAM)', detail: 'Ka‘b Türbesi (II. Mahmud dönemi ihyası)' },
      { title: 'Hadis Kitapları Arama Motoru', url: 'https://hadiskitaplari.com/hadis-arama-motoru' },
    ],
  },
  {
    id: 'hz-hafir',
    name: 'Hz. Hafır (Hâcet-i Hafır) (r.a.)',
    shortName: 'Hz. Hafır (Hâcet-i Hafır)',
    titleOrKunye: 'Eğrikapı Sur Dışı (Eğrikapı Cd. No:1)',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Eğrikapı Caddesi No:1 adresinde, surların hemen dışında set üstünde yer alan kabri Osmanlı döneminde Sultan I. Mahmud devrinde keşfedilmiştir; kaynaklarda "Hâcet-i Hafır" adıyla ve Hz. Ebû Eyyûb el-Ensârî’nin dayısı olduğu rivayetiyle de anılır.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 18,
    shortSummary:
      'Eğrikapı surlarının hemen dışında set üstünde yer alan, ilk İstanbul kuşatmasına katıldığı rivayet edilen sahabe türbesi.',
    biography: [
      'Hz. Ebû Eyyûb el-Ensârî ile birlikte 668–669 yıllarındaki İstanbul kuşatmasına katıldığı ve Eğrikapı surları önünde şehit düştüğü nakledilir.',
      'Surların hemen dışındaki set üzerinde yer alan türbesi, Eğrikapı–Ayvansaray sahabe yürüyüş güzergâhının önemli duraklarındandır.',
    ],
    conversionToIslam: [
      'Hicaz veya Şam bölgesinden İslam’a girerek İstanbul seferine katılan ilk nesil mücahitlerden kabul edilir.',
    ],
    memoriesAndLegends: [
      'Eğrikapı surlarının kuşatılması esnasında sur duvarlarına ilk yaklaşan öncü birlikler içinde yer aldığı rivayet edilir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Bu isimle hadis kitaplarında müstakil bir râvi kaydı bulunmamaktadır; kuşatma şehitlerinin ve sur önünde çarpışan mücahitlerin faziletine dair hadisler çerçevesinde anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Allah yolunda ayakları tozlanan kimse',
          text: 'Allah yolunda ayakları tozlanan kimseye cehennem ateşi dokunmaz.',
          source: 'Buhârî, Cihâd 16; Tirmizî, Fezâilü’l-Cihâd 7',
        },
        {
          relation: 'ilgili',
          topic: 'İki gözü cehennem ateşinden koruyan haller',
          text: 'İki göze cehennem ateşi dokunmaz: Allah korkusundan ağlayan göz ve Allah yolunda nöbet tutarak geceleyen göz.',
          source: 'Tirmizî, Fezâilü’l-Cihâd 12',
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
      address: 'Ayvansaray Mah., Eğrikapı Cd. No:1 (Eğrikapı sur dışı, set üstü), Fatih / İstanbul',
      neighborhood: 'Eğrikapı / Ayvansaray',
      lat: 41.0358,
      lng: 28.9409,
    },
    tombHistory: TOMB_HISTORIES['hz-hafir'],
    sources: [
      { title: 'İstanbul Türbeler Envanteri', detail: 'Eğrikapı Hz. Hafır Türbesi' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Haceti Hafir Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
    ],
  },
  {
    id: 'abdussadik-bin-amr',
    name: 'Hz. Abdüssadık Âmir bin Ubâde bin Sâme (r.a.)',
    shortName: 'Hz. Abdüssadık bin Amr',
    titleOrKunye: 'Eğrikapı Caddesi No:1 • Sur Dibi Türbesi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Eğrikapı Caddesi No:1 civarında (Hz. Hafır Türbesi yakınında) yer alan ve kaynaklarda "Abdüssâdık Âmir bin Ubâde bin Sâme" veya "Abdüssadık bin Amr bin Same" adlarıyla geçen İstanbul şehit sahabelerindendir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 19,
    shortSummary:
      'Eğrikapı ile Ayvansaray arasındaki sur dibi hattında türbesi bulunan sahabe.',
    biography: [
      'İstanbul’un fethi için yapılan ilk Arap-İslam seferlerinde surlar önünde şehit düştüğü rivayet edilen sahabelerdendir. Türbesi Eğrikapı–Ayvansaray sur hattı üzerinde yer alır.',
    ],
    conversionToIslam: [
      'Erken dönem İslam ordularına katılan Arap kabilelerinden olup İslam’ı ilk nesilde kabul ettiği nakledilir.',
    ],
    memoriesAndLegends: [
      'Sur dibindeki diğer sahabe kabirleriyle birlikte asırlardır İstanbullular tarafından ziyaret edilmekte ve fetih ruhunun nişanesi olarak korunmaktadır.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Klasik hadis mecmualarında bu isimle müstakil bir rivayet tespit edilmemiştir; sefer meşakkatleri ve ahde sadakat hakkındaki sahih hadislerle anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Mücahidin çektiği her meşakkatin karşılığı',
          text: 'Mücahidin Allah yolunda attığı her adım ve çektiği her meşakkat onun için bir iyilik olarak yazılır.',
          source: 'Müslim, İmâre 143',
        },
        {
          relation: 'ilgili',
          topic: 'Allah’a verdikleri sözde duranlar',
          text: 'Allah yolunda ihlasla sefere çıkan kimseye, Allah ya zafer ve ganimetle dönmeyi ya da cennete koymayı tekeffül etmiştir.',
          source: 'Buhârî, Cihâd 2; Müslim, İmâre 103',
        },
        {
          relation: 'ilgili',
          topic: 'Kostantiniyye’nin fethi müjdesi',
          text: 'Kostantiniyye mutlaka fethedilecektir. Onu fetheden komutan ne güzel komutan, o ordu ne güzel ordudur.',
          source: 'Ahmed bin Hanbel, Müsned, IV, 335',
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
      address: 'Ayvansaray Mah., Eğrikapı Cd. No:1 civarı (Eğrikapı sur dibi), Fatih / İstanbul',
      neighborhood: 'Eğrikapı / Ayvansaray',
      lat: 41.0363,
      lng: 28.9414,
    },
    tombPhoto: {
      src: './images/abdussadik-turbesi.jpg',
      alt: 'Eğrikapı sur dibindeki Hz. Abdüssadık Âmir bin Sâme Türbesi taş yapısı ve levhası',
      caption: 'Eğrikapı sur dibinde “Hz. Abdüssadık Amir İbn-i Same” levhalı açık türbe',
      attribution: 'Ahmet Yurtbakan (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Abd%C3%BCssad%C4%B1k_Amir_%C4%B0bn_Same_T%C3%BCrbesi.jpg',
    },
    tombHistory: TOMB_HISTORIES['abdussadik-bin-amr'],
    sources: [
      { title: 'Fatih Kültür Envanteri', detail: 'Abdüssadık Âmir bin Sâme Türbesi' },
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
    ],
  },
  {
    id: 'ebu-said-el-hudri',
    name: 'Hz. Ebû Saîd el-Hudrî (r.a.)',
    shortName: 'Hz. Ebû Saîd el-Hudrî',
    titleOrKunye: 'Sa‘d bin Mâlik • Müksirûndan Büyük Fakih Sahabi',
    district: 'Fatih',
    status: 'makam',
    statusLabel: 'Makam / Hatıra',
    statusNote:
      'Ebû Saîd el-Hudrî (r.a.) tarihsel olarak H. 74 (M. 693) yılında Medine’de vefat etmiştir ve kabri Cennetü’l-Bakî’dedir. Fatih Edirnekapı – Kariye civarındaki türbe onun hatırasına kurulmuş bir makamdır.',
    birthYear: 'Hicretten 10 yıl önce (Medine)',
    deathYear: 'H. 74 / M. 693 (Medine)',
    routeOrder: 20,
    shortSummary:
      '1.170 hadis rivayetiyle Müksirûn’dan olan büyük sahabi. Edirnekapı / Kariye civarında adına kurulmuş makamı yer alır.',
    biography: [
      'Asıl adı Sa‘d bin Mâlik bin Sinân el-Hudrî’dir. Uhud Savaşı’na katılmak istemiş ancak yaşı küçük olduğu için geri çevrilmiştir; babası Mâlik bin Sinân ise Uhud’da şehit düşmüştür. Hendek Savaşı’ndan itibaren pek çok gazveye katılmıştır.',
      'Medine’de fetva veren yedi büyük sahabi (Abâdile/fukaha) arasında sayılır. Ömrünün sonuna kadar Medine’de ilim ve irşad faaliyetlerini sürdürmüştür.',
    ],
    conversionToIslam: [
      'Babası Mâlik bin Sinân Medine’de ilk Müslüman olanlardandır; Ebû Saîd de çocuk yaşta İslam’la şereflenerek Hz. Peygamber’in terbiyesinde yetişmiştir.',
    ],
    memoriesAndLegends: [
      'Uhud’da babası şehit düştükten sonra ailesinin geçimi zorlaşınca Hz. Peygamber’den yardım istemek için huzura çıkmış, ancak Peygamberimiz’in "Kim iffetli davranıp istemekten sakınırsa Allah onu iffetli kılar; kim kanaat ederse Allah onu zengin kılar" hutbesini duyunca hiçbir şey istemeden geri dönmüş ve sonrasında Allah işlerini bereketlendirmiştir.',
    ],
    hadithSection: {
      totalInSources: 'Klasik kaynaklarda 1.170 rivayet (Müksirûn; hadisveritabani.info tarîk kaydı: 3.098)',
      hadithSearchTerm: 'Ebû Saîd el-Hudrî',
      overview:
        '1.170 hadis rivayetiyle en çok hadis aktaran sahabeler (Müksirûn) arasında 7. sıradadır. İman, emr-i bi’l-ma‘rûf, ashabın fazileti, kamusal adab, kanaat ve adalet konularındaki rivayetleri Kütüb-i Sitte’de geniş yer tutar.',
      narrations: HADITHS_EBU_SAID,
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Derviş Ali Mah., Edirnekapı – Kariye Camii civarı, Fatih / İstanbul',
      neighborhood: 'Edirnekapı / Kariye',
      lat: 41.0312,
      lng: 28.9393,
      visitingNote: 'Edirnekapı–Kariye bölgesindeki makam türbesidir.',
    },
    tombPhoto: {
      src: './images/ebu-said-el-hudri.jpg',
      alt: 'Edirnekapı Kariye Camii avlusundaki Hz. Ebû Saîd el-Hudrî Makam Türbesi ve şahidesi',
      caption: 'Kariye Camii bahçesinde şimşir ve serviler arasındaki Hz. Ebû Saîd el-Hudrî Makam Türbesi',
      attribution: 'Ali Osman Dilekoğlu (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ebu_Said_El-Hudri_T%C3%BCrbesi_2023-02-12_14.28.25_1791453650.jpg',
    },
    tombHistory: TOMB_HISTORIES['ebu-said-el-hudri'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Ebû Saîd el-Hudrî” maddesi (M. Yaşar Kandemir)' },
      { title: 'Reşad Ekrem Koçu, İstanbul Ansiklopedisi', detail: '“Ebû Said el-Hudrî” maddesi (Ord. Prof. Dr. Süheyl Ünver), Cilt 9, s. 4857–4858 (IAM090518)', url: 'https://istanbulansiklopedisi.org/' },
      { title: 'Reşad Ekrem Koçu, İstanbul Ansiklopedisi', detail: '“Ebû Said el-Hudrî Tekkesi” maddesi (Hakkı Göktürk), Cilt 9, s. 4858 (IAM090519)', url: 'https://istanbulansiklopedisi.org/' },
      { title: 'Hadis Kitapları Arama Motoru', url: 'https://hadiskitaplari.com/hadis-arama-motoru' },
    ],
  },
  {
    id: 'ebud-derda',
    name: 'Hz. Ebû’d-Derdâ (r.a.)',
    shortName: 'Hz. Ebû’d-Derdâ',
    titleOrKunye: 'Uveymir bin Mâlik • Şam Kadısı ve Hakîm Sahabi',
    district: 'Eyüpsultan',
    status: 'makam',
    statusLabel: 'Makam / Hatıra',
    statusNote:
      'Ebû’d-Derdâ (r.a.) tarihsel olarak H. 32 (M. 652) yılında Şam’da vefat etmiştir. İstanbul’daki başlıca makamı Eyüpsultan Nişanca Mahallesi Zal Paşa Caddesi üzerinde yer alır (Üsküdar Karacaahmet’te de bir makamı bulunur).',
    birthYear: 'Medine',
    deathYear: 'H. 32 / M. 652 (Şam)',
    routeOrder: 3,
    shortSummary:
      'Hikmetli sözleri ve Kur’an muallimliğiyle tanınan, Şam kadılığı yapmış büyük sahabi. İstanbul’da adına adanmış makamları mevcuttur.',
    biography: [
      'Asıl adı Uveymir bin Mâlik el-Ensârî’dir. Medine’nin Hazrec kabilesindendir. Önceleri ticaretle uğraşırken İslam’ı kabul ettikten sonra kendisini tamamen ilme, ibadete ve Kur’an öğretmeye adamıştır.',
      'Hz. Ömer tarafından Şam’a kadı ve muallim olarak gönderilmiş, Şam’da büyük bir kıraat ve hadis mektebi kurmuştur. H. 32 yılında Şam’da vefat etmiştir.',
    ],
    conversionToIslam: [
      'Bedir Savaşı’ndan hemen sonra, yakın dostu Abdullah bin Revâha’nın evindeki putu kırıp tevhidi anlatması üzerine derin bir tefekküre dalmış ve Hz. Peygamber’e giderek Müslüman olmuştur.',
    ],
    memoriesAndLegends: [
      'Hz. Peygamber onu Selmân-ı Fârisî ile kardeş kılmıştı. Ebû’d-Derdâ geceleri hiç uyumadan ibadet edip gündüzleri sürekli oruç tutunca Selmân ona "Rabbinin senin üzerinde hakkı var, nefsinin senin üzerinde hakkı var, ailenin de senin üzerinde hakkı var; her hak sahibine hakkını ver" demiş, Peygamberimiz de Selmân’ın bu sözünü tasdik etmiştir.',
    ],
    hadithSection: {
      totalInSources: 'Klasik kaynaklarda yaklaşık 179 rivayet (hadisveritabani.info tarîk kaydı: 318)',
      hadithSearchTerm: 'Ebû’d-Derdâ',
      overview:
        'Ebû’d-Derdâ’dan Kütüb-i Sitte ve Müsned’de yaklaşık 179 hadis rivayet edilmiştir. İlmin fazileti, güzel ahlak, zikir, gıyabî dua ve toplumsal barış hakkındaki rivayetleri çok meşhurdur.',
      narrations: HADITHS_EBUD_DERDA,
    },
    birthplace: {
      name: 'Medine-i Münevvere',
      region: 'Hicaz / Suudi Arabistan',
      lat: 24.4672,
      lng: 39.6111,
    },
    tombLocation: {
      address: 'Nişanca Mah., Zal Paşa Cd. (Cezeri Kasım Paşa ve Zal Mahmud Paşa arası), Eyüpsultan / İstanbul',
      neighborhood: 'Nişanca / Zal Paşa Caddesi',
      lat: 41.0442,
      lng: 28.9369,
      visitingNote: 'Eyüpsultan Zal Paşa Caddesi üzerinde, Cezeri Kasım Paşa Camii ile Zal Mahmud Paşa Külliyesi arasındadır.',
    },
    tombPhoto: {
      src: './images/ebud-derda-turbesi.jpg',
      alt: 'Eyüpsultan Zal Paşa Caddesi üzerindeki Hz. Ebû’d-Derdâ Makam Türbesi ve kapı üstü tarih kitabesi',
      caption: 'Eyüpsultan Zal Paşa Caddesi’nde II. Mahmud dönemi kitabesiyle Hz. Ebû’d-Derdâ Makam Türbesi',
      attribution: 'Karakalem (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ebu_Derda%C4%9F_T%C3%BCrbesi_2026-09-19_10.29.28_1792955467.JPG',
    },
    tombHistory: TOMB_HISTORIES['ebud-derda'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Ebü’d-Derdâ” maddesi (M. Yaşar Kandemir)' },
      { title: 'Reşad Ekrem Koçu, İstanbul Ansiklopedisi', detail: '“Ebu el-Derdâ, Ebu-d-Derdâ” maddesi (Ord. Prof. Dr. Süheyl Ünver), Cilt 9, s. 4854 (IAM090513)', url: 'https://istanbulansiklopedisi.org/' },
      { title: 'İstanbul Sahabeleri', detail: 'Eyüp Bölgesi — Ebu’d Derdağ Hz.', url: 'https://istanbulsahabeleri.com/tr/category/eyup-bolgesi-122' },
      { title: 'Hadis Kitapları Arama Motoru', url: 'https://hadiskitaplari.com/hadis-arama-motoru' },
    ],
  },
  {
    id: 'baba-cafer',
    name: 'Es-Seyyid Baba Cafer (Tâbiîn)',
    shortName: 'Es-Seyyid Baba Cafer',
    titleOrKunye: 'Zindankapı Türbesi • Abbasi Elçisi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tâbiîn / Türbe',
    statusNote:
      'İstanbul Sahabeleri Fatih kategorisinde "Es-Seyyid Baba Cafer (Tabiyn)" başlığıyla yer alır; sahabe değil, Abbasi Halifesi Hârûnürreşîd döneminde (9. yüzyıl başı) İstanbul’a gönderilen elçi ve tâbiîn/etbâü’t-tâbiîn geleneği içinde şehit edilmiş mübarek bir zattır.',
    deathYear: '9. yüzyıl civarı (Zindankapı)',
    routeOrder: 21,
    shortSummary:
      'Eminönü Zindankapı Kulesi alt katında medfun olan, Abbasi Halifesi Hârûnürreşîd döneminde İstanbul’a elçi olarak gönderilip zindanda şehit edilen zat.',
    biography: [
      'Asıl adı Seyyid Cafer olup Abbasi Halifesi Hârûnürreşîd tarafından esir Müslümanların haklarını savunmak ve barış görüşmeleri yürütmek üzere Bizans İmparatoru’na elçi olarak gönderildiği nakledilir.',
      'Görüşmeler sırasında yaşanan sert anlaşmazlık üzerine Zindankapı (Zindan Kulesi) zindanına atılmış ve burada şehit edilmiştir. Kabri 1453 fethinden sonra Şeyh Abdurrauf Zindânî tarafından ortaya çıkarılmıştır.',
    ],
    conversionToIslam: [
      'Ehl-i Beyt nesline mensup (Seyyid) ve Abbasi döneminin ilim-takva ehli müslümanlarından olduğu kaydedilir.',
    ],
    memoriesAndLegends: [
      'Osmanlı döneminde haksız yere hapse düşenlerin, borçtan kurtulmak isteyenlerin ve yeni doğan çocuklarının güzel ahlaklı olması için dua eden annelerin Zindankapı’daki türbeyi sıkça ziyaret ettiği nakledilir.',
    ],
    hadithSection: {
      totalInSources:
        'Sahabe dönemi zâtı olmadığı için hadis râvisi değildir; aşağıda zulme karşı hakkı söyleme ve sabırla ilgili sahih hadisler derlenmiştir.',
      overview:
        'Tâbiîn geleneği ve Abbasi dönemi şehidi olarak anıldığından, zalim yönetici karşısında hakkı savunma ve sabır hakkındaki hadislerle birlikte yâd edilir.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Zalim yönetici karşısında hakkı söylemek',
          text: 'Cihadın en faziletlisi, zalim bir yöneticinin karşısında hakkı (adaleti) söylemektir.',
          source: 'Ebû Dâvûd, Melâhim 17; Tirmizî, Fiten 13',
        },
        {
          relation: 'ilgili',
          topic: 'Mazlumun duasının kabulü',
          text: 'Mazlumun bedduasından sakın; çünkü onunla Allah arasında hiçbir perde yoktur.',
          source: 'Buhârî, Zekât 63; Müslim, Îmân 29',
        },
        {
          relation: 'ilgili',
          topic: 'Allah yolunda sabır ve sebat',
          text: 'Müslümana isabet eden her türlü sıkıntı, eziyet ve keder sebebiyle Allah onun günahlarından bir kısmını örter.',
          source: 'Buhârî, Merdâ 1; Müslim, Birr 52',
        },
      ],
    },
    birthplace: {
      name: 'Bağdat / Hicaz (Abbasi Coğrafyası)',
      region: 'Irak',
      lat: 33.3152,
      lng: 44.3661,
    },
    tombLocation: {
      address: 'Rüstem Paşa Mah., Zindankapı Kulesi altı, Eminönü / Fatih / İstanbul',
      neighborhood: 'Zindankapı / Eminönü',
      mosqueOrComplex: 'Baba Cafer Türbesi (Zindankapı)',
      lat: 41.0189,
      lng: 28.9672,
      visitingNote: 'Haliç kıyısındaki tarihi Zindankapı sur kulesinin alt katında yer alır.',
    },
    tombPhoto: {
      src: './images/baba-cafer-turbesi.jpg',
      alt: 'Eminönü Zindankapı sur kulesindeki Es-Seyyid Baba Cafer Türbesi girişi ve kitabesi',
      caption: 'Zindankapı Kulesi altındaki Baba Cafer Türbesi girişi',
      attribution: 'Özgür Arda BAYRAM (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Baba_Cafer_T%C3%BCrbesi_%2839454%29.jpg',
    },
    tombHistory: TOMB_HISTORIES['baba-cafer'],
    sources: [
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Es-Seyyid Baba Cafer (Tabiyn)', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
      { title: 'İstanbul Tarihi (İSAM) & Türbeler Müzesi', detail: 'Zindankapı Baba Cafer Türbesi' },
    ],
  },
  {
    id: 'ali-tabii',
    name: 'Ali Tabiî Hz. (Tâbiîn)',
    shortName: 'Ali Tabiî Hz.',
    titleOrKunye: 'Fatih Suriçi • Tâbiîn ve Fetih Gazisi Geleneği',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tâbiîn / Rivayet',
    statusNote:
      'İstanbul Sahabeleri Fatih kategorisinde ve Tarihi Yarımada envanterlerinde yer alan zattır. Adındaki "Tâbiî" sıfatından ve yerel kayıtlardan anlaşılacağı üzere doğrudan sahabe değil, tâbiîn nesline veya 1453 fetih gazilerine (ni‘me’l-ceyş) atfedilen bir zattır.',
    deathYear: 'Tâbiîn / 15. yy Rivayeti',
    routeOrder: 22,
    shortSummary:
      'İstanbul Sahabeleri Fatih envanterinde yer alan; tâbiîn nesli veya fetih gazileri geleneği içinde suriçinde yâd edilen zat.',
    biography: [
      'Tarihi Yarımada’nın suriçi bölgesinde (Sirkeci–Cankurtaran civarındaki eski hazire ve sokak dokusu içinde) adı muhafaza edilmiş olan mübarek zatlardandır.',
      'Kaynaklarda İstanbul’un erken dönem kuşatmalarına katılan tâbiîn mücahitlerinden ya da 1453 fethinin öncü askerlerinden (ni‘me’l-ceyş) biri olarak zikredilir.',
    ],
    conversionToIslam: [
      'Tâbiîn nesline veya sonraki Müslüman fetih nesillerine mensup bir mücahit olarak anılır.',
    ],
    memoriesAndLegends: [
      'Fatih suriçi mahalle kültüründe kabri/makamı asırlardır hürmetle korunmuş ve İstanbul ziyaret listelerine dahil edilmiştir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda tâbiîn nesli ve fetih ordusunun faziletine dair sahih hadisler derlenmiştir.',
      overview:
        'Tâbiîn neslinin faziletini ve İstanbul’u fetheden orduyu öven sahih hadisler çerçevesinde anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Ashab ve tâbiîn nesillerinin hayrı',
          text: 'İnsanların en hayırlısı benim asrımda yaşayanlar, sonra onları takip edenler (tâbiîn), sonra da onları takip edenlerdir.',
          source: 'Buhârî, Şehâdât 9; Müslim, Fezâilü’s-Sahâbe 211',
        },
        {
          relation: 'ilgili',
          topic: 'Kostantiniyye’nin fethi müjdesi',
          text: 'Kostantiniyye mutlaka fethedilecektir. Onu fetheden komutan ne güzel komutan, o ordu ne güzel ordudur.',
          source: 'Ahmed bin Hanbel, Müsned, IV, 335',
        },
        {
          relation: 'ilgili',
          topic: 'Allah yolunda nöbet ve sebat',
          text: 'Allah yolunda bir gün ve bir gece nöbet tutmak, gündüzleri oruç tutup geceleri ibadetle geçirilen bir aydan daha hayırlıdır.',
          source: 'Müslim, İmâre 163',
        },
      ],
    },
    birthplace: {
      name: 'Medine / Şam',
      region: 'Hicaz / Suriye',
      lat: 33.5138,
      lng: 36.2765,
    },
    tombLocation: {
      address: 'Sirkeci – Cankurtaran hattı (Tarihi Yarımada Suriçi), Fatih / İstanbul',
      neighborhood: 'Sirkeci / Suriçi',
      lat: 41.0112,
      lng: 28.9756,
    },
    coordinateNote: 'Tarihi Yarımada Suriçi (Sirkeci–Cankurtaran hattı) yaklaşık konumu işaretlenmiştir.',
    tombHistory: TOMB_HISTORIES['ali-tabii'],
    sources: [
      { title: 'İstanbul Sahabeleri', detail: 'Fatih Bölgesi — Ali Tabii Hz.', url: 'https://istanbulsahabeleri.com/tr/category/fatih-bolgesi-123' },
      { title: 'Tarihi Yarımada Envanteri', detail: 'Fatih fetih gazileri ve türbeleri', url: 'https://tarihiyarimada.net.tr/turbeler/' },
    ],
  },
  {
    id: 'abdurrahman-i-sami',
    name: 'Hz. Abdurrahman-ı Şâmî (r.a.)',
    shortName: 'Hz. Abdurrahman-ı Şâmî',
    titleOrKunye: 'Sancaktar Baba • Cankurtaran Türbesi',
    district: 'Fatih',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Sultanahmet / Cankurtaran Kabasakal Caddesi No:1 adresinde yer alan ve halk arasında "Sancaktar Baba" olarak da bilinen türbede medfun olduğuna inanılan, 668–669 kuşatmasında sancaktarlık yaptığı rivayet edilen zattır.',
    deathYear: 'H. 49 / M. 669 (Rivayet)',
    routeOrder: 23,
    shortSummary:
      'Cankurtaran’da Kabasakal Caddesi üzerinde bağımsız türbesi bulunan, halk arasında Sancaktar Baba olarak anılan sahabe/mücahit.',
    biography: [
      'Şam’dan gelen İslam ordusu içinde yer aldığı ve ilk İstanbul kuşatmasında sancaktarlık yaptığı rivayet edilir. Bu sebeple "Abdurrahman-ı Şâmî" ve "Sancaktar Baba" isimleriyle tanınmıştır.',
      'Sultanahmet Camii’nin alt kısmında, Kabasakal Caddesi üzerinde müstakil bir türbe ve eski tekke yapısı içinde kabri bulunmaktadır.',
    ],
    conversionToIslam: [
      'Şam’ın fethi sonrasında İslam ordularına katılan ilk nesil sahabe veya tâbiîn mücahitlerinden olduğu kabul edilir.',
    ],
    memoriesAndLegends: [
      'Rivayetlere göre kuşatma sırasında sancağı düşürmemek için büyük bir gayret göstermiş ve şehit düştüğü noktaya defnedilmiştir. Türbesi yüzyıllar boyunca Osmanlı döneminde tekke ile birlikte yaşatılmıştır.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Bu isimle hadis kitaplarında müstakil bir rivayet zinciri bilinmemekle birlikte, İstanbul seferinin sancaktarları ve Şam ordusunun fazileti bağlamında anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Kılıçların gölgesindeki cennet',
          text: 'Cennet kılıçların gölgesi altındadır.',
          source: 'Buhârî, Cihâd 22; Müslim, Cihâd 20',
        },
        {
          relation: 'ilgili',
          topic: 'Şam diyarı için nebevî bereket duası',
          text: 'Allah’ım! Şam’ımızı ve Yemen’imizi bizim için mübarek kıl.',
          source: 'Buhârî, İstiskā 27; Tirmizî, Menâkıb 74',
        },
        {
          relation: 'ilgili',
          topic: 'Kostantiniyye fethi müjdesi',
          text: 'Kostantiniyye mutlaka fethedilecektir. Onu fetheden komutan ne güzel komutan, o ordu ne güzel ordudur.',
          source: 'Ahmed bin Hanbel, Müsned, IV, 335',
        },
      ],
    },
    birthplace: {
      name: 'Şam (Dımaşk)',
      region: 'Suriye',
      lat: 33.5138,
      lng: 36.2765,
    },
    tombLocation: {
      address: 'Cankurtaran Mah., Kabasakal Cd. No:1, Fatih / İstanbul',
      neighborhood: 'Cankurtaran (Sultanahmet)',
      mosqueOrComplex: 'Abdurrahman-ı Şâmî (Sancaktar Baba) Türbesi',
      lat: 41.0044,
      lng: 28.9786,
      visitingNote: 'Sultanahmet Camii ve eski Tevkifhane yakınında cadde üzerindedir.',
    },
    tombPhoto: {
      src: './images/abdurrahman-sami-turbesi.jpg',
      alt: 'Cankurtaran Kabasakal Caddesi’ndeki Hz. Abdurrahman-ı Şâmî (Sancaktar Baba) Türbesi dış cephesi',
      caption: 'Cankurtaran’daki Hz. Abdurrahman-ı Şâmî (Sancaktar Baba) Türbesi',
      attribution: 'Ali Osman Dilekoğlu (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Abdurrahman_%C5%9Eami_T%C3%BCrbesi_2025-08-31_14.12.24_1792498546.jpg',
    },
    tombHistory: TOMB_HISTORIES['abdurrahman-i-sami'],
    sources: [
      { title: 'İstanbul Türbeler Müzesi Müdürlüğü', detail: 'Abdurrahman-ı Şâmî Türbesi' },
      { title: 'Tarihi Yarımada Envanteri', detail: 'Kabasakal Caddesi türbeleri' },
    ],
  },
  {
    id: 'mesleme-bin-abdulmelik',
    name: 'Hz. Mesleme bin Abdülmelik',
    shortName: 'Hz. Mesleme bin Abdülmelik',
    titleOrKunye: 'Tâbiîn Dönemi Emevî Komutanı • Arap Camii Geleneği',
    district: 'Beyoğlu',
    status: 'makam',
    statusLabel: 'Tâbiîn / Hatıra',
    statusNote:
      'İstanbul Sahabeleri Beyoğlu kategorisinde yer alan Mesleme bin Abdülmelik (ö. 120/738), sahabe değil Emevî Halifesi Abdülmelik bin Mervân’ın oğlu ve tâbiîn dönemi komutanıdır. 717–718 yıllarındaki büyük İstanbul kuşatmasını yönetmiş, Galata’daki Arap Camii geleneği onunla özdeşleşmiştir.',
    birthYear: 'Şam (H. ~66 / M. ~685)',
    deathYear: 'H. 120 / M. 738 (Suriye)',
    routeOrder: 24,
    shortSummary:
      '717–718 İstanbul kuşatmasının ünlü Emevî komutanı; Beyoğlu Galata’daki Arap Camii’nin ilk banisi olarak anılan tâbiîn dönemi şahsiyeti.',
    biography: [
      'Emevî Halifesi Abdülmelik bin Mervân’ın oğlu olan Mesleme bin Abdülmelik, İslam tarihinin en büyük komutanlarından biridir. 717–718 yıllarında karadan ve denizden düzenlenen ikinci büyük İstanbul kuşatmasına komuta etmiştir.',
      'Kuşatma sırasında Galata bölgesinde bir süre karargâh kurmuş ve Osmanlı geleneğine göre İstanbul’daki ilk mescidi (bugünkü Arap Camii’nin çekirdeğini) inşa ettirmiştir. Kuşatmanın ardından Şam’a dönmüş ve 738 yılında vefat etmiştir.',
    ],
    conversionToIslam: [
      'Şam’da Müslüman Emevî hanedanının ilim ve siyaset çevresinde yetişmiş; ömrü Bizans sınırındaki gazalarla geçmiştir.',
    ],
    memoriesAndLegends: [
      'Rivayetlere göre kuşatma uzayınca Bizans İmparatoru III. Leon ile yaptığı anlaşma çerçevesinde Galata’da Müslüman askerlerin ibadeti için ilk mescidi yaptırmış, yüzyıllar sonra fetihten sonra Fatih Sultan Mehmed burayı tekrar camiye çevirtmiştir.',
    ],
    hadithSection: {
      totalInSources:
        'Sahabe değil tâbiîn nesli komutanıdır; Kütüb-i Sitte’de Rum seferi bağlamında ismi geçer.',
      overview:
        'Kendi adına müstakil bir sahabe müsnedi bulunmamakla birlikte, tâbiîn dönemi Emevî komutanı olarak bir Rum seferi sırasında ganimet hukuku (gulûl) hakkında Sâlim bin Abdullah bin Ömer’e başvurduğu Ebû Dâvûd ve Tirmizî’de yer alır; ayrıca Arap Camii geleneği Kostantiniyye fethini müjdeleyen hadislerle anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Rum seferinde ganimet hukuku (Kütüb-i Sitte kaydı)',
          text: 'Sâlih bin Muhammed anlatır: “Mesleme (bin Abdülmelik) ile Rum topraklarına gazaya girmiştik. Ganimetten gizlice mal alan (gulûl yapan) bir kişi yakalanınca Mesleme, Abdullah bin Ömer’in oğlu Sâlim’e bunun hükmünü sordu; o da babasından ve Hz. Ömer’den naklettiği hadisi aktardı.”',
          source: 'Ebû Dâvûd, Cihâd 143 (2713); Tirmizî, Hudûd 28 (1461)',
        },
        {
          relation: 'ilgili',
          topic: 'Kostantiniyye’nin fethi müjdesi',
          text: 'Kostantiniyye mutlaka fethedilecektir. Onu fetheden komutan ne güzel komutan, o ordu ne güzel ordudur.',
          source: 'Ahmed bin Hanbel, Müsned, IV, 335; Hâkim, Müstedrek, IV, 422',
        },
        {
          relation: 'ilgili',
          topic: 'Kayser’in şehrine ilk gazaya çıkan ordu',
          text: 'Ümmetimden Kayser’in şehrine (Kostantiniyye’ye) ilk gazaya çıkacak ordu bağışlanmıştır.',
          source: 'Buhârî, Cihâd 93',
        },
        {
          relation: 'ilgili',
          topic: 'Mescit inşa etmenin fazileti',
          text: 'Kim Allah rızası için bir mescit inşa ederse, Allah da onun için cennette bir ev inşa eder.',
          source: 'Buhârî, Salât 65; Müslim, Mesâcid 24',
        },
      ],
    },
    birthplace: {
      name: 'Şam (Dımaşk)',
      region: 'Suriye',
      lat: 33.5138,
      lng: 36.2765,
    },
    tombLocation: {
      address: 'Arap Cami Mah., Galata Mahkemesi Sk. No:1, Arap Camii, Beyoğlu / İstanbul',
      neighborhood: 'Galata / Karaköy',
      mosqueOrComplex: 'Arap Camii',
      lat: 41.0246,
      lng: 28.9708,
      visitingNote: 'Galata’daki tarihi Arap Camii içinde Mesleme bin Abdülmelik hatırasına anılan bölüm yer alır.',
    },
    tombPhoto: {
      src: './images/arap-camii.jpg',
      alt: 'Beyoğlu Galata’daki tarihi Arap Camii ve tuğla minaresi',
      caption: '717–718 kuşatmasında Mesleme bin Abdülmelik geleneğiyle anılan Galata Arap Camii',
      attribution: 'Dosseman (Wikimedia Commons, CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Arab_Mosque_6540.jpg',
    },
    tombHistory: TOMB_HISTORIES['mesleme-bin-abdulmelik'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Mesleme b. Abdülmelik” ve “Arap Camii” maddeleri' },
      { title: 'İstanbul Sahabeleri', detail: 'Beyoğlu Bölgesi — Hz. Mesleme bin Abdülmelik', url: 'https://istanbulsahabeleri.com/tr/category/beyoglu-bolgesi-124' },
    ],
  },
  {
    id: 'amr-bin-as',
    name: 'Hz. Amr bin Âs (r.a.)',
    shortName: 'Hz. Amr bin Âs',
    titleOrKunye: 'Mısır Fatihi • Yeraltı Camii Makamı',
    district: 'Beyoğlu',
    status: 'makam',
    statusLabel: 'Makam / Hatıra',
    statusNote:
      'Amr bin Âs (r.a.) tarihsel olarak H. 43 (M. 664) yılında Mısır’ın Fustat şehrinde vefat etmiş ve Mukattam Dağı eteklerine defnedilmiştir. Karaköy Yeraltı Camii içindeki hücre onun anısına yapılmış bir makamdır.',
    birthYear: 'Mekke (Hicretten ~50 yıl önce)',
    deathYear: 'H. 43 / M. 664 (Fustat / Mısır)',
    routeOrder: 25,
    shortSummary:
      'Mısır fatihi, büyük devlet adamı ve komutan sahabi. Karaköy Yeraltı Camii içinde adına adanmış makam bulunur.',
    biography: [
      'Kureyş’in Benî Sehm kolundandır. İslam’dan önce de zekâsı, diplomasisi ve hitabetiyle tanınırdı. Hicretin 8. yılında (M. 629) Hâlid bin Velîd ve Osman bin Talha ile birlikte Medine’ye giderek Müslüman olmuştur.',
      'Hz. Ömer döneminde Filistin ve Mısır fetihlerine komuta etmiş, Fustat şehrini kurmuştur. Siyasi dehası ve askeri başarılarıyla İslam tarihinin en etkili komutanları arasında yer alır.',
    ],
    conversionToIslam: [
      'Habeşistan’da Necâşî’nin yanında bulunduğu sırada İslam’a kalbi ısınmış, ardından Mekke’den Medine’ye giderek Hâlid bin Velîd ile birlikte Hz. Peygamber’e biat etmiştir. "Geçmiş günahlarım ne olacak?" diye sorduğunda Peygamberimiz "İslam, kendisinden öncekileri siler" buyurmuştur.',
    ],
    memoriesAndLegends: [
      'Karaköy’deki Bizans döneminden kalma Kurşunlu Mahzen (Kastellion), 18. yüzyılda I. Mahmud döneminde camiye dönüştürülünce içerisinde üç makam/kabir ihya edilmiş ve bunlardan biri Mısır fatihi Amr bin Âs’a nispet edilmiştir.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik kaynaklarda ~39–40 rivayet (hadisveritabani.info tarîk kaydı: 97; oğlu Abdullah b. Amr: 1.770)',
      hadithSearchTerm: 'Amr bin Âs',
      overview:
        'Amr bin Âs’tan Kütüb-i Sitte ve Müsned’de doğrudan 39 hadis rivayet edilmiştir (yüzlerce hadis nakleden müksirûn âlimi oğlu Abdullah bin Amr bin Âs’tır). Babasının rivayetleri özellikle İslam’ın önceki günahları silmesi, içtihat, sahur ve zaruret halinde teyemmüm konularındadır.',
      narrations: HADITHS_AMR_BIN_AS,
    },
    birthplace: {
      name: 'Mekke-i Mükerreme',
      region: 'Hicaz / Suudi Arabistan',
      lat: 21.4225,
      lng: 39.8262,
    },
    tombLocation: {
      address: 'Kemankeş Karamustafa Paşa Mah., Yeraltı Camii (Kurşunlu Mahzen), Karaköy / Beyoğlu',
      neighborhood: 'Karaköy',
      mosqueOrComplex: 'Yeraltı Camii',
      lat: 41.0228,
      lng: 28.976,
      visitingNote: 'Yeraltı Camii içindeki parmaklıklı ziyaret bölümünde yer alır.',
    },
    tombPhoto: {
      src: './images/yeralti-camii-turbe-2.jpg',
      alt: 'Karaköy Yeraltı Camii içinde Hz. Amr bin Âs makamı ve Hz. Vehb bin Huşeyre’ye atfedilen yan yana sandukalar',
      caption: 'Karaköy Yeraltı Camii içinde Hz. Amr bin Âs makamı ile Hz. Vehb bin Huşeyre’nin yan yana sandukaları',
      attribution: 'Ggia (Wikimedia Commons, CC BY-SA 3.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:20110722_Yeralti_Cami_turbe_Karakoy_Istanbul_Turkey_2.jpg',
    },
    tombHistory: TOMB_HISTORIES['amr-bin-as'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Amr b. Âs” maddesi (Ahmet Önkal)' },
      { title: 'İstanbul Tarihi (İSAM)', detail: 'Yeraltı Camii makam ve kabirleri' },
      { title: 'Hadis Kitapları Arama Motoru', url: 'https://hadiskitaplari.com/hadis-arama-motoru' },
    ],
  },
  {
    id: 'vehb-bin-huseyre',
    name: 'Hz. Vehb bin Huşeyre (r.a.)',
    shortName: 'Hz. Vehb bin Huşeyre',
    titleOrKunye: 'Karaköy Yeraltı Camii Kabir/Makamı',
    district: 'Beyoğlu',
    status: 'rivayet',
    statusLabel: 'Tarihsel Rivayet',
    statusNote:
      'Karaköy Yeraltı Camii içinde, İstanbul kuşatmaları sırasında şehit düştüğü rivayet edilerek kabri/makamı ihya edilen zattır. 18. yüzyılda Nakşibendî şeyhlerinin manevi işaretiyle yeri tespit edildiği nakledilir.',
    deathYear: '7. yüzyıl (Rivayet)',
    routeOrder: 26,
    shortSummary:
      'Karaköy Yeraltı Camii içinde kabri/makamı bulunan ve ilk İstanbul kuşatmalarında şehit düştüğü rivayet edilen sahabe.',
    biography: [
      'İstanbul kuşatmalarına katılan mücahitler arasında yer aldığı ve Haliç girişindeki Galata kalesi/mahzeni civarında şehit düştüğü rivayet edilir.',
      '1752–1756 yılları arasında I. Mahmud tarafından Kurşunlu Mahzen’in camiye çevrilmesi sırasında kabri ihya edilerek ziyarete açılmıştır.',
    ],
    conversionToIslam: [
      'Erken dönem İslam ordularıyla sefere katılan sahabe ve mücahitlerden kabul edilir.',
    ],
    memoriesAndLegends: [
      'Galata surlarının ve Haliç zincirinin bulunduğu bu stratejik noktada, İslam ordusunun öncü birlikleriyle birlikte çarpışırken şehit düştüğü anlatılır.',
    ],
    hadithSection: {
      totalInSources:
        'Klasik hadis mecmualarında müstakil râvi kaydı bulunmamaktadır; aşağıda ilgili sahih hadisler derlenmiştir.',
      overview:
        'Klasik hadis mecmualarında Vehb bin Huşeyre adıyla müstakil bir rivayet yer almamaktadır; Yeraltı Camii geleneği içinde deniz gazası ve şehadet hadisleriyle anılır.',
      narrations: [
        {
          relation: 'ilgili',
          topic: 'Deniz seferinde şehit olmanın fazileti',
          text: 'Deniz savaşında şehit olanın sevabı, karada şehit olanın iki katıdır.',
          source: 'İbn Mâce, Cihâd 10',
        },
        {
          relation: 'ilgili',
          topic: 'Deniz gazalarının ilk öncüleri',
          text: 'Ümmetimden deniz gazasına ilk çıkacak ordu cenneti hak etmiştir.',
          source: 'Buhârî, Cihâd 93',
        },
        {
          relation: 'ilgili',
          topic: 'Allah yolunda şehit düşenin mertebesi',
          text: 'Allah yolunda yaralanan her kimse, kıyamet gününde yarası kan renginde, kokusu ise misk kokusu olarak diriltilir.',
          source: 'Buhârî, Cihâd 10; Müslim, İmâre 103',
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
      address: 'Kemankeş Karamustafa Paşa Mah., Yeraltı Camii, Karaköy / Beyoğlu',
      neighborhood: 'Karaköy',
      mosqueOrComplex: 'Yeraltı Camii',
      lat: 41.02285,
      lng: 28.9761,
    },
    tombPhoto: {
      src: './images/yeralti-camii-turbe-2.jpg',
      alt: 'Karaköy Yeraltı Camii içinde Hz. Amr bin Âs ve Hz. Vehb bin Huşeyre’ye atfedilen iki yan yana sanduka',
      caption: 'Karaköy Yeraltı Camii içinde Hz. Vehb bin Huşeyre ve Hz. Amr bin Âs makam sandukaları',
      attribution: 'Ggia (Wikimedia Commons, CC BY-SA 3.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:20110722_Yeralti_Cami_turbe_Karakoy_Istanbul_Turkey_2.jpg',
    },
    tombHistory: TOMB_HISTORIES['vehb-bin-huseyre'],
    sources: [
      { title: 'Hüseyin Ayvansarâyî', detail: 'Hadîkatü’l-Cevâmi (Yeraltı Camii bahsi)' },
      { title: 'TDV İslam Ansiklopedisi', detail: '“Yeraltı Camii” maddesi' },
    ],
  },
  {
    id: 'sufyan-ibn-i-uyeyne',
    name: 'Hz. Süfyan İbn-i Uyeyne (r.a.)',
    shortName: 'Hz. Süfyan İbn-i Uyeyne',
    titleOrKunye: 'Tebeü’t-Tâbiîn’in Büyük Muhaddisi • Yeraltı Camii Makamı',
    district: 'Beyoğlu',
    status: 'makam',
    statusLabel: 'Makam / Hatıra',
    statusNote:
      'Süfyân bin Uyeyne (H. 107–198 / M. 725–814) sahabe değil, Tebeü’t-Tâbiîn neslinin en büyük hadis ve tefsir âlimlerindendir ve Mekke’de vefat etmiştir. Karaköy Yeraltı Camii’ndeki yer onun adına kurulmuş bir makamdır.',
    birthYear: 'H. 107 / M. 725 (Kûfe)',
    deathYear: 'H. 198 / M. 814 (Mekke)',
    routeOrder: 27,
    shortSummary:
      'Hicaz bölgesinin büyük hadis otoritesi (Tebeü’t-Tâbiîn). Karaköy Yeraltı Camii içinde adına adanmış makam bulunur.',
    biography: [
      'H. 107 yılında Kûfe’de doğmuş, daha sonra Mekke’ye yerleşerek uzun yıllar orada hadis okutmuştur. İmam Şâfiî ve Ahmed bin Hanbel gibi büyük imamların hocalarındandır.',
      'Yetmiş kez hacca gittiği, Zührî başta olmak üzere seksenin üzerinde tâbiîn âliminden hadis dinlediği kaydedilir. H. 198’de Mekke’de vefat etmiştir.',
    ],
    conversionToIslam: [
      'İslam âlimi bir ailede Kûfe’de dünyaya gelmiş, ömrünü hadis ilmine vakfetmiştir.',
    ],
    memoriesAndLegends: [
      'İmam Şâfiî onun için "Mâlik ve Süfyân olmasaydı Hicaz’da ilim yok olurdu" demiştir. Karaköy Yeraltı Camii camiye dönüştürülürken içindeki üçüncü makam bu büyük muhaddise nispet edilmiştir.',
    ],
    hadithSection: {
      totalInSources:
        'Tebeü’t-Tâbiîn muhaddisi olarak hadisveritabani.info sened kaydında 4.138 isnad halkasında yer alır (H. 107–198)',
      hadithSearchTerm: 'Süfyan bin Uyeyne',
      overview:
        'Süfyân bin Uyeyne bizzat sahabe değil, Kütüb-i Sitte’nin en güvenilir (sika) râvi halkalarından biridir; başta Hadîsü’r-Rahme ve "Ameller niyetlere göredir" hadisi olmak üzere binlerce sahih hadis onun isnad zinciriyle günümüze ulaşmıştır.',
      narrations: HADITHS_SUFYAN_UYEYNE,
    },
    birthplace: {
      name: 'Kûfe',
      region: 'Irak',
      lat: 32.0289,
      lng: 44.4008,
    },
    tombLocation: {
      address: 'Kemankeş Karamustafa Paşa Mah., Yeraltı Camii, Karaköy / Beyoğlu',
      neighborhood: 'Karaköy',
      mosqueOrComplex: 'Yeraltı Camii',
      lat: 41.02275,
      lng: 28.9759,
    },
    tombPhoto: {
      src: './images/yeralti-camii-turbe-1.jpg',
      alt: 'Karaköy Yeraltı Camii içindeki Hazret-i Süfyan bin Uyeyne makam hücresi ve hat levhası',
      caption: 'Karaköy Yeraltı Camii içindeki Hazret-i Süfyan İbn-i Uyeyne makam bölümü',
      attribution: 'Ggia (Wikimedia Commons, CC BY-SA 3.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:20110722_Yeralti_Cami_turbe_Karakoy_Istanbul_Turkey_1.jpg',
    },
    tombHistory: TOMB_HISTORIES['sufyan-ibn-i-uyeyne'],
    sources: [
      { title: 'TDV İslam Ansiklopedisi', detail: '“Süfyân b. Uyeyne” maddesi (Mustafa Karataş)' },
      { title: 'TDV İslam Ansiklopedisi', detail: '“Yeraltı Camii” maddesi' },
      { title: 'Hadis Kitapları Arama Motoru', url: 'https://hadiskitaplari.com/hadis-arama-motoru' },
    ],
  },
];
