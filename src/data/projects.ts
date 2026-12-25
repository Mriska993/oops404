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
      'L-am construit în jurul lucrărilor ei: titluri mari, cu un serif de afiș și variante outline, mult contrast pe fundal închis și un coral care îți duce ochiul unde trebuie. Are patru părți: despre, servicii, lucrări și un buton de contact direct.',
    year: '2026',
    tags: ['Portofoliu', '3D & Arch Viz', 'Branding', 'Graphic Design', 'Editorial UI'],
    features: [
      'Tipografie de revistă, cu serif mare și variantă outline',
      'Galerie de randări 3D și vizualizări de arhitectură',
      'Despre, Servicii și Lucrări, fără nimic în plus',
      'Semn de disponibilitate și contact direct',
    ],
    // Runiga = titluri hero/proiecte, Space Grotesk = titluri secundare + nav, Inter = body.
    // Accente: Nevera (etichete ALL-CAPS), Zaslia (logo), Priestacy (caligrafic, footer).
    fontPairing: 'Runiga / Space Grotesk / Inter',
    liveUrl: 'https://anamariabadea.com',
    image: '/work/ana-maria-badea.webp',
    cover: '/work/covers/badea.webp',
    shot: '/work/shots/badea.webp',
    status: 'live',
    color: '#FF6050',
    paletteSwatches: ['#FF6050', '#E9EDF2', '#12161A', '#0B0E12', '#A0A8B2'],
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
  },
];
