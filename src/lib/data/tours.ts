import { Tour, TourDate } from "@/lib/supabase/types";

// Mock túra adatok - később Supabase-ből jönnek
export const mockTours: (Tour & { tour_dates: TourDate[] })[] = [
  {
    id: "1",
    slug: "magas-tatra-turazas",
    title: "Magas-Tátra Túrázás",
    short_description:
      "5 napos túra a Magas-Tátra legszebb csúcsaira és völgyeibe.",
    description: `A Magas-Tátra, Közép-Európa legkisebb magashegysége, lenyűgöző szépségével és változatos túraútvonalaival vár minket!

## A túra programja

### 1. nap - Érkezés és bemelegítés
Találkozás Poprádon, transzfer a szállásra. Délután könnyű bemelegítő túra a Csorba-tóhoz, ahol megcsodálhatjuk a tó kristálytiszta vizét és a körülötte magasodó csúcsokat.

### 2. nap - Menguszfalvi-völgy
Túra a festői Menguszfalvi-völgybe, ahol a Tengerszem-csúcs lábánál pihenünk meg. Kb. 14 km, 800 m szintemelkedés.

### 3. nap - Rysy csúcs
A túra csúcspontja! Felmászunk a Rysy csúcsra (2499 m), ahonnan páratlan kilátás nyílik a Tátra mindkét oldalára. Kb. 16 km, 1000 m szint.

### 4. nap - Zöld-tó és Fehér-tó
Közepes nehézségű túra a legendás Zöld-tóhoz és Fehér-tóhoz. Opcionálisan meglátogatjuk a Zerge-szállót is.

### 5. nap - Hazautazás
Reggeli után búcsú a hegyektől, transzfer Poprádra.`,
    difficulty: "Közepes",
    duration_days: 5,
    price: 189000,
    max_participants: 12,
    location: "Szlovákia, Magas-Tátra",
    highlights: [
      "Rysy csúcs (2499 m) megmászása",
      "Csorba-tó és Tengerszem",
      "Kis csoportlétszám (max 12 fő)",
      "Tapasztalt hegyitúra-vezető",
      "Magyar nyelvű vezetés",
    ],
    included: [
      "4 éjszaka szállás félpanzióval",
      "Szakképzett túravezető",
      "Transzfer Poprádról és vissza",
      "Biztosítás",
      "Részletes túraleírás és térkép",
    ],
    not_included: [
      "Utazás Poprádig",
      "Ebédek a túrák alatt",
      "Személyes kiadások",
      "Felvonójegyek (opcionális)",
    ],
    images: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200",
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200",
      "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=1200",
    ],
    featured: true,
    active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    tour_dates: [
      {
        id: "td1",
        tour_id: "1",
        start_date: "2025-03-15",
        end_date: "2025-03-19",
        available_spots: 8,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
      {
        id: "td2",
        tour_id: "1",
        start_date: "2025-04-12",
        end_date: "2025-04-16",
        available_spots: 12,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
      {
        id: "td3",
        tour_id: "1",
        start_date: "2025-06-21",
        end_date: "2025-06-25",
        available_spots: 4,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
    ],
  },
  {
    id: "2",
    slug: "szloven-kalandok",
    title: "Szlovén Kalandok",
    short_description:
      "Rafting, kanyoning és túrázás Szlovénia gyönyörű természetében.",
    description: `Szlovénia a kalandvágyók paradicsoma! Kristálytiszta folyók, smaragdzöld tavak és lenyűgöző hegyek várnak ezen az akciódús túrán.

## A túra programja

### 1. nap - Érkezés Ljubljana
Találkozás Ljubljanában, ismerkedés a csoporttal. Séta a bájos óvárosban, közös vacsora.

### 2. nap - Rafting a Soča folyón
A nap fénypontja: rafting az smaragdzöld Soča folyón! A 3-4 órás túra során csodálatos szurdokvölgyeken haladunk át. Délután szabadidő Bovecben.

### 3. nap - Kanyoning Fratarica
Izgalmas kanyoning túra a Fratarica szurdokban. Vízesések, természetes csúszdák és ugrások várnak! Kezdőknek is megfelelő.

### 4. nap - Triglav Nemzeti Park túra
Gyalogtúra a Triglav Nemzeti Parkban. Meglátogatjuk a híres Slap Savica vízesést és a Bohinji-tavat.

### 5. nap - Vintgar-szurdok és Bled
A meseszép Vintgar-szurdok felfedezése, majd kirándulás a Bledi-tóhoz. A szigeten álló templom meglátogatása.

### 6. nap - Via Ferrata
Via ferrata túra a Juliusi-Alpokban. Biztosított mászóút lenyűgöző panorámával.

### 7. nap - Hazautazás
Reggeli után búcsú, transzfer Ljubljana repülőtérre.`,
    difficulty: "Haladó",
    duration_days: 7,
    price: 259000,
    max_participants: 10,
    location: "Szlovénia",
    highlights: [
      "Rafting a Soča folyón",
      "Kanyoning élmény",
      "Via ferrata a Juliusi-Alpokban",
      "Bledi-tó és Bohinji-tó",
      "Triglav Nemzeti Park",
    ],
    included: [
      "6 éjszaka szállás reggelivel",
      "Minden aktivitás és felszerelés",
      "Szakképzett túravezetők",
      "Transzferek a programok között",
      "Rafting és kanyoning oktatók",
    ],
    not_included: [
      "Repülőjegy",
      "Ebédek és vacsorák (kb. 25 EUR/nap)",
      "Utasbiztosítás",
      "Személyes kiadások",
    ],
    images: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1200",
      "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200",
      "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=1200",
    ],
    featured: true,
    active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    tour_dates: [
      {
        id: "td4",
        tour_id: "2",
        start_date: "2025-04-05",
        end_date: "2025-04-11",
        available_spots: 6,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
      {
        id: "td5",
        tour_id: "2",
        start_date: "2025-07-12",
        end_date: "2025-07-18",
        available_spots: 10,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
    ],
  },
  {
    id: "3",
    slug: "dolomitok-felfedezese",
    title: "Dolomitok Felfedezése",
    short_description: "Via ferraták és panoráma túrák az olasz Dolomitokban.",
    description: `A Dolomitok UNESCO Világörökségi helyszín, ahol a rózsaszín sziklatornyok és a smaragdzöld alpesi rétek találkoznak.

## A túra programja

### 1. nap - Érkezés Cortina d'Ampezzo
Találkozás Velencében, transzfer Cortinába. Berendezkedés, felszerelés ellenőrzése.

### 2. nap - Tre Cime di Lavaredo
A Dolomitok ikonikus csúcsai köré vezető körtúra. 10 km, közepes nehézség, páratlan panoráma.

### 3. nap - Via Ferrata Averau
Első via ferratánk az Averau csúcsra vezet. Kezdőknek is megfelelő, de izgalmas!

### 4. nap - Lago di Braies
Kirándulás a meseszép Braies-tóhoz, könnyű túra a tó körül. Délután szabadidő.

### 5. nap - Marmolada gleccser
Felvonóval a Marmolada tetejére (3265 m), majd könnyű gleccsertúra vezetővel.

### 6. nap - Via Ferrata Brigata Tridentina
Haladó via ferrata lenyűgöző kilátással. Csak tapasztalt túrázóknak!

### Hazautazás
Reggeli után transzfer Velencébe.`,
    difficulty: "Haladó",
    duration_days: 6,
    price: 299000,
    max_participants: 8,
    location: "Olaszország, Dolomitok",
    highlights: [
      "Tre Cime di Lavaredo körtúra",
      "Via ferrata élmények",
      "Marmolada gleccser",
      "Lago di Braies",
      "Cortina d'Ampezzo",
    ],
    included: [
      "5 éjszaka szállás félpanzióval",
      "Via ferrata felszerelés",
      "Képzett hegyivezető",
      "Transzfer Velencéből",
      "Marmolada felvonójegy",
    ],
    not_included: [
      "Repülőjegy Velencébe",
      "Ebédek",
      "Utasbiztosítás",
      "Egyéb felvonójegyek",
    ],
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
      "https://images.unsplash.com/photo-1445363692815-ebcd599f7621?w=1200",
    ],
    featured: true,
    active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    tour_dates: [
      {
        id: "td6",
        tour_id: "3",
        start_date: "2025-05-10",
        end_date: "2025-05-15",
        available_spots: 8,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
      {
        id: "td7",
        tour_id: "3",
        start_date: "2025-09-06",
        end_date: "2025-09-11",
        available_spots: 8,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
    ],
  },
  {
    id: "4",
    slug: "erdely-vadon",
    title: "Erdély Vadon",
    short_description:
      "Túrázás a Fogarasi-havasokban és medveles a Székelyföldön.",
    description: `Erdély ősi erdei és magas hegyei várnak ezen az autentikus kalandtúrán! Találkozás a vadon élő állatvilággal és a székely kultúrával.

## A túra programja

### 1. nap - Érkezés Brassó
Repülés Bukarestbe, transzfer Brassóba. Séta a történelmi óvárosban.

### 2. nap - Fogarasi-havasok
Felvonóval a Bâlea-tóhoz, majd túra a gerinc mentén. Lenyűgöző alpesi táj!

### 3. nap - Transzfogaras út
A világ egyik legszebb hegyi útja mentén haladunk. Több megálló fotózásra.

### 4. nap - Medveles
Hajnali ébredés, transzfer a medveleső helyre. Barna medvék megfigyelése biztonságos távolságból.

### 5. nap - Békás-szoros és Gyilkos-tó
Kirándulás a legendás Békás-szoroshoz és a romantikus Gyilkos-tóhoz.

### 6. nap - Hazautazás
Transzfer Bukarestbe, hazautazás.`,
    difficulty: "Közepes",
    duration_days: 6,
    price: 179000,
    max_participants: 12,
    location: "Románia, Erdély",
    highlights: [
      "Fogarasi-havasok túra",
      "Medveles élmény",
      "Transzfogaras út",
      "Gyilkos-tó",
      "Brassó óvárosa",
    ],
    included: [
      "5 éjszaka szállás reggelivel",
      "Transzferek",
      "Medveles belépő",
      "Magyar nyelvű vezető",
      "Bâlea-tó felvonó",
    ],
    not_included: [
      "Repülőjegy",
      "Ebédek és vacsorák",
      "Utasbiztosítás",
      "Személyes kiadások",
    ],
    images: [
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200",
    ],
    featured: false,
    active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    tour_dates: [
      {
        id: "td8",
        tour_id: "4",
        start_date: "2025-05-24",
        end_date: "2025-05-29",
        available_spots: 10,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
    ],
  },
  {
    id: "5",
    slug: "balaton-felvidek-kerekpartura",
    title: "Balaton-felvidék Kerékpártúra",
    short_description:
      "3 napos kerékpártúra a Balaton-felvidék dombjai és borvidékei között.",
    description: `Fedezd fel a Balaton-felvidék rejtett kincseit kerékpárral! Vulkáni tanúhegyek, hangulatos borospincék és festői falvak várnak.

## A túra programja

### 1. nap - Badacsony és környéke
Találkozás Tapolcán, kerékpározás Badacsony körül. Felmenet a Badacsony-hegyre (opcionális), borkóstoló a helyi pincészetben.

### 2. nap - Káli-medence körtúra
A Káli-medence apró falvain és levendulamezőin keresztül. Kővágóörs, Salföld, Mindszentkálla. Kb. 45 km, enyhe domborzat.

### 3. nap - Tihany és hazaút
Kerékpározás Tihanyba, séta a félszigeten, levendula múzeum. Délután hazautazás.`,
    difficulty: "Könnyű",
    duration_days: 3,
    price: 79000,
    max_participants: 15,
    location: "Magyarország, Balaton-felvidék",
    highlights: [
      "Badacsonyi borkóstoló",
      "Káli-medence felfedezése",
      "Tihanyi-félsziget",
      "Vulkáni tanúhegyek",
      "Levendulamezők",
    ],
    included: [
      "2 éjszaka szállás reggelivel",
      "Kerékpár bérlés",
      "Borkóstoló Badacsonyban",
      "Túravezető",
      "Csomagszállítás",
    ],
    not_included: [
      "Utazás Tapolcára",
      "Ebédek és vacsorák",
      "Belépők (Tihany)",
    ],
    images: [
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=1200",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200",
      "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=1200",
      "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=1200",
    ],
    featured: false,
    active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    tour_dates: [
      {
        id: "td9",
        tour_id: "5",
        start_date: "2025-04-25",
        end_date: "2025-04-27",
        available_spots: 12,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
      {
        id: "td10",
        tour_id: "5",
        start_date: "2025-06-13",
        end_date: "2025-06-15",
        available_spots: 15,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
    ],
  },
  {
    id: "6",
    slug: "norveg-fjordok",
    title: "Norvég Fjordok",
    short_description:
      "8 napos túra Norvégia legszebb fjordjai és gleccserei között.",
    description: `Norvégia lenyűgöző fjordvidéke vár! Hatalmas vízesések, gleccserek és a világ legszebb panorámái.

## A túra programja

Részletes program hamarosan...`,
    difficulty: "Közepes",
    duration_days: 8,
    price: 489000,
    max_participants: 10,
    location: "Norvégia",
    highlights: [
      "Geirangerfjord",
      "Trolltunga túra",
      "Preikestolen",
      "Bergen városnézés",
      "Gleccsertúra",
    ],
    included: [
      "7 éjszaka szállás",
      "Reggelik",
      "Transzferek",
      "Komp és hajójegyek",
      "Túravezető",
    ],
    not_included: ["Repülőjegy", "Ebédek és vacsorák", "Utasbiztosítás"],
    images: [
      "https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=1200",
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200",
      "https://images.unsplash.com/photo-1601439678777-b2b3c56fa627?w=1200",
      "https://images.unsplash.com/photo-1553697388-94e804e2f0f6?w=1200",
    ],
    featured: false,
    active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    tour_dates: [
      {
        id: "td11",
        tour_id: "6",
        start_date: "2025-07-05",
        end_date: "2025-07-12",
        available_spots: 10,
        status: "scheduled",
        created_at: new Date().toISOString(),
      },
    ],
  },
];

// Helper functions
export function getTourBySlug(slug: string) {
  return mockTours.find((tour) => tour.slug === slug);
}

export function getFeaturedTours() {
  return mockTours.filter((tour) => tour.featured && tour.active);
}

export function getActiveTours() {
  return mockTours.filter((tour) => tour.active);
}

export type TourFilters = {
  difficulty?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
};

export function filterTours(filters: TourFilters) {
  let filtered = getActiveTours();

  if (filters.difficulty && filters.difficulty !== "all") {
    filtered = filtered.filter((tour) => tour.difficulty === filters.difficulty);
  }

  if (filters.minPrice) {
    filtered = filtered.filter((tour) => tour.price >= filters.minPrice!);
  }

  if (filters.maxPrice) {
    filtered = filtered.filter((tour) => tour.price <= filters.maxPrice!);
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (tour) =>
        tour.title.toLowerCase().includes(searchLower) ||
        tour.location.toLowerCase().includes(searchLower) ||
        tour.short_description.toLowerCase().includes(searchLower)
    );
  }

  return filtered;
}
