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
    credit?: { author: string; license: string; licenseUrl: string; source: string };
    /** AI-generated illustration (shown with a label). */
    generated?: true;
}

export const IMAGES: Record<string, PageImageDef> = {
    'spain-alhambra': { width: 1200, height: 675, alt: { en: "The Alhambra palace complex in Granada, Spain, glowing at dawn with the Sierra Nevada behind", de: "Die Alhambra in Granada, Spanien, im Morgenlicht mit der Sierra Nevada im Hintergrund", fr: "L'Alhambra de Grenade, en Espagne, à l'aube, avec la Sierra Nevada en arrière-plan", es: "La Alhambra de Granada, España, al amanecer con Sierra Nevada al fondo" }, credit: { author: "Jebulon", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Dawn_Charles_V_Palace_Alhambra_Granada_Andalusia_Spain.jpg" } },
    'portugal-lisbon-tram': { width: 1200, height: 675, alt: { en: "A yellow tram climbing a street in Lisbon's Alfama district, Portugal", de: "Eine gelbe Straßenbahn in der Lissabonner Altstadt Alfama, Portugal", fr: "Un tramway jaune dans le quartier de l'Alfama, à Lisbonne, au Portugal", es: "Un tranvía amarillo en el barrio de Alfama, en Lisboa, Portugal" }, credit: { author: "Ingo Mehling", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Lissabon_-_Alfama_-_Largo_Santa_Luzia_-_Streetcar_-_1.jpg" } },
    'france-mont-saint-michel': { width: 1200, height: 675, alt: { en: "Mont-Saint-Michel at sunrise, reflected in the water, Normandy, France", de: "Der Mont-Saint-Michel bei Sonnenaufgang, im Wasser gespiegelt, Normandie, Frankreich", fr: "Le Mont-Saint-Michel au lever du soleil, reflété dans l'eau, en Normandie, France", es: "El Mont-Saint-Michel al amanecer, reflejado en el agua, Normandía, Francia" }, credit: { author: "Lynx1211", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Mont_St_Michel_at_sunrise.jpg" } },
    'italy-colosseum': { width: 1200, height: 675, alt: { en: "The Colosseum in Rome, Italy, lit by the evening sun", de: "Das Kolosseum in Rom, Italien, im Licht der Abendsonne", fr: "Le Colisée à Rome, en Italie, éclairé par le soleil du soir", es: "El Coliseo de Roma, Italia, iluminado por el sol del atardecer" }, credit: { author: "Wilfredo Rodríguez", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Colosseum_of_Rome,_Italy.jpg" } },
    'japan-chureito-fuji': { width: 1200, height: 675, alt: { en: "Chureito Pagoda in autumn colours with Mount Fuji in the distance, Japan", de: "Die Chureito-Pagode im Herbstlaub mit dem Fuji im Hintergrund, Japan", fr: "La pagode Chureito aux couleurs d'automne, avec le mont Fuji au loin, au Japon", es: "La pagoda Chureito con colores de otoño y el monte Fuji al fondo, Japón" }, credit: { author: "Dang Son", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:12-Chureito-pagoda-and-Mount-Fuji-Japan_(29677439878).jpg" } },
    'thailand-phi-phi': { width: 1200, height: 675, alt: { en: "A traditional longtail boat in turquoise water off Phi Phi Island, Thailand", de: "Ein traditionelles Longtailboot im türkisfarbenen Wasser vor der Insel Phi Phi, Thailand", fr: "Un bateau longtail traditionnel dans une eau turquoise au large de l'île de Phi Phi, en Thaïlande", es: "Una barca tradicional de cola larga en aguas turquesa frente a la isla de Phi Phi, Tailandia" }, credit: { author: "Diego Delso", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Isla_Phi_Phi_Lay,_Tailandia,_2013-08-19,_DD_04.JPG" } },
    'bali-tanah-lot': { width: 1200, height: 675, alt: { en: "Tanah Lot temple on a rock in the sea, Bali, Indonesia", de: "Der Tempel Tanah Lot auf einem Felsen im Meer, Bali, Indonesien", fr: "Le temple de Tanah Lot sur un rocher dans la mer, à Bali, en Indonésie", es: "El templo de Tanah Lot sobre una roca en el mar, Bali, Indonesia" }, credit: { author: "Uwe Aranas (CEphoto)", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Tanah-Lot_Bali_Indonesia_Pura-Tanah-Lot-01.jpg" } },
    'indonesia-bromo': { width: 1200, height: 675, alt: { en: "Mount Bromo and the Tengger volcanoes above the morning mist, Java, Indonesia", de: "Der Vulkan Bromo und das Tengger-Gebirge über dem Morgennebel, Java, Indonesien", fr: "Le mont Bromo et les volcans du Tengger au-dessus de la brume matinale, à Java, en Indonésie", es: "El monte Bromo y los volcanes del Tengger sobre la niebla matinal, Java, Indonesia" }, credit: { author: "Thomas Hirsch", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Mount_Bromo_at_sunrise,_showing_its_volcanoes_and_Mount_Semeru_(background).jpg" } },
    'maldives-water-villas': { width: 1200, height: 675, alt: { en: "Overwater villas and a wooden jetty over a turquoise lagoon in the Maldives", de: "Wasservillen und ein Holzsteg über einer türkisfarbenen Lagune auf den Malediven", fr: "Villas sur pilotis et ponton en bois au-dessus d'un lagon turquoise aux Maldives", es: "Villas sobre el agua y un embarcadero de madera sobre una laguna turquesa en las Maldivas" }, credit: { author: "Martin Falbisoner", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Diamonds_Thudufushi_Beach_and_Water_Villas,_May_2017_-04.jpg" } },
    'brazil-rio-sugarloaf': { width: 1200, height: 675, alt: { en: "View of Botafogo bay and the Christ the Redeemer statue from Sugarloaf Mountain, Rio de Janeiro, Brazil", de: "Blick auf die Bucht von Botafogo und die Christusstatue vom Zuckerhut, Rio de Janeiro, Brasilien", fr: "Vue de la baie de Botafogo et du Christ rédempteur depuis le Pain de Sucre, à Rio de Janeiro, au Brésil", es: "Vista de la bahía de Botafogo y del Cristo Redentor desde el Pan de Azúcar, Río de Janeiro, Brasil" }, credit: { author: "Wilfredo Rodríguez", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain,_Brazil.jpg" } },
    'mexico-chichen-itza': { width: 1200, height: 675, alt: { en: "El Castillo pyramid at Chichén Itzá, Yucatán, Mexico", de: "Die Pyramide El Castillo in Chichén Itzá, Yucatán, Mexiko", fr: "La pyramide d'El Castillo à Chichén Itzá, dans le Yucatán, au Mexique", es: "La pirámide de El Castillo en Chichén Itzá, Yucatán, México" }, credit: { author: "Fcb981", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:El_Castillo_Stitch_2008_Edit_1.jpg" } },
    'turkey-cappadocia': { width: 1200, height: 675, alt: { en: "A hot-air balloon floating over the rock formations of Cappadocia, Turkey", de: "Ein Heißluftballon über den Felsformationen Kappadokiens, Türkei", fr: "Une montgolfière au-dessus des formations rocheuses de Cappadoce, en Turquie", es: "Un globo aerostático sobre las formaciones rocosas de Capadocia, Turquía" }, credit: { author: "Bernard Gagnon", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Hot_air_balloon_in_Cappadocia_02.jpg" } },
    'uae-dubai-skyline': { width: 1200, height: 675, alt: { en: "Dubai skyline and the Burj Khalifa at sunset, United Arab Emirates", de: "Die Skyline von Dubai mit dem Burj Khalifa bei Sonnenuntergang, Vereinigte Arabische Emirate", fr: "La skyline de Dubaï et la tour Burj Khalifa au coucher du soleil, aux Émirats arabes unis", es: "El horizonte de Dubái y el Burj Khalifa al atardecer, Emiratos Árabes Unidos" }, credit: { author: "Lehtm25", license: "Public domain", licenseUrl: "", source: "https://commons.wikimedia.org/wiki/File:Dubai_skyline_in_the_evening.jpg" } },
    'usa-golden-gate': { width: 1200, height: 675, alt: { en: "The Golden Gate Bridge seen from Marshall's Beach, San Francisco, USA", de: "Die Golden Gate Bridge, gesehen vom Marshall's Beach, San Francisco, USA", fr: "Le Golden Gate Bridge vu depuis Marshall's Beach, à San Francisco, aux États-Unis", es: "El puente Golden Gate visto desde Marshall's Beach, San Francisco, EE. UU." }, credit: { author: "Frank Schulenburg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Golden_Gate_Bridge_as_seen_from_Marshall%E2%80%99s_Beach,_March_2018.jpg" } },
    'usa-new-york': { width: 1200, height: 675, alt: { en: "The Lower Manhattan skyline seen from the water, New York, USA", de: "Die Skyline von Lower Manhattan, vom Wasser aus gesehen, New York, USA", fr: "La skyline de Lower Manhattan vue depuis l'eau, à New York, aux États-Unis", es: "El horizonte del Bajo Manhattan visto desde el agua, Nueva York, EE. UU." }, credit: { author: "Jakub Hałun", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Manhattan_skyline_from_Upper_New_York_Bay,_20231001_1043_0903.jpg" } },
    'canada-moraine-lake': { width: 1200, height: 675, alt: { en: "Turquoise Moraine Lake below the Rocky Mountains, Banff National Park, Canada", de: "Der türkisfarbene Moraine Lake unterhalb der Rocky Mountains, Banff-Nationalpark, Kanada", fr: "Le lac Moraine turquoise au pied des Rocheuses, dans le parc national de Banff, au Canada", es: "El lago Moraine, de aguas turquesa, al pie de las Montañas Rocosas, Parque Nacional Banff, Canadá" }, credit: { author: "Chensiyuan", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:1_moraine_lake_pano_2019.jpg" } },
    'canada-toronto': { width: 1200, height: 675, alt: { en: "The Toronto skyline with the CN Tower seen from Trillium Park, Canada", de: "Die Skyline von Toronto mit dem CN Tower, vom Trillium Park aus gesehen, Kanada", fr: "La skyline de Toronto et la tour CN vues depuis le parc Trillium, au Canada", es: "El horizonte de Toronto con la Torre CN visto desde Trillium Park, Canadá" }, credit: { author: "Maksim Sokolov", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Toronto_skyline_viewed_from_Trillium_Park.jpg" } },
    'australia-sydney': { width: 1200, height: 675, alt: { en: "Sydney Opera House and Harbour Bridge at dusk, Australia", de: "Das Opernhaus und die Harbour Bridge von Sydney in der Dämmerung, Australien", fr: "L'Opéra de Sydney et le Harbour Bridge au crépuscule, en Australie", es: "La Ópera de Sídney y el puente Harbour Bridge al anochecer, Australia" }, credit: { author: "Benh Lieu Song", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Sydney_Opera_House_and_Harbour_Bridge_Dusk_(2)_2019-06-21.jpg" } },
    'singapore-marina-bay': { width: 1200, height: 675, alt: { en: "Marina Bay in Singapore with the Helix Bridge, the ArtScience Museum and Marina Bay Sands at night", de: "Die Marina Bay in Singapur mit Helix Bridge, ArtScience Museum und Marina Bay Sands bei Nacht", fr: "Marina Bay à Singapour avec le pont Helix, l'ArtScience Museum et le Marina Bay Sands de nuit", es: "Marina Bay en Singapur con el puente Helix, el museo ArtScience y el Marina Bay Sands de noche" }, credit: { author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Puente_Helix,_museo_ArtScience_y_hotel_Marina_Bay_Sands,_Marina_Bay,_Singapur,_2023-08-17,_DD_67-69_HDR.jpg" } },
    'south-africa-table-mountain': { width: 1200, height: 675, alt: { en: "Table Mountain above Cape Town, South Africa", de: "Der Tafelberg über Kapstadt, Südafrika", fr: "La montagne de la Table au-dessus du Cap, en Afrique du Sud", es: "La Montaña de la Mesa sobre Ciudad del Cabo, Sudáfrica" }, credit: { author: "Mike Peel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:View_of_Table_Mountain_from_Signal_Hill_1.jpg" } },
    'india-taj-mahal': { width: 1200, height: 675, alt: { en: "The Taj Mahal and its gardens in Agra, India", de: "Das Taj Mahal und seine Gartenanlage in Agra, Indien", fr: "Le Taj Mahal et ses jardins à Agra, en Inde", es: "El Taj Mahal y sus jardines en Agra, India" }, credit: { author: "Yann (edited by King of Hearts)", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Taj_Mahal,_Agra,_India_edit2.jpg" } },
    'uk-tower-bridge': { width: 1200, height: 675, alt: { en: "Tower Bridge over the River Thames in London, United Kingdom", de: "Die Tower Bridge über der Themse in London, Vereinigtes Königreich", fr: "Le Tower Bridge au-dessus de la Tamise, à Londres, au Royaume-Uni", es: "El Tower Bridge sobre el río Támesis en Londres, Reino Unido" }, credit: { author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Puente_de_la_Torre,_Londres,_Inglaterra,_2014-08-11,_DD_092.JPG" } },
    'ireland-cliffs-of-moher': { width: 1200, height: 675, alt: { en: "The Cliffs of Moher rising above the Atlantic, County Clare, Ireland", de: "Die Cliffs of Moher erheben sich über dem Atlantik, County Clare, Irland", fr: "Les falaises de Moher dominant l'Atlantique, dans le comté de Clare, en Irlande", es: "Los acantilados de Moher sobre el Atlántico, condado de Clare, Irlanda" }, credit: { author: "Suicasmo", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Cliffs_of_Moher_20160818-1.jpg" } },
    'air-ambulance': { width: 1200, height: 675, alt: { en: "An air ambulance helicopter on the ground, ready for a medical evacuation", de: "Ein Rettungshubschrauber am Boden, bereit für einen medizinischen Einsatz", fr: "Un hélicoptère sanitaire au sol, prêt pour une évacuation médicale", es: "Un helicóptero medicalizado en tierra, listo para una evacuación médica" }, credit: { author: "Julian Herzog", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:DRF_Eurocopter_EC135_Christoph_44_D-HDRK_G%C3%B6ttingen_2017_03.jpg" } },
    'volcano-eruption': { width: 1200, height: 675, alt: { en: "A volcanic eruption with glowing lava and smoke, Iceland", de: "Ein Vulkanausbruch mit glühender Lava und Rauch, Island", fr: "Une éruption volcanique avec de la lave incandescente et de la fumée, en Islande", es: "Una erupción volcánica con lava incandescente y humo, Islandia" }, credit: { author: "Giles Laurent", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:001_Volcano_eruption_of_Litli-Hr%C3%BAtur_in_Iceland_in_2023_Photo_by_Giles_Laurent.jpg" } },
    'cruise-ship': { width: 1200, height: 675, alt: { en: "A large cruise ship at sea", de: "Ein großes Kreuzfahrtschiff auf See", fr: "Un grand navire de croisière en mer", es: "Un gran crucero navegando en el mar" }, credit: { author: "Javier Pérez Montes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Anthem_of_the_Seas_-_Cruise_Ship_in_Palma_de_Mallorca.jpg" } },
    'schengen-prague': { width: 1200, height: 675, alt: { en: "Charles Bridge in Prague, Czechia, in the Schengen Area", de: "Die Karlsbrücke in Prag, Tschechien, im Schengen-Raum", fr: "Le pont Charles à Prague, en Tchéquie, dans l'espace Schengen", es: "El Puente de Carlos en Praga, Chequia, en el espacio Schengen" }, credit: { author: "Tadeáš Gregor", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Charles_Bridge_Covid.jpg" } },
    'schengen-vienna': { width: 1200, height: 675, alt: { en: "Schönbrunn Palace in Vienna, Austria, in the Schengen Area", de: "Schloss Schönbrunn in Wien, Österreich, im Schengen-Raum", fr: "Le château de Schönbrunn à Vienne, en Autriche, dans l'espace Schengen", es: "El palacio de Schönbrunn en Viena, Austria, en el espacio Schengen" }, credit: { author: "Diego Delso", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Palacio_de_Sch%C3%B6nbrunn,_Viena,_Austria,_2020-02-02,_DD_07-09_HDR.jpg" } },
    'schengen-amsterdam': { width: 1200, height: 675, alt: { en: "Canal houses along the water in Amsterdam, the Netherlands, in the Schengen Area", de: "Grachtenhäuser am Wasser in Amsterdam, Niederlande, im Schengen-Raum", fr: "Maisons de canal au bord de l'eau à Amsterdam, aux Pays-Bas, dans l'espace Schengen", es: "Casas junto al canal en Ámsterdam, Países Bajos, en el espacio Schengen" }, credit: { author: "Kaci Baum", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Amsterdam_Canal_Houses_(Unsplash).jpg" } },
    'airport-gate-dusk': { width: 1200, height: 675, alt: { en: "An aircraft at the gate seen through an airport terminal window at dusk", de: "Ein Flugzeug am Gate, durch das Fenster eines Flughafenterminals in der Dämmerung gesehen", fr: "Un avion à la porte d'embarquement, vu à travers la baie vitrée d'un terminal d'aéroport au crépuscule", es: "Un avión en la puerta de embarque, visto a través de la ventana de una terminal de aeropuerto al anochecer" }, generated: true },
    'backpackers-rice-terraces': { width: 1200, height: 675, alt: { en: "A backpacker with a large rucksack looking over terraced rice fields at sunrise", de: "Ein Rucksackreisender blickt bei Sonnenaufgang auf Reisterrassen", fr: "Un routard avec un grand sac à dos face à des rizières en terrasses au lever du soleil", es: "Un mochilero con una gran mochila contempla arrozales en terrazas al amanecer" }, generated: true },
    'digital-nomad-beach-cafe': { width: 1200, height: 675, alt: { en: "A laptop and a coffee on a table of a beach café, a typical remote-work spot for digital nomads", de: "Ein Laptop und ein Kaffee auf einem Tisch in einem Strandcafé, ein typischer Arbeitsplatz für digitale Nomaden", fr: "Un ordinateur portable et un café sur une table d'un café de plage, un lieu de télétravail typique des nomades digitaux", es: "Un portátil y un café sobre la mesa de un café de playa, un lugar típico de trabajo remoto para nómadas digitales" }, generated: true },
    'family-beach-sunset': { width: 1200, height: 675, alt: { en: "A family of four walking hand in hand along a beach at sunset", de: "Eine vierköpfige Familie geht bei Sonnenuntergang Hand in Hand am Strand entlang", fr: "Une famille de quatre personnes marchant main dans la main sur une plage au coucher du soleil", es: "Una familia de cuatro personas pasea de la mano por la playa al atardecer" }, generated: true },
    'luggage-baggage-claim': { width: 1200, height: 675, alt: { en: "Suitcases on an airport baggage claim belt", de: "Koffer auf dem Gepäckband eines Flughafens", fr: "Des valises sur le tapis à bagages d'un aéroport", es: "Maletas en la cinta de recogida de equipajes de un aeropuerto" }, generated: true },
    'passport-map-flatlay': { width: 1200, height: 675, alt: { en: "A passport, a blank boarding pass and sunglasses on a table next to a world map", de: "Ein Reisepass, eine leere Bordkarte und eine Sonnenbrille auf einem Tisch neben einer Weltkarte", fr: "Un passeport, une carte d'embarquement vierge et des lunettes de soleil sur une table à côté d'une carte du monde", es: "Un pasaporte, una tarjeta de embarque en blanco y gafas de sol sobre una mesa junto a un mapa del mundo" }, generated: true },
    'rental-car-coast-road': { width: 1200, height: 675, alt: { en: "A compact rental car on a winding coastal road above the sea", de: "Ein Mietwagen auf einer kurvigen Küstenstraße oberhalb des Meeres", fr: "Une voiture de location compacte sur une route côtière sinueuse au-dessus de la mer", es: "Un coche de alquiler compacto en una carretera costera sinuosa sobre el mar" }, generated: true },
    'seniors-seaside-bench': { width: 1200, height: 675, alt: { en: "A senior couple sitting on a bench looking at the Mediterranean Sea", de: "Ein älteres Paar sitzt auf einer Bank und blickt aufs Mittelmeer", fr: "Un couple de seniors assis sur un banc face à la Méditerranée", es: "Una pareja de personas mayores sentada en un banco frente al Mediterráneo" }, generated: true },
    'solo-traveller-viewpoint': { width: 1200, height: 675, alt: { en: "A solo traveller with a backpack watching the sunrise over a coastal town", de: "Ein Alleinreisender mit Rucksack beobachtet den Sonnenaufgang über einer Küstenstadt", fr: "Un voyageur solo avec un sac à dos regardant le lever du soleil sur une ville côtière", es: "Un viajero solitario con mochila contempla el amanecer sobre un pueblo costero" }, generated: true },
    'students-university-courtyard': { width: 1200, height: 675, alt: { en: "Two students with backpacks walking through a historic university courtyard in autumn", de: "Zwei Studierende mit Rucksäcken gehen im Herbst durch den Innenhof einer historischen Universität", fr: "Deux étudiants avec des sacs à dos traversant la cour d'une université historique en automne", es: "Dos estudiantes con mochilas cruzan el patio de una universidad histórica en otoño" }, generated: true },
    'summer-mediterranean-cove': { width: 1200, height: 675, alt: { en: "A Mediterranean cove in summer with turquoise water, a white-sand beach and a whitewashed village", de: "Eine Mittelmeerbucht im Sommer mit türkisfarbenem Wasser, weißem Sandstrand und einem weiß getünchten Dorf", fr: "Une crique méditerranéenne en été, avec une eau turquoise, une plage de sable blanc et un village blanchi à la chaux", es: "Una cala mediterránea en verano con agua turquesa, playa de arena blanca y un pueblo encalado" }, generated: true },
    'adventure-triptych': { width: 1200, height: 675, alt: { en: "Three adventure scenes: a skier on a powder slope, a scuba diver above a coral reef and a trekker on a mountain ridge", de: "Drei Abenteuerszenen: ein Skifahrer im Tiefschnee, ein Taucher über einem Korallenriff und ein Wanderer auf einem Berggrat", fr: "Trois scènes d'aventure : un skieur en poudreuse, un plongeur au-dessus d'un récif corallien et un randonneur sur une crête", es: "Tres escenas de aventura: un esquiador en nieve polvo, un buceador sobre un arrecife de coral y un senderista en una cresta de montaña" }, generated: true }
};

/** Guides: translationKey -> image id. Guides that are not listed here have no image. */
export const GUIDE_IMAGES: Record<string, string> = {
    // Destinations
    spain: 'spain-alhambra',
    portugal: 'portugal-lisbon-tram',
    france: 'france-mont-saint-michel',
    italy: 'italy-colosseum',
    japan: 'japan-chureito-fuji',
    thailand: 'thailand-phi-phi',
    bali: 'bali-tanah-lot',
    indonesia: 'indonesia-bromo',
    maldives: 'maldives-water-villas',
    brazil: 'brazil-rio-sugarloaf',
    mexico: 'mexico-chichen-itza',
    turkey: 'turkey-cappadocia',
    uae: 'uae-dubai-skyline',
    usa: 'usa-golden-gate',
    canada: 'canada-moraine-lake',
    australia: 'australia-sydney',
    singapore: 'singapore-marina-bay',
    'south-africa': 'south-africa-table-mountain',
    india: 'india-taj-mahal',
    // Markets (residents of...)
    'market-uk': 'uk-tower-bridge',
    'market-usa': 'usa-new-york',
    'market-canada': 'canada-toronto',
    'market-ireland': 'ireland-cliffs-of-moher',
    // Schengen visa
    schengen: 'schengen-prague',
    'schengen-india': 'schengen-prague',
    'schengen-pakistan': 'schengen-prague',
    'schengen-30k-50k': 'schengen-vienna',
    'schengen-china': 'schengen-vienna',
    'schengen-russia': 'schengen-vienna',
    'schengen-family': 'schengen-amsterdam',
    'schengen-over-75': 'schengen-amsterdam',
    'over-80': 'seniors-seaside-bench',
    'annual-over-65': 'seniors-seaside-bench',
    'schengen-us': 'schengen-amsterdam',
    // Topics and traveller profiles
    'evacuation-repatriation': 'air-ambulance',
    'natural-disasters': 'volcano-eruption',
    cruise: 'cruise-ship',
    luggage: 'luggage-baggage-claim',
    'flight-delay-cancellation': 'airport-gate-dusk',
    'missed-flight': 'airport-gate-dusk',
    'rental-car': 'rental-car-coast-road',
    passport: 'passport-map-flatlay',
    backpackers: 'backpackers-rice-terraces',
    solo: 'solo-traveller-viewpoint',
    'early-booking-summer': 'summer-mediterranean-cove'
};

/** Commercial pages (src/content/products): translationKey -> image id. */
export const PRODUCT_IMAGES: Record<string, string> = {
    adventure: 'adventure-triptych',
    'digital-nomad': 'digital-nomad-beach-cafe',
    family: 'family-beach-sunset',
    senior: 'seniors-seaside-bench',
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
    de: { photo: 'Foto', generated: 'Illustratives, mit KI erzeugtes Bild' },
    fr: { photo: 'Photo', generated: 'Image illustrative générée par IA' },
    es: { photo: 'Foto', generated: 'Imagen ilustrativa generada con IA' },
    nl: { photo: 'Foto', generated: 'Illustratieve afbeelding, gemaakt met AI' },
    pl: { photo: 'Zdjęcie', generated: 'Ilustracja wygenerowana przez AI' },
    sv: { photo: 'Foto', generated: 'Illustrativ bild skapad med AI' },
    da: { photo: 'Foto', generated: 'Illustrativt billede lavet med AI' }
};
