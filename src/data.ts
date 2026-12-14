export interface WonderMetric {
  label: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  isYear?: boolean;
  displayOverride?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  fallbackUrl?: string;
  alt: string;
  caption: string;
  figureNumber: string;
}

export interface FlipFact {
  id: string;
  prompt: string;
  category: string;
  detail: string;
}

export interface BestTimeInfo {
  idealMonths: string;
  peakLight: string;
  crowdAdvice: string;
  climateNote: string;
}

export interface Wonder {
  id: string;
  indexNumber: string;
  name: string;
  subtitle: string;
  country: string;
  region: string;
  flag: string;
  coordinates: [number, number];
  yearBuilt: number;
  eraLabel: string;
  builder: string;
  material: string;
  unescoYear: number;
  unescoStatus: string;
  accentHex: string;
  accentMuted: string;
  heroImage: string;
  fallbackHeroImage?: string;
  heroAlt: string;
  pullQuote: string;
  metrics: {
    yearBuilt: WonderMetric;
    scale: WonderMetric;
    annualVisitors: WonderMetric;
  };
  history: string[];
  gallery: GalleryPhoto[];
  video: {
    youtubeId: string;
    title: string;
    duration: string;
    credit: string;
  };
  facts: FlipFact[];
  bestTime: BestTimeInfo;
  isHonorary?: boolean;
}

