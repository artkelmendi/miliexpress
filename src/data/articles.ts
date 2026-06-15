import type { CategorySlug } from "./categories";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string };

export interface Article {
  id: string;
  slug: string;
  category: CategorySlug;
  title: string;
  dek: string; // standfirst / excerpt
  body: Block[];
  author: string;
  authorRole: string;
  date: string; // ISO
  location: string;
  imageSeed: string; // deterministic cover image
  imageAlt: string;
  tags: string[];
  featured?: boolean;
  prominence: "lead" | "sub" | "standard";
}

// NOTE: Përmbajtja është ilustruese për qëllime demonstrimi. Emrat dhe
// ngjarjet janë fiktive dhe nuk i referohen personave realë.
export const articles: Article[] = [
  {
    id: "a01",
    slug: "buxheti-2027-investimet-kapitale-rritje",
    category: "politike",
    title:
      "Qeveria paraqet buxhetin e vitit 2027: investime rekord në infrastrukturë dhe shëndetësi",
    dek: "Plani prej 4.1 miliardë eurosh parasheh rritje të pagave në sektorin publik dhe një fond të ri për dixhitalizimin e shërbimeve, ndërsa opozita paralajmëron debat të ashpër në Kuvend.",
    body: [
      {
        type: "p",
        text: "Qeveria ka paraqitur të hënën projektbuxhetin për vitin 2027, një paketë financiare prej 4.1 miliardë eurosh që, sipas kabinetit, vendos investimet kapitale në qendër të prioriteteve. Ministria e Financave njoftoi se rreth një e katërta e shpenzimeve do të drejtohet drejt projekteve infrastrukturore dhe modernizimit të sistemit shëndetësor.",
      },
      {
        type: "p",
        text: "Ministri i Financave tha gjatë prezantimit se buxheti ndërtohet mbi një projeksion rritjeje ekonomike prej 4.2 për qind, të mbështetur kryesisht nga konsumi i brendshëm dhe një valë e re investimesh të huaja. Sipas tij, deficiti pritet të mbahet brenda kufirit prej tre për qind të Bruto Produktit Vendor.",
      },
      {
        type: "quote",
        text: "Ky është buxheti i investimeve, jo i premtimeve. Çdo euro e planifikuar ka një projekt të lidhur dhe një afat të qartë realizimi.",
        cite: "Ministri i Financave, gjatë prezantimit në Kuvend",
      },
      {
        type: "h2",
        text: "Rritja e pagave dhe fondi për dixhitalizim",
      },
      {
        type: "p",
        text: "Ndër pikat më të diskutuara është rritja prej shtatë për qind e pagave në administratën publike, e cila do të prekë mësimdhënësit, personelin shëndetësor dhe shërbyesit civilë. Po ashtu, parashihet themelimi i një fondi prej 80 milionë eurosh për dixhitalizimin e shërbimeve administrative, me objektivin që deri në fund të vitit 2028 mbi 90 për qind e shërbimeve të ofrohen online.",
      },
      {
        type: "p",
        text: "Opozita reagoi menjëherë, duke e cilësuar buxhetin si 'elektoral' dhe duke kërkuar transparencë mbi burimet e financimit. Përfaqësues të grupeve parlamentare paralajmëruan mbi 200 amendamente, gjë që pritet ta zgjasë debatin buxhetor deri në fund të muajit.",
      },
      {
        type: "p",
        text: "Analistët ekonomikë mbeten të kujdesshëm. Sipas tyre, sfida kryesore nuk është planifikimi i shpenzimeve, por kapaciteti i institucioneve për t'i realizuar projektet brenda afateve, duke pasur parasysh nivelin e ulët historik të ekzekutimit të investimeve kapitale.",
      },
    ],
    author: "Arta Krasniqi",
    authorRole: "Korrespondente për politikën",
    date: "2026-06-15T07:10:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-buxheti",
    imageAlt: "Salla e Kuvendit gjatë një seance plenare",
    tags: ["Buxheti", "Kuvendi", "Ekonomi", "Qeveria"],
    featured: true,
    prominence: "lead",
  },
  {
    id: "a02",
    slug: "marreveshja-energjia-diellore-rajon",
    category: "ekonomi",
    title:
      "Nënshkruhet marrëveshja për parkun më të madh diellor në rajon",
    dek: "Projekti prej 220 megavatësh pritet të furnizojë mbi 120 mijë familje dhe të ulë varësinë nga importi i energjisë gjatë muajve të verës.",
    body: [
      {
        type: "p",
        text: "Një konsorcium ndërkombëtar ka nënshkruar marrëveshjen për ndërtimin e parkut diellor me kapacitet 220 megavatë, që do të ngrihet në një sipërfaqe prej mbi 300 hektarësh. Autoritetet e quajtën projektin 'një hap historik' drejt pavarësisë energjetike.",
      },
      {
        type: "p",
        text: "Sipas planit, ndërtimi do të nisë në tremujorin e fundit të këtij viti dhe faza e parë pritet të vihet në funksion brenda 18 muajve. Investimi i përgjithshëm kalon vlerën e 180 milionë eurove, pjesa më e madhe e të cilave sigurohet përmes kredive të buta nga institucione financiare ndërkombëtare.",
      },
      {
        type: "quote",
        text: "Për herë të parë po ndërtojmë kapacitete që nuk varen nga moti i keq apo nga çmimet e paqëndrueshme të tregut rajonal.",
        cite: "Drejtori i operatorit të transmisionit",
      },
      {
        type: "p",
        text: "Ekspertët e energjisë vlerësojnë se projekti mund të mbulojë deri në tetë për qind të konsumit vjetor, megjithëse paralajmërojnë se ruajtja e energjisë mbetet sfidë. Pa bateri ose hidrocentrale me pompim, prodhimi i tepërt gjatë ditës rrezikon të mbetet i pashfrytëzuar.",
      },
      {
        type: "p",
        text: "Banorët e zonës ku do të ndërtohet parku kanë shprehur mbështetje, por kërkojnë garanci për punësimin lokal dhe kompensim të drejtë për tokën. Komuna ka premtuar se të paktën 40 për qind e fuqisë punëtore gjatë ndërtimit do të sigurohet nga rajoni.",
      },
    ],
    author: "Driton Berisha",
    authorRole: "Redaktor i ekonomisë",
    date: "2026-06-14T16:30:00Z",
    location: "Gjakovë",
    imageSeed: "kronika-diell",
    imageAlt: "Panele diellore të rreshtuara në një fushë të hapur",
    tags: ["Energjia", "Investime", "Mjedis"],
    prominence: "sub",
  },
  {
    id: "a03",
    slug: "kombetarja-fiton-kualifikuese-evropiane",
    category: "sport",
    title:
      "Kombëtarja siguron fitore dramatike në minutën e fundit dhe afrohet me kualifikimin",
    dek: "Goli i shënuar në kohën shtesë e dërgon ekipin në vendin e dytë të grupit, një hap larg fazës finale të kampionatit evropian.",
    body: [
      {
        type: "p",
        text: "Në një ndeshje me tension deri në sekondat e fundit, Kombëtarja arriti një fitore 2:1 falë golit të shënuar në minutën e 94-të. Tri pikët e ngjisin ekipin në vendin e dytë të grupit, duke mbajtur gjallë ëndrrën për një kualifikim të drejtpërdrejtë.",
      },
      {
        type: "p",
        text: "Stadiumi, me mbi 13 mijë tifozë, shpërtheu në festë kur sulmuesi i ri kapi një top të shpërndarë në zonë dhe e dërgoi në rrjetë. Ishte goli i tij i tretë në tri ndeshjet e fundit, performancë që po e kthen në zbulimin e këtij sezoni.",
      },
      {
        type: "quote",
        text: "Këta djem nuk dorëzohen kurrë. E thashë para ndeshjes: do të luftojmë deri në sekondën e fundit — dhe e bënë.",
        cite: "Trajneri i Kombëtares",
      },
      {
        type: "p",
        text: "Ndeshja e radhës, jashtë fushe, do të jetë vendimtare. Një rezultat pozitiv do të mjaftonte për të siguruar të paktën vendin në 'play-off', ndërsa një fitore mund të hapte derën e kualifikimit direkt për herë të parë në dekadën e fundit.",
      },
    ],
    author: "Genc Vata",
    authorRole: "Korrespondent sportiv",
    date: "2026-06-14T21:05:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-stadiumi",
    imageAlt: "Stadium futbolli i ndriçuar gjatë një ndeshjeje nate",
    tags: ["Futboll", "Kombëtarja", "Kualifikueset"],
    prominence: "sub",
  },
  {
    id: "a04",
    slug: "samiti-rajonal-tregtia-lire",
    category: "bote",
    title:
      "Samiti rajonal mbyllet me marrëveshje për heqjen e barrierave tregtare",
    dek: "Gjashtë vende dakordohen për njohjen e ndërsjellë të dokumenteve doganore, një hap që pritet të shkurtojë radhët në pikat kufitare.",
    body: [
      {
        type: "p",
        text: "Liderët e gjashtë vendeve të rajonit kanë mbyllur samitin dyditor me një deklaratë të përbashkët që parasheh njohjen e ndërsjellë të dokumenteve doganore dhe certifikatave të origjinës. Marrëveshja synon të lehtësojë qarkullimin e mallrave dhe të ulë kohën e pritjes në kufij.",
      },
      {
        type: "p",
        text: "Sipas tekstit të deklaratës, deri në fund të vitit do të ngrihet një platformë e përbashkët dixhitale për shkëmbimin e të dhënave doganore në kohë reale. Tregtarët e kanë pritur me kënaqësi lajmin, duke vlerësuar se radhët shumëorëshe në kufij u kushtojnë bizneseve miliona euro çdo vit.",
      },
      {
        type: "p",
        text: "Megjithatë, disa çështje të ndjeshme mbetën të hapura. Bujqësia dhe standardet fitosanitare nuk u përfshinë në marrëveshje, duke reflektuar shqetësimet e disa vendeve për konkurrencën në tregjet vendore.",
      },
      {
        type: "p",
        text: "Diplomatë të pranishëm e cilësuan samitin si 'pragmatik', duke theksuar se bashkëpunimi ekonomik po përparon edhe atje ku çështjet politike mbeten të ngrira. Takimi i radhës është planifikuar për vjeshtë.",
      },
    ],
    author: "Elira Hoxha",
    authorRole: "Redaktore e rubrikës ndërkombëtare",
    date: "2026-06-13T18:45:00Z",
    location: "Tiranë",
    imageSeed: "kronika-samiti",
    imageAlt: "Flamuj kombëtarë të rreshtuar para një salle konferencash",
    tags: ["Diplomaci", "Tregtia", "Rajoni"],
    prominence: "sub",
  },
  {
    id: "a05",
    slug: "startup-vendor-investim-inteligjence-artificiale",
    category: "teknologji",
    title:
      "Startup-i vendor siguron 6 milionë euro për platformën e tij me inteligjencë artificiale",
    dek: "Kompania e themeluar nga tre inxhinierë të rinj zhvillon mjete që ndihmojnë bizneset e vogla të automatizojnë shërbimin ndaj klientit në gjuhën shqipe.",
    body: [
      {
        type: "p",
        text: "Një startup teknologjik me bazë në Prishtinë ka mbyllur një rrumbullakim financimi prej 6 milionë eurosh, të udhëhequr nga një fond ndërkombëtar i specializuar në teknologji. Kompania zhvillon një platformë me inteligjencë artificiale që u mundëson bizneseve të vogla të automatizojnë komunikimin me klientët në gjuhën shqipe.",
      },
      {
        type: "p",
        text: "Themeluesit thanë se fondet do të përdoren për të zgjeruar ekipin inxhinierik dhe për të hyrë në tregjet fqinje. Platforma aktualisht përdoret nga mbi 400 biznese dhe përpunon qindra mijëra mesazhe në muaj.",
      },
      {
        type: "quote",
        text: "Teknologjia globale shpesh e harron shqipen. Ne po ndërtojmë mjete që e kuptojnë kontekstin tonë, jo një përkthim të përafërt.",
        cite: "Bashkëthemeluesja e kompanisë",
      },
      {
        type: "p",
        text: "Investimi konsiderohet si një nga më të mëdhenjtë e kohëve të fundit për një kompani teknologjike vendore dhe shihet si shenjë se ekosistemi lokal po piqet. Ekspertët theksojnë se sfida tjetër do të jetë mbajtja e talenteve, që shpesh tërhiqen nga oferta jashtë vendit.",
      },
    ],
    author: "Rina Maloku",
    authorRole: "Gazetare për teknologjinë",
    date: "2026-06-13T10:20:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-startup",
    imageAlt: "Ekip i ri duke punuar para ekraneve në një hapësirë moderne",
    tags: ["Startup", "Inteligjencë Artificiale", "Investime"],
    prominence: "standard",
  },
  {
    id: "a06",
    slug: "festivali-filmit-cmimi-madh",
    category: "kulture",
    title:
      "Filmi shqiptar fiton çmimin e madh në festivalin ndërkombëtar",
    dek: "Drama e regjisorit të ri, e xhiruar tërësisht në një fshat malor, u vlerësua nga juria për 'sinqeritetin e rrallë dhe forcën e imazhit'.",
    body: [
      {
        type: "p",
        text: "Një film shqiptar ka fituar çmimin kryesor në një nga festivalet më prestigjioze të kontinentit, duke u bërë kështu prodhimi i parë vendor që e merr këtë vlerësim në historinë e ngjarjes. Drama, e xhiruar tërësisht në një fshat malor, ndjek historinë e një familjeje që përballet me largimin masiv nga vendlindja.",
      },
      {
        type: "p",
        text: "Juria ndërkombëtare e vlerësoi filmin për 'sinqeritetin e rrallë dhe forcën e imazhit', duke veçuar gjithashtu interpretimin e aktorëve joprofesionistë, banorë realë të fshatit ku u xhirua.",
      },
      {
        type: "p",
        text: "Regjisori, vetëm 29 vjeç, e dedikoi çmimin 'të gjithë atyre që ikën dhe atyre që zgjodhën të rrinë'. Filmi pritet të shfaqet në sallat vendore muajin e ardhshëm, ndërsa tashmë ka tërhequr interesin e distributorëve të huaj.",
      },
    ],
    author: "Blerim Gashi",
    authorRole: "Kritik kulturor",
    date: "2026-06-12T20:00:00Z",
    location: "Tiranë",
    imageSeed: "kronika-film",
    imageAlt: "Sallë kinemaje me ekran të ndriçuar dhe ulëse të kuqe",
    tags: ["Film", "Festival", "Kulturë"],
    prominence: "standard",
  },
  {
    id: "a07",
    slug: "reforma-arsimi-kurrikula-dixhitale",
    category: "politike",
    title:
      "Reforma e re në arsim: kodimi dhe mendimi kritik hyjnë në kurrikulën bazë",
    dek: "Ministria e Arsimit prezanton ndryshimet që do të zbatohen nga viti i ardhshëm shkollor, duke synuar përgatitjen e nxënësve për tregun e punës.",
    body: [
      {
        type: "p",
        text: "Ministria e Arsimit ka prezantuar një reformë të kurrikulës që fut lëndë të reja për kodimin, edukimin financiar dhe mendimin kritik, duke nisur nga klasa e gjashtë. Ndryshimet do të zbatohen nga viti i ardhshëm shkollor, fillimisht në një grup shkollash pilot.",
      },
      {
        type: "p",
        text: "Sipas ministrisë, reforma synon të zvogëlojë hendekun mes asaj që mësohet në shkollë dhe kërkesave të tregut të punës. Mësimdhënësit do të kalojnë nëpër trajnime të dedikuara gjatë verës.",
      },
      {
        type: "p",
        text: "Sindikatat e arsimit e pritën reformën me skepticizëm të matur, duke kërkuar garanci për pajisjet dhe infrastrukturën dixhitale, sidomos në zonat rurale ku shumë shkolla ende përballen me mungesa themelore.",
      },
    ],
    author: "Arta Krasniqi",
    authorRole: "Korrespondente për politikën",
    date: "2026-06-12T09:15:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-arsimi",
    imageAlt: "Nxënës në klasë duke punuar para kompjuterëve",
    tags: ["Arsimi", "Reforma", "Teknologji"],
    prominence: "standard",
  },
  {
    id: "a08",
    slug: "inflacioni-ngadalesohet-cmimet-ushqimore",
    category: "ekonomi",
    title:
      "Inflacioni ngadalësohet, por çmimet e ushqimeve mbeten të larta",
    dek: "Të dhënat e fundit tregojnë rënie të normës vjetore të inflacionit në 2.9 për qind, megjithëse shporta ushqimore vazhdon të rëndojë mbi familjet.",
    body: [
      {
        type: "p",
        text: "Norma vjetore e inflacionit ka rënë në 2.9 për qind, sipas të dhënave më të fundit, duke shënuar nivelin më të ulët në dy vitet e fundit. Ngadalësimi i përgjithshëm i çmimeve i atribuohet kryesisht uljes së kostove të energjisë dhe transportit.",
      },
      {
        type: "p",
        text: "Megjithatë, çmimet e ushqimeve mbeten dukshëm më të larta se një vit më parë. Bukë, vaj dhe produkte të qumështit vazhdojnë të rëndojnë mbi buxhetin familjar, sidomos për familjet me të ardhura të ulëta.",
      },
      {
        type: "quote",
        text: "Numri i përgjithshëm tregon stabilizim, por familjet e ndjejnë presionin atje ku shpenzojnë më shumë — në tavolinën e tyre.",
        cite: "Analist ekonomik",
      },
      {
        type: "p",
        text: "Banka qendrore sinjalizoi se mund të mbajë normat e interesit të pandryshuara në mbledhjen e radhës, duke pritur konfirmim se tendenca rënëse e inflacionit është e qëndrueshme.",
      },
    ],
    author: "Driton Berisha",
    authorRole: "Redaktor i ekonomisë",
    date: "2026-06-11T11:40:00Z",
    location: "Tiranë",
    imageSeed: "kronika-treg",
    imageAlt: "Tezgë me fruta dhe perime në një treg të hapur",
    tags: ["Inflacioni", "Çmimet", "Familjet"],
    prominence: "standard",
  },
  {
    id: "a09",
    slug: "opinion-demokracia-dixhitale-besimi",
    category: "opinion",
    title: "Demokracia në epokën e algoritmit: kush e ushqen besimin tonë?",
    dek: "Kur informacioni filtrohet nga makina, përgjegjësia për një debat publik të shëndetshëm bie mbi qytetarin po aq sa mbi institucionet.",
    body: [
      {
        type: "p",
        text: "Çdo mëngjes, miliona qytetarë e nisin ditën duke lexuar atë që një algoritëm ka vendosur t'u tregojë. Ky fakt, dikur kurioz, sot është bërë strukturë themelore e jetës sonë publike. Pyetja nuk është më nëse teknologjia ndikon në opinionin tonë, por sa thellë.",
      },
      {
        type: "p",
        text: "Problemi nuk qëndron te teknologjia në vetvete. Qëndron te iluzioni se neutraliteti ekziston. Çdo radhitje lajmesh është një zgjedhje editoriale e maskuar si matematikë. Kur i besojmë verbërisht, ne nuk po heqim dorë nga gjykimi — po ia delegojmë atë dikujt që nuk e shohim.",
      },
      {
        type: "quote",
        text: "Një shoqëri që nuk e di se kush ia formëson vëmendjen, e ka humbur gjysmën e betejës për lirinë.",
      },
      {
        type: "p",
        text: "Përgjigjja nuk është nostalgjia për një të kaluar pa ekrane. Është edukimi mediatik si kompetencë qytetare, transparenca e platformave si detyrim ligjor, dhe një shtyp i pavarur që mban gjallë zakonin e vështirë të verifikimit. Besimi nuk ndërtohet me makina; ndërtohet me institucione që e meritojnë atë.",
      },
    ],
    author: "Valon Murati",
    authorRole: "Editorialist",
    date: "2026-06-11T08:00:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-opinion",
    imageAlt: "Person duke lexuar lajme në telefon në një mjedis urban",
    tags: ["Opinion", "Media", "Demokraci"],
    prominence: "standard",
  },
  {
    id: "a10",
    slug: "ndotja-ajri-qytetet-masa-emergjente",
    category: "bote",
    title: "Qytetet evropiane marrin masa emergjente kundër ndotjes së ajrit",
    dek: "Disa metropole kufizojnë qarkullimin e automjeteve gjatë ditëve me ndotje të lartë, ndërsa kërkesa për transport publik shënon rritje rekord.",
    body: [
      {
        type: "p",
        text: "Disa qytete të mëdha evropiane kanë vendosur kufizime të përkohshme në qarkullimin e automjeteve, pasi nivelet e ndotjes së ajrit kaluan kufijtë e rekomanduar nga organizatat shëndetësore. Masat përfshijnë ndalimin e mjeteve të vjetra dhe uljen e tarifave të transportit publik.",
      },
      {
        type: "p",
        text: "Autoritetet shëndetësore paralajmëruan grupet e ndjeshme — fëmijët, të moshuarit dhe personat me probleme respiratore — të kufizojnë daljet jashtë gjatë orëve të pikut. Disa shkolla pezulluan aktivitetet sportive në natyrë.",
      },
      {
        type: "p",
        text: "Eksperti i mjedisit theksuan se episodet e tilla po bëhen më të shpeshta dhe kërkojnë zgjidhje afatgjata, jo vetëm masa emergjente. Investimet në transportin elektrik dhe zonat e gjelbra mbeten, sipas tyre, rruga e vetme e qëndrueshme.",
      },
    ],
    author: "Elira Hoxha",
    authorRole: "Redaktore e rubrikës ndërkombëtare",
    date: "2026-06-10T14:25:00Z",
    location: "Bruksel",
    imageSeed: "kronika-qyteti",
    imageAlt: "Pamje qyteti me mjegull dhe trafik në orët e pikut",
    tags: ["Mjedis", "Shëndet", "Qytetet"],
    prominence: "standard",
  },
  {
    id: "a11",
    slug: "basketboll-finalja-kampionatit-vendor",
    category: "sport",
    title: "Finalja e kampionatit të basketbollit shkon në ndeshjen e pestë",
    dek: "Pas një serie të barabartë, titulli do të vendoset në një ndeshje të vetme, me dy ekipet që ndajnë nga dy fitore.",
    body: [
      {
        type: "p",
        text: "Finalja e kampionatit vendor të basketbollit do të vendoset në ndeshjen e pestë dhe të fundit, pasi ekipi mysafir barazoi serinë me një fitore bindëse në fushën e vet. Tani të dyja skuadrat kanë nga dy fitore secila.",
      },
      {
        type: "p",
        text: "Ndeshja vendimtare do të luhet të dielën, në një sallë që pritet të mbushet plot. Biletat u shitën brenda pak orësh, dëshmi e interesit të madh që ka rikthyer ky finalizim i ekuilibruar.",
      },
      {
        type: "p",
        text: "Lojtari më i mirë i serisë deri tani ka qenë playmakeri vendas, me mesatare prej 24 pikësh për ndeshje. Trajnerët e të dyja ekipeve e pranuan se presioni psikologjik do të luajë rol vendimtar në duelin e fundit.",
      },
    ],
    author: "Genc Vata",
    authorRole: "Korrespondent sportiv",
    date: "2026-06-10T19:50:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-basket",
    imageAlt: "Sallë basketbolli me tifozë gjatë një ndeshjeje",
    tags: ["Basketboll", "Kampionati", "Finalja"],
    prominence: "standard",
  },
  {
    id: "a12",
    slug: "telefonat-inteligjente-bateria-revolucion",
    category: "teknologji",
    title: "Bateritë e gjeneratës së re premtojnë tri ditë autonomi",
    dek: "Prodhuesit prezantojnë teknologjinë e re që, sipas tyre, mund t'i japë fund ankthit të përditshëm të karikimit.",
    body: [
      {
        type: "p",
        text: "Disa prodhues të mëdhenj kanë prezantuar gjeneratën e re të baterive për telefonat inteligjentë, që premtojnë deri në tri ditë autonomi me një karikim të vetëm. Teknologjia bazohet në një material të ri që rrit densitetin e energjisë pa shtuar peshën.",
      },
      {
        type: "p",
        text: "Sipas demonstrimeve, bateritë e reja ruajnë mbi 90 për qind të kapacitetit edhe pas dy vitesh përdorimi intensiv, një përmirësim i ndjeshëm krahasuar me modelet aktuale që degradojnë më shpejt.",
      },
      {
        type: "p",
        text: "Ekspertët mbeten të rezervuar derisa teknologjia të testohet në kushte reale dhe në shkallë të gjerë. Çmimi fillestar pritet të jetë i lartë, por analistët presin ulje të shpejtë sapo prodhimi masiv të nisë.",
      },
    ],
    author: "Rina Maloku",
    authorRole: "Gazetare për teknologjinë",
    date: "2026-06-09T13:05:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-telefon",
    imageAlt: "Telefon inteligjent duke u karikuar mbi një tavolinë",
    tags: ["Telefonat", "Bateritë", "Inovacion"],
    prominence: "standard",
  },
  {
    id: "a13",
    slug: "ekspozita-trashegimia-arkeologjike",
    category: "kulture",
    title:
      "Ekspozita e re nxjerr në dritë thesare arkeologjike të padokumentuara",
    dek: "Mbi 200 objekte, shumë prej tyre të ekspozuara për herë të parë, tregojnë historinë e qytetërimeve të hershme në rajon.",
    body: [
      {
        type: "p",
        text: "Muzeu Kombëtar ka hapur një ekspozitë të re që sjell mbi 200 objekte arkeologjike, shumë prej tyre të zbuluara gjatë gërmimeve të dekadës së fundit dhe të paekspozuara më parë për publikun. Koleksioni mbulon një periudhë prej mbi dy mijë vjetësh.",
      },
      {
        type: "p",
        text: "Ndër objektet më të rëndësishme janë qeramika e punuar me dorë, stoli prej bronzi dhe mbishkrime që, sipas studiuesve, hedhin dritë të re mbi rrjetet tregtare të lashtësisë në rajon.",
      },
      {
        type: "p",
        text: "Drejtuesit e muzeut shpresojnë se ekspozita do të tërheqë jo vetëm vizitorë vendorë, por edhe turistë e studiues të huaj. Ajo do të qëndrojë e hapur për gjashtë muaj, e shoqëruar me leksione dhe punëtori për shkollat.",
      },
    ],
    author: "Blerim Gashi",
    authorRole: "Kritik kulturor",
    date: "2026-06-08T10:30:00Z",
    location: "Tiranë",
    imageSeed: "kronika-muzeu",
    imageAlt: "Objekte arkeologjike të ekspozuara në vitrina muzeu",
    tags: ["Histori", "Arkeologji", "Muze"],
    prominence: "standard",
  },
  {
    id: "a14",
    slug: "bujqesia-subvencionet-fermeret-rinj",
    category: "ekonomi",
    title: "Skema e re e subvencioneve synon t'i kthejë të rinjtë te bujqësia",
    dek: "Programi ofron grante deri në 30 mijë euro për fermerët nën 40 vjeç që investojnë në prodhim modern dhe teknologji bujqësore.",
    body: [
      {
        type: "p",
        text: "Ministria e Bujqësisë ka lançuar një skemë të re subvencionesh që u dedikohet fermerëve të rinj, me grante që arrijnë deri në 30 mijë euro. Objektivi i deklaruar është të frenohet braktisja e fshatit dhe të rinohet fuqia punëtore në sektorin bujqësor.",
      },
      {
        type: "p",
        text: "Aplikuesit duhet të jenë nën moshën 40 vjeç dhe të paraqesin një plan biznesi që përfshin teknologji moderne, sisteme ujitjeje efikase ose prodhim organik. Përparësi do t'u jepet projekteve që krijojnë vende pune.",
      },
      {
        type: "p",
        text: "Organizatat e fermerëve e mirëpritën nismën, por kërkuan thjeshtësimin e procedurave burokratike, që shpesh dekurajojnë aplikuesit. Sipas tyre, suksesi do të varet nga shpejtësia e disbursimit të fondeve.",
      },
    ],
    author: "Driton Berisha",
    authorRole: "Redaktor i ekonomisë",
    date: "2026-06-08T08:45:00Z",
    location: "Pejë",
    imageSeed: "kronika-bujqesi",
    imageAlt: "Fermer i ri duke punuar në një fushë të gjelbër",
    tags: ["Bujqësi", "Subvencione", "Të rinjtë"],
    prominence: "standard",
  },
  {
    id: "a15",
    slug: "opinion-qyteti-i-kembesoreve",
    category: "opinion",
    title: "Qyteti që u kthen rrugët këmbësorëve, u kthen jetën banorëve",
    dek: "Investimi më i mençur urban nuk është një unazë e re rrugore, por një shesh ku fëmijët mund të luajnë pa frikë.",
    body: [
      {
        type: "p",
        text: "Për dekada, qytetet tona u ndërtuan për makinat. Çdo metër katror i fituar nga trotuari u kthye në korsi, çdo shesh u shndërrua në parking. Rezultati është i dukshëm: zhurmë, ndotje dhe një hapësirë publike që e ke vetëm kur kalon me shpejtësi.",
      },
      {
        type: "p",
        text: "Eksperienca e qyteteve që guxuan të ndryshojnë tregon të kundërtën e frikës fillestare. Atje ku rrugët iu kthyen këmbësorëve, bizneset lokale lulëzuan, vlera e pronave u rrit dhe, mbi të gjitha, njerëzit nisën sërish të takohen.",
      },
      {
        type: "quote",
        text: "Një qytet matet nga sa i sigurt ndihet një fëmijë tetëvjeçar duke ecur vetëm nëpër të.",
      },
      {
        type: "p",
        text: "Ndryshimi nuk kërkon buxhete marramendëse. Kërkon vullnet politik dhe guximin për t'u thënë jo presioneve afatshkurtra. Hapësira publike nuk është luks; është infrastruktura më e rëndësishme e një shoqërie që ende beson te jeta e përbashkët.",
      },
    ],
    author: "Valon Murati",
    authorRole: "Editorialist",
    date: "2026-06-07T08:00:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-sheshi",
    imageAlt: "Shesh i gjelbër urban me njerëz duke ecur",
    tags: ["Opinion", "Urbanizëm", "Qytetet"],
    prominence: "standard",
  },
  {
    id: "a16",
    slug: "turizmi-veror-rekord-bregdeti",
    category: "ekonomi",
    title: "Sezoni turistik nis me rezervime rekord në bregdet",
    dek: "Operatorët raportojnë rritje dyshifrore të kërkesës, ndërsa sfida mbetet infrastruktura dhe menaxhimi i mbeturinave.",
    body: [
      {
        type: "p",
        text: "Sezoni turistik veror ka nisur me rezervime rekord përgjatë bregdetit, me operatorë që raportojnë rritje dyshifrore krahasuar me një vit më parë. Hotelet në destinacionet kryesore janë gati të mbushura për muajt korrik dhe gusht.",
      },
      {
        type: "p",
        text: "Rritja i atribuohet kryesisht fushatave promovuese dhe lidhjeve të reja ajrore me qytetet evropiane. Bizneset lokale shpresojnë në një sezon që do të kompensojë vitet e vështira të së kaluarës.",
      },
      {
        type: "p",
        text: "Megjithatë, sfidat strukturore mbeten. Furnizimi me ujë, menaxhimi i mbeturinave dhe trafiku rrugor vazhdojnë të jenë pengesat kryesore. Ekspertët e turizmit paralajmërojnë se rritja sasiore pa investime në cilësi rrezikon ta dëmtojë imazhin afatgjatë.",
      },
    ],
    author: "Driton Berisha",
    authorRole: "Redaktor i ekonomisë",
    date: "2026-06-06T12:00:00Z",
    location: "Vlorë",
    imageSeed: "kronika-bregdeti",
    imageAlt: "Plazh me ombrella dhe det të kaltër në një ditë me diell",
    tags: ["Turizmi", "Bregdeti", "Ekonomi"],
    prominence: "standard",
  },
  {
    id: "a17",
    slug: "shkenca-zbulim-mjekesor-diabeti",
    category: "teknologji",
    title:
      "Studimi i ri hap rrugën për një trajtim më të thjeshtë të diabetit",
    dek: "Hulumtuesit raportojnë rezultate premtuese nga një terapi që mund të ulë nevojën për injeksione të përditshme.",
    body: [
      {
        type: "p",
        text: "Një ekip ndërkombëtar studiuesish ka raportuar rezultate premtuese nga një terapi e re që synon trajtimin e diabetit të tipit 1. Sipas studimit, metoda mund të ulë ndjeshëm nevojën për injeksione të përditshme insuline.",
      },
      {
        type: "p",
        text: "Provat klinike fillestare, të kryera me një grup pacientësh, treguan rregullim më stabël të niveleve të sheqerit në gjak. Shkencëtarët theksojnë se rezultatet janë inkurajuese, por kërkojnë konfirmim përmes studimeve më të gjera.",
      },
      {
        type: "p",
        text: "Nëse vërtetohen, rezultatet mund të përmirësojnë ndjeshëm cilësinë e jetës për miliona njerëz. Megjithatë, ekspertët paralajmërojnë se rruga deri te aprovimi dhe disponueshmëria e gjerë mund të zgjasë disa vite.",
      },
    ],
    author: "Rina Maloku",
    authorRole: "Gazetare për teknologjinë",
    date: "2026-06-05T15:10:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-shkenca",
    imageAlt: "Laborator shkencor me studiues duke punuar",
    tags: ["Shkencë", "Shëndet", "Hulumtim"],
    prominence: "standard",
  },
  {
    id: "a18",
    slug: "komuna-projekt-rinia-vullnetare",
    category: "politike",
    title:
      "Nis programi i parë komunal i shërbimit vullnetar për të rinjtë",
    dek: "Mbi 500 të rinj do të angazhohen në projekte mjedisore dhe sociale, kundrejt një burse mujore dhe certifikimi.",
    body: [
      {
        type: "p",
        text: "Komuna ka nisur programin e parë të shërbimit vullnetar për të rinjtë, që do të angazhojë mbi 500 pjesëmarrës në projekte mjedisore, sociale dhe kulturore gjatë gjashtë muajve të ardhshëm. Pjesëmarrësit do të marrin një bursë mujore dhe një certifikatë në përfundim.",
      },
      {
        type: "p",
        text: "Sipas autoriteteve lokale, qëllimi është dyfishtë: të kultivohet ndjenja qytetare te të rinjtë dhe njëkohësisht të adresohen nevoja konkrete të komunitetit, nga pastrimi i hapësirave publike te mbështetja për të moshuarit.",
      },
      {
        type: "p",
        text: "Interesimi tejkaloi pritshmëritë, me numër aplikimesh dyfish më të lartë se vendet e disponueshme. Organizatorët thanë se, nëse programi rezulton i suksesshëm, do të zgjerohet vitin e ardhshëm dhe mund të shërbejë si model për komuna të tjera.",
      },
    ],
    author: "Arta Krasniqi",
    authorRole: "Korrespondente për politikën",
    date: "2026-06-04T09:30:00Z",
    location: "Prizren",
    imageSeed: "kronika-vullnet",
    imageAlt: "Grup të rinjsh vullnetarë duke pastruar një park",
    tags: ["Rinia", "Komuna", "Vullnetarizëm"],
    prominence: "standard",
  },
  {
    id: "a19",
    slug: "zgjedhjet-fqinje-qeveri-koalicioni",
    category: "bote",
    title: "Zgjedhjet në një vend fqinj prodhojnë një qeveri të re koalicioni",
    dek: "Pas javësh negociatash, tri parti dakordohen për një program të përbashkët, me fokus te ekonomia dhe integrimi evropian.",
    body: [
      {
        type: "p",
        text: "Tri parti politike kanë arritur marrëveshje për të formuar një qeveri të re koalicioni, duke i dhënë fund javëve të pasigurisë pas zgjedhjeve të përgjithshme. Programi i përbashkët vendos në qendër stabilitetin ekonomik dhe përshpejtimin e procesit të integrimit evropian.",
      },
      {
        type: "p",
        text: "Lideri i partisë më të madhe në koalicion u zgjodh kryeministër, ndërsa postet kyçe u ndanë sipas peshës elektorale të secilës parti. Analistët presin një mandat të vështirë, duke pasur parasysh shumicën e ngushtë parlamentare.",
      },
      {
        type: "p",
        text: "Reagimet ndërkombëtare ishin pozitive, me partnerët që përshëndetën formimin e shpejtë të qeverisë dhe shprehën gatishmërinë për bashkëpunim. Opozita paralajmëroi se do të ushtrojë presion të fortë mbi premtimet ekonomike.",
      },
    ],
    author: "Elira Hoxha",
    authorRole: "Redaktore e rubrikës ndërkombëtare",
    date: "2026-06-09T17:20:00Z",
    location: "Shkup",
    imageSeed: "kronika-zgjedhjet",
    imageAlt: "Kuti votimi dhe flamuj para një ndërtese institucionale",
    tags: ["Zgjedhje", "Politikë", "Rajoni"],
    prominence: "standard",
  },
  {
    id: "a20",
    slug: "ndihma-humanitare-permbytjet",
    category: "bote",
    title: "Ndihma humanitare arrin në zonat e prekura nga përmbytjet",
    dek: "Mijëra familje u zhvendosën, ndërsa organizatat ndërkombëtare nisin shpërndarjen e ushqimit, ujit dhe strehimit të përkohshëm.",
    body: [
      {
        type: "p",
        text: "Ndihma e parë humanitare ka filluar të arrijë në zonat e prekura nga përmbytjet e mëdha, ku mijëra familje u detyruan të largoheshin nga shtëpitë e tyre. Organizatat ndërkombëtare po shpërndajnë ushqim, ujë të pijshëm dhe materiale për strehim të përkohshëm.",
      },
      {
        type: "p",
        text: "Autoritetet lokale njoftuan se dëmet në infrastrukturë janë të konsiderueshme, me ura dhe rrugë të shkatërruara që vështirësojnë qasjen në disa fshatra. Skuadrat e shpëtimit vazhdojnë punën për të arritur banorët e bllokuar.",
      },
      {
        type: "p",
        text: "Ekspertët e lidhin shtimin e ngjarjeve të tilla ekstreme me ndryshimet klimatike dhe bëjnë thirrje për investime në sisteme paralajmërimi të hershëm. Solidariteti ndërkombëtar, theksuan ata, mbetet thelbësor në fazën e rindërtimit.",
      },
    ],
    author: "Elira Hoxha",
    authorRole: "Redaktore e rubrikës ndërkombëtare",
    date: "2026-06-07T13:00:00Z",
    location: "Romë",
    imageSeed: "kronika-permbytje",
    imageAlt: "Rrugë e përmbytur me ekipe shpëtimi në barka",
    tags: ["Humanitare", "Klima", "Fatkeqësi"],
    prominence: "standard",
  },
  {
    id: "a21",
    slug: "tenistja-cerekfinale-turneu",
    category: "sport",
    title: "Tenistja e re kalon në çerekfinale të turneut ndërkombëtar",
    dek: "Me një fitore në tri sete ndaj një kundërshtareje më të rankuar, ajo bëhet shqiptarja e parë në këtë fazë të garës.",
    body: [
      {
        type: "p",
        text: "Tenistja e re ka shkruar histori duke u kualifikuar në çerekfinale të një turneu ndërkombëtar, pasi mposhti në tri sete një kundërshtare të renditur më lart se ajo. Bëhet kështu sportistja e parë shqiptare që arrin këtë fazë në një garë të këtij niveli.",
      },
      {
        type: "p",
        text: "Ndeshja zgjati gati tri orë dhe u vendos në një tie-break dramatik në setin e fundit. Publiku përshëndeti me duartrokitje qëndresën e saj fizike dhe psikologjike përballë presionit.",
      },
      {
        type: "p",
        text: "Trajneri i saj e quajti performancën 'fryt të viteve të punës së palodhur' dhe theksoi se objektivi tani është të qëndrojnë të përqendruar ndeshje pas ndeshjeje. Suksesi pritet të nxisë interesin për tenisin te brezi i ri.",
      },
    ],
    author: "Genc Vata",
    authorRole: "Korrespondent sportiv",
    date: "2026-06-06T18:30:00Z",
    location: "Romë",
    imageSeed: "kronika-tenis",
    imageAlt: "Lojtare tenisi duke goditur topin në një fushë balte",
    tags: ["Tenis", "Turne", "Sport"],
    prominence: "standard",
  },
  {
    id: "a22",
    slug: "ekipi-olimpik-perberja-lojerat-veres",
    category: "sport",
    title: "Ekipi olimpik prezanton përbërjen për lojërat e verës",
    dek: "Delegacioni do të përfaqësohet në mundje, not dhe atletikë, me shpresa reale për të paktën një medalje.",
    body: [
      {
        type: "p",
        text: "Komiteti Olimpik ka prezantuar zyrtarisht përbërjen e ekipit që do të marrë pjesë në lojërat e verës. Delegacioni do të garojë në disiplinat e mundjes, notit dhe atletikës, me sportistë që kanë arritur normat e kualifikimit.",
      },
      {
        type: "p",
        text: "Pritshmëritë janë të larta sidomos në mundje, ku një nga atletët renditet ndër favoritët për podium. Përgatitjet finale po zhvillohen në kampe stërvitore jashtë vendit.",
      },
      {
        type: "p",
        text: "Drejtuesit theksuan se, përtej rezultateve, pjesëmarrja vetë është një arritje e rëndësishme dhe një frymëzim për sportin vendor. Investimet në infrastrukturën sportive, shtuan ata, mbeten çelësi i suksesit afatgjatë.",
      },
    ],
    author: "Genc Vata",
    authorRole: "Korrespondent sportiv",
    date: "2026-06-05T11:25:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-olimpik",
    imageAlt: "Atletë duke u stërvitur në një stadium atletike",
    tags: ["Olimpiada", "Atletikë", "Sport"],
    prominence: "standard",
  },
  {
    id: "a23",
    slug: "ligji-mbrojtja-te-dhenave-personale",
    category: "politike",
    title: "Kuvendi miraton ligjin e ri për mbrojtjen e të dhënave personale",
    dek: "Legjislacioni i përafron rregullat me standardet evropiane dhe u jep qytetarëve më shumë kontroll mbi informacionin e tyre.",
    body: [
      {
        type: "p",
        text: "Kuvendi ka miratuar ligjin e ri për mbrojtjen e të dhënave personale, një hap që e përafron legjislacionin vendor me standardet evropiane. Ligji u jep qytetarëve të drejtën të kërkojnë fshirjen e të dhënave dhe të dinë se si përdoret informacioni i tyre.",
      },
      {
        type: "p",
        text: "Kompanitë dhe institucionet do të detyrohen të raportojnë çdo shkelje të sigurisë brenda 72 orëve dhe rrezikojnë gjoba të konsiderueshme në rast mospërputhjeje. Një agjenci e pavarur do të mbikëqyrë zbatimin.",
      },
      {
        type: "p",
        text: "Organizatat për të drejtat dixhitale e mirëpritën ligjin si 'një fitore për qytetarët', por theksuan se sfida e vërtetë do të jetë zbatimi në praktikë. Bizneset kërkuan një periudhë tranzicioni për t'u përshtatur me kërkesat e reja.",
      },
    ],
    author: "Arta Krasniqi",
    authorRole: "Korrespondente për politikën",
    date: "2026-06-03T16:00:00Z",
    location: "Prishtinë",
    imageSeed: "kronika-tedhenat",
    imageAlt: "Person duke përdorur laptopin me simbole sigurie dixhitale",
    tags: ["Ligji", "Privatësia", "Teknologji"],
    prominence: "standard",
  },
  {
    id: "a24",
    slug: "teatri-kombetar-premiera-sezoni",
    category: "kulture",
    title: "Teatri Kombëtar hap sezonin me një premierë të pritur prej kohësh",
    dek: "Shfaqja, e bazuar në një vepër klasike të letërsisë shqipe, sjell një interpretim modern me skenografi minimaliste.",
    body: [
      {
        type: "p",
        text: "Teatri Kombëtar ka hapur sezonin e ri me premierën e një shfaqjeje të pritur prej kohësh, të bazuar në një vepër klasike të letërsisë shqipe. Regjia sjell një interpretim modern, me skenografi minimaliste që vë theksin te aktrimi dhe teksti.",
      },
      {
        type: "p",
        text: "Premiera mblodhi një sallë plot, me publik që përfshinte emra të njohur të skenës kulturore. Kritikët vlerësuan guximin e regjisorit për t'iu qasur një teksti të vështirë me një gjuhë skenike bashkëkohore.",
      },
      {
        type: "p",
        text: "Shfaqja do të qëndrojë në repertor për gjashtë javë, me bileta që, sipas teatrit, po shiten me ritëm të shpejtë. Drejtuesit shpresojnë se sezoni i ri do të rikthejë publikun e ri në sallat e teatrit.",
      },
    ],
    author: "Blerim Gashi",
    authorRole: "Kritik kulturor",
    date: "2026-06-02T20:15:00Z",
    location: "Tiranë",
    imageSeed: "kronika-teatri",
    imageAlt: "Skenë teatri e ndriçuar me perde të kuqe",
    tags: ["Teatër", "Letërsi", "Kulturë"],
    prominence: "standard",
  },
];

