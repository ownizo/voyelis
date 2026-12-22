import type { Locale } from '../i18n/routes';

/**
 * Thematic photos for guides and commercial pages.
 *
 * - Files live in public/images/<id>.webp (1200x675, 16:9). The same file is shared by the four languages
 *   of a page; only the alt text and the caption change with the locale.
 * - Pages are matched by their `translationKey`, so no Markdown frontmatter has to change.
 * - Photos come from Wikimedia Commons (credit shown under the image) or are AI-generated illustrations
 *   (labelled as such). Full list with sources and licences: docs/image-credits.md.
 */
export interface PageImageDef {
    width: number;
    height: number;
    alt: Record<Locale, string>;
    /** Wikimedia Commons photo: author, licence and the file page. */
    credit?: { author: string; license: string; licenseUrl: string; source: string; /** Site the author asks to be named next to the photo. */ authorSite?: { label: string; url: string } };
    /** AI-generated illustration (shown with a label). */
    generated?: true;
}

export const IMAGES: Record<string, PageImageDef> = {
    'spain-alhambra': { width: 1200, height: 675, alt: { en: "The Alhambra palace complex in Granada, Spain, glowing at dawn with the Sierra Nevada behind", fr: "L'Alhambra de Grenade, en Espagne, à l'aube, avec la Sierra Nevada en arrière-plan", es: "La Alhambra de Granada, España, al amanecer con Sierra Nevada al fondo" }, credit: { author: "Jebulon", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg" } },
    'france-mont-saint-michel': { width: 1200, height: 675, alt: { en: "Mont-Saint-Michel at sunrise, reflected in the water, Normandy, France", fr: "Le Mont-Saint-Michel au lever du soleil, reflété dans l'eau, en Normandie, France", es: "El Mont-Saint-Michel al amanecer, reflejado en el agua, Normandía, Francia" }, credit: { author: "Lynx1211", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Mont_St_Michel_at_sunrise.jpg" } },
    'italy-colosseum': { width: 1200, height: 675, alt: { en: "The Colosseum in Rome, Italy, lit by the evening sun", fr: "Le Colisée à Rome, en Italie, éclairé par le soleil du soir", es: "El Coliseo de Roma, Italia, iluminado por el sol del atardecer" }, credit: { author: "Wilfredo Rodríguez", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Colosseum_of_Rome,_Italy.jpg" } },
    'japan-chureito-fuji': { width: 1200, height: 675, alt: { en: "Chureito Pagoda in autumn colours with Mount Fuji in the distance, Japan", fr: "La pagode Chureito aux couleurs d'automne, avec le mont Fuji au loin, au Japon", es: "La pagoda Chureito con colores de otoño y el monte Fuji al fondo, Japón" }, credit: { author: "Dang Son", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:12-Chureito-pagoda-and-Mount-Fuji-Japan_(29677439878).jpg" } },
    'thailand-phi-phi': { width: 1200, height: 675, alt: { en: "A traditional longtail boat in turquoise water off Phi Phi Island, Thailand", fr: "Un bateau longtail traditionnel dans une eau turquoise au large de l'île de Phi Phi, en Thaïlande", es: "Una barca tradicional de cola larga en aguas turquesa frente a la isla de Phi Phi, Tailandia" }, credit: { author: "Diego Delso", authorSite: { label: "delso.photo", url: "https://delso.photo" }, license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Isla_Phi_Phi_Lay,_Tailandia,_2013-08-19,_DD_04.JPG" } },
    'turkey-cappadocia': { width: 1200, height: 675, alt: { en: "A hot-air balloon floating over the rock formations of Cappadocia, Turkey", fr: "Une montgolfière au-dessus des formations rocheuses de Cappadoce, en Turquie", es: "Un globo aerostático sobre las formaciones rocosas de Capadocia, Turquía" }, credit: { author: "Bernard Gagnon", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Hot_air_balloon_in_Cappadocia_02.jpg" } },
    'uae-dubai-skyline': { width: 1200, height: 675, alt: { en: "Dubai skyline and the Burj Khalifa at sunset, United Arab Emirates", fr: "La skyline de Dubaï et la tour Burj Khalifa au coucher du soleil, aux Émirats arabes unis", es: "El horizonte de Dubái y el Burj Khalifa al atardecer, Emiratos Árabes Unidos" }, credit: { author: "Lehtm25", license: "Public domain", licenseUrl: "", source: "https://commons.wikimedia.org/wiki/File:Dubai_skyline_in_the_evening.jpg" } },
    'usa-golden-gate': { width: 1200, height: 675, alt: { en: "The Golden Gate Bridge seen from Marshall's Beach, San Francisco, USA", fr: "Le Golden Gate Bridge vu depuis Marshall's Beach, à San Francisco, aux États-Unis", es: "El puente Golden Gate visto desde Marshall's Beach, San Francisco, EE. UU." }, credit: { author: "Frank Schulenburg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Golden_Gate_Bridge_as_seen_from_Marshall%E2%80%99s_Beach,_March_2018.jpg" } },
    'usa-new-york': { width: 1200, height: 675, alt: { en: "The Lower Manhattan skyline seen from the water, New York, USA", fr: "La skyline de Lower Manhattan vue depuis l'eau, à New York, aux États-Unis", es: "El horizonte del Bajo Manhattan visto desde el agua, Nueva York, EE. UU." }, credit: { author: "Jakub Hałun", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Manhattan_skyline_from_Upper_New_York_Bay,_20231001_1043_0903.jpg" } },
    'canada-moraine-lake': { width: 1200, height: 675, alt: { en: "Turquoise Moraine Lake below the Rocky Mountains, Banff National Park, Canada", fr: "Le lac Moraine turquoise au pied des Rocheuses, dans le parc national de Banff, au Canada", es: "El lago Moraine, de aguas turquesa, al pie de las Montañas Rocosas, Parque Nacional Banff, Canadá" }, credit: { author: "Chensiyuan", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:1_moraine_lake_pano_2019.jpg" } },
    'australia-sydney': { width: 1200, height: 675, alt: { en: "Sydney Opera House and Harbour Bridge at dusk, Australia", fr: "L'Opéra de Sydney et le Harbour Bridge au crépuscule, en Australie", es: "La Ópera de Sídney y el puente Harbour Bridge al anochecer, Australia" }, credit: { author: "Benh Lieu Song", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_and_Harbour_Bridge_Dusk_(2)_2019-06-21.jpg" } },
    'air-ambulance': { width: 1200, height: 675, alt: { en: "An air ambulance helicopter on the ground, ready for a medical evacuation", fr: "Un hélicoptère sanitaire au sol, prêt pour une évacuation médicale", es: "Un helicóptero medicalizado en tierra, listo para una evacuación médica" }, credit: { author: "Julian Herzog", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:DRF_Eurocopter_EC135_Christoph_44_D-HDRK_G%C3%B6ttingen_2017_03.jpg" } },
    'cruise-ship': { width: 1200, height: 675, alt: { en: "A large cruise ship at sea", fr: "Un grand navire de croisière en mer", es: "Un gran crucero navegando en el mar" }, credit: { author: "Javier Pérez Montes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Anthem_of_the_Seas_-_Cruise_Ship_in_Palma_de_Mallorca.jpg" } },
    'schengen-prague': { width: 1200, height: 675, alt: { en: "Charles Bridge in Prague, Czechia, in the Schengen Area", fr: "Le pont Charles à Prague, en Tchéquie, dans l'espace Schengen", es: "El Puente de Carlos en Praga, Chequia, en el espacio Schengen" }, credit: { author: "Tadeáš Gregor", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Charles_Bridge_Covid.jpg" } },
    'airport-gate-dusk': { width: 1200, height: 675, alt: { en: "An aircraft at the gate seen through an airport terminal window at dusk", fr: "Un avion à la porte d'embarquement, vu à travers la baie vitrée d'un terminal d'aéroport au crépuscule", es: "Un avión en la puerta de embarque, visto a través de la ventana de una terminal de aeropuerto al anochecer" }, generated: true },
    'backpackers-rice-terraces': { width: 1200, height: 675, alt: { en: "A backpacker with a large rucksack looking over terraced rice fields at sunrise", fr: "Un routard avec un grand sac à dos face à des rizières en terrasses au lever du soleil", es: "Un mochilero con una gran mochila contempla arrozales en terrazas al amanecer" }, generated: true },
    'digital-nomad-beach-cafe': { width: 1200, height: 675, alt: { en: "A laptop and a coffee on a table of a beach café, a typical remote-work spot for digital nomads", fr: "Un ordinateur portable et un café sur une table d'un café de plage, un lieu de télétravail typique des nomades digitaux", es: "Un portátil y un café sobre la mesa de un café de playa, un lugar típico de trabajo remoto para nómadas digitales" }, generated: true },
    'family-beach-sunset': { width: 1200, height: 675, alt: { en: "A family of four walking hand in hand along a beach at sunset", fr: "Une famille de quatre personnes marchant main dans la main sur une plage au coucher du soleil", es: "Una familia de cuatro personas pasea de la mano por la playa al atardecer" }, generated: true },
    'luggage-baggage-claim': { width: 1200, height: 675, alt: { en: "Suitcases on an airport baggage claim belt", fr: "Des valises sur le tapis à bagages d'un aéroport", es: "Maletas en la cinta de recogida de equipajes de un aeropuerto" }, generated: true },
    'rental-car-coast-road': { width: 1200, height: 675, alt: { en: "A compact rental car on a winding coastal road above the sea", fr: "Une voiture de location compacte sur une route côtière sinueuse au-dessus de la mer", es: "Un coche de alquiler compacto en una carretera costera sinuosa sobre el mar" }, generated: true },
    'seniors-seaside-bench': { width: 1200, height: 675, alt: { en: "A senior couple sitting on a bench looking at the Mediterranean Sea", fr: "Un couple de seniors assis sur un banc face à la Méditerranée", es: "Una pareja de personas mayores sentada en un banco frente al Mediterráneo" }, generated: true },
    'students-university-courtyard': { width: 1200, height: 675, alt: { en: "Two students with backpacks walking through a historic university courtyard in autumn", fr: "Deux étudiants avec des sacs à dos traversant la cour d'une université historique en automne", es: "Dos estudiantes con mochilas cruzan el patio de una universidad histórica en otoño" }, generated: true },
    'summer-mediterranean-cove': { width: 1200, height: 675, alt: { en: "A Mediterranean cove in summer with turquoise water, a white-sand beach and a whitewashed village", fr: "Une crique méditerranéenne en été, avec une eau turquoise, une plage de sable blanc et un village blanchi à la chaux", es: "Una cala mediterránea en verano con agua turquesa, playa de arena blanca y un pueblo encalado" }, generated: true },
    'adventure-triptych': { width: 1200, height: 675, alt: { en: "Three adventure scenes: a skier on a powder slope, a scuba diver above a coral reef and a trekker on a mountain ridge", fr: "Trois scènes d'aventure : un skieur en poudreuse, un plongeur au-dessus d'un récif corallien et un randonneur sur une crête", es: "Tres escenas de aventura: un esquiador en nieve polvo, un buceador sobre un arrecife de coral y un senderista en una cresta de montaña" }, generated: true }
};

/** Guides: translationKey -> image id. Guides that are not listed here have no image. */
export const GUIDE_IMAGES: Record<string, string> = {
    // Destinations
    japan: 'japan-chureito-fuji',
    thailand: 'thailand-phi-phi',
    turkey: 'turkey-cappadocia',
    uae: 'uae-dubai-skyline',
    usa: 'usa-golden-gate',
    'usa-over-65': 'usa-new-york',
    'cruise-over-65': 'cruise-ship',
    'long-stay-over-65': 'spain-alhambra',
    canada: 'canada-moraine-lake',
    australia: 'australia-sydney',
    // Schengen visa
    schengen: 'schengen-prague',
    // Topics and traveller profiles
    'evacuation-repatriation': 'air-ambulance',
    cruise: 'cruise-ship',
    luggage: 'luggage-baggage-claim',
    'flight-delay-cancellation': 'airport-gate-dusk',
    'missed-flight': 'airport-gate-dusk',
    'rental-car': 'rental-car-coast-road',
    backpackers: 'backpackers-rice-terraces',
};

/** Commercial pages (src/content/products): translationKey -> image id. */
export const PRODUCT_IMAGES: Record<string, string> = {
    adventure: 'adventure-triptych',
    'digital-nomad': 'digital-nomad-beach-cafe',
    family: 'family-beach-sunset',
    student: 'students-university-courtyard'
};

export interface ResolvedImage extends PageImageDef {
    id: string;
    src: string;
}

export function imageFor(kind: 'guide' | 'product', translationKey: string): ResolvedImage | undefined {
    const id = (kind === 'guide' ? GUIDE_IMAGES : PRODUCT_IMAGES)[translationKey];
    const def = id ? IMAGES[id] : undefined;
    return id && def ? { ...def, id, src: `/images/${id}.webp` } : undefined;
}

/** Caption wording per language (credit line / AI label). */
export const IMAGE_CAPTION: Record<Locale, { photo: string; generated: string }> = {
    en: { photo: 'Photo', generated: 'Illustrative image generated with AI' },
    fr: { photo: 'Photo', generated: 'Image illustrative générée par IA' },
    es: { photo: 'Foto', generated: 'Imagen ilustrativa generada con IA' },
};
