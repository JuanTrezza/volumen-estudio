export type Language = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: LocalizedText;
  spanClass: string;
  aspectClass: string;
}

export interface ProjectCaseStudy {
  slug: string;
  indexLabel: string;
  title: LocalizedText;
  location: LocalizedText;
  locationYear: LocalizedText;
  year: string;
  areaLabel: string;
  tags: LocalizedText[];
  heroImage: string;
  heroAlt: string;
  heroCaption: LocalizedText;
  client: LocalizedText;
  fullLocation: LocalizedText;
  surface: LocalizedText;
  program: LocalizedText;
  materials: LocalizedText;
  status: LocalizedText;
  narrativeLeft: LocalizedText;
  narrativeRight: LocalizedText;
  gallery: GalleryItem[];
  blueprintCallouts: {
    planLabels: [string, string, string];
    sectionLabel: LocalizedText;
  };
  quote: LocalizedText;
  quoteAuthor: LocalizedText;
  nextSlug: string;
  cardColSpanClass?: string;
  cardAspectClass?: string;
}

export interface CapabilityItem {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  defaultOpen?: boolean;
}

export interface StudioNode {
  city: string;
  status: LocalizedText;
  coords: LocalizedText;
}

export interface ProcessPhase {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface FaqItem {
  number: string;
  category: LocalizedText;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface TeamMember {
  number: string;
  name: string;
  role: LocalizedText;
  image: string;
  alt: string;
}

export interface AwardItem {
  year: string;
  title: LocalizedText;
  project: LocalizedText;
  kind: LocalizedText;
}

export const IMAGES = {
  heroCasaDelta:
    'https://lh3.googleusercontent.com/aida/ALJJyrAY9SIVx_nG63OGKSRd9UExNbxcnODAZj0Eae7Menla1RN2jAx71tgKfytgGkrVkAhgV_kPJfZ__6JO5opcjampGm5khWDsYwAyicT5AxcOtJDS9eGoGULwXtNKXoOYWlTMqA-UsJQKskgkf_81LSqO9EmHhYC5sKqh2biXYcNqFJkWSYSTcxuDED86Trch0w6RrSlO-ZyWPWBE5wLjbkC24VTb0V4kfz5Z7PeEt-RoORESKUMZpCq1kA',
  obra01PabellonRibera:
    'https://lh3.googleusercontent.com/aida/ALJJyrDBetmwtiTWLlngpVngTe9lBJSdNp_3IDVc0YeKoZ12gJfZgARH5kIFKBf_p27Vqr8ETdm7NQ0oy08uXHrxtQ03lXX_wSUJtlc5JfWe6tmu7pfefVTNMZd4bTwvZNMfRdsSc-VwKxfSPh6KzcyMrx8iySQRy0nOlBxa-vT1U-zs4w6EuIQiJKfWqa7_W-Aq4huMHGRL3XfKSBGTRGFaCQJIB7mGBczL_DSGM-cb0W7LRNrsfwVJhMJgobAFxBkMeYo',
  obra02CasaHormigon:
    'https://lh3.googleusercontent.com/aida/ALJJyrAwhGnziTjbUAG6HqCG-YT01Unf99PqauC1kzED7q1Nb3yNsVGSv2BglYVYy91BVxN17geSfgQ8Ng2QDsW_T4I3alhvKpK8YnM9OZwl0eoFreEQGtb0FXDwHdED29zsxlfOXsCzAoMicfRFZ_vaSoKiQRYzPkIL1MSJM8I-r5iCwHHoisFPwQjm45F3U-a9XRqwNgic9rrjOUYpDwyhu5HkVcVMjKlWxEohyVAwMRUBqSmI-ThMg0saEO5GhskN',
  obra03MuseoSur:
    'https://lh3.googleusercontent.com/aida/ALJJyrDfSQ7rwaF0UPbpHyPlSGiDHpln6_SOvjRNJo5U_4vK0D2ciGx98bQkCfPMa5n6HZA59_8F0nb7q6M0mVEvFb-pB7GOg7q44r_hDq41SkzFYEyJgDIExvEbSgHeqGQaOcehktonVnAHghNMt6TQeQLfZAP65y-x8Rf1yWctw2Tmaz6KxJekMKuFCWrmeV74932YKu4TGYlIZB75ZWFoy6Ax5sYDccDARQICvfZrp9_Snxevj8roElVy9C4C',
  obra04ParqueHumedal:
    'https://lh3.googleusercontent.com/aida/ALJJyrCvl8bHLtmXMS6T84M-qavMoKWz7RsvC61nNlIRi3TP3qfbgF-Vz6ovUZ_vRatsf_0_KRVoAenk6v-IdEVGKsrLMernVbRJHDkjXIGo0h3UDIug8ty1xQbFOKiw0aX2BX-1vAWNzyEf4yc5CjHqq7PLvvhbvJdCrX2OOmOSgwtJzlLY80UadNTN4L4S1PlfRrT43F90L60z7oYKR3BUt-Xf62TlCMW5vk2dTw9cm0FBZMulkeMfsElmcpPleymLcJw',
  obra05TorrePalermo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLnnHx494Dsb_mcZlOGpLUSGM1HEocIXHzJO4iv2o7EXdH-Pb6zqn3uo8PwmlaQHsMAadk5rbBQEVkr5Z5LFeVhf9ZpRXQptjOQQi25ZdX3TSogXmLS8gCpOxURX09TJXUG7RceplO5pkU5v_nJDCbNgWgLoQx6ejKq9lJnNezkgrGZSXFwPi_OvkLJNcuhX1hq2NnFu7Rn3kkwkI_iTRuWzjhTyLNBRXriklDkBK_mHY-7I-9ND7pLs2LS2kk_A',
  obra06CapillaPampa:
    'https://lh3.googleusercontent.com/aida/ALJJyrBGdNjx6h-hsxZ1F3CMAx51oBX5VKwNNo5XKjzrDD3bTRTr7ne0XORPruN2elRnmf1sILmYrMboNxVujNU6yOl_a1tZ872cvHDnQKjL3ZeSYEwMbLnPk0XOCyFnLLjo447OtKzMFWxcFH1yP4k4ZBIMVAALSgB-RU3zpgeZR12fFFOdrjL_FshoPEYpbjGaFY_RoBClofjivjvAgdXLezXXADK-f0aw1KncDFW6zxym_z-YELJAk-pa_AALKCWA',
  deltaGal01Living:
    'https://lh3.googleusercontent.com/aida/ALJJyrB9fSb1G4GHBdgpufUa_Qt36hsVsuiNzJb4t541OT3EvR496A0Ew8MhJwo-OK93NnpdsYI5Jk-0sm2fiZlFeND53ZngHHjwB12uZyENcdv6U01YZ88Dc9WsRk0RbIs-9IwkpOmjnRKCylW3NMR3B16VPOFWF-9BSs2NidwR6N8Jog_7X6ZZFjtkNlUSTaVwsjzFFvKwZFNgi5tXFslZWOA8fRJ_wXw1rXpA8vUA3vmBzJiK3Bd2mZoXR871cVE',
  deltaGal02Escalera:
    'https://lh3.googleusercontent.com/aida/ALJJyrBbr_scI6EagAs4pPkTC40p3EuCPhaK7Q5ZPCuXvJVh7s_47r5WcQ8ww-A6nGT3Dgr4_wIZOVnU6aDfdI_8LBXK8WHlbcB5SJUtxrRkxKaD1iqpmoGnIP5iHF7YJvZdqlukGR03kpeXt11iantyieS82cePdTmkKC-ECb6Taxo2P_67kWaw7jDIuPLN8P_fYggUMtIb4787wKHoOhGC_buMDceIrqNE6YI8-0cMVM35Budwg1kejIi8PjxRzuNp',
  deltaGal03Muelle:
    'https://lh3.googleusercontent.com/aida/ALJJyrAMpCs1s90ZOILB5gQaquMEYG6b3jHslBVQIxWDvqHQoqRBq6cn6Nc94A2y9JaBOuvr0qGS0drfbdfSXdo2ID6YkaaNv1BMBmZ7vzQrsYz1DRX7p_3hgMn_MW_CFpl-e0jJlTB6kMwn1Rb691_vD0epnZPDJac5b18xR48fpRMw8CSYmCnzuPhqGmCyp1Ulpq2bWbapBGRW9kLJxVbKpRElaCVSRTWoiLVrBcEhKmxZld56w6ZvRrRdMT9nw8g',
  deltaGal04Patio:
    'https://lh3.googleusercontent.com/aida/ALJJyrC7UhKSRmb1oqBwXZCX-kl_ZgQ3wTMD4GBZ_z0cNCqq1gXmcwSb5vcBIiw0fK1uD7yWfLLBd3CUC1kOjpKD_0XOtNQkEkb-S9xK6ADY1d4vRO7AdakLwKSkUBMT51CghY-jvzmWXHXIVrqyOlRBgh3argl2h7j1DpAjyidEx34qE_YQOj1A8x0JACk04a00UbowrK9Dp0Z5CprZFFvcrbRUzx9jiR2fBylqjkGmY_SzMFRr8m9ubYK8YBXZ',
  team01Mateo:
    'https://lh3.googleusercontent.com/aida/ALJJyrCV51tiQOSWjzeqsmQDIgriNBVoQdxkzq1TbCnHlOvrYH0nCr6-Jt_uQkFCe-BvJzrzylv3rQ62NoXTt89Ml4U7hr5myqRTj0FGKWvq23EGfnrKWaaT0r-HFQYfQIWgoRw0OiBKZikGkL-PNOmjjJawd8WKk7WWuC3jaxTJj4BVrUtqXTRYcK3q_whV-POUGNylgNprNoo_T5e8Ubf_IcxEZntH21FzBbmCVSUcHHxcYXldsKgQLQ',
  team02Lucia:
    'https://lh3.googleusercontent.com/aida/ALJJyrD5hXAxSrEhO2BONRSbZ4-XdOmlTKQCZmywBNYAEDGHqbxif0EbOvADoDzIa2j3eeVwRikd25rbh7egBA8Y8ldn8FZjI6wgMb5DRIwBnb4QX_SNNlT5DC1XemmRz9fqs9sw0bMSJaW8tz-AtaZD59qHg-y3DXYZTau5nGnnb0d_lk_-vkl96ck7YjIdhgI6lgqaGzSuwJ9ctOGM_SlOQP4qnDTpbJuuVQnFTdrXoGHg--0yGD6mpw',
  team03Santiago:
    'https://lh3.googleusercontent.com/aida/ALJJyrB6TCKX1q9KomaJN2j9arjZJAAF3E2XFQ3SrcpTccyafJwFSgqW-DKwcE11XTSep0mi1IJkVp_rOt6JQp7DE-b_TwwkM-V_I2F4nfgrA5FkNxbriWPnqXRpiMJbIHFn7MXnvtYijFymnYHh7Fsx8uzjSEXl1YB_RWSLPr1PeLnZHvmKA4sAGCcu-H4-CoiSO9QU2l8oNfMvWkcqrQQ0ZMHRZcyWKYW7gTIDme7c18mOGLSZAR9PzsfU_3M',
  team04Camila:
    'https://lh3.googleusercontent.com/aida/ALJJyrDgGtS5_0wR2V0Z9yTOKvyoetOVJEGYFiwY6DmKXXqiqLvP3kFgzShBXUp0L_nNafk4x6OlPxmD6ErRbIwEmHnC3coPDYcfeKScwWTFdeavyFJ_exLdSGwGTeM4oBrUeN5_RK6Qsa_AhfNB9RkGkQo9Or6ksaiotewBeuG_yA4vvbQZlw6iIs8lmJRg1PWoElWuVHISvvrllp0e-TLbZFtFxqPE5kk1qxH66qC2n1owSkpcuLkrwp8P',
};

export const HERO_PROJECT_SLUG = 'casa-en-el-delta';

export const CASE_STUDIES: Record<string, ProjectCaseStudy> = {
  'casa-en-el-delta': {
    slug: 'casa-en-el-delta',
    indexLabel: '00/06',
    title: { es: 'CASA EN EL DELTA', en: 'DELTA HOUSE' },
    location: { es: 'TIGRE, BUENOS AIRES', en: 'TIGRE, BUENOS AIRES' },
    locationYear: { es: 'TIGRE, BUENOS AIRES / 2026', en: 'TIGRE, BUENOS AIRES / 2026' },
    year: '2026',
    areaLabel: 'TIGRE, BUENOS AIRES — 480 M²',
    tags: [
      { es: 'VIVIENDA', en: 'RESIDENTIAL' },
      { es: 'PAISAJE', en: 'LANDSCAPE' },
    ],
    heroImage: IMAGES.heroCasaDelta,
    heroAlt:
      'Vista exterior de Casa en el Delta en Tigre, residencia brutalista de hormigón visto elevada sobre pilotes frente al río Paraná',
    heroCaption: {
      es: 'FIG. 01 — CASA EN EL DELTA / 2026',
      en: 'FIG. 01 — DELTA HOUSE / 2026',
    },
    client: {
      es: 'FLIA. ROLDÁN-KRAUS (FICTICIO)',
      en: 'ROLDÁN-KRAUS FAMILY (FICTIONAL)',
    },
    fullLocation: {
      es: 'ARROYO ESPERA, TIGRE, PBA',
      en: 'ARROYO ESPERA, TIGRE, PBA',
    },
    surface: {
      es: '480 M² CUBIERTOS + 110 M² DECK',
      en: '480 M² COVERED + 110 M² DECK',
    },
    program: {
      es: 'VIVIENDA UNIFAMILIAR Y TALLER',
      en: 'SINGLE-FAMILY RESIDENCE & STUDIO',
    },
    materials: {
      es: 'HORMIGÓN VISTO ENCOFRADO EN PINO, ACERO NEGRO, LAPACHO',
      en: 'PINE-FORMED EXPOSED CONCRETE, BLACK STEEL, LAPACHO TIMBER',
    },
    status: {
      es: 'OBRA FINALIZADA',
      en: 'COMPLETED WORK',
    },
    narrativeLeft: {
      es: 'Implantada sobre pilotes hincados en la primera sección de islas del Delta del Paraná, la vivienda resuelve la tensión entre la crecida estacional del río y la permanencia de una pieza de hormigón armado. Dos vigas longitudinales liberan la planta baja, permitiendo que el humedal y la marea atraviesen el predio sin interrupciones.',
      en: 'Set on driven piles in the first island section of the Paraná Delta, the house resolves the tension between seasonal river flooding and the permanence of a reinforced concrete vessel. Two longitudinal beams clear the ground level, allowing wetland flora and tides to flow uninterrupted beneath.',
    },
    narrativeRight: {
      es: 'Hacia el norte, carpinterías de acero negro de piso a techo capturan la luz rasante sobre el juncal, mientras que al sur un volumen ciego protege el taller y las circulaciones verticales. Todos los cerramientos prescinden de revoques o pinturas: la textura de las tablas de pino del encofrado registra el paso de la humedad y el sol.',
      en: 'Facing north, floor-to-ceiling black steel glazing captures low river light across the reeds, while a solid southern volume shields the workshop and vertical circulation. Every wall avoids plaster or paint: the pine board-formed texture records humidity and sunlight over time.',
    },
    gallery: [
      {
        src: IMAGES.deltaGal01Living,
        alt: 'Interior del estar principal en doble altura de hormigón visto con grandes ventanales hacia el arroyo',
        caption: {
          es: 'FIG. 02 — ESTAR PRINCIPAL HACIA EL ARROYO',
          en: 'FIG. 02 — MAIN LIVING ROOM TOWARD THE STREAM',
        },
        spanClass: 'lg:col-span-8',
        aspectClass: 'aspect-[16/9]',
      },
      {
        src: IMAGES.deltaGal02Escalera,
        alt: 'Escalera monolítica de hormigón armado iluminada por una lucarna cenital en Casa en el Delta',
        caption: {
          es: 'FIG. 03 — LUCARNA Y ESCALERA',
          en: 'FIG. 03 — SKYLIGHT AND STAIRCASE',
        },
        spanClass: 'lg:col-span-4',
        aspectClass: 'aspect-[3/4] lg:flex-1',
      },
      {
        src: IMAGES.deltaGal03Muelle,
        alt: 'Muelle de madera de lapacho y voladizo de hormigón sobre el río Paraná al atardecer',
        caption: {
          es: 'FIG. 04 — VOLADIZO Y MUELLE DE LAPACHO',
          en: 'FIG. 04 — CANTILEVER AND LAPACHO PIER',
        },
        spanClass: 'lg:col-span-5',
        aspectClass: 'aspect-[4/3]',
      },
      {
        src: IMAGES.deltaGal04Patio,
        alt: 'Patio interior de ventilación con helechos nativos y entrada de luz natural diagonal sobre muros de hormigón',
        caption: {
          es: 'FIG. 05 — PATIO INTERNO DE VENTILACIÓN',
          en: 'FIG. 05 — INTERNAL VENTILATION COURTYARD',
        },
        spanClass: 'lg:col-span-7',
        aspectClass: 'aspect-[16/10]',
      },
      {
        src: IMAGES.heroCasaDelta,
        alt: 'Implantación general de Casa en el Delta suspendida en cota de crecida sobre el agua del Delta',
        caption: {
          es: 'FIG. 06 — IMPLANTACIÓN GENERAL EN COTA DE CRECIDA',
          en: 'FIG. 06 — GENERAL SITE ELEVATION ABOVE FLOOD LEVEL',
        },
        spanClass: 'lg:col-span-12',
        aspectClass: 'aspect-[21/9]',
      },
    ],
    blueprintCallouts: {
      planLabels: ['ESTAR DOBLE ALTURA', 'PATIO INTERNO', 'TALLER + MUELLES'],
      sectionLabel: {
        es: "CORTE A-A' — COTA +3.20M SOBRE CRECIDA",
        en: "SECTION A-A' — DATUM +3.20M ABOVE FLOOD LEVEL",
      },
    },
    quote: {
      es: '“ELEVAR EL HORMIGÓN SOBRE EL AGUA NO ES UN GESTO FORMAL: ES LA ÚNICA MANERA DE DEJAR QUE EL RÍO SIGA RESPIRANDO DEBAJO DE LA CASA.”',
      en: '“LIFTING CONCRETE ABOVE THE WATER IS NOT A FORMAL GESTURE: IT IS THE ONLY WAY TO LET THE RIVER KEEP BREATHING BENEATH THE HOUSE.”',
    },
    quoteAuthor: {
      es: '— MATEO VILLALBA, SOCIO FUNDADOR (MEMORIA DE OBRA, 2026)',
      en: '— MATEO VILLALBA, FOUNDING PARTNER (SITE MONOGRAPH, 2026)',
    },
    nextSlug: 'pabellon-ribera',
  },
  'pabellon-ribera': {
    slug: 'pabellon-ribera',
    indexLabel: '01/06',
    title: { es: 'PABELLÓN RIBERA', en: 'RIBERA PAVILION' },
    location: { es: 'VICENTE LÓPEZ', en: 'VICENTE LÓPEZ' },
    locationYear: { es: 'VICENTE LÓPEZ / 2025', en: 'VICENTE LÓPEZ / 2025' },
    year: '2025',
    areaLabel: 'VICENTE LÓPEZ — 1.150 M²',
    tags: [
      { es: 'CULTURAL', en: 'CULTURAL' },
      { es: 'PAISAJE', en: 'LANDSCAPE' },
    ],
    heroImage: IMAGES.obra01PabellonRibera,
    heroAlt:
      'Fachada longitudinal del Pabellón Ribera en Vicente López con cubierta horizontal de hormigón visto frente a la costa',
    heroCaption: {
      es: 'FIG. 01 — PABELLÓN RIBERA / 2025',
      en: 'FIG. 01 — RIBERA PAVILION / 2025',
    },
    client: {
      es: 'FUNDACIÓN COSTA DEL PLATA (FICTICIO)',
      en: 'COSTA DEL PLATA FOUNDATION (FICTIONAL)',
    },
    fullLocation: {
      es: 'PASEO DE LA COSTA, VICENTE LÓPEZ, PBA',
      en: 'PASEO DE LA COSTA, VICENTE LÓPEZ, PBA',
    },
    surface: {
      es: '1.150 M² CUBIERTOS + EXPLANADA',
      en: '1,150 M² COVERED + ESPLANADE',
    },
    program: {
      es: 'SALA DE EXPOSICIONES Y MIRADOR PÚBLICO',
      en: 'EXHIBITION HALL & PUBLIC OVERLOOK',
    },
    materials: {
      es: 'HORMIGÓN ARMADO POSTENSADO, VIDRIO LAMINADO, PIEDRA MORA',
      en: 'POST-TENSIONED CONCRETE, LAMINATED GLASS, MORA STONE',
    },
    status: {
      es: 'OBRA FINALIZADA',
      en: 'COMPLETED WORK',
    },
    narrativeLeft: {
      es: 'El Pabellón Ribera funciona como una gran cubierta horizontal que enmarca la línea del Río de la Plata sin interrumpir el parque costero. Una losa nervurada de 28 metros de luz genera un espacio expositivo diáfano y permeable al tránsito peatonal.',
      en: 'Ribera Pavilion acts as a horizontal canopy framing the Río de la Plata horizon without interrupting the coastal park. A 28-meter ribbed concrete slab creates a column-free exhibition hall open to pedestrian flow.',
    },
    narrativeRight: {
      es: 'Los núcleos de servicio y archivo quedan contenidos en dos tabiques paralelos de hormigón visto tratados con pigmento mineral gris grafito, regulando la entrada de sudestada y protegiendo las obras.',
      en: 'Service cores and archives sit within two parallel exposed concrete shear walls tinted with graphite mineral pigment, tempering southeast river winds.',
    },
    gallery: [
      {
        src: IMAGES.obra01PabellonRibera,
        alt: 'Galería perimetral del Pabellón Ribera reflejada sobre el solado costero de Vicente López',
        caption: { es: 'FIG. 02 — GALERÍA PERIMETRAL Y REFLEJO', en: 'FIG. 02 — PERIMETER GALLERY AND REFLECTION' },
        spanClass: 'lg:col-span-8',
        aspectClass: 'aspect-[16/9]',
      },
      {
        src: IMAGES.deltaGal02Escalera,
        alt: 'Circulación vertical de hormigón visto que vincula la sala principal con el entrepiso técnico',
        caption: { es: 'FIG. 03 — ACCESO AL ENTREPISO TÉCNICO', en: 'FIG. 03 — TECHNICAL MEZZANINE ACCESS' },
        spanClass: 'lg:col-span-4',
        aspectClass: 'aspect-[3/4] lg:flex-1',
      },
      {
        src: IMAGES.deltaGal01Living,
        alt: 'Nave expositiva sin apoyos intermedios bañada en luz natural difusa hacia el río',
        caption: { es: 'FIG. 04 — SALA EXPOSITIVA SIN APOYOS INTERMEDIOS', en: 'FIG. 04 — COLUMN-FREE EXHIBITION HALL' },
        spanClass: 'lg:col-span-12',
        aspectClass: 'aspect-[21/9]',
      },
    ],
    blueprintCallouts: {
      planLabels: ['NAVE EXPOSITIVA', 'NÚCLEO ARCHIVO', 'MIRADOR RÍO'],
      sectionLabel: {
        es: 'CORTE LONGITUDINAL — LUZ LIBRE 28.00M',
        en: 'LONGITUDINAL SECTION — 28.00M CLEAR SPAN',
      },
    },
    quote: {
      es: '“UNA CUBIERTA PÚBLICA DEBE PROTEGER DEL SOL Y DEL VIENTO SIN PRIVAR AL VISITANTE DE LA INMENSIDAD DEL HORIZONTE FLUVIAL.”',
      en: '“A PUBLIC CANOPY MUST SHELTER FROM SUN AND WIND WITHOUT SEVERING VISITORS FROM THE VAST RIVER HORIZON.”',
    },
    quoteAuthor: {
      es: '— LUCÍA FERNÁNDEZ, SOCIA DIRECTORA (2025)',
      en: '— LUCÍA FERNÁNDEZ, MANAGING PARTNER (2025)',
    },
    nextSlug: 'casa-barrancas',
    cardColSpanClass: 'lg:col-span-7',
    cardAspectClass: 'aspect-[16/10]',
  },
  'casa-barrancas': {
    slug: 'casa-barrancas',
    indexLabel: '02/06',
    title: { es: 'CASA BARRANCAS', en: 'BARRANCAS HOUSE' },
    location: { es: 'SAN ISIDRO', en: 'SAN ISIDRO' },
    locationYear: { es: 'SAN ISIDRO / 2025', en: 'SAN ISIDRO / 2025' },
    year: '2025',
    areaLabel: 'SAN ISIDRO — 540 M²',
    tags: [{ es: 'VIVIENDA', en: 'RESIDENTIAL' }],
    heroImage: IMAGES.obra02CasaHormigon,
    heroAlt:
      'Vista exterior de Casa Barrancas en San Isidro, vivienda escalonada de hormigón visto rodeada de arboleda',
    heroCaption: { es: 'FIG. 01 — CASA BARRANCAS / 2025', en: 'FIG. 01 — BARRANCAS HOUSE / 2025' },
    client: { es: 'FAMILIA MENDIETA (FICTICIO)', en: 'MENDIETA FAMILY (FICTIONAL)' },
    fullLocation: { es: 'LAS BARRANCAS, SAN ISIDRO, PBA', en: 'LAS BARRANCAS, SAN ISIDRO, PBA' },
    surface: { es: '540 M² CUBIERTOS + PATIO ESCALONADO', en: '540 M² COVERED + TERRACED COURTYARD' },
    program: { es: 'VIVIENDA UNIFAMILIAR EN PENDIENTE', en: 'SLOPED-SITE RESIDENCE' },
    materials: {
      es: 'HORMIGÓN TABICADO, TRAVERTINO SANJUANINO, ROBLE',
      en: 'BOARD-FORMED CONCRETE, SAN JUAN TRAVERTINE, OAK',
    },
    status: { es: 'OBRA FINALIZADA', en: 'COMPLETED WORK' },
    narrativeLeft: {
      es: 'Aprovechando el desnivel natural de la barranca histórica de San Isidro, la casa se entierra parcialmente en su frente urbano para abrirse en tres bandejas escalonadas hacia la arboleda centenaria del fondo.',
      en: 'Drawing on the natural slope of San Isidro’s historic bluff, the house embeds itself along the street edge and cascades in three stepped concrete trays toward mature trees at the rear.',
    },
    narrativeRight: {
      es: 'Un vacío central articula las áreas sociales y privadas, garantizando ventilación cruzada y una relación constante con la copa de los tipuanas.',
      en: 'A central void links social and private zones, ensuring cross ventilation and constant visual contact with the surrounding tree canopy.',
    },
    gallery: [
      {
        src: IMAGES.obra02CasaHormigon,
        alt: 'Terraza en voladizo de hormigón visto sobre la pendiente verde de Casa Barrancas',
        caption: { es: 'FIG. 02 — TERRAZA EN VOLADIZO', en: 'FIG. 02 — CANTILEVERED TERRACE' },
        spanClass: 'lg:col-span-7',
        aspectClass: 'aspect-[16/10]',
      },
      {
        src: IMAGES.deltaGal04Patio,
        alt: 'Patio hundido de contención topográfica con vegetación nativa y luz solar rasante',
        caption: { es: 'FIG. 03 — PATIO DE CONTENCIÓN TOPOGRÁFICA', en: 'FIG. 03 — TOPOGRAPHIC RETAINING COURTYARD' },
        spanClass: 'lg:col-span-5',
        aspectClass: 'aspect-[4/3]',
      },
    ],
    blueprintCallouts: {
      planLabels: ['INGRESO COTA 0.00', 'VACÍO CENTRAL', 'GALERÍA JARDÍN'],
      sectionLabel: {
        es: 'CORTE EN PENDIENTE — DESNIVEL -4.80M',
        en: 'SLOPE SECTION — -4.80M GRADE DROP',
      },
    },
    quote: {
      es: '“CONSTRUIR EN LA BARRANCA ES DIALOGAR CON LA GRAVEDAD: CADA MURO DE CONTENCIÓN ES TAMBIÉN UNA HABITACIÓN.”',
      en: '“BUILDING ON THE BLUFF MEANS WORKING WITH GRAVITY: EVERY RETAINING WALL IS ALSO A ROOM.”',
    },
    quoteAuthor: {
      es: '— MATEO VILLALBA, SOCIO FUNDADOR (2025)',
      en: '— MATEO VILLALBA, FOUNDING PARTNER (2025)',
    },
    nextSlug: 'museo-del-sur',
    cardColSpanClass: 'lg:col-span-5',
    cardAspectClass: 'aspect-[4/3] lg:aspect-[4/4]',
  },
  'museo-del-sur': {
    slug: 'museo-del-sur',
    indexLabel: '03/06',
    title: { es: 'MUSEO DEL SUR', en: 'MUSEUM OF THE SOUTH' },
    location: { es: 'PARQUE PATRICIOS', en: 'PARQUE PATRICIOS' },
    locationYear: { es: 'PARQUE PATRICIOS / 2024', en: 'PARQUE PATRICIOS / 2024' },
    year: '2024',
    areaLabel: 'PARQUE PATRICIOS — 3.200 M²',
    tags: [{ es: 'CULTURAL', en: 'CULTURAL' }],
    heroImage: IMAGES.obra03MuseoSur,
    heroAlt:
      'Fachada monolítica de hormigón premoldeado y acero del Museo del Sur en Parque Patricios, Buenos Aires',
    heroCaption: { es: 'FIG. 01 — MUSEO DEL SUR / 2024', en: 'FIG. 01 — MUSEUM OF THE SOUTH / 2024' },
    client: { es: 'CONSORCIO CULTURAL SUR (FICTICIO)', en: 'SOUTH CULTURAL CONSORTIUM (FICTIONAL)' },
    fullLocation: { es: 'AV. EJEMPLO 2900, PARQUE PATRICIOS, CABA', en: 'AV. EJEMPLO 2900, PARQUE PATRICIOS, CABA' },
    surface: { es: '3.200 M² CUBIERTOS', en: '3,200 M² COVERED' },
    program: { es: 'MUSEO DE ARTE CONTEMPORÁNEO Y AUDITORIO', en: 'CONTEMPORARY ART MUSEUM & AUDITORIUM' },
    materials: {
      es: 'HORMIGÓN PREMOLDEADO, ACERO CORTEN, VIDRIO U-GLASS',
      en: 'PRECAST CONCRETE, CORTEN STEEL, U-GLASS',
    },
    status: { es: 'OBRA FINALIZADA', en: 'COMPLETED WORK' },
    narrativeLeft: {
      es: 'Sobre la estructura ferroviaria de un antiguo galpón en Parque Patricios, el Museo del Sur inserta una caja técnica de hormigón premoldeado suspendida por tensores metálicos, preservando la planta baja como plaza pública cubierta.',
      en: 'Inserted within a former railway warehouse in Parque Patricios, the Museum of the South suspends a precast concrete gallery box from steel tension rods, keeping the ground level as a covered public plaza.',
    },
    narrativeRight: {
      es: 'Lucarnas en diente de sierra filtran luz norte constante hacia las salas superiores, eliminando el deslumbramiento directo sobre las piezas exhibidas.',
      en: 'Sawtooth skylights filter steady southern-hemisphere northern daylight into the upper galleries without direct glare.',
    },
    gallery: [
      {
        src: IMAGES.obra03MuseoSur,
        alt: 'Volumen suspendido de hormigón premoldeado y lucarnas del Museo del Sur sobre la plaza cubierta',
        caption: { es: 'FIG. 02 — FACHADA DE HORMIGÓN Y LUCARNAS', en: 'FIG. 02 — CONCRETE FACADE AND SKYLIGHTS' },
        spanClass: 'lg:col-span-8',
        aspectClass: 'aspect-[16/9]',
      },
      {
        src: IMAGES.deltaGal02Escalera,
        alt: 'Núcleo vertical de escalera de hormigón visto dentro del Museo del Sur',
        caption: { es: 'FIG. 03 — NÚCLEO VERTICAL DE CIRCULACIÓN', en: 'FIG. 03 — VERTICAL CIRCULATION CORE' },
        spanClass: 'lg:col-span-4',
        aspectClass: 'aspect-[3/4] lg:flex-1',
      },
    ],
    blueprintCallouts: {
      planLabels: ['PLAZA CUBIERTA', 'SALA A + B', 'AUDITORIO 220'],
      sectionLabel: {
        es: 'CORTE TRANSVERSAL — LUCARNAS DIENTE DE SIERRA',
        en: 'CROSS SECTION — SAWTOOTH DAYLIGHTING',
      },
    },
    quote: {
      es: '“LA HERENCIA INDUSTRIAL DE PARQUE PATRICIOS PEDÍA UNA ARQUITECTURA DE PRECISIÓN ESTRUCTURAL, NO DE NOSTALGIA.”',
      en: '“PARQUE PATRICIOS’ INDUSTRIAL HERITAGE CALLED FOR STRUCTURAL PRECISION, NOT NOSTALGIA.”',
    },
    quoteAuthor: {
      es: '— SANTIAGO PEREYRA, DIRECTOR DE OBRA (2024)',
      en: '— SANTIAGO PEREYRA, CONSTRUCTION DIRECTOR (2024)',
    },
    nextSlug: 'pasarela-humedal',
    cardColSpanClass: 'lg:col-span-5',
    cardAspectClass: 'aspect-[4/3]',
  },
  'pasarela-humedal': {
    slug: 'pasarela-humedal',
    indexLabel: '04/06',
    title: { es: 'PASARELA HUMEDAL', en: 'WETLAND BOARDWALK' },
    location: { es: 'TIGRE', en: 'TIGRE' },
    locationYear: { es: 'TIGRE / 2024', en: 'TIGRE / 2024' },
    year: '2024',
    areaLabel: 'TIGRE — 680 M LINEALES',
    tags: [
      { es: 'PAISAJE', en: 'LANDSCAPE' },
      { es: 'CULTURAL', en: 'CULTURAL' },
    ],
    heroImage: IMAGES.obra04ParqueHumedal,
    heroAlt:
      'Pasarela Humedal en Tigre, recorrido elevado de madera de quebracho y acero sobre pajonales y agua del humedal',
    heroCaption: { es: 'FIG. 01 — PASARELA HUMEDAL / 2024', en: 'FIG. 01 — WETLAND BOARDWALK / 2024' },
    client: { es: 'RESERVA ECOLÓGICA PARANÁ (FICTICIO)', en: 'PARANÁ ECOLOGICAL RESERVE (FICTIONAL)' },
    fullLocation: { es: 'DIQUE LUJÁN, TIGRE, PBA', en: 'DIQUE LUJÁN, TIGRE, PBA' },
    surface: { es: '680 M LINEALES + 3 OBSERVATORIOS', en: '680 LINEAR METERS + 3 OBSERVATORIES' },
    program: { es: 'INFRAESTRUCTURA DE PAISAJE E INTERPRETACIÓN', en: 'LANDSCAPE INFRASTRUCTURE & TRAIL' },
    materials: {
      es: 'ACERO GALVANIZADO, QUEBRACHO COLORADO, HORMIGÓN PREMOLDEADO',
      en: 'GALVANIZED STEEL, QUEBRACHO TIMBER, PRECAST CONCRETE',
    },
    status: { es: 'OBRA FINALIZADA', en: 'COMPLETED WORK' },
    narrativeLeft: {
      es: 'Un recorrido elevado de mínimo impacto que atraviesa tres ecosistemas de pajonal, ceibal y laguna interior sin alterar el escurrimiento hídrico natural del humedal.',
      en: 'A low-impact elevated walkway crossing reedbeds, ceibo groves, and an interior lagoon without disturbing natural wetland hydrology.',
    },
    narrativeRight: {
      es: 'Módulos repetitivos de seis metros prefabricados en taller permitieron el montaje sin maquinaria pesada, rematando en tres refugios de observación geométrica.',
      en: 'Modular six-meter bays prefabricated off-site enabled assembly without heavy machinery, culminating in three geometric observation shelters.',
    },
    gallery: [
      {
        src: IMAGES.obra04ParqueHumedal,
        alt: 'Trazado lineal de la Pasarela Humedal atravesando el pajonal nativo en Dique Luján',
        caption: { es: 'FIG. 02 — TRAZADO SOBRE PAJONAL', en: 'FIG. 02 — PATHWAY ACROSS MARSHLAND' },
        spanClass: 'lg:col-span-7',
        aspectClass: 'aspect-[16/10]',
      },
      {
        src: IMAGES.deltaGal03Muelle,
        alt: 'Observatorio de marea y muelle mirador de madera dura sobre la laguna al atardecer',
        caption: { es: 'FIG. 03 — OBSERVATORIO DE MAREA', en: 'FIG. 03 — TIDE OBSERVATORY' },
        spanClass: 'lg:col-span-5',
        aspectClass: 'aspect-[4/3]',
      },
    ],
    blueprintCallouts: {
      planLabels: ['ACCESO RESERVA', 'TRAMO PAJONAL', 'MIRADOR LAGUNA'],
      sectionLabel: {
        es: 'DETALLE PILOTE HELICOIDAL — COTA +1.85M',
        en: 'HELICAL PILE DETAIL — DATUM +1.85M',
      },
    },
    quote: {
      es: '“TOCAR EL SUELO LO MENOS POSIBLE PARA MULTIPLICAR LA MIRADA SOBRE EL ECOSISTEMA RIBEREÑO.”',
      en: '“TOUCHING THE GROUND AS LIGHTLY AS POSSIBLE TO AMPLIFY HOW WE SEE THE RIVERINE ECOSYSTEM.”',
    },
    quoteAuthor: {
      es: '— CAMILA DOMÍNGUEZ, DIRECTORA DE PAISAJE (2024)',
      en: '— CAMILA DOMÍNGUEZ, LANDSCAPE DIRECTOR (2024)',
    },
    nextSlug: 'edificio-gorriti',
    cardColSpanClass: 'lg:col-span-7',
    cardAspectClass: 'aspect-[16/10]',
  },
  'edificio-gorriti': {
    slug: 'edificio-gorriti',
    indexLabel: '05/06',
    title: { es: 'EDIFICIO GORRITI', en: 'GORRITI BUILDING' },
    location: { es: 'PALERMO, CABA', en: 'PALERMO, CABA' },
    locationYear: { es: 'PALERMO, CABA / 2023', en: 'PALERMO, CABA / 2023' },
    year: '2023',
    areaLabel: 'PALERMO, CABA — 2.450 M²',
    tags: [{ es: 'VIVIENDA', en: 'RESIDENTIAL' }],
    heroImage: IMAGES.obra05TorrePalermo,
    heroAlt:
      'Fachada urbana del Edificio Gorriti en Palermo con retícula profunda de hormigón visto y parasoles metálicos',
    heroCaption: { es: 'FIG. 01 — EDIFICIO GORRITI / 2023', en: 'FIG. 01 — GORRITI BUILDING / 2023' },
    client: { es: 'DESARROLLO TECTÓNICO PALERMO (FICTICIO)', en: 'PALERMO TECTONIC DEVELOPMENT (FICTIONAL)' },
    fullLocation: { es: 'CALLE EJEMPLO 4800, PALERMO, CABA', en: 'CALLE EJEMPLO 4800, PALERMO, CABA' },
    surface: { es: '2.450 M² — 14 UNIDADES Y ESTUDIOS', en: '2,450 M² — 14 RESIDENCES & STUDIOS' },
    program: { es: 'VIVIENDA COLECTIVA Y TALLERES URBANOS', en: 'COLLECTIVE HOUSING & URBAN STUDIOS' },
    materials: {
      es: 'HORMIGÓN VISTO, POSTIGONES DE ALUMINIO ANODIZADO, TERRAZO',
      en: 'EXPOSED CONCRETE, ANODIZED ALUMINUM LOUVERS, TERRAZZO',
    },
    status: { es: 'OBRA FINALIZADA', en: 'COMPLETED WORK' },
    narrativeLeft: {
      es: 'En un lote típico porteño de 8,66 metros de frente, el Edificio Gorriti organiza catorce unidades pasantes ventiladas hacia dos patios arbolados. La estructura perimetral libera las plantas de columnas internas.',
      en: 'On a classic 8.66-meter Buenos Aires lot, Gorriti Building arranges fourteen floor-through apartments ventilated across two tree-filled courtyards. A perimeter frame eliminates interior columns.',
    },
    narrativeRight: {
      es: 'Una grilla profunda de parasoles en hormigón y aluminio regula el asoleamiento oeste, otorgando intimidad doméstica y espesor de sombra a la fachada urbana.',
      en: 'A deep concrete and aluminum brise-soleil grid tempers western sun, bringing domestic privacy and shadow depth to the street facade.',
    },
    gallery: [
      {
        src: IMAGES.obra05TorrePalermo,
        alt: 'Grilla estructural de hormigón visto y balcones en sombra del Edificio Gorriti en Palermo',
        caption: { es: 'FIG. 02 — GRILLA ESTRUCTURAL EN PALERMO', en: 'FIG. 02 — STRUCTURAL GRID IN PALERMO' },
        spanClass: 'lg:col-span-12',
        aspectClass: 'aspect-[21/9]',
      },
    ],
    blueprintCallouts: {
      planLabels: ['UNIDADES FRENTE', 'PATIO CENTRAL', 'ESTUDIOS CONTRAFRENTE'],
      sectionLabel: {
        es: 'CORTE LOTE 8.66M — 7 NIVELES + TERRAZA',
        en: '8.66M LOT SECTION — 7 FLOORS + ROOFTOP',
      },
    },
    quote: {
      es: '“LA DENSIDAD MEDIA PORTEÑA PUEDE TENER LA CALIDAD LUMÍNICA Y EL SILENCIO DE UNA CASA CON PATIO.”',
      en: '“MID-RISE BUENOS AIRES HOUSING CAN HOLD THE DAYLIGHT AND QUIETNESS OF A COURTYARD HOUSE.”',
    },
    quoteAuthor: {
      es: '— LUCÍA FERNÁNDEZ, SOCIA DIRECTORA (2023)',
      en: '— LUCÍA FERNÁNDEZ, MANAGING PARTNER (2023)',
    },
    nextSlug: 'oratorio-pampa',
    cardColSpanClass: 'lg:col-span-8',
    cardAspectClass: 'aspect-[16/9]',
  },
  'oratorio-pampa': {
    slug: 'oratorio-pampa',
    indexLabel: '06/06',
    title: { es: 'ORATORIO PAMPA', en: 'PAMPA ORATORY' },
    location: { es: 'LOBOS, PBA', en: 'LOBOS, PBA' },
    locationYear: { es: 'LOBOS, PBA / 2022', en: 'LOBOS, PBA / 2022' },
    year: '2022',
    areaLabel: 'LOBOS, PBA — 190 M²',
    tags: [
      { es: 'CULTURAL', en: 'CULTURAL' },
      { es: 'PAISAJE', en: 'LANDSCAPE' },
    ],
    heroImage: IMAGES.obra06CapillaPampa,
    heroAlt:
      'Oratorio Pampa en Lobos, recinto austero de muros de hormigón pigmentado implantado en la llanura pampeana',
    heroCaption: { es: 'FIG. 01 — ORATORIO PAMPA / 2022', en: 'FIG. 01 — PAMPA ORATORY / 2022' },
    client: { es: 'COMUNIDAD RURAL SAN SALVADOR (FICTICIO)', en: 'SAN SALVADOR RURAL COMMUNITY (FICTIONAL)' },
    fullLocation: { es: 'CAMINO RURAL KM 18, LOBOS, PBA', en: 'CAMINO RURAL KM 18, LOBOS, PBA' },
    surface: { es: '190 M² CUBIERTOS', en: '190 M² COVERED' },
    program: { es: 'ESPACIO DE CONTEMPLACIÓN EN LLANURA', en: 'CONTEMPLATIVE PAVILION ON THE PLAINS' },
    materials: {
      es: 'HORMIGÓN CICLÓPEO, TIERRA COMPACTADA, HIERRO NATURAL',
      en: 'CYCLOPEAN CONCRETE, RAMMED EARTH, RAW IRON',
    },
    status: { es: 'OBRA FINALIZADA', en: 'COMPLETED WORK' },
    narrativeLeft: {
      es: 'En medio de la llanura pampeana sin accidentes topográficos, cuatro muros curvos y rectos de hormigón pigmentado con tierra local conforman un recinto austero que recorta únicamente el cielo y el viento.',
      en: 'Set across the flat Pampa plains, four concrete walls pigmented with local soil shape an austere sanctuary framing only sky and wind.',
    },
    narrativeRight: {
      es: 'Una hendidura cenital de doce centímetros baña el muro principal con la trayectoria solar del mediodía, marcando el paso del tiempo sin relojes ni ornamento.',
      en: 'A twelve-centimeter zenithal slit washes the main wall with the noon solar arc, marking time without ornament.',
    },
    gallery: [
      {
        src: IMAGES.obra06CapillaPampa,
        alt: 'Vista exterior del Oratorio Pampa al atardecer con muros de hormigón pigmentado sobre la llanura',
        caption: { es: 'FIG. 02 — RECINTO EN LA LLANURA', en: 'FIG. 02 — SANCTUARY ON THE PLAIN' },
        spanClass: 'lg:col-span-12',
        aspectClass: 'aspect-[21/9]',
      },
    ],
    blueprintCallouts: {
      planLabels: ['ATRIO ABIERTO', 'NAVE SILENCIOSA', 'UMBRAL OESTE'],
      sectionLabel: {
        es: 'CORTE SOLAR — HENDIDURA CENITAL 12CM',
        en: 'SOLAR SECTION — 12CM ZENITHAL SLIT',
      },
    },
    quote: {
      es: '“FRENTE A LA INFINITUD HORIZONTAL DE LA PAMPA, LA ARQUITECTURA CONSISTE EN MEDIR UN FRAGMENTO DE CIELO.”',
      en: '“FACING THE HORIZONTAL INFINITY OF THE PAMPA, ARCHITECTURE IS SIMPLY MEASURING A PIECE OF SKY.”',
    },
    quoteAuthor: {
      es: '— MATEO VILLALBA, SOCIO FUNDADOR (2022)',
      en: '— MATEO VILLALBA, FOUNDING PARTNER (2022)',
    },
    nextSlug: 'pabellon-ribera',
    cardColSpanClass: 'lg:col-span-4',
    cardAspectClass: 'aspect-[4/3] lg:flex-1',
  },
};

export const SELECTED_WORK_SLUGS = [
  'pabellon-ribera',
  'casa-barrancas',
  'museo-del-sur',
  'pasarela-humedal',
  'edificio-gorriti',
  'oratorio-pampa',
] as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: { es: 'ARQUITECTURA', en: 'ARCHITECTURE' },
    description: {
      es: 'Anteproyecto, documentación ejecutiva y dirección de obra para residencias unifamiliares, edificios de vivienda colectiva y equipamientos culturales de alta exigencia tectónica.',
      en: 'Schematic design, technical documentation, and site supervision for single-family houses, collective housing, and high-precision cultural buildings.',
    },
    defaultOpen: true,
  },
  {
    number: '02',
    title: { es: 'INTERIORISMO', en: 'INTERIOR ARCHITECTURE' },
    description: {
      es: 'Diseño espacial interior, carpintería metálica y equipamiento fijo en madera maciza, piedra natural y acero trabajado a medida para espacios de trabajo y galerías.',
      en: 'Interior spatial design, custom steelwork, and fixed joinery in solid timber, natural stone, and raw steel for studios and galleries.',
    },
  },
  {
    number: '03',
    title: { es: 'PAISAJE', en: 'LANDSCAPE' },
    description: {
      es: 'Integración topográfica y restauración con flora nativa pampeana y ribereña, diseñando drenajes naturales, patios de sombra y recorridos de bajo mantenimiento.',
      en: 'Topographic integration and restoration using native Pampa and riverine flora, natural drainage basins, shaded courtyards, and low-maintenance paths.',
    },
  },
  {
    number: '04',
    title: { es: 'URBANISMO', en: 'URBANISM' },
    description: {
      es: 'Planes maestros de escala intermedia, reconversión de predios ferroviarios y frentes costeros públicos en ciudades del Cono Sur.',
      en: 'Mid-scale masterplans, adaptive reuse of railway yards, and public waterfront regeneration across Southern Cone cities.',
    },
  },
];