// ----- Helpers -------------------------------------------------------------

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return sortByDate(articles.filter((a) => a.category === category));
}

export function getLeadArticle(): Article {
  return articles.find((a) => a.prominence === "lead") ?? articles[0];
}

export function getSubLeads(): Article[] {
  return articles.filter((a) => a.prominence === "sub").slice(0, 2);
}

export function getLatest(count = 8): Article[] {
  return sortByDate(articles).slice(0, count);
}

export function getMostRead(count = 5): Article[] {
  // Deterministic "most read" pick for a static demo.
  const order = ["a03", "a01", "a09", "a05", "a08", "a16", "a06"];
  const picked = order
    .map((id) => articles.find((a) => a.id === id))
    .filter((a): a is Article => Boolean(a));
  return picked.slice(0, count);
}

export function getRelated(article: Article, count = 3): Article[] {
  const sameCategory = articles.filter(
    (a) => a.category === article.category && a.id !== article.id,
  );
  const others = articles.filter(
    (a) => a.category !== article.category && a.id !== article.id,
  );
  return [...sortByDate(sameCategory), ...sortByDate(others)].slice(0, count);
}

export function getOpinionPieces(count = 3): Article[] {
  return getArticlesByCategory("opinion").slice(0, count);
}

export function sortByDate(list: Article[]): Article[] {
  return [...list].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function plainText(body: Block[]): string {
  return body.map((b) => ("text" in b ? b.text : "")).join(" ");
}
