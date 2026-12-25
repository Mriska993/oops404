import { Project } from '../types';

/**
 * TOATE sunt proiecte proprii, nu lucrări comandate de clienți. Lucrăm amândoi la fiecare,
 * de aceea nu există un câmp „autor".
 * Scris după capturile reale din public/work/ — nu completa cu presupuneri.
 * Culorile (`color`, `paletteSwatches`) sunt citite din site-urile live (stilurile calculate din
 * pagină), nu ghicite din capturi: cînd un site își schimbă tema, se actualizează de aici.
 */
export const PROJECTS_DATA: Project[] = [
  {
    id: 'rham',
    title: 'RHAM',
    category: 'app',
    categoryLabel: 'Creative OS / SaaS',
    tagline: 'Build beyond limits.',
    description:
      'Un loc de lucru pentru creativi: pornești de la o idee și ajungi la brand, site și campanie fără să schimbi aplicația. Are proiecte, brand kit, unelte AI pentru conținut și o bibliotecă de template-uri.',
    fullStory:
      'Produsul nostru, deja lansat. În față e landingul de prezentare, în spate aplicația propriu-zisă: proiectele recente, un brand kit care se trage singur din identitatea proiectului, unelte AI pentru texte și vizualuri, template-uri, statistici și export în SVG, PNG și PDF.',
    year: '2026',
    tags: ['Workspace', 'Brand Kit', 'AI Content', 'Templates', 'Analytics', 'Export SVG/PNG/PDF'],
    features: [
      'Proiectele recente și starea lor, dintr-o privire',
      'Brand kit generat din identitatea proiectului',
      'Unelte AI care scriu și desenează conținut',
      'Template-uri gata de folosit și export SVG / PNG / PDF',
    ],
    // Archivo = titluri mari/hero, Geist = interfata, Geist Mono = numere si etichete.
    // Accente: Instrument Serif (editorial), Allura (o singura linie, in subsol).
    // Auto-gazduite prin next/font, ca titlurile sa nu sara la incarcare.
    fontPairing: 'Archivo / Geist / Geist Mono',
    liveUrl: 'https://rham.ro',
    image: '/work/rham.webp',
    cover: '/work/covers/rham.webp',
    shot: '/work/shots/rham.webp',
    status: 'live',
    color: '#E10600',
    paletteSwatches: ['#E10600', '#C8A24A', '#12A594', '#090909', '#F6F6F6'],
    en: {
      categoryLabel: 'Creative OS / SaaS',
      description:
        'A workspace for creatives: you start from an idea and end up with a brand, a site and a campaign without leaving the app. It has projects, a brand kit, AI tools for content and a library of templates.',
      fullStory:
        'Our own product, already launched. A presentation landing page in front, the actual app behind it: recent projects, a brand kit that derives itself from the project identity, AI tools for text and visuals, templates, analytics and export to SVG, PNG and PDF.',
      features: [
        'Recent projects and their status at a glance',
        'A brand kit generated from the project identity',
        'AI tools that write and draw content',
        'Ready-to-use templates and SVG / PNG / PDF export',
      ],
    },
  },
  {
    id: 'ana-maria-badea',
    title: 'Ana Maria Badea',
    category: 'web',
    categoryLabel: 'Portofoliu personal',
    tagline:
      'Multidisciplinary designer working where 3D & architectural visualization meets graphic design & branding.',
    description:
      'Portofoliul Anei-Maria, designerul care lucrează acolo unde randările 3D și arhitectura se întâlnesc cu designul grafic și brandingul.',
    fullStory:
      'Prima pagină e un portret în roșu, cu litere uriașe. De acolo intri într-un perete 3D de capitole: Digital, OOPS404, Arhitectură, Interior, 3D și Grafică. Îl învârți cu rotița sau tragi de el, iar un clic pe orice lucrare o deschide pe tot ecranul. Indexul, despre ea și contactul sunt la un clic distanță.',
    year: '2026',
    tags: ['Portofoliu', '3D & Arch Viz', 'Branding', 'Graphic Design', 'Editorial UI'],
    features: [
      'Perete 3D de capitole, pe care îl învârți cu rotița sau cu degetul',
      'Cadre care se mișcă la scroll pentru proiectele web',
      'Index pe tot ecranul și vizualizare completă a fiecărei lucrări',
      'Portret în roșu, cu tipografie uriașă, pe prima pagină',
    ],
    // Runiga = titluri mari, Plus Jakarta Sans = text + etichete, Fraunces italic = accente.
    fontPairing: 'Runiga / Plus Jakarta Sans / Fraunces',
    liveUrl: 'https://anamariabadea.com',
    image: '/work/ana-maria-badea-v2.webp',
    cover: '/work/covers/badea-v2.webp',
    shot: '/work/shots/badea-v2.webp',
    status: 'live',
    color: '#DD2116',
    paletteSwatches: ['#DD2116', '#FF6050', '#E9EDF2', '#12161A', '#0B0E12'],
    en: {
      categoryLabel: 'Personal portfolio',
      description:
        'The portfolio of Ana-Maria, a designer working where 3D and architectural visualisation meet graphic design and branding.',
      fullStory:
        'The first screen is a portrait in red with huge type. From there you step into a 3D wall of chapters: Digital, OOPS404, Architecture, Interior, 3D and Graphic. Spin it with the wheel or drag it, and a click on any piece opens it full screen. The index, the about page and contact are one click away.',
      features: [
        'A 3D wall of chapters you spin with the wheel or your finger',
        'Frames that move as you scroll, for the web projects',
        'A full-screen index and a full view of every piece',
        'A portrait in red with huge type on the first screen',
      ],
    },
  },
  {
    id: 'omnichat',
    title: 'OmniChat',
    category: 'app',
    categoryLabel: 'SaaS / Asistent AI pentru vânzări',
    tagline: 'Asistentul AI care răspunde clienților tăi automat, 24/7.',
    description:
      'Un asistent AI care le răspunde clienților pe site, pe WhatsApp și pe Facebook, zi și noapte, fără să angajezi pe cineva. Îl pornești în 15 minute.',
    fullStory:
      'Produsul nostru, făcut de la zero: landingul care vinde și aplicația din spate. Strânge conversațiile din trei canale într-un singur loc, răspunde singur, are un demo live și un program pilot cu locuri puține. L-am gândit pentru antreprenorii din România.',
    tags: ['Asistent AI', 'WhatsApp', 'Facebook', 'Live Chat', 'Onboarding', 'Billing'],
    features: [
      'Site, WhatsApp și Facebook într-o singură căsuță',
      'Răspunde singur, inclusiv la trei noaptea',
      'Gata de folosit în 15 minute',
      'Demo live și program pilot pentru primii clienți',
    ],
    // Cifrele afișate chiar pe site-ul produsului.
    metrics: [
      { label: 'Timp de răspuns', value: '<2s' },
      { label: 'Canale unificate', value: '3' },
      { label: 'Setup complet', value: '15 min' },
    ],
    // TODO: fontPairing dupa rebranding
    liveUrl: 'https://omnichat.ro',
    image: '/work/omnichat.webp',
    cover: '/work/covers/omnichat.webp',
    shot: '/work/shots/omnichat.webp',
    status: 'live',
    color: '#FF6B2B',
    paletteSwatches: ['#FF6B2B', '#FF8A3D', '#01B39B', '#0E0F13', '#F3F0EA'],
    en: {
      categoryLabel: 'SaaS / AI sales assistant',
      tagline: 'The AI assistant that answers your customers automatically, 24/7.',
      metrics: [
        { label: 'Response time', value: '<2s' },
        { label: 'Unified channels', value: '3' },
        { label: 'Full setup', value: '15 min' },
      ],
      description:
        'An AI assistant that replies to customers on your site, WhatsApp and Facebook, day and night, without hiring anyone. You can be up and running in 15 minutes.',
      fullStory:
        'Our own product, built from scratch: a landing page that sells and the app behind it. It gathers conversations from three channels in one place, replies on its own, has a live demo and a pilot programme with limited seats. We designed it for entrepreneurs in Romania.',
      features: [
        'Site, WhatsApp and Facebook in one inbox',
        'Answers on its own, including at 3 a.m.',
        'Ready to use in 15 minutes',
        'Live demo and a pilot programme for the first customers',
      ],
    },
  },
  {
    id: 'depozio',
    title: 'Depozio',
    category: 'app',
    categoryLabel: 'SaaS / WMS pentru eCommerce',
    tagline: 'Software WMS pentru eCommerce. Depozitul tău, sub control total.',
    description:
      'Primești comenzile, le culegi cu scannerul fără greșeli, AWB-ul pentru Sameday și GLS se face singur și știi oricând ce ai pe stoc. Toate dintr-o singură platformă.',
    fullStory:
      'Produsul nostru, un WMS pentru magazinele online din România. Fiecare comandă trece prin stări clare (nouă, în picking, ambalată, expediată), picking-ul se face cu scannerul, AWB-ul pleacă automat la Sameday sau GLS, iar stocul se actualizează pe loc.',
    tags: ['WMS', 'Picking cu scanner', 'AWB Sameday & GLS', 'Stoc real-time', 'Dashboard'],
    features: [
      'Panou de comenzi cu stări: nouă, în picking, ambalată, expediată',
      'Picking cu scannerul, fără produse încurcate',
      'AWB generat automat pentru Sameday și GLS',
      'Stocul la zi, în timp real',
    ],
    metrics: [
      { label: 'Generare AWB', value: '1,2 s' },
      { label: 'Trial', value: '14 zile' },
      { label: 'Implementare', value: 'zile' },
    ],
    // TODO: fontPairing dupa rebranding
    liveUrl: 'https://depozio.ro',
    image: '/work/depozio.webp',
    cover: '/work/covers/depozio.webp',
    shot: '/work/shots/depozio.webp',
    status: 'live',
    color: '#0F766E',
    paletteSwatches: ['#0F766E', '#E0F1ED', '#0F3D3A', '#F7FAF9', '#5EEAD4'],
    en: {
      categoryLabel: 'SaaS / WMS for eCommerce',
      tagline: 'WMS software for eCommerce. Your warehouse, fully under control.',
      metrics: [
        { label: 'Label generation', value: '1.2 s' },
        { label: 'Trial', value: '14 days' },
        { label: 'Implementation', value: 'days' },
      ],
      description:
        'You receive orders, pick them with a scanner without mistakes, the Sameday and GLS labels generate themselves and you always know what is in stock. All from a single platform.',
      fullStory:
        'Our own product, a WMS for online stores in Romania. Every order goes through clear states (new, picking, packed, shipped), picking is done with a scanner, labels go out automatically to Sameday or GLS, and stock updates instantly.',
      features: [
        'Orders panel with states: new, picking, packed, shipped',
        'Scanner picking, no mixed-up products',
        'Automatic label generation for Sameday and GLS',
        'Stock up to date, in real time',
      ],
    },
  },
  {
    id: '3bobite',
    title: '3bobite',
    category: 'web',
    categoryLabel: 'Carnet de sănătate pentru animale',
    tagline: 'Pentru că ei nu pot vorbi, dar ne iubesc necondiționat.',
    description:
      'Carnetul de sănătate al câinelui sau al pisicii tale, la tine în telefon: vaccinuri, deparazitări, greutate, documente și o pagină de urgență pe care orice veterinar o deschide scanând un cod QR. Gratuit, fără reclame, în română.',
    fullStory:
      'Proiectul nostru, acum în beta. Vaccinurile și deparazitările au dată de expirare, iar cu două săptămâni înainte primești un email. Greutatea apare într-un grafic. Analizele, rețetele și biletele de externare stau fotografiate sau în PDF. Pagina de urgență e pe zgardă, sub un cod QR: se deschide fără cont și fără aplicație și arată ce trebuie să știe un veterinar în primele 30 de secunde (microcip, grupă de sânge, alergii, tratament în curs). E gândit și pentru clinici, și pentru donatorii de sânge.',
    year: '2026',
    tags: ['Carnet de sănătate', 'Vaccinuri', 'Deparazitări', 'Pagină de urgență QR', 'Documente', 'Blog'],
    features: [
      'Vaccinuri și deparazitări cu dată de expirare și reminder pe email',
      'Greutatea în grafic, cu fiecare cântărire',
      'Documente fotografiate sau PDF: analize, rețete, bilete de externare',
      'Pagină de urgență pe cod QR, fără cont și fără aplicație, cu copie offline',
    ],
    // Cifrele afișate chiar pe site-ul produsului.
    metrics: [
      { label: 'Cost', value: 'gratuit' },
      { label: 'Reclame', value: '0' },
      { label: 'Urgență de pe QR', value: '30 s' },
    ],
    // Tema „Circul Bucuriei" (oct 2026): Baloo 2 la titluri, Plus Jakarta Sans la text.
    fontPairing: 'Baloo 2 / Plus Jakarta Sans',
    liveUrl: 'https://3bobite.ro',
    image: '/work/3bobite.webp',
    shot: '/work/shots/3bobite.webp',
    status: 'in_progress',
    // Culorile site-ului live: bleumarin la text, coral din logo, mov și galben din stickere.
    color: '#7A46E4',
    paletteSwatches: ['#152238', '#FAF7FE', '#FF5A4E', '#7A46E4', '#FFD13B'],
    en: {
      categoryLabel: 'Health record for pets',
      tagline: 'Because they cannot speak, but they love us unconditionally.',
      metrics: [
        { label: 'Cost', value: 'free' },
        { label: 'Ads', value: '0' },
        { label: 'Emergency page via QR', value: '30 s' },
      ],
      description:
        'The health record of your dog or cat, on your phone: vaccines, deworming, weight, documents and an emergency page any vet can open by scanning a QR code. Free, ad-free, in Romanian.',
      fullStory:
        'Our own project, now in beta. Vaccines and deworming have an expiry date and you get an email two weeks before. Weight appears in a chart. Test results, prescriptions and discharge papers are kept as photos or PDFs. The emergency page sits on the collar under a QR code: it opens without an account or an app and shows what a vet needs to know in the first 30 seconds (microchip, blood type, allergies, ongoing treatment). It is designed for clinics and blood donors too.',
      features: [
        'Vaccines and deworming with expiry dates and email reminders',
        'Weight in a chart, with every weigh-in',
        'Documents as photos or PDFs: tests, prescriptions, discharge papers',
        'A QR emergency page, no account or app needed, with an offline copy',
      ],
    },
  },
  {
    id: 'notata',
    title: 'notata',
    category: 'app',
    categoryLabel: 'SaaS / Comenzi la masă pentru HoReCa',
    tagline: 'O masă bună începe cu un „imediat”.',
    description:
      'notata pune masa, clientul, ospătarul și bucătăria pe același fir. Clientul scanează codul QR de pe masă și comandă din browser, fără să instaleze nimic, iar comanda apare direct pe ecranul din bucătărie.',
    fullStory:
      'Produsul nostru: comandă la masă prin cod QR, pentru restaurante, pizzerii și terase din România. O comandă trece prin trei ecrane sincronizate (telefonul clientului, ecranul bucătăriei și harta meselor de la ospătar), plus un panou de administrare cu meniu cu poze, mese și rapoarte. Nu se leagă la casa de marcat și nu trebuie să cumperi nimic: plata și bonul rămân la ospătar. Localurile din programul pilot intră gratis, iar meniul și codurile QR le configurăm noi.',
    tags: ['Comandă prin QR', 'Meniu digital', 'KDS bucătărie', 'Harta meselor', 'Rapoarte', 'HoReCa'],
    features: [
      'Meniu digital cu fotografii, opțiuni, alergeni și preferințe („fără ceapă”)',
      'Comandă de la masă prin cod QR, direct în browser, fără aplicație',
      'Ecran de bucătărie live: de preparat / în lucru / gata, cu timp pe tichet',
      'Harta meselor pentru ospătar și panou cu comenzi, vânzări și mese deschise',
    ],
    // Cifrele afisate chiar pe site-ul produsului.
    metrics: [
      { label: 'Aplicații de instalat', value: '0' },
      { label: 'Ecrane sincronizate', value: '3' },
      { label: 'Preț de fondator', value: '149 lei/lună' },
    ],
    // Fonturi de sistem, fara webfonts: Georgia pentru titluri, stiva de UI pentru restul.
    fontPairing: 'Georgia / Segoe UI',
    liveUrl: 'https://notata.ro',
    cover: '/work/covers/notata.webp',
    shot: '/work/shots/notata.webp',
    status: 'live',
    color: '#D62828',
    paletteSwatches: ['#D62828', '#8B1E1E', '#1E1E1E', '#FAF7F2', '#5C544C'],
    en: {
      categoryLabel: 'SaaS / Table ordering for HoReCa',
      tagline: 'A good meal starts with a “be right there”.',
      metrics: [
        { label: 'Apps to install', value: '0' },
        { label: 'Synced screens', value: '3' },
        { label: 'Founder price', value: '149 lei/month' },
      ],
      description:
        'notata puts the table, the customer, the waiter and the kitchen on the same thread. The customer scans the QR code on the table and orders from the browser, installing nothing, and the order appears right on the kitchen screen.',
      fullStory:
        'Our own product: QR table ordering for restaurants, pizzerias and terraces in Romania. An order goes through three synced screens (the customer’s phone, the kitchen screen and the waiter’s table map), plus an admin panel with a photo menu, tables and reports. It does not connect to the cash register and you do not buy anything: payment and the receipt stay with the waiter. Venues in the pilot programme join for free, and we set up the menu and the QR codes.',
      features: [
        'Digital menu with photos, options, allergens and preferences (“no onions”)',
        'Ordering from the table by QR code, right in the browser, no app',
        'Live kitchen screen: to prepare / in progress / ready, with ticket time',
        'Table map for the waiter and a panel with orders, sales and open tables',
      ],
    },
  },
];