export interface QuizQuestion {
  id: string;
  wonderId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SITE_COPY = {
  brand: 'Seven Wonders',
  nav: {
    map: 'World Map',
    gallery: 'Gallery',
    wonders: 'Wonders',
    timeline: 'Timeline',
    quiz: 'Quiz',
    cta: 'Start Journey',
  },
  loader: {
    eyebrow: 'Global Heritage Monograph',
    title: 'Seven Wonders',
    subtitle: 'Charting millennia of human architectural triumph',
    skip: 'Enter Monograph',
  },
  hero: {
    kicker: 'Archival Expedition · Five Continents · 4,500 Years',
    title: 'The Seven Wonders of the World',
    tagline:
      'From rose-red desert canyons to cloud-wreathed Andean citadels, explore the enduring monuments that shaped human civilization — crowned by the sole surviving wonder of antiquity.',
    cta: 'Start the Journey',
    scrollLabel: 'Scroll to explore',
  },
  map: {
    kicker: 'Cartographic Index',
    heading: 'Chart the Global Expedition',
    description:
      'Select any luminous marker across the atlas to preview the monument and fly directly to its archival dossier.',
    exploreAction: 'Explore Monograph',
    honoraryTag: 'Honorary Ancient Wonder',
  },
  gallery: {
    kicker: 'Curated Folio',
    heading: 'Seven Monuments in Perspective',
    description:
      'Browse the complete New Seven Wonders collection. Hover to inspect relief and tone, or select any plate to jump to its full chapter.',
    viewChapter: 'Read Chapter',
  },
  wonderSection: {
    factsHeading: 'Architectural Record',
    historyHeading: 'Historical Narrative',
    galleryHeading: 'Photographic Plates',
    videoHeading: 'Documentary & Aerial Study',
    mapHeading: 'Site Cartography',
    triviaHeading: 'Archival Curiosities',
    triviaInstruction: 'Select any plate to reveal its hidden record',
    visitHeading: 'Best Time to Visit',
    playFilm: 'Play Documentary',
    watchOnYoutube: 'Open on YouTube',
  },
  timeline: {
    kicker: 'Chronological Atlas',
    heading: 'Across Four and a Half Millennia',
    description:
      'Trace the arc of monumental architecture from Old Kingdom limestone on the Giza plateau to Art Deco reinforced concrete atop Mount Corcovado.',
  },
  honorary: {
    kicker: 'Honorary Wonder of Antiquity · Sole Survivor',
    prelude:
      'While the New Seven Wonders celebrate heritage across five continents, one monument stands outside any single era — the oldest of the original Seven Wonders of the Ancient World and the only one still standing.',
  },
  quiz: {
    kicker: 'Curator Assessment',
    heading: 'Test Your Knowledge of the Wonders',
    description:
      'Seven archival questions spanning engineering, chronology, and hidden craftsmanship across every monument in this monograph.',
    nextButton: 'Next Question',
    finishButton: 'View Final Score',
    retakeButton: 'Retake Quiz',
  },
  footer: {
    tagline:
      'An editorial tribute to the New Seven Wonders of the World and the Great Pyramid of Giza, celebrating human ingenuity across cultures and millennia.',
    backToTop: 'Back to top',
    credits: 'Cartography via OpenStreetMap · Archival photography & editorial monograph',
  },
} as const;

const LOCAL_IMAGES = {
  petra: '/src/assets/images/wonder_petra_treasury_1797260151883.jpg',
  greatWall: '/src/assets/images/wonder_great_wall_1797260153036.jpg',
  machuPicchu: '/src/assets/images/wonder_machu_picchu_1797260153280.jpg',
  tajMahal: '/src/assets/images/wonder_taj_mahal_1797260154337.jpg',
  colosseum: '/src/assets/images/wonder_colosseum_rome_1797260153497.jpg',
  giza: '/src/assets/images/wonder_giza_pyramids_1797260156277.jpg',
} as const;

const wm = (filename: string, width = 1280) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;

export const WONDERS: Wonder[] = [
  {
    id: 'great-wall',
    indexNumber: '01',
    name: 'Great Wall of China',
    subtitle: 'The Ten-Thousand-Li Rampart Across Northern Ridges',
    country: 'China',
    region: 'Northern China · Beijing to Jiayuguan',
    flag: '🇨🇳',
    coordinates: [40.4319, 116.5704],
    yearBuilt: -700,
    eraLabel: '7th Century BCE – 17th Century CE',
    builder: 'Qin, Han & Ming Dynasties',
    material: 'Granite, kiln-fired brick, tamped earth & sticky-rice mortar',
    unescoYear: 1987,
    unescoStatus: 'UNESCO World Heritage Site (1987)',
    accentHex: '#C86D51',
    accentMuted: 'rgba(200, 109, 81, 0.14)',
    heroImage: LOCAL_IMAGES.greatWall,
    heroAlt: 'The Great Wall of China winding across misty mountain ridges at sunrise in Jinshanling',
    pullQuote:
      'Not a single wall, but a living stone spine woven across mountains, deserts, and two millennia of dynastic ambition.',
    metrics: {
      yearBuilt: { label: 'Origins', value: -700, isYear: true },
      scale: { label: 'Total Length', value: 21196, suffix: ' km' },
      annualVisitors: { label: 'Annual Visitors', value: 10, decimals: 1, suffix: 'M+' },
    },
    history: [
      'Stretching from the Bohai Sea at Shanhaiguan deep into the Gobi Desert at Jiayuguan, the Great Wall of China represents the largest defensive engineering campaign ever undertaken by human hands. Its earliest segments emerged during the Spring and Autumn period in the 7th century BCE, when rival states erected rammed-earth ramparts along northern ridges to protect agrarian heartlands from steppe cavalry.',
      'Following China’s unification in 221 BCE, Emperor Qin Shi Huang ordered the disparate northern frontiers linked and extended into a continuous border system. Hundreds of thousands of soldiers, conscripted peasants, and artisans hauled timber and stone across sheer alpine passes, establishing signal towers that transmitted smoke by day and beacon fires by night across hundreds of miles within hours.',
      'The masonry battlements most familiar today belong to the Ming Dynasty (1368–1644), whose engineers replaced packed loess earth with precision-cut granite foundations and kiln-fired grey bricks. Remarkably, Ming masons blended slaked lime with amylopectin-rich sticky rice soup to create a flexible, water-resistant mortar whose strength rivals modern Portland cement and explains why the parapets endure earthquakes and mountain winters.',
      'Beyond military defense, the wall regulated Silk Road tariffs, sheltered caravan stations, and marked a cultural horizon between settled empire and nomadic steppe. Today its watchtowers at Mutianyu, Jinshanling, and Simatai stand as an extraordinary dialogue between stone architecture and untamed highland topography.',
    ],
    gallery: [
      {
        id: 'gw-1',
        url: LOCAL_IMAGES.greatWall,
        alt: 'Sunrise mist drifting across the Great Wall of China at Jinshanling',
        caption: 'Golden morning light illuminating Ming-era watchtowers above cloud-filled valleys.',
        figureNumber: 'Fig. 1.1',
      },
      {
        id: 'gw-2',
        url: wm('20090529_Great_Wall_8185.jpg'),
        fallbackUrl: LOCAL_IMAGES.greatWall,
        alt: 'Steep stone staircase and crenellated parapet along the Jinshanling section of the Great Wall',
        caption: 'Crenellated parapets following the razorback contour of the Yanshan Mountains.',
        figureNumber: 'Fig. 1.2',
      },
      {
        id: 'gw-3',
        url: wm('The_Great_Wall_of_China_at_Jinshanling-edit.jpg'),
        fallbackUrl: LOCAL_IMAGES.greatWall,
        alt: 'Panoramic sweep of Great Wall watchtowers stretching toward distant haze',
        caption: 'Spaced beacon towers designed to relay fire and smoke warnings within minutes.',
        figureNumber: 'Fig. 1.3',
      },
      {
        id: 'gw-4',
        url: wm('Great_Wall_of_China_July_2006.JPG'),
        fallbackUrl: LOCAL_IMAGES.greatWall,
        alt: 'Mutianyu section of the Great Wall surrounded by lush green mountain forest',
        caption: 'Lush summer foliage framing the granite battlements of the Mutianyu pass.',
        figureNumber: 'Fig. 1.4',
      },
      {
        id: 'gw-5',
        url: wm('Great_Wall_of_China_in_Winter.jpg'),
        fallbackUrl: LOCAL_IMAGES.greatWall,
        alt: 'Snow-dusted ramparts of the Great Wall crossing winter mountain peaks',
        caption: 'Winter frost emphasizing the dramatic geometry of northern defensive passes.',
        figureNumber: 'Fig. 1.5',
      },
    ],
    video: {
      youtubeId: '23oHqNEqRyo',
      title: 'Great Wall of China — Engineering an Empire',
      duration: '04:15',
      credit: 'Documentary Feature Archive',
    },
    facts: [
      {
        id: 'gw-f1',
        category: 'Material Science',
        prompt: 'What surprising pantry ingredient bound the Ming bricks together?',
        detail:
          'Ming Dynasty masons mixed sticky glutinous rice flour with slaked lime. The organic starch molecules interlocked with calcium carbonate crystals to form an extraordinarily elastic, water-resistant mortar.',
      },
      {
        id: 'gw-f2',
        category: 'Orbital Myth',
        prompt: 'Can the Great Wall actually be seen from space with the naked eye?',
        detail:
          'Contrary to popular legend, astronauts confirm the wall is virtually invisible from low Earth orbit without optical zoom—its stone matches the surrounding mountain terrain and averages only 5 to 8 meters wide.',
      },
      {
        id: 'gw-f3',
        category: 'True Scale',
        prompt: 'How long is the entire archaeological network of walls and trenches?',
        detail:
          'A comprehensive 2012 survey by China’s State Administration of Cultural Heritage measured all dynastic walls, natural barriers, and defensive trenches at 21,196 kilometers—more than half the Earth’s equator.',
      },
    ],
    bestTime: {
      idealMonths: 'April–May & September–October',
      peakLight: 'First hour after sunrise at Jinshanling or Mutianyu',
      crowdAdvice:
        'Skip Badaling on weekends; hike the quieter Jinshanling–Simatai corridor at dawn for unobstructed views.',
      climateNote:
        'Crisp mountain air (12°C–22°C) with blazing autumn maples in October and clear skies after spring winds.',
    },
  },
  {
    id: 'petra',
    indexNumber: '02',
    name: 'Petra',
    subtitle: 'The Rose-Red Caravan Metropolis Carved from Living Rock',
    country: 'Jordan',
    region: 'Ma’an Governorate · Southern Jordan',
    flag: '🇯🇴',
    coordinates: [30.3285, 35.4444],
    yearBuilt: -312,
    eraLabel: 'c. 312 BCE – 106 CE',
    builder: 'The Nabataean Kingdom',
    material: 'Rose-red Cambrian sandstone cliff faces',
    unescoYear: 1985,
    unescoStatus: 'UNESCO World Heritage Site (1985)',
    accentHex: '#D4847C',
    accentMuted: 'rgba(212, 132, 124, 0.15)',
    heroImage: LOCAL_IMAGES.petra,
    heroAlt: 'Al-Khazneh The Treasury carved into the rose-red sandstone canyon of Petra Jordan at golden dusk',
    pullQuote:
      'Half-built, half-carved into glowing sandstone cliffs, Petra turned an unforgiving desert gorge into a lush crossroads of incense and silk.',
    metrics: {
      yearBuilt: { label: 'Established', value: -312, isYear: true },
      scale: { label: 'Treasury Height', value: 39.5, decimals: 1, suffix: ' m' },
      annualVisitors: { label: 'Annual Visitors', value: 1.2, decimals: 1, suffix: 'M' },
    },
    history: [
      'Hidden behind the narrow, kilometer-long fissure of the Siq, Petra was the opulent capital of the Nabataeans—Arabian nomads who transformed mastery over desert hydrology into one of antiquity’s wealthiest trading empires. By controlling the frankincense, myrrh, and spice routes linking southern Arabia to Gaza, Damascus, and Rome, Petra flourished into a cosmopolitan city of nearly 30,000 inhabitants.',
      'Unlike stone cities assembled block by block, Petra’s defining monuments were sculpted from the top down directly out of iron-rich sandstone cliffs. Master carvers cut footholds into sheer canyon walls to shape Corinthian capitals, broken pediments, and Nabataean funerary urns—blending Hellenistic classical proportion with ancient Near Eastern artistry in facades like Al-Khazneh (The Treasury) and Ad-Deir (The Monastery).',
      'The true genius of Petra lay invisible beneath visitors’ feet. Nabataean hydraulic engineers built terracotta pipeline networks, flash-flood diversion dams, rock-cut cisterns, and pressurized gravity conduits that captured rare seasonal rains. Because of this engineering, arid desert valleys bloomed with terraced orchards, marble fountains, and an Olympic-sized garden pool complex in the heart of the city.',
      'Following annexation by Emperor Trajan in 106 CE and a devastating earthquake in 363 CE, maritime trade bypassed inland caravans and Petra receded from Western memory for centuries until Swiss explorer Johann Ludwig Burckhardt documented the valley in 1812. Remarkably, archaeologists estimate that roughly 85 percent of the ancient metropolis still rests unexcavated beneath desert sands.',
    ],
    gallery: [
      {
        id: 'pt-1',
        url: LOCAL_IMAGES.petra,
        alt: 'Al-Khazneh emerging through the shadowed walls of the Siq canyon at dusk',
        caption: 'The iconic reveal of Al-Khazneh at the exit of the narrow Siq gorge.',
        figureNumber: 'Fig. 2.1',
      },
      {
        id: 'pt-2',
        url: wm('Ad_Deir_Petra_Jordan.jpg'),
        fallbackUrl: LOCAL_IMAGES.petra,
        alt: 'The monumental facade of Ad-Deir The Monastery carved atop a mountain ridge in Petra',
        caption: 'Ad-Deir (The Monastery), standing 45 meters tall after an ascent of 800 rock-cut steps.',
        figureNumber: 'Fig. 2.2',
      },
      {
        id: 'pt-3',
        url: wm('Al_Khazneh_Petra_edit_2.jpg'),
        fallbackUrl: LOCAL_IMAGES.petra,
        alt: 'Close architectural study of the rose sandstone carvings on Al-Khazneh in Petra',
        caption: 'Hellenistic Corinthian columns and Nabataean reliefs carved top-down into solid rock.',
        figureNumber: 'Fig. 2.3',
      },
      {
        id: 'pt-4',
        url: wm('Petra_Jordan_BW_21.JPG'),
        fallbackUrl: LOCAL_IMAGES.petra,
        alt: 'Towering walls of the Siq canyon leading into ancient Petra',
        caption: 'The winding 1.2-kilometer Siq, lined with carved water channels and votive niches.',
        figureNumber: 'Fig. 2.4',
      },
      {
        id: 'pt-5',
        url: wm('Royal_Tombs_Petra_Jordan.jpg'),
        fallbackUrl: LOCAL_IMAGES.petra,
        alt: 'The banded sandstone facades of the Royal Tombs across Petra valley',
        caption: 'The Royal Tombs glowing with natural veins of ochre, crimson, and violet sandstone.',
        figureNumber: 'Fig. 2.5',
      },
    ],
    video: {
      youtubeId: 'SZ5JjLdzQ1o',
      title: 'Petra — The Rose-Red City of the Nabataeans',
      duration: '03:12',
      credit: 'UNESCO World Heritage Archive',
    },
    facts: [
      {
        id: 'pt-f1',
        category: 'Hydrology',
        prompt: 'How did 30,000 residents thrive inside an arid desert canyon?',
        detail:
          'Nabataean engineers carved over 200 cisterns, underground reservoirs, and pressurized ceramic pipes that harvested winter flash floods—supplying baths, fountains, and lush terraced gardens year-round.',
      },
      {
        id: 'pt-f2',
        category: 'Sculpting Method',
        prompt: 'Why was The Treasury carved from the roof downward?',
        detail:
          'Working from the top down eliminated the need for tall wooden scaffolding in a timber-scarce desert; carvers used the unexcavated sandstone ledge beneath their feet as a natural platform.',
      },
      {
        id: 'pt-f3',
        category: 'Buried Metropolis',
        prompt: 'How much of ancient Petra has actually been excavated?',
        detail:
          'Archaeologists estimate that only about 15% of Petra’s full urban footprint has been uncovered; vast residential districts, temples, and buried plazas still lie beneath the valley floor.',
      },
    ],
    bestTime: {
      idealMonths: 'March–May & October–November',
      peakLight: '9:00–11:00 AM when direct sun strikes Al-Khazneh, and late afternoon at the Monastery',
      crowdAdvice:
        'Enter at 6:00 AM opening to walk the Siq in near-silence; dedicate two days to explore the High Place of Sacrifice and Ad-Deir.',
      climateNote:
        'Mild desert days (18°C–25°C) with crisp starlit evenings; avoid midsummer midday heat above 36°C.',
    },
  },
  {
    id: 'christ-redeemer',
    indexNumber: '03',
    name: 'Christ the Redeemer',
    subtitle: 'Art Deco Monument Crowned Above Guanabara Bay',
    country: 'Brazil',
    region: 'Mount Corcovado · Rio de Janeiro',
    flag: '🇧🇷',
    coordinates: [-22.9519, -43.2105],
    yearBuilt: 1931,
    eraLabel: '1922 – 1931 CE',
    builder: 'Heitor da Silva Costa & Paul Landowski',
    material: 'Reinforced concrete clad in six million soapstone tiles',
    unescoYear: 2012,
    unescoStatus: 'UNESCO Cultural Landscape (2012)',
    accentHex: '#38988A',
    accentMuted: 'rgba(56, 152, 138, 0.15)',
    heroImage: wm('Aerial_view_of_the_Statue_of_Christ_the_Redeemer.jpg', 1600),
    fallbackHeroImage: LOCAL_IMAGES.machuPicchu,
    heroAlt: 'Christ the Redeemer Art Deco statue standing atop Mount Corcovado overlooking Rio de Janeiro',
    pullQuote:
      'Suspended 710 meters above sea and rainforest, six million hand-placed soapstone tesserae embrace the skyline of Rio de Janeiro.',
    metrics: {
      yearBuilt: { label: 'Inaugurated', value: 1931, isYear: true },
      scale: { label: 'Total Height', value: 38, suffix: ' m' },
      annualVisitors: { label: 'Annual Visitors', value: 2.2, decimals: 1, suffix: 'M' },
    },
    history: [
      'Rising from the granite summit of Mount Corcovado inside Tijuca National Park, Christ the Redeemer is the youngest of the New Seven Wonders and the largest Art Deco statue ever sculpted. First envisioned in the 1850s by Vincentian priest Pedro Maria Boss, the monument gained momentum in 1921 as Rio de Janeiro prepared to commemorate Brazil’s centennial of independence.',
      'Brazilian civil engineer Heitor da Silva Costa won the national design competition and collaborated closely with French-Polish sculptor Paul Landowski in Paris and structural engineer Albert Caquot. Early sketches depicted Christ holding a globe and a cross, but Silva Costa pivoted to a stark, monumental silhouette with outstretched arms spanning 28 meters—forming an unmistakable living cross visible from every district of Rio.',
      'Constructing a 635-metric-ton reinforced concrete figure atop a sheer, cloud-swept peak required nine years of daring engineering. Workers transported concrete, steel rebar, and scaffolding up the steep Corcovado rack railway, assembling the sculpture from the head downward without a single fatal construction accident. Inside the statue’s hollow torso, an intricate network of ladders allows maintenance crews to inspect its structural ribs.',
      'To resist tropical salt winds, scorching sun, and frequent summit lightning strikes, the entire exterior was sheathed in roughly six million tiny triangular tiles of pale green-grey soapstone (steatite) quarried in Minas Gerais. Local women voluntarily pasted tesserae onto linen sheets, often inscribing quiet wishes and family names on the reverse before artisans bonded them permanently to the statue.',
    ],
    gallery: [
      {
        id: 'cr-1',
        url: wm('Christ_the_Redeemer_-_Cristo_Redentor.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'Christ the Redeemer overlooking Guanabara Bay and Sugarloaf Mountain',
        caption: 'Art Deco silhouette commanding a 360-degree panorama of Rio de Janeiro and Tijuca Forest.',
        figureNumber: 'Fig. 3.1',
      },
      {
        id: 'cr-2',
        url: wm('Cristo_Redentor_-_Rio_de_Janeiro,_Brasil.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'Close frontal view of Christ the Redeemer against bright tropical sky',
        caption: 'Paul Landowski’s sculpted head and 28-meter arms clad in weathered Minas Gerais soapstone.',
        figureNumber: 'Fig. 3.2',
      },
      {
        id: 'cr-3',
        url: wm('Aerial_view_of_the_Statue_of_Christ_the_Redeemer.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'Aerial view showing Mount Corcovado peak and the Christ the Redeemer pedestal',
        caption: 'Perched 710 meters above sea level on a granite spire rising from urban rainforest.',
        figureNumber: 'Fig. 3.3',
      },
      {
        id: 'cr-4',
        url: wm('Corcovado_statue01_2005-03-14.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'Upward perspective emphasizing the geometric Art Deco drapery of the statue',
        caption: 'Simplified geometric folds engineered to withstand winds exceeding 250 km/h.',
        figureNumber: 'Fig. 3.4',
      },
      {
        id: 'cr-5',
        url: wm('Rio_de_Janeiro_-_Vista_do_Corcovado.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'Sweeping sunset panorama of Rio de Janeiro bay seen from the Corcovado terrace',
        caption: 'View from the summit pedestal spanning Lagoa, Ipanema, and Sugarloaf Mountain.',
        figureNumber: 'Fig. 3.5',
      },
    ],
    video: {
      youtubeId: 'fA7kQn-l6T4',
      title: 'Christ the Redeemer — Guardian of Rio de Janeiro',
      duration: '03:48',
      credit: 'Aerial Architectural Archive',
    },
    facts: [
      {
        id: 'cr-f1',
        category: 'Lightning Rod',
        prompt: 'How often does lightning strike the summit statue each year?',
        detail:
          'Standing at 710 meters on an exposed granite spire, Christ the Redeemer is struck by lightning roughly 4 to 6 times every year; discrete copper lightning arrestors run along its crown and arms.',
      },
      {
        id: 'cr-f2',
        category: 'Hidden Signatures',
        prompt: 'What secret messages lie beneath the soapstone skin?',
        detail:
          'When volunteers assembled the six million soapstone mosaic tiles onto cloth sheets in the 1920s, many wrote personal prayers and names of loved ones on the hidden backs of the tiles.',
      },
      {
        id: 'cr-f3',
        category: 'Summit Sanctuary',
        prompt: 'What sits hidden inside the eight-meter stone pedestal?',
        detail:
          'Beneath the statue’s feet lies an intimate Catholic chapel dedicated to Our Lady of Aparecida, capable of hosting quiet weddings and baptisms high above the clouds.',
      },
    ],
    bestTime: {
      idealMonths: 'May–September (Dry Austral Winter)',
      peakLight: 'First cog-train departure at 8:00 AM or golden hour after 4:30 PM',
      crowdAdvice:
        'Book the historic Trem do Corcovado cog train online in advance and check live summit webcams for cloud clearance.',
      climateNote:
        'Lower humidity (20°C–26°C) and clearer Atlantic skies compared to misty summer afternoons.',
    },
  },
  {
    id: 'machu-picchu',
    indexNumber: '04',
    name: 'Machu Picchu',
    subtitle: 'The Royal Cloud Citadel of the Incan Andes',
    country: 'Peru',
    region: 'Urubamba Valley · Cusco Region',
    flag: '🇵🇪',
    coordinates: [-13.1631, -72.545],
    yearBuilt: 1450,
    eraLabel: 'c. 1450 – 1472 CE',
    builder: 'Inca Emperor Pachacuti',
    material: 'Polygonal white granite dry-stone ashlar masonry',
    unescoYear: 1983,
    unescoStatus: 'UNESCO Mixed World Heritage Site (1983)',
    accentHex: '#4D8B63',
    accentMuted: 'rgba(77, 139, 99, 0.15)',
    heroImage: LOCAL_IMAGES.machuPicchu,
    heroAlt: 'Ancient Incan stone ruins of Machu Picchu perched in emerald Andean mountains beneath swirling mist',
    pullQuote:
      'Engineered without mortar, iron, or wheels, Machu Picchu dances flexibly with Andean earthquakes atop a saddle between two skyward peaks.',
    metrics: {
      yearBuilt: { label: 'Constructed', value: 1450, isYear: true },
      scale: { label: 'Elevation', value: 2430, suffix: ' m' },
      annualVisitors: { label: 'Annual Visitors', value: 1.5, decimals: 1, suffix: 'M' },
    },
    history: [
      'Cradled on a dramatic mountain ridge 2,430 meters above sea level and encircled by the roaring Urubamba River far below, Machu Picchu was commissioned around 1450 CE as a royal estate and ceremonial sanctuary for Inca Emperor Pachacuti. Built at the zenith of Tawantinsuyu—the largest empire in pre-Columbian America—the citadel integrated astronomical observatory, agricultural laboratory, and sacred palace into a single harmonic plan.',
      'Incan master stonemasons practiced an extraordinary technique known as ashlar dry-stone construction. Using stone hammers and river sand abrasives, they shaped massive granite boulders so precisely that not even a sheet of paper fits between joints—yet they used zero mortar. During the Andes’ frequent seismic tremors, the interlocking trapezoidal blocks vibrate independently and resettle back into exact alignment rather than fracturing.',
      'Equally astonishing is the invisible civil engineering beneath the green terraces. More than 60 percent of the construction effort went underground: deep drainage layers of crushed granite, gravel, and sand channel torrential cloud-forest rainfall safely off the mountain saddle, preventing landslides across five centuries while feeding sixteen stone ritual fountains in unbroken sequence.',
      'Abandoned less than a century after its completion during the upheaval of the Spanish conquest, Machu Picchu escaped colonial destruction entirely, concealed beneath subtropical orchids and cloud forest. While local Quechua farming families always knew of the high ruins, Yale historian Hiram Bingham brought the citadel to international attention in 1911, cementing its place among humanity’s most poetic architectural achievements.',
    ],
    gallery: [
      {
        id: 'mp-1',
        url: LOCAL_IMAGES.machuPicchu,
        alt: 'Dawn sunlight breaking over Machu Picchu citadel and Huayna Picchu peak',
        caption: 'Terraced granite sectors framed by Huayna Picchu and rising cloud-forest mist.',
        figureNumber: 'Fig. 4.1',
      },
      {
        id: 'mp-2',
        url: wm('Machu_Picchu,_Peru.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'Classic Guardhouse vista of Machu Picchu agricultural terraces and urban plaza',
        caption: 'Over 700 stepped agricultural terraces stabilizing the steep granite saddle.',
        figureNumber: 'Fig. 4.2',
      },
      {
        id: 'mp-3',
        url: wm('Intihuatana_Machu_Picchu.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'The carved Intihuatana astronomical stone pillar in Machu Picchu',
        caption: 'The Intihuatana—the “hitching post of the sun”—aligned precisely with solstice angles.',
        figureNumber: 'Fig. 4.3',
      },
      {
        id: 'mp-4',
        url: wm('Machu_Picchu_early_morning.JPG', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'Morning mist parting over the Temple of the Sun masonry walls',
        caption: 'Curved ashlar granite blocks of the Temple of the Sun overlooking the sacred valley.',
        figureNumber: 'Fig. 4.4',
      },
      {
        id: 'mp-5',
        url: wm('Llama_lying_down_overlooking_Machu_Picchu.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.machuPicchu,
        alt: 'Andean llama resting calmly on green terraces overlooking Machu Picchu',
        caption: 'Resident llamas grazing freely across the upper sanctuary terraces.',
        figureNumber: 'Fig. 4.5',
      },
    ],
    video: {
      youtubeId: 'cnMa-Sm9H4k',
      title: 'Machu Picchu 101 — Citadel in the Clouds',
      duration: '03:27',
      credit: 'National Geographic Archive',
    },
    facts: [
      {
        id: 'mp-f1',
        category: 'Seismic Design',
        prompt: 'Why did Incan walls survive earthquakes that toppled Spanish cathedrals?',
        detail:
          'Dry-fitted polygonal stones and inward-leaning trapezoidal doorways allow walls to dance subtly during tremors and lock back together without rigid mortar cracking.',
      },
      {
        id: 'mp-f2',
        category: 'Subsurface Genius',
        prompt: 'How much of Machu Picchu’s engineering is hidden underground?',
        detail:
          'Hydrologists estimate over 60% of the builders’ labor went into deep stone foundations and layered gravel drainage networks capable of absorbing nearly two meters of annual rainfall.',
      },
      {
        id: 'mp-f3',
        category: 'Solar Alignment',
        prompt: 'What happens at the Temple of the Sun on the June winter solstice?',
        detail:
          'At sunrise on June 21, a razor-straight shaft of sunlight pierces a trapezoidal window and strikes the center of a carved bedrock altar inside the temple.',
      },
    ],
    bestTime: {
      idealMonths: 'May–September (Dry Andean Season)',
      peakLight: '6:00–8:00 AM as dawn mist lifts off Huayna Picchu, or 3:00 PM golden stillness',
      crowdAdvice:
        'Reserve timed circuit permits and Huayna Picchu climb tickets 3–4 months ahead; spend two days in the Sacred Valley to acclimatize.',
      climateNote:
        'Crisp mornings (8°C) warming to pleasant sunlit afternoons (20°C); brief cloud-forest mist can appear year-round.',
    },
  },
  {
    id: 'chichen-itza',
    indexNumber: '05',
    name: 'Chichén Itzá',
    subtitle: 'Astronomical Stone Calendar of the Maya World',
    country: 'Mexico',
    region: 'Yucatán Peninsula · Tinum',
    flag: '🇲🇽',
    coordinates: [20.6843, -88.5678],
    yearBuilt: 600,
    eraLabel: 'c. 600 – 1200 CE',
    builder: 'Classic & Postclassic Maya Civilization',
    material: 'Carved Yucatán limestone blocks and stucco relief',
    unescoYear: 1988,
    unescoStatus: 'UNESCO World Heritage Site (1988)',
    accentHex: '#C99A3B',
    accentMuted: 'rgba(201, 154, 59, 0.15)',
    heroImage: wm('Chichen_Itza_3.jpg', 1600),
    fallbackHeroImage: LOCAL_IMAGES.giza,
    heroAlt: 'Temple of Kukulcán El Castillo stepped limestone pyramid at Chichén Itzá Mexico',
    pullQuote:
      'Every staircase, shadow, and acoustic echo at El Castillo was calibrated to weave solar astronomy directly into stone.',
    metrics: {
      yearBuilt: { label: 'Founded', value: 600, isYear: true },
      scale: { label: 'Pyramid Steps', value: 365, suffix: ' steps' },
      annualVisitors: { label: 'Annual Visitors', value: 2.6, decimals: 1, suffix: 'M' },
    },
    history: [
      'Rising from the verdant limestone plain of the northern Yucatán Peninsula, Chichén Itzá was one of the great cosmopolitan capitals of the Maya world, thriving between 600 and 1200 CE. Its very name—meaning “at the mouth of the well of the Itzá”—honors the natural limestone sinkholes, or cenotes, that provided fresh subterranean water in a region without surface rivers.',
      'At the ceremonial center stands El Castillo, the Temple of Kukulcán, an architectural masterwork that doubles as a precision three-dimensional solar calendar. Each of its four monumental staircases contains exactly 91 steps; combined with the top temple platform as the final step, the sum equals 365—one for every day of the solar Haab’ year. Its nine stepped terraces bisected by each stairway yield 18 divisions corresponding to the 18 months of the Maya calendar.',
      'Twice each year, on the spring and autumn equinoxes, late afternoon sunlight grazes the pyramid’s northwestern balustrade to cast seven undulating triangles of light down the stone stairs—uniting with colossal carved serpent heads at the base to create the unmistakable illusion of the feathered serpent deity Kukulcán descending to Earth.',
      'Surrounding El Castillo spreads a vast urban cosmos: the Great Ball Court, the largest ancient Mesoamerican arena ever built with extraordinary whisper acoustics; the circular Caracol astronomical observatory aligned to Venus’s eight-year cycle; and the colonnaded Temple of the Warriors. Recent electrical resistivity imaging has even confirmed a hidden subterranean cenote directly beneath El Castillo itself.',
    ],
    gallery: [
      {
        id: 'ci-1',
        url: wm('Chichen_Itza_3.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.giza,
        alt: 'El Castillo Temple of Kukulcán rising cleanly above the lawn of Chichén Itzá',
        caption: 'El Castillo, uniting mathematical symmetry with Maya solar chronology.',
        figureNumber: 'Fig. 5.1',
      },
      {
        id: 'ci-2',
        url: wm('El_Castillo_Stitch_2008_Edit_2.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.giza,
        alt: 'Dramatic wide perspective of El Castillo stepped limestone pyramid',
        caption: 'Four 91-step stairways converging on the summit sanctuary—365 steps in total.',
        figureNumber: 'Fig. 5.2',
      },
      {
        id: 'ci-3',
        url: wm('Chichen_Itza_Temple_of_the_Warriors.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.giza,
        alt: 'Columns of the Group of a Thousand Columns beside the Temple of the Warriors',
        caption: 'The Group of a Thousand Columns flanking the vaulted Temple of the Warriors.',
        figureNumber: 'Fig. 5.3',
      },
      {
        id: 'ci-4',
        url: wm('El_Caracol_Chichen_Itza.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.giza,
        alt: 'El Caracol circular Maya astronomical observatory tower',
        caption: 'El Caracol, whose narrow stone sightlines tracked the rising and setting of Venus.',
        figureNumber: 'Fig. 5.4',
      },
      {
        id: 'ci-5',
        url: wm('Chichen_Itza_Great_Ball_Court.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.giza,
        alt: 'The monumental stone walls and carved hoop of the Great Ball Court at Chichén Itzá',
        caption: 'The Great Ball Court, spanning 168 meters with astonishing acoustic clarity.',
        figureNumber: 'Fig. 5.5',
      },
    ],
    video: {
      youtubeId: 'zJCkrAgtGMO',
      title: 'Chichén Itzá — City of the Feathered Serpent',
      duration: '03:05',
      credit: 'UNESCO World Heritage Archive',
    },
    facts: [
      {
        id: 'ci-f1',
        category: 'Acoustic Wonder',
        prompt: 'What happens when you clap your hands in front of El Castillo’s stairs?',
        detail:
          'The pyramid’s precise stair geometry reflects a single handclap back as a high-pitched melodic chirp that uncannily mimics the call of the sacred resplendent quetzal bird.',
      },
      {
        id: 'ci-f2',
        category: 'Russian Doll Architecture',
        prompt: 'What lies hidden inside the stone core of El Castillo?',
        detail:
          'Archaeologists discovered two older nested pyramids encased inside El Castillo—including an inner red jaguar throne inlaid with shimmering green jade spots.',
      },
      {
        id: 'ci-f3',
        category: 'Hidden Waters',
        prompt: 'What subterranean feature sits directly beneath the pyramid?',
        detail:
          'Modern 3D geophysical tomography revealed a 20-meter-deep underground cenote cavern directly below El Castillo, symbolizing the Maya axis mundi connecting sky, earth, and underworld.',
      },
    ],
    bestTime: {
      idealMonths: 'November–March (Cool Dry Season)',
      peakLight: '8:00 AM opening gates or March 21 / September 22 equinox afternoons',
      crowdAdvice:
        'Stay overnight in nearby Valladolid or Pisté to enter right at 8:00 AM before tour coaches arrive from the Riviera Maya.',
      climateNote:
        'Comfortable dry warmth (22°C–29°C) with low humidity compared to tropical summer rains.',
    },
  },
  {
    id: 'colosseum',
    indexNumber: '06',
    name: 'The Colosseum',
    subtitle: 'The Flavian Amphitheatre of Imperial Rome',
    country: 'Italy',
    region: 'Historic Centre · Rome',
    flag: '🇮🇹',
    coordinates: [41.8902, 12.4922],
    yearBuilt: 80,
    eraLabel: '70 – 80 CE',
    builder: 'Emperors Vespasian & Titus (Flavian Dynasty)',
    material: 'Travertine limestone, volcanic tuff & Roman concrete',
    unescoYear: 1980,
    unescoStatus: 'UNESCO World Heritage Site (1980)',
    accentHex: '#C47A4A',
    accentMuted: 'rgba(196, 122, 74, 0.15)',
    heroImage: LOCAL_IMAGES.colosseum,
    heroAlt: 'The Roman Colosseum glowing in warm amber twilight light under a deep evening sky',
    pullQuote:
      'Every modern stadium on Earth descends from this elliptical triumph of Roman concrete, vaulted crowd circulation, and theatrical machinery.',
    metrics: {
      yearBuilt: { label: 'Inaugurated', value: 80, isYear: true },
      scale: { label: 'Original Capacity', value: 50000, suffix: ' seats' },
      annualVisitors: { label: 'Annual Visitors', value: 7.6, decimals: 1, suffix: 'M' },
    },
    history: [
      'Commissioned by Emperor Vespasian in 70 CE and inaugurated by his son Titus a decade later, the Flavian Amphitheatre—known ever since the Middle Ages as the Colosseum—was both an architectural marvel and a shrewd act of civic politics. Vespasian drained the private artificial lake of Nero’s extravagant Golden House palace to erect a grand public monument on reclaimed urban ground, returning the heart of Rome to its citizens.',
      'Constructed in just ten years by tens of thousands of craftsmen and laborers, the free-standing elliptical ring rose nearly 48 meters high across four tiered stories framed in Doric, Ionic, and Corinthian half-columns. Over 100,000 cubic meters of pale Tivoli travertine stone were clamped together with 300 tons of iron ties, surrounding a radial barrel-vaulted interior cast in lightweight pozzolanic Roman concrete.',
      'Its crowd engineering remains unmatched for its era: 76 numbered public entrance arches (vomitoria) fed segregated radial corridors that allowed 50,000 spectators to take their seats—or evacuate the entire amphitheater—in less than fifteen minutes. Overhead, a detachment of imperial sailors from the Misenum fleet rigged a retractable linen sun-awning called the velarium across 240 timber masts.',
      'Beneath the timber-and-sand arena floor operated the hypogeum, a two-story subterranean labyrinth of corridors, counterweighted trapdoors, and 28 manually cranked wooden elevators that could suddenly lift lions, scenery, or gladiators directly into daylight. Though medieval earthquakes and Renaissance stone-quarrying stripped away the southern outer ring, the Colosseum endures as Rome’s eternal civic emblem.',
    ],
    gallery: [
      {
        id: 'cl-1',
        url: LOCAL_IMAGES.colosseum,
        alt: 'Twilight architectural view of the Roman Colosseum with warmly illuminated arches',
        caption: 'Three tiers of monumental travertine arcades illuminated against Roman twilight.',
        figureNumber: 'Fig. 6.1',
      },
      {
        id: 'cl-2',
        url: wm('Colosseo_2020.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.colosseum,
        alt: 'Sunlit exterior facade of the Colosseum showing all four stories of classical orders',
        caption: 'Stacked Doric, Ionic, and Corinthian orders across the intact northern outer wall.',
        figureNumber: 'Fig. 6.2',
      },
      {
        id: 'cl-3',
        url: wm('Colosseum_in_Rome-April_2007-1-_copie_2B.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.colosseum,
        alt: 'Interior panorama revealing the exposed subterranean hypogeum chambers of the Colosseum',
        caption: 'The subterranean hypogeum—once hidden beneath timber planking and yellow sand.',
        figureNumber: 'Fig. 6.3',
      },
      {
        id: 'cl-4',
        url: wm('Interior_of_the_Colosseum,_Rome.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.colosseum,
        alt: 'Vaulted travertine corridors and radial arches inside the Colosseum',
        caption: 'Vaulted concrete passages engineered to circulate 50,000 spectators in minutes.',
        figureNumber: 'Fig. 6.4',
      },
      {
        id: 'cl-5',
        url: wm('Colosseum_at_night,_Rome.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.colosseum,
        alt: 'Nighttime architectural illumination of the Colosseum arches',
        caption: 'Warm evening uplighting highlighting two millennia of weathered Roman stonework.',
        figureNumber: 'Fig. 6.5',
      },
    ],
    video: {
      youtubeId: 'eJeF7hDB0UA',
      title: 'The Colosseum — Architecture of Imperial Spectacle',
      duration: '04:02',
      credit: 'Historical Documentary Archive',
    },
    facts: [
      {
        id: 'cl-f1',
        category: 'Retractable Roof',
        prompt: 'How did Romans shade 50,000 spectators from the Mediterranean sun?',
        detail:
          'Hundreds of veteran Roman navy sailors operated the velarium—a colossal canvas canopy rigged by ropes and pulleys atop 240 wooden masts jutting from the attic wall.',
      },
      {
        id: 'cl-f2',
        category: 'Botanical Oasis',
        prompt: 'Why did 19th-century botanists catalog over 400 rare plants inside the ruins?',
        detail:
          'Seeds carried on the fur of exotic animals and footwear of imperial travelers from North Africa and Asia took root in the microclimate of the abandoned ruins for centuries.',
      },
      {
        id: 'cl-f3',
        category: 'Name Origin',
        prompt: 'Why is the Flavian Amphitheatre called the “Colosseum”?',
        detail:
          'Its nickname came not from its own size, but from the Colossus of Nero—a towering 30-meter gilded bronze statue that stood immediately beside its entrance.',
      },
    ],
    bestTime: {
      idealMonths: 'April–May & October–November',
      peakLight: 'Late afternoon golden hour from the Oppian Hill overlook or dusk illumination',
      crowdAdvice:
        'Book official Arena Floor & Underground Hypogeum passes 30 days ahead; combine with the Roman Forum and Palatine Hill.',
      climateNote:
        'Balmy Mediterranean spring and autumn (16°C–24°C) without July–August heatwaves.',
    },
  },
  {
    id: 'taj-mahal',
    indexNumber: '07',
    name: 'Taj Mahal',
    subtitle: 'A Symphony of Translucent Makrana Marble',
    country: 'India',
    region: 'Agra · Uttar Pradesh',
    flag: '🇮🇳',
    coordinates: [27.1751, 78.0421],
    yearBuilt: 1653,
    eraLabel: '1632 – 1653 CE',
    builder: 'Mughal Emperor Shah Jahan & Ustad Ahmad Lahauri',
    material: 'Makrana white marble inlaid with 28 semi-precious stones',
    unescoYear: 1983,
    unescoStatus: 'UNESCO World Heritage Site (1983)',
    accentHex: '#D4AF37',
    accentMuted: 'rgba(212, 175, 55, 0.16)',
    heroImage: LOCAL_IMAGES.tajMahal,
    heroAlt: 'The ivory-white marble Taj Mahal reflected symmetrically in its Charbagh pool at sunrise',
    pullQuote:
      'More than a mausoleum, the Taj Mahal is an optical poem—blushing pale rose at dawn, glowing luminous ivory at noon, and turning silver under a full moon.',
    metrics: {
      yearBuilt: { label: 'Completed', value: 1653, isYear: true },
      scale: { label: 'Central Dome', value: 73, suffix: ' m' },
      annualVisitors: { label: 'Annual Visitors', value: 7.5, decimals: 1, suffix: 'M' },
    },
    history: [
      'Commissioned in 1632 by Mughal Emperor Shah Jahan in memory of his cherished empress Mumtaz Mahal, the Taj Mahal represents the pinnacle of Indo-Islamic architecture—synthesizing Persian garden geometry, Timurid monumental domes, and Indian marble craftsmanship into effortless bilateral harmony along the southern bank of the Yamuna River.',
      'Under the chief architectural direction of Ustad Ahmad Lahauri, roughly 20,000 artisans, calligraphers, dome builders, and pietra dura inlay masters labored for twenty-two years. Pure translucent white marble was hauled over 300 kilometers from the Makrana quarries of Rajasthan, while carnelian from Baghdad, lapis lazuli from Afghanistan, jade from China, and turquoise from Tibet were sliced paper-thin and embedded seamlessly into floral arabesques.',
      'Every visual detail employs subtle optical mastery. Calligrapher Amanat Khan scaled Quranic inscriptions progressively larger as they climb the grand entrance arch (pishtaq) so the lettering reads at uniform visual size from ground level. Meanwhile, the four corner minarets tilt imperceptibly outward by roughly two degrees—ensuring that in the event of a catastrophic earthquake, they would fall away from the central marble dome.',
      'Set within a symmetrical Charbagh paradise garden bisected by marble reflecting pools and cypress avenues, the monument shifts character hour by hour with the Indian sky. Even its foundations reflect riverside ingenuity: deep masonry wells sunk to river level support a grid of subterranean timber and brick arches designed to stay perpetually hydrated and resilient beside the Yamuna.',
    ],
    gallery: [
      {
        id: 'tm-1',
        url: LOCAL_IMAGES.tajMahal,
        alt: 'Symmetrical sunrise reflection of the Taj Mahal in the Charbagh pool',
        caption: 'Dawn reflection along the marble axis of the Mughal Charbagh paradise garden.',
        figureNumber: 'Fig. 7.1',
      },
      {
        id: 'tm-2',
        url: wm('Taj_Mahal_(Edited).jpeg', 1400),
        fallbackUrl: LOCAL_IMAGES.tajMahal,
        alt: 'Crisp full-frontal elevation of the Taj Mahal dome and four flanking minarets',
        caption: 'Bilateral architectural equilibrium crowned by a 73-meter double-shelled onion dome.',
        figureNumber: 'Fig. 7.2',
      },
      {
        id: 'tm-3',
        url: wm('Taj_Mahal_in_India_-_Kristian_Bertel.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.tajMahal,
        alt: 'Warm golden light across the red sandstone mosque and marble mausoleum complex',
        caption: 'Warm sandstone flanking mosques framing the luminous Makrana marble sanctuary.',
        figureNumber: 'Fig. 7.3',
      },
      {
        id: 'tm-4',
        url: wm('Pietra_dura_in_Taj_Mahal.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.tajMahal,
        alt: 'Macro detail of pietra dura semi-precious floral stone inlay carved into white marble',
        caption: 'Parchin kari (pietra dura) botanical motifs crafted from dozens of cut jasper and agate pieces.',
        figureNumber: 'Fig. 7.4',
      },
      {
        id: 'tm-5',
        url: wm('Taj_Mahal_Sunset_Edit1.jpg', 1400),
        fallbackUrl: LOCAL_IMAGES.tajMahal,
        alt: 'The Taj Mahal glowing soft amber at sunset across the Yamuna River',
        caption: 'Evening glow across the Yamuna River from the moonlight gardens of Mehtab Bagh.',
        figureNumber: 'Fig. 7.5',
      },
    ],
    video: {
      youtubeId: '49HTIoCccDY',
      title: 'The Taj Mahal — Crown of Mughal Architecture',
      duration: '04:20',
      credit: 'National Geographic Archive',
    },
    facts: [
      {
        id: 'tm-f1',
        category: 'Optical Engineering',
        prompt: 'Why does the calligraphy atop the 33-meter gateway look the same size as at eye level?',
        detail:
          'Master calligrapher Amanat Khan calculated perspective distortion deliberately, increasing letter heights as the bands climb upward so every line appears perfectly uniform from below.',
      },
      {
        id: 'tm-f2',
        category: 'Seismic Safeguard',
        prompt: 'Why aren’t the four corner minarets perfectly vertical?',
        detail:
          'Each 40-meter minaret leans subtly outward by roughly 2 degrees so that if a severe earthquake ever struck Agra, the towers would collapse away from the priceless central dome.',
      },
      {
        id: 'tm-f3',
        category: 'Chromatic Marble',
        prompt: 'Why does the monument seem to change color throughout the day?',
        detail:
          'Translucent Makrana marble reflects ambient sky wavelengths—blushing soft pink at dawn, gleaming pure ivory at midday, warming to gold at sunset, and glowing blue-silver under moonlight.',
      },
    ],
    bestTime: {
      idealMonths: 'October–March (Cool Dry Winter)',
      peakLight: 'Sunrise entry at the East Gate (30 minutes before dawn) and sunset from Mehtab Bagh',
      crowdAdvice:
        'Note that the Taj Mahal is closed to general visitors every Friday; arrive at the East Gate before sunrise for mist-kissed reflections.',
      climateNote:
        'Pleasant dry winter days (14°C–25°C); December–January mornings can bring poetic river mist that clears by 9:00 AM.',
    },
  },
];

export const HONORARY_WONDER: Wonder = {
  id: 'great-pyramid',
  indexNumber: '00',
  name: 'Great Pyramid of Giza',
  subtitle: 'The Eternal Horizon of Pharaoh Khufu',
  country: 'Egypt',
  region: 'Giza Plateau · Greater Cairo',
  flag: '🇪🇬',
  coordinates: [29.9792, 31.1342],
  yearBuilt: -2560,
  eraLabel: 'c. 2580 – 2560 BCE',
  builder: 'Pharaoh Khufu & Vizier Hemiunu (4th Dynasty)',
  material: '2.3 million Giza limestone blocks, Tura casing & Aswan granite',
  unescoYear: 1979,
  unescoStatus: 'UNESCO World Heritage Site (1979)',
  accentHex: '#D99B26',
  accentMuted: 'rgba(217, 155, 38, 0.16)',
  heroImage: LOCAL_IMAGES.giza,
  heroAlt: 'The Great Pyramid of Giza rising over golden Saharan sand dunes at sunset',
  pullQuote:
    'For nearly four millennia, no structure crafted by human hands rose higher than Khufu’s stone mountain on the Giza plateau.',
  metrics: {
    yearBuilt: { label: 'Completed', value: -2560, isYear: true },
    scale: { label: 'Original Height', value: 146.6, decimals: 1, suffix: ' m' },
    annualVisitors: { label: 'Limestone Blocks', value: 2.3, decimals: 1, suffix: 'M' },
  },
  history: [
    'Constructed around 2560 BCE during Egypt’s Fourth Dynasty for Pharaoh Khufu and overseen by royal architect Hemiunu, the Great Pyramid of Giza is both the oldest of the original Seven Wonders of the Ancient World and the sole survivor standing intact after more than four and a half millennia. When the Colosseum opened in Rome, the Great Pyramid was already 2,600 years old.',
    'Originally rising 146.6 meters—holding the record as the tallest human-made structure on Earth for over 3,800 years until Lincoln Cathedral’s spire was raised in 1311 CE—the monument comprises an estimated 2.3 million blocks of local nummulitic limestone weighing an average of 2.5 metric tons each. Deep within its core, the King’s Chamber is framed in monolithic slabs of rose granite floated 800 kilometers north down the Nile from Aswan, some exceeding 50 tons.',
    'Contrary to classical myths of enslaved multitudes, excavations of the adjacent workers’ village at Heit el-Ghurab reveal an organized national workforce of roughly 20,000 skilled Egyptian builders, surveyors, stonecutters, and seasonal rotating crews housed in well-provisioned barracks with bakeries, medical care, and Nile port canals.',
    'Its precision still humbles modern geodesy: the pyramid’s four 230-meter base edges align to true cardinal north within three-sixtieths of a single degree, and its leveled foundation varies by less than two centimeters across five hectares. Once sheathed in gleaming white Tura limestone that reflected the desert sun like a polished mirror, the Great Pyramid remains humanity’s most resonant dialogue with eternity.',
  ],
  gallery: [
    {
      id: 'gp-1',
      url: LOCAL_IMAGES.giza,
      alt: 'The Great Pyramid of Giza illuminated by golden sunset light across desert dunes',
      caption: 'Late desert sun casting monumental geometry across the Fourth Dynasty limestone core.',
      figureNumber: 'Fig. 8.1',
    },
    {
      id: 'gp-2',
      url: wm('Kheops-Pyramid.jpg', 1400),
      fallbackUrl: LOCAL_IMAGES.giza,
      alt: 'Close elevation of the Great Pyramid of Khufu showing massive stepped limestone courses',
      caption: '210 horizontal courses of quarried Giza limestone rising toward the plateau sky.',
      figureNumber: 'Fig. 8.2',
    },
    {
      id: 'gp-3',
      url: wm('All_Gizah_Pyramids.jpg', 1400),
      fallbackUrl: LOCAL_IMAGES.giza,
      alt: 'The complete Giza necropolis alignment featuring Khufu, Khafre, and Menkaure',
      caption: 'The full Giza plateau triad of Khufu, Khafre, and Menkaure framed against the Sahara.',
      figureNumber: 'Fig. 8.3',
    },
    {
      id: 'gp-4',
      url: wm('Great_Sphinx_of_Giza_-_20080716a.jpg', 1400),
      fallbackUrl: LOCAL_IMAGES.giza,
      alt: 'The Great Sphinx of Giza guarding the causeway before the pyramids',
      caption: 'The monolithic limestone Great Sphinx keeping watch over the eastern approach.',
      figureNumber: 'Fig. 8.4',
    },
    {
      id: 'gp-5',
      url: wm('Grand_Gallery_Great_Pyramid.jpg', 1400),
      fallbackUrl: LOCAL_IMAGES.giza,
      alt: 'The soaring corbelled limestone Grand Gallery leading to the King’s Chamber',
      caption: 'The 47-meter corbelled Grand Gallery ascending cleanly into the pyramid’s granite heart.',
      figureNumber: 'Fig. 8.5',
    },
  ],
  video: {
    youtubeId: 'lotbZQ55SgU',
    title: 'Ancient Egypt 101 & The Great Pyramid of Giza',
    duration: '04:09',
    credit: 'National Geographic Archive',
  },
  facts: [
    {
      id: 'gp-f1',
      category: 'True North',
      prompt: 'How accurately is the Great Pyramid aligned to the Earth’s compass poles?',
      detail:
          'Its base aligns to true north within 0.05 degrees (just 3/60ths of a degree)—more accurate than the 17th-century Royal Observatory at Greenwich, likely achieved by tracking circumpolar stars.',
    },
    {
      id: 'gp-f2',
      category: 'Eight-Sided Geometry',
      prompt: 'Does the Great Pyramid actually have four sides—or eight?',
      detail:
          'Each of the four triangular faces is subtly concave along its vertical centerline. During the brief moments of the spring and autumn equinoxes, sunlight reveals all eight subtle facets.',
    },
    {
      id: 'gp-f3',
      category: 'Constant Climate',
      prompt: 'What temperature remains constant inside the pyramid’s stone chambers?',
      detail:
          'Despite blistering Saharan heat outside, the immense thermal mass of 6 million tons of stone keeps the interior chambers near a steady 20°C (68°F)—matching Earth’s average surface temperature.',
    },
  ],
  bestTime: {
    idealMonths: 'October–April (Mild Desert Season)',
    peakLight: '7:30 AM opening light on the eastern face and sunset from the Western Panorama ridge',
    crowdAdvice:
      'Enter right at opening via the new Grand Egyptian Museum / Sphinx corridor and secure separate interior chamber tickets early.',
    climateNote:
      'Dry, sunny winter days (18°C–25°C) with crisp visibility across the desert plateau.',
  },
  isHonorary: true,
};

export const ALL_MONUMENTS: Wonder[] = [...WONDERS, HONORARY_WONDER];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    wonderId: 'great-wall',
    question:
      'Which surprising organic ingredient did Ming Dynasty masons mix with slaked lime to create the Great Wall’s ultra-resilient mortar?',
    options: [
      'Crushed river shells',
      'Sticky glutinous rice flour',
      'Pine tree resin',
      'Fermented soybean oil',
    ],
    correctIndex: 1,
    explanation:
      'Amylopectin in sticky rice soup bonded chemically with calcium carbonate in slaked lime, creating a flexible, water-resistant mortar still intact centuries later.',
  },
  {
    id: 'q2',
    wonderId: 'petra',
    question:
      'How did Nabataean master carvers sculpt Al-Khazneh (The Treasury) into Petra’s vertical sandstone cliffs without vast timber scaffolding?',
    options: [
      'They assembled pre-carved blocks with bronze cranes',
      'They built earthen ramps up the Siq canyon',
      'They carved strictly from the top downward using unexcavated rock as a platform',
      'They lowered suspended wooden baskets from the canyon rim',
    ],
    correctIndex: 2,
    explanation:
      'Working from the pediment downward allowed carvers to stand directly on the uncarved sandstone ledge beneath their feet—eliminating scarce timber scaffolding.',
  },
  {
    id: 'q3',
    wonderId: 'christ-redeemer',
    question:
      'What outer cladding protects Christ the Redeemer’s reinforced concrete structure from coastal winds and frequent lightning strikes?',
    options: [
      'Carrara marble slabs',
      'Six million triangular soapstone tiles',
      'Gilded bronze sheets',
      'Granite quarry blocks from Rio',
    ],
    correctIndex: 1,
    explanation:
      'Roughly six million triangular soapstone (steatite) tesserae from Minas Gerais cover the monument, chosen for their durability and ease of carving.',
  },
  {
    id: 'q4',
    wonderId: 'machu-picchu',
    question:
      'Why have Machu Picchu’s Incan granite walls withstood centuries of Andean earthquakes far better than later colonial buildings?',
    options: [
      'They were reinforced internally with copper rods',
      'They sit on giant wooden rollers',
      'Mortarless polygonal ashlar stones flex and lock back into alignment during tremors',
      'The citadel sits outside any tectonic fault zone',
    ],
    correctIndex: 2,
    explanation:
      'Precision dry-stone ashlar blocks and inward-leaning trapezoidal doorways allow walls to subtly vibrate and resettle without fracturing.',
  },
  {
    id: 'q5',
    wonderId: 'chichen-itza',
    question:
      'Counting all four staircases of 91 steps plus the summit temple platform, how many total steps comprise El Castillo at Chichén Itzá?',
    options: ['360 steps', '365 steps', '400 steps', '260 steps'],
    correctIndex: 1,
    explanation:
      'Four stairways of 91 steps (364) plus the crowning temple platform equal 365—encoding every day of the Maya solar Haab’ calendar directly into stone.',
  },
  {
    id: 'q6',
    wonderId: 'taj-mahal',
    question:
      'Why did Mughal architects design the Taj Mahal’s four corner minarets to tilt imperceptibly outward by about two degrees?',
    options: [
      'To align with Mecca during morning prayers',
      'To create an optical illusion of greater height from the gate',
      'So they would fall away from the central dome during an earthquake',
      'Because the Yamuna riverbed settled unevenly during construction',
    ],
    correctIndex: 2,
    explanation:
      'The slight outward inclination was a deliberate seismic safeguard protecting the priceless central marble mausoleum if a tower ever collapsed.',
  },
  {
    id: 'q7',
    wonderId: 'great-pyramid',
    question:
      'Approximately how long did the Great Pyramid of Giza hold the record as the tallest human-made structure on Earth?',
    options: ['Over 1,200 years', 'Over 2,400 years', 'Over 3,800 years', 'Over 4,500 years'],
    correctIndex: 2,
    explanation:
      'Completed around 2560 BCE at 146.6 meters, the Great Pyramid remained the world’s tallest structure for more than 3,800 years until Lincoln Cathedral’s central spire in 1311 CE.',
  },
];
