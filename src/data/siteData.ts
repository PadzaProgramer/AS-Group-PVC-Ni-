export type QuoteCategory =
  | 'PVC prozori'
  | 'Ulazna vrata'
  | 'Balkonska vrata'
  | 'Roletne'
  | 'Komarnici';

export type GalleryFilter =
  | 'Svi radovi'
  | 'Prozori'
  | 'Ulazna vrata'
  | 'Roletne i komarnici';

export interface ProductItem {
  id: string;
  title: string;
  specs: string[];
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  quoteCategories: QuoteCategory[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  location: string;
  material: string;
  categories: Exclude<GalleryFilter, 'Svi radovi'>[];
  quoteCategory: QuoteCategory;
  image: string;
  imageAlt: string;
}

export const CONTACT = {
  phoneDisplay: '065 212 0972',
  phoneHref: 'tel:+381652120972',
  viberHref: 'viber://chat?number=%2B381652120972',
  email: 'office@asgrouppvc.rs',
  emailHref: 'mailto:office@asgrouppvc.rs',
  serviceArea: 'Niš i okolina',
  workingHours: 'Pon – Sub: 08:00 – 18:00',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_pvc_windows_1796125777610.jpg',
  tripleWindow: '/src/assets/images/pvc_triple_window_1796125778771.jpg',
  entryDoor: '/src/assets/images/pvc_entry_door_1796125781808.jpg',
  aluShutters: '/src/assets/images/alu_shutters_balcony_1796125781216.jpg',
  pliseScreen: '/src/assets/images/akpa_plise_screen_1796125782699.jpg',
  panelDoor: '/src/assets/images/pvc_panel_door_1796125784577.jpg',
};

export const NAV_LINKS = [
  { label: 'Početna', href: '#pocetna' },
  { label: 'Proizvodi', href: '#proizvodi' },
  { label: 'Naši radovi', href: '#nasi-radovi' },
  { label: 'Kako radimo', href: '#kako-radimo' },
  { label: 'Kontakt', href: '#kontakt' },
];

export const TRUST_PILLARS = [
  {
    id: 'weiss',
    title: 'Weiss Profil sistemi',
    description:
      'Višekomorni PVC profili za maksimalnu uštedu energije i dug vek trajanja.',
  },
  {
    id: 'akpa',
    title: 'AKPA aluminijumski program',
    description:
      'Čvrsti i dugotrajni sistemi za roletne i plise komarnike.',
  },
  {
    id: 'measurement',
    title: 'Besplatno merenje na terenu',
    description:
      'Dolazimo na vašu adresu u Nišu i okolini bez obaveze.',
  },
  {
    id: 'installation',
    title: 'Kompletna montaža',
    description:
      'Demontaža stare stolarije, precizna ugradnja nove i štelovanje okova.',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'pvc-prozori',
    title: 'PVC Prozori',
    specs: ['Weiss Profil', 'Termo-staklo', 'Zvučna izolacija'],
    description:
      'Jednokrilni, dvokrilni i trokrilni prozori sa termoizolacionim staklom koji čuvaju toplotu zimi i prijatnu svežinu leti. Idealni za smanjenje računa za grejanje i zaštitu od gradske buke.',
    ctaLabel: 'Zatraži ponudu za prozore',
    image: IMAGES.tripleWindow,
    imageAlt:
      'Trokrilni beli Weiss Profil PVC prozor sa unutrašnjom kutijom za roletnu u renoviranom stanu',
    quoteCategories: ['PVC prozori'],
  },
  {
    id: 'ulazna-balkonska-vrata',
    title: 'Ulazna i balkonska vrata',
    specs: ['Dekorativni paneli', 'Visoka sigurnost', 'Po meri'],
    description:
      'Od modernih ulaznih vrata sa dekorativnim staklenim panelima i bočnim svetlarnikom za kuće i zgrade, preko dvokrilnih balkonskih vrata, do čvrstih vrata sa punim panelom za lokale i pomoćne objekte.',
    ctaLabel: 'Zatraži ponudu za vrata',
    image: IMAGES.entryDoor,
    imageAlt:
      'Bela dekorativna PVC ulazna vrata sa vertikalnim peskiranim staklenim panelima i bočnim svetlarnikom',
    quoteCategories: ['Ulazna vrata', 'Balkonska vrata'],
  },
  {
    id: 'roletne',
    title: 'Unutrašnje i spoljašnje roletne',
    specs: ['Aluminijumske lamele', 'Termo zaštita'],
    description:
      'Pouzdana zaštita od sunca, vetra i neželjenih pogleda. Ugrađujemo spoljašnje roletne (sa zaobljenom ili petougaonom kutijom) za postojeće otvore, kao i unutrašnje nadgradne roletne u kompletu sa novim prozorima.',
    ctaLabel: 'Zatraži ponudu za roletne',
    image: IMAGES.aluShutters,
    imageAlt:
      'Balkonska PVC vrata i prozor sa spoljašnjim aluminijumskim roletnama i petougaonom kutijom',
    quoteCategories: ['Roletne'],
  },
  {
    id: 'komarnici',
    title: 'Plise i rolo komarnici',
    specs: ['AKPA okviri', 'Harmonika sistem'],
    description:
      'Efikasna zaštita od insekata u čvrstim AKPA aluminijumskim okvirima. Plise (harmonika) komarnici su idealno rešenje za balkonska vrata i frekventne prolaze, bez zauzimanja dodatnog prostora.',
    ctaLabel: 'Zatraži ponudu za komarnike',
    image: IMAGES.pliseScreen,
    imageAlt:
      'AKPA aluminijumski plise harmonika komarnik ugrađen na balkonska PVC vrata',
    quoteCategories: ['Komarnici'],
  },
];

export const WHY_US_ITEMS = [
  {
    id: 'racuni',
    tag: 'Manji računi',
    metric: '5–6 komora',
    metricLabel: 'Weiss Profil termoizolacioni sistem',
    title: 'Manji računi za grejanje i hlađenje',
    description:
      'Višekomorni Weiss Profil u kombinaciji sa kvalitetnim termo-staklom sprečava gubitak energije i pojavu promaje.',
  },
  {
    id: 'tisina',
    tag: 'Tišina u stanu',
    metric: 'Dvostruki dihtung',
    metricLabel: 'EPDM zaptivne gume po celom obimu',
    title: 'Mir i tišina u domu',
    description:
      'Precizno dihtovanje smanjuje spoljašnju buku sa ulice, što je posebno važno za stanove u gradskim zonama Niša.',
  },
  {
    id: 'materijali',
    tag: 'Originalni profili',
    metric: 'Čelično ojačanje',
    metricLabel: 'Sertifikovani Weiss Profil & AKPA elementi',
    title: 'Provereni materijali bez skrivenih mana',
    description:
      'Ne štedimo na čeličnom ojačanju, okovima i pratećoj opremi — ugrađujemo isključivo sertifikovane profile sa originalnim oznakama.',
  },
  {
    id: 'rokovi',
    tag: 'Tačni rokovi',
    metric: 'Ključ u ruke',
    metricLabel: 'Demontaža, ugradnja i precizno štelovanje',
    title: 'Tačni rokovi i uredan rad',
    description:
      'Poštujemo dogovorene termine isporuke i montaže, a posao završavamo tek kada je svako krilo savršeno naštelovano.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Kontakt i okvirna cena',
    description:
      'Pozovite nas ili pošaljite okvirne mere putem sajta ili Vibera za brzu procenu.',
  },
  {
    number: '02',
    title: 'Besplatno merenje na adresi',
    description:
      'Naš majstor dolazi kod vas, uzima precizne mere i pomaže u izboru optimalnog rešenja.',
  },
  {
    number: '03',
    title: 'Precizna izrada po meri',
    description:
      'Vašu stolariju izrađujemo od proverenih profila, okova i stakala u dogovorenom roku.',
  },
  {
    number: '04',
    title: 'Demontaža i ugradnja',
    description:
      'Pažljivo skidamo staru stolariju, ugrađujemo novu i proveravamo funkcionalnost svakog elementa.',
  },
];

export const GALLERY_FILTERS: GalleryFilter[] = [
  'Svi radovi',
  'Prozori',
  'Ulazna vrata',
  'Roletne i komarnici',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-trokrilni-prozor',
    title: 'Trokrilni Weiss Profil prozor sa unutrašnjom roletnom',
    caption:
      'Trokrilni Weiss Profil prozor sa unutrašnjom roletnom — zamena stolarije u stanu.',
    location: 'Niš, Bulevar Nemanjića',
    material: 'Weiss Profil · Termo-staklo · Nadgradna roletna',
    categories: ['Prozori', 'Roletne i komarnici'],
    quoteCategory: 'PVC prozori',
    image: IMAGES.tripleWindow,
    imageAlt:
      'Trokrilni Weiss Profil PVC prozor sa ugrađenom unutrašnjom kutijom za roletnu u stanu',
  },
  {
    id: 'gal-ulazna-vrata',
    title: 'Dekorativna PVC ulazna vrata sa svetlarnikom',
    caption:
      'Bela dekorativna PVC ulazna vrata sa staklenim panelima i bočnim svetlarnikom.',
    location: 'Niš, Pantelej',
    material: 'Weiss Profil vrata · Dekorativni panel · Inox rukohvat',
    categories: ['Ulazna vrata'],
    quoteCategory: 'Ulazna vrata',
    image: IMAGES.entryDoor,
    imageAlt:
      'Bela dekorativna PVC ulazna vrata sa staklenim panelima i bočnim svetlarnikom na porodičnoj kući',
  },
  {
    id: 'gal-balkonski-komplet',
    title: 'Balkonski komplet sa spoljašnjim roletnama',
    caption:
      'Balkonski komplet (prozor + vrata) sa spoljašnjim aluminijumskim roletnama.',
    location: 'Niš, Medijana',
    material: 'Weiss Profil · AKPA aluminijumske lamele · Petougaona kutija',
    categories: ['Prozori', 'Roletne i komarnici'],
    quoteCategory: 'Roletne',
    image: IMAGES.aluShutters,
    imageAlt:
      'Balkonski PVC prozor i vrata sa spoljašnjim aluminijumskim roletnama na terasi stana',
  },
  {
    id: 'gal-plise-komarnik',
    title: 'PVC stolarija sa AKPA plise komarnikom',
    caption: 'Dvokrilni PVC prozor sa ugrađenim AKPA plise komarnikom.',
    location: 'Niš, Palilula',
    material: 'AKPA aluminijumski okvir · Harmonika mreža',
    categories: ['Prozori', 'Roletne i komarnici'],
    quoteCategory: 'Komarnici',
    image: IMAGES.pliseScreen,
    imageAlt:
      'Dvokrilni PVC otvor i balkonska vrata sa ugrađenim AKPA plise harmonika komarnikom',
  },
  {
    id: 'gal-puni-panel-vrata',
    title: 'PVC vrata sa punim panelom za pomoćni objekat',
    caption:
      'Jednokrilna i dvokrilna PVC vrata sa punim panelom za pomoćni objekat.',
    location: 'Niš, Donja Vrežina',
    material: 'Weiss Profil · Termo puni panel · Višetačkasto zaključavanje',
    categories: ['Ulazna vrata'],
    quoteCategory: 'Ulazna vrata',
    image: IMAGES.panelDoor,
    imageAlt:
      'Dvokrilna bela PVC vrata sa punim termoizolacionim panelom na pomoćnom objektu',
  },
  {
    id: 'gal-dnevni-boravak',
    title: 'Kompletna zamena stolarije u dnevnom boravku',
    caption:
      'Dvokrilna balkonska vrata i trokrilni prozor u dnevnom boravku — kompletna zamena stolarije.',
    location: 'Niš, Duvanište',
    material: 'Weiss Profil · Niskoemisiono termo-staklo',
    categories: ['Prozori'],
    quoteCategory: 'Balkonska vrata',
    image: IMAGES.hero,
    imageAlt:
      'Bela PVC balkonska vrata i niz prozora u renoviranom dnevnom boravku',
  },
];

export const QUOTE_CATEGORIES: QuoteCategory[] = [
  'PVC prozori',
  'Ulazna vrata',
  'Balkonska vrata',
  'Roletne',
  'Komarnici',
];