export const STUDIO_NODES: StudioNode[] = [
  {
    city: 'BUENOS AIRES',
    status: { es: 'ACTIVO', en: 'ACTIVE' },
    coords: { es: "34°36'S 58°22'W — SEDE CENTRAL", en: "34°36'S 58°22'W — HEADQUARTERS" },
  },
  {
    city: 'ROSARIO',
    status: { es: 'ACTIVO', en: 'ACTIVE' },
    coords: { es: "32°57'S 60°38'W — RIBERA PARANÁ", en: "32°57'S 60°38'W — PARANÁ RIVERFRONT" },
  },
  {
    city: 'MONTEVIDEO',
    status: { es: 'ACTIVO', en: 'ACTIVE' },
    coords: { es: "34°54'S 56°09'W — COSTA ESTE", en: "34°54'S 56°09'W — EAST COAST" },
  },
  {
    city: 'SANTIAGO',
    status: { es: 'ACTIVO', en: 'ACTIVE' },
    coords: { es: "33°26'S 70°40'W — CORDILLERA", en: "33°26'S 70°40'W — ANDES FOOTHILLS" },
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    number: '01',
    title: { es: 'ESCUCHA', en: 'BRIEFING' },
    description: {
      es: 'Relevamiento del terreno, normativa municipal, orientación solar y programa de necesidades.',
      en: 'Site survey, municipal zoning review, solar orientation study, and program brief.',
    },
  },
  {
    number: '02',
    title: { es: 'ANTEPROYECTO', en: 'SCHEMATIC DESIGN' },
    description: {
      es: 'Definición volumétrica, implantación estructural y maquetas físicas de estudio lumínico.',
      en: 'Massing definition, structural strategy, and physical daylighting study models.',
    },
  },
  {
    number: '03',
    title: { es: 'DOCUMENTACIÓN', en: 'DOCUMENTATION' },
    description: {
      es: 'Legajo ejecutivo completo, cálculo de hormigón, detalles constructivos y pliego de licitación.',
      en: 'Full construction documents, concrete engineering, joinery details, and tender package.',
    },
  },
  {
    number: '04',
    title: { es: 'OBRA', en: 'CONSTRUCTION' },
    description: {
      es: 'Dirección técnica semanal en obra, control de encofrados, dosajes y recepción final.',
      en: 'Weekly on-site supervision, formwork and concrete mix control, and final handover.',
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    number: '01',
    category: { es: 'ALCANCE', en: 'SCOPE' },
    question: {
      es: '¿Cuál es la escala mínima de obra que aborda el estudio?',
      en: 'What is the minimum project scale the studio takes on?',
    },
    answer: {
      es: 'Desarrollamos encargos desde 220 m² en vivienda unifamiliar hasta equipamientos culturales y planes maestros urbanos en todo el Cono Sur.',
      en: 'We undertake commissions starting from 220 m² for private residences up to cultural buildings and urban masterplans across the Southern Cone.',
    },
  },
  {
    number: '02',
    category: { es: 'HONORARIOS', en: 'FEES' },
    question: {
      es: '¿Cómo se estructuran los honorarios y las etapas de proyecto?',
      en: 'How are fees and project phases structured?',
    },
    answer: {
      es: 'Trabajamos por presupuesto cerrado dividido en tres hitos verificables: Anteproyecto, Documentación Ejecutiva y Dirección de Obra.',
      en: 'We operate on a fixed fee divided into three verifiable milestones: Schematic Design, Executive Documentation, and Construction Administration.',
    },
  },
  {
    number: '03',
    category: { es: 'PLAZOS', en: 'TIMELINE' },
    question: {
      es: '¿Cuánto tiempo demanda la documentación ejecutiva completa?',
      en: 'How long does full construction documentation take?',
    },
    answer: {
      es: 'Entre 14 y 20 semanas según complejidad estructural e ingenierías asociadas, entregando legajo completo listo para licitación y permiso municipal.',
      en: 'Between 14 and 20 weeks depending on structural complexity and engineering coordination, delivering a full permit and tender package.',
    },
  },
  {
    number: '04',
    category: { es: 'MATERIALIDAD', en: 'MATERIALITY' },
    question: {
      es: '¿Por qué priorizan el hormigón visto y materiales sin revestimiento?',
      en: 'Why do you prioritize exposed concrete and unclad materials?',
    },
    answer: {
      es: 'La materia estructural expuesta envejece con dignidad frente al clima húmedo del Río de la Plata y reduce drásticamente el mantenimiento a largo plazo.',
      en: 'Exposed structural matter ages gracefully in the humid Río de la Plata climate while dramatically reducing long-term maintenance.',
    },
  },
  {
    number: '05',
    category: { es: 'DIRECCIÓN', en: 'SUPERVISION' },
    question: {
      es: '¿El estudio realiza dirección de obra fuera de Buenos Aires?',
      en: 'Does the studio supervise construction outside Buenos Aires?',
    },
    answer: {
      es: 'Sí. Operamos con equipos locales asociados en Rosario, Montevideo y Santiago para garantizar control técnico semanal en cada frente de obra.',
      en: 'Yes. We partner with local site teams in Rosario, Montevideo, and Santiago to guarantee weekly technical supervision.',
    },
  },
  {
    number: '06',
    category: { es: 'TERRITORIO', en: 'SITE' },
    question: {
      es: '¿Cómo se coordina la primera reunión de factibilidad?',
      en: 'How is an initial feasibility meeting arranged?',
    },
    answer: {
      es: 'Recibimos ubicación catastral, programa estimado y horizonte de inversión a través del formulario inferior y respondemos en 48 horas hábiles.',
      en: 'Send us the site location, estimated program, and target timeline through the form below and we respond within 48 business hours.',
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    number: '01',
    name: 'MATEO VILLALBA',
    role: { es: 'SOCIO FUNDADOR / PROYECTO', en: 'FOUNDING PARTNER / DESIGN' },
    image: IMAGES.team01Mateo,
    alt: 'Retrato en escala de grises de Mateo Villalba, socio fundador y director de proyecto de VOLUMEN',
  },
  {
    number: '02',
    name: 'LUCÍA FERNÁNDEZ',
    role: { es: 'SOCIA / DIRECCIÓN EJECUTIVA', en: 'PARTNER / EXECUTIVE DIRECTION' },
    image: IMAGES.team02Lucia,
    alt: 'Retrato en escala de grises de Lucía Fernández, socia y directora ejecutiva de VOLUMEN',
  },
  {
    number: '03',
    name: 'SANTIAGO PEREYRA',
    role: { es: 'DIRECTOR DE OBRA', en: 'CONSTRUCTION DIRECTOR' },
    image: IMAGES.team03Santiago,
    alt: 'Retrato en escala de grises de Santiago Pereyra, director de obra de VOLUMEN',
  },
  {
    number: '04',
    name: 'CAMILA DOMÍNGUEZ',
    role: { es: 'DIRECTORA DE PAISAJE', en: 'LANDSCAPE DIRECTOR' },
    image: IMAGES.team04Camila,
    alt: 'Retrato en escala de grises de Camila Domínguez, directora de paisaje de VOLUMEN',
  },
];

export const AWARDS: AwardItem[] = [
  {
    year: '2026',
    title: { es: 'PREMIO BIENAL DEL PLATA — PRIMER PUESTO', en: 'RÍO DE LA PLATA BIENNIAL — FIRST PRIZE' },
    project: { es: 'CASA EN EL DELTA', en: 'DELTA HOUSE' },
    kind: { es: 'PREMIO', en: 'AWARD' },
  },
  {
    year: '2025',
    title: { es: 'REVISTA TRAZO AUSTRAL N.º 48', en: 'TRAZO AUSTRAL JOURNAL NO. 48' },
    project: { es: 'PABELLÓN RIBERA', en: 'RIBERA PAVILION' },
    kind: { es: 'PUBLICACIÓN', en: 'PUBLICATION' },
  },
  {
    year: '2024',
    title: { es: 'DISTINCIÓN TECTÓNICA CONO SUR', en: 'SOUTHERN CONE TECTONIC DISTINCTION' },
    project: { es: 'MUSEO DEL SUR', en: 'MUSEUM OF THE SOUTH' },
    kind: { es: 'PREMIO', en: 'AWARD' },
  },
  {
    year: '2023',
    title: { es: 'ANUARIO MONOGRAFÍA PAMPA', en: 'PAMPA MONOGRAPH ANNUAL' },
    project: { es: 'EDIFICIO GORRITI', en: 'GORRITI BUILDING' },
    kind: { es: 'PUBLICACIÓN', en: 'PUBLICATION' },
  },
];

export const UI_COPY = {
  skipLink: {
    es: 'SALTAR AL CONTENIDO PRINCIPAL',
    en: 'SKIP TO MAIN CONTENT',
  },
  nav: {
    works: { es: 'OBRAS', en: 'WORKS' },
    studio: { es: 'ESTUDIO', en: 'STUDIO' },
    capabilities: { es: 'CAPACIDADES', en: 'CAPABILITIES' },
    process: { es: 'PROCESO', en: 'PROCESS' },
    faq: { es: 'FAQ', en: 'FAQ' },
    contact: { es: 'CONTACTO', en: 'CONTACT' },
    startProject: { es: 'INICIAR PROYECTO ↗', en: 'START PROJECT ↗' },
    menu: { es: 'MENÚ', en: 'MENU' },
    closeMenu: { es: '[CERRAR ×]', en: '[CLOSE ×]' },
  },
  hero: {
    monograph: { es: '// MONOGRAFÍA 01 — BUENOS AIRES', en: '// MONOGRAPH 01 — BUENOS AIRES' },
    titleLine1: { es: 'ARQUITECTURA', en: 'ARCHITECTURE' },
    titleLine2: { es: 'QUE HABITA', en: 'THAT INHABITS' },
    titleLine3: { es: 'EL TIEMPO', en: 'TIME' },
    kicker: { es: '// PRÁCTICA TECTÓNICA', en: '// TECTONIC PRACTICE' },
    sub: {
      es: 'HORMIGÓN VISTO, CLIMA Y ESTRUCTURA DESDE EL RÍO DE LA PLATA PARA EL CONO SUR.',
      en: 'EXPOSED CONCRETE, CLIMATE AND STRUCTURE FROM BUENOS AIRES TO THE SOUTHERN CONE.',
    },
  },
  sections: {
    works: { es: '// 01 — OBRAS SELECCIONADAS', en: '// 01 — SELECTED WORKS' },
    worksArchive: { es: 'ARCHIVO 2021–2026 [06/06]', en: 'ARCHIVE 2021–2026 [06/06]' },
    view: { es: 'VER', en: 'VIEW' },
    viewCase: { es: 'VER CASO COMPLETO ↗', en: 'VIEW CASE STUDY ↗' },
    manifesto: { es: '// 02 — MANIFIESTO', en: '// 02 — MANIFESTO' },
    metrics: { es: '// TRAYECTORIA', en: '// TRACK RECORD' },
    metricYears: { es: 'AÑOS', en: 'YEARS' },
    metricWorks: { es: 'OBRAS ENTREGADAS', en: 'DELIVERED WORKS' },
    metricAwards: { es: 'PREMIOS', en: 'AWARDS' },
    metricArea: { es: 'M² CONSTRUIDOS', en: 'M² BUILT' },
    capabilities: { es: '// 03 — CAPACIDADES', en: '// 03 — CAPABILITIES' },
    disciplines: { es: 'DISCIPLINAS DEL ESTUDIO [04]', en: 'STUDIO DISCIPLINES [04]' },
    expand: { es: '[EXPANDIR +]', en: '[EXPAND +]' },
    collapse: { es: '[CONTRAER −]', en: '[COLLAPSE −]' },
    nodes: { es: '// 05 — NODOS DE OPERACIÓN', en: '// 05 — OPERATION NODES' },
    process: { es: '// PROCESO — METODOLOGÍA DE OBRA', en: '// PROCESS — PROJECT METHODOLOGY' },
    phases: { es: 'FASES [01–04]', en: 'PHASES [01–04]' },
    faq: { es: '// 06 — PREGUNTAS FRECUENTES', en: '// 06 — FREQUENTLY ASKED QUESTIONS' },
    faqMeta: { es: 'CONSULTAS TÉCNICAS [01–06]', en: 'TECHNICAL INQUIRIES [01–06]' },
    contact: { es: '// 07 — CONTACTO', en: '// 07 — CONTACT' },
    commissions: { es: 'NUEVOS ENCARGOS 2026', en: 'NEW COMMISSIONS 2026' },
    address: {
      es: 'Av. Ejemplo 1234, Buenos Aires (estudio ficticio).',
      en: 'Av. Ejemplo 1234, Buenos Aires (fictional studio).',
    },
    formName: { es: 'NOMBRE / ESTUDIO', en: 'NAME / STUDIO' },
    formNamePlaceholder: { es: 'Ej. Martín Echeverría', en: 'e.g. Martín Echeverría' },
    formEmail: { es: 'CORREO ELECTRÓNICO', en: 'EMAIL ADDRESS' },
    formMsg: { es: 'UBICACIÓN Y PROGRAMA ESTIMADO', en: 'SITE LOCATION & ESTIMATED PROGRAM' },
    formMsgPlaceholder: {
      es: 'Terreno en Tigre, 450 m², vivienda unifamiliar...',
      en: 'Lot in Tigre, 450 m², single-family house...',
    },
    formSubmit: { es: 'ENVIAR CONSULTA ↗', en: 'SEND INQUIRY ↗' },
    formErrorName: {
      es: 'Ingresá tu nombre o estudio (mínimo 2 caracteres).',
      en: 'Enter your name or studio (minimum 2 characters).',
    },
    formErrorEmail: {
      es: 'Ingresá un correo electrónico válido (ej. nombre@dominio.example).',
      en: 'Enter a valid email address (e.g. nombre@dominio.example).',
    },
    formErrorMsg: {
      es: 'Describí brevemente la ubicación y el programa (mínimo 10 caracteres).',
      en: 'Briefly describe the site location and program (minimum 10 characters).',
    },
    formConfirmedTitle: {
      es: 'CONSULTA VALIDADA LOCALMENTE — RESPUESTA EN 48H HÁBILES',
      en: 'INQUIRY VALIDATED LOCALLY — RESPONSE WITHIN 48 BUSINESS HOURS',
    },
    formRefLabel: {
      es: 'CÓDIGO DE REFERENCIA',
      en: 'REFERENCE CODE',
    },
    formNoNetworkNote: {
      es: 'Proyecto de portfolio · No se enviaron datos por red.',
      en: 'Portfolio project · No network request was sent.',
    },
  },
  caseStudy: {
    backToWorks: { es: '[← VOLVER A OBRAS]', en: '[← BACK TO WORKS]' },
    casePrefix: { es: 'CASO COMPLETO //', en: 'CASE STUDY //' },
    techSheet: { es: '// FICHA TÉCNICA', en: '// TECHNICAL SHEET' },
    client: { es: 'CLIENTE', en: 'CLIENT' },
    location: { es: 'UBICACIÓN', en: 'LOCATION' },
    surface: { es: 'SUPERFICIE', en: 'AREA' },
    year: { es: 'AÑO', en: 'YEAR' },
    program: { es: 'PROGRAMA', en: 'PROGRAM' },
    materials: { es: 'MATERIALES', en: 'MATERIALS' },
    status: { es: 'ESTADO', en: 'STATUS' },
    narrative: { es: '// MEMORIA DESCRIPTIVA', en: '// PROJECT NARRATIVE' },
    gallery: { es: '// REGISTRO FOTOGRÁFICO', en: '// PHOTOGRAPHIC ARCHIVE' },
    plates: { es: 'LÁMINAS', en: 'PLATES' },
    planimetry: {
      es: '// PLANIMETRÍA — PLANTA Y CORTE LONGITUDINAL',
      en: '// PLANIMETRY — FLOOR PLAN & LONGITUDINAL SECTION',
    },
    scale: { es: 'ESC. 1:100', en: 'SCALE 1:100' },
    nextProject: { es: 'PRÓXIMO PROYECTO', en: 'NEXT PROJECT' },
    nextProjectBtn: { es: 'PRÓXIMO PROYECTO ↗', en: 'NEXT PROJECT ↗' },
  },
  studioPage: {
    kicker: { es: '// EL ESTUDIO — DESDE 2012', en: '// THE STUDIO — SINCE 2012' },
    region: { es: 'BUENOS AIRES / CONO SUR', en: 'BUENOS AIRES / SOUTHERN CONE' },
    titleLine1: { es: 'MATERIA, CLIMA', en: 'MATTER, CLIMATE' },
    titleLine2: { es: 'Y PERMANENCIA', en: 'AND PERMANENCE' },
    storyLabel: { es: 'HISTORIA BREVE', en: 'BRIEF HISTORY' },
    storyLeft: {
      es: 'VOLUMEN nace en Buenos Aires en 2012 como un taller independiente dedicado a la investigación tectónica del hormigón visto, la madera nativa y la estructura metálica expuesta.',
      en: 'VOLUMEN was founded in Buenos Aires in 2012 as an independent architectural practice dedicated to tectonic research in exposed concrete, native timber, and structural steel.',
    },
    storyRight: {
      es: 'Trabajamos en equipos reducidos desde el primer croquis hasta la dirección de obra, evitando soluciones estandarizadas para responder con precisión al territorio y al clima de cada sitio.',
      en: 'We work in compact project teams from initial sketch through site supervision, rejecting off-the-shelf templates to answer the terrain and climate of each site.',
    },
    teamTitle: { es: '// EQUIPO DE DIRECCIÓN', en: '// LEADERSHIP TEAM' },
    teamMeta: { es: '04 SOCIOS Y DIRECTORES', en: '04 PARTNERS & DIRECTORS' },
    awardsTitle: { es: '// PUBLICACIONES Y PREMIOS', en: '// PUBLICATIONS & AWARDS' },
    awardsMeta: { es: 'SELECCIÓN FICTICIA [2018–2026]', en: 'CURATED SELECTION [2018–2026]' },
  },
  notFound: {
    kicker: { es: '// ERROR 404 — RUTA INEXISTENTE', en: '// ERROR 404 — ROUTE NOT FOUND' },
    title: { es: 'PÁGINA NO ENCONTRADA', en: 'PAGE NOT FOUND' },
    description: {
      es: 'La obra o sección solicitada no figura en el archivo de VOLUMEN. Podés volver a la monografía principal o explorar el catálogo completo de obras.',
      en: 'The requested work or section does not exist in the VOLUMEN archive. Return to the main monograph or explore the selected works.',
    },
    backHome: { es: 'VOLVER AL INICIO ↗', en: 'BACK TO HOME ↗' },
    viewStudio: { es: 'VER ESTUDIO ↗', en: 'VIEW STUDIO ↗' },
  },
  footer: {
    copyright: {
      es: '© 2026 VOLUMEN ARQUITECTURA — BUENOS AIRES, ARGENTINA',
      en: '© 2026 VOLUMEN ARCHITECTURE — BUENOS AIRES, ARGENTINA',
    },
    disclaimer: 'Proyecto de portfolio · Estudio ficticio',
    backToTop: { es: '[VOLVER ARRIBA ↑]', en: '[BACK TO TOP ↑]' },
  },
};
