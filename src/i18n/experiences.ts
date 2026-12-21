// Tours, tickets, day trips and transfers (Viator catalogue): every string, in every language.
import type { Locale } from './routes';

type Idea = { t: string; b: string; q: string };

export interface ExperiencesStrings {
    nav: string;
    meta: { title: string; description: string };
    hero: { eyebrow: string; title: string; accent: string; intro: string };
    search: { placeholder: string; button: string; all: string; clear: string; popular: string };
    ideasTitle: string;
    ideas: Idea[];
    how: string;
    results: { heading: string; count: string; currency: string; sort: string; budget: string; upTo: string; didYouMean: string; prev: string; next: string; page: string };
    sorts: Record<'recommended' | 'rating' | 'price-asc' | 'price-desc' | 'duration-asc' | 'newest', string>;
    flags: Record<'FREE_CANCELLATION' | 'SKIP_THE_LINE' | 'PRIVATE_TOUR' | 'SPECIAL_OFFER' | 'LIKELY_TO_SELL_OUT' | 'NEW_ON_VIATOR' | 'RATING4', string>;
    states: { offTitle: string; offBody: string; errTitle: string; errBody: string; emptyTitle: string; emptyBody: string; goneTitle: string; goneBody: string; other: string };
    card: { from: string; seePrices: string };
    detail: {
        back: string;
        reviews: string;
        about: string;
        included: string;
        excluded: string;
        start: string;
        info: string;
        perPerson: string;
        perGroup: string;
        pickDate: string;
        book: string;
        bookNote: string;
        showIn: string;
    };
    booking: {
        title: string;
        loadingDates: string;
        noDates: string;
        bands: Record<'ADULT' | 'SENIOR' | 'YOUTH' | 'CHILD' | 'INFANT' | 'TRAVELER', string>;
        pickDate: string;
        asking: string;
        error: string;
        none: string;
        starts: string;
        flexible: string;
        spotsLeft: string;
        unavailable: string;
        bookFor: string;
        onViator: string;
        at: string;
        prev: string;
        next: string;
    };
    reviews: { title: string; total: string; more: string; loading: string; translated: string; traveller: string };
    nudge: { kicker: string; title: string; body: string; cta: string };
    disclaimer: string;
    footer: string;
    home: { kicker: string; title: string; accent: string; body: string; cats: Idea[]; places: string; cta: string; introAddon: string; description: string; faq: [string, string] };
}

const PLACES_Q = { transfer: 'airport transfer', food: 'food tour', day: 'day trip', tickets: 'skip the line tickets', boat: 'boat tour', walk: 'walking tour' };

const en: ExperiencesStrings = {
    nav: 'Things to do',
    meta: {
        title: 'Tours, Tickets, Day Trips & Airport Transfers | Voyelis',
        description: 'Book tours, attraction tickets, day trips and airport transfers in 2,500+ destinations, powered by Viator. Free cancellation on most experiences, prices in your currency.'
    },
    hero: {
        eyebrow: 'Tours and activities',
        title: 'Plan the days,',
        accent: 'not just the cover',
        intro: 'More than 300,000 tours, tickets, day trips and airport transfers worldwide, from Viator. Free cancellation on most of them, prices in your currency, and booking, tickets and refunds handled by Viator.'
    },
    search: { placeholder: 'Where are you going? Or try “boat trip”', button: 'Search', all: 'Search all experiences for “{q}”', clear: 'Clear', popular: 'Popular:' },
    ideasTitle: 'Ideas for an easier trip',
    ideas: [
        { t: 'Airport transfers', b: 'A driver waiting at arrivals, with your name and the luggage help included.', q: PLACES_Q.transfer },
        { t: 'Day trips', b: 'See the famous sights nearby without planning trains and timetables.', q: PLACES_Q.day },
        { t: 'Skip-the-line tickets', b: 'Less time standing in queues, more time in the museum.', q: PLACES_Q.tickets },
        { t: 'Boat trips', b: 'Coastlines, rivers and sunsets, at a gentle pace.', q: PLACES_Q.boat },
        { t: 'Walking tours', b: 'Small groups, local guides, and shoes you will be glad you wore.', q: PLACES_Q.walk },
        { t: 'Food and wine', b: 'Tastings and markets with someone who knows where to go.', q: PLACES_Q.food }
    ],
    how: 'Choose a destination and an experience, then book on Viator: they take the payment, send the tickets and handle changes and refunds. Before you travel, check that your travel insurance covers what you have booked.',
    results: { heading: 'Things to do in {place}', count: '{n} experiences', currency: 'Currency', sort: 'Sort', budget: 'Any budget', upTo: 'Up to {x}', didYouMean: 'Looking for a destination?', prev: 'Previous', next: 'Next', page: 'Page {p} of {n}' },
    sorts: { recommended: 'Recommended', rating: 'Best rated', 'price-asc': 'Price: low to high', 'price-desc': 'Price: high to low', 'duration-asc': 'Shortest first', newest: 'Newest' },
    flags: { FREE_CANCELLATION: 'Free cancellation', SKIP_THE_LINE: 'Skip the line', PRIVATE_TOUR: 'Private', SPECIAL_OFFER: 'Special offer', LIKELY_TO_SELL_OUT: 'Likely to sell out', NEW_ON_VIATOR: 'New', RATING4: '4★ and up' },
    states: {
        offTitle: 'Experiences are not available right now.',
        offBody: 'Please come back shortly. In the meantime, you can compare travel insurance for your trip.',
        errTitle: 'The catalogue did not respond.',
        errBody: 'Please try again in a moment, or change the filters.',
        emptyTitle: 'No experiences match these filters.',
        emptyBody: 'Remove a filter or try another destination.',
        goneTitle: 'This experience is no longer available.',
        goneBody: 'There are many others in the same destination.',
        other: 'See other experiences'
    },
    card: { from: 'from', seePrices: 'See prices' },
    detail: {
        back: 'All things to do',
        reviews: '{n} reviews on Viator',
        about: 'About this experience',
        included: 'Included',
        excluded: 'Not included',
        start: 'Meeting point',
        info: 'Good to know',
        perPerson: 'per person',
        perGroup: 'per group',
        pickDate: 'Choose a date on Viator to see the price.',
        book: 'Check availability and book',
        bookNote: 'You book and pay on Viator, which issues the tickets and handles changes and refunds. Voyelis may earn a commission, at no extra cost to you.',
        showIn: 'Show prices in'
    },
    booking: {
        title: "Check dates and prices",
        loadingDates: "Loading dates…",
        noDates: "No dates published here. Check them on Viator.",
        bands: {
            ADULT: "Adults",
            SENIOR: "Seniors",
            YOUTH: "Youth",
            CHILD: "Children",
            INFANT: "Infants",
            TRAVELER: "Travellers"
        },
        pickDate: "Choose a date to see the exact price for your group.",
        asking: "Checking availability…",
        error: "Availability could not be checked for this date. Try another date or check on Viator.",
        none: "Nothing available on this date for this group. Try another day.",
        starts: "Starts {t}",
        flexible: "Flexible time",
        spotsLeft: "{n} places left",
        unavailable: "Not available",
        bookFor: "Book for {x} on Viator",
        onViator: "On Viator, choose {date}{time} and the same travellers. The total includes the taxes and fees shown by Viator.",
        at: " at {t}",
        prev: "Previous month",
        next: "Next month"
    },
    reviews: {
        title: "What travellers say",
        total: "{n} reviews on Viator and Tripadvisor",
        more: "More reviews",
        loading: "Loading…",
        translated: "machine-translated",
        traveller: "Traveller"
    },
    nudge: {
        kicker: 'Before you go',
        title: 'Booked an activity? Check your travel insurance covers it.',
        body: 'Some policies exclude boat trips, hiking or other activities, or set limits by age. Compare cover before you travel.',
        cta: 'Compare travel insurance'
    },
    disclaimer:
        'Tours, tickets, day trips and transfers are sold and fulfilled by Viator, a Tripadvisor company, which handles payment, tickets, changes, cancellations and refunds under its own terms. Voyelis is not a travel agency or tour operator and may earn a commission from Viator; the price you pay is the same. Prices are “from” prices and can change with the date and options you choose.',
    footer: 'Tours, tickets and transfers are sold by Viator (a Tripadvisor company), which handles payment, tickets and refunds. Voyelis is not a travel agency or tour operator and may be paid a commission by Viator, at no extra cost to you.',
    home: {
        kicker: 'Tours and activities',
        title: 'Covered? Now plan',
        accent: 'the days themselves',
        body: 'Book tours, attraction tickets, day trips and airport transfers in more than 2,500 destinations, powered by Viator. Free cancellation on most experiences and prices in your currency.',
        cats: [
            { t: 'Airport transfers', b: 'A driver waiting at arrivals.', q: PLACES_Q.transfer },
            { t: 'Day trips', b: 'The sights nearby, without the timetables.', q: PLACES_Q.day },
            { t: 'Skip-the-line tickets', b: 'Less queueing, more visiting.', q: PLACES_Q.tickets },
            { t: 'Boat trips', b: 'Coastlines and rivers at a gentle pace.', q: PLACES_Q.boat }
        ],
        places: 'Popular destinations:',
        cta: 'Find things to do',
        introAddon: 'Then plan the trip itself: tours, tickets and airport transfers in 2,500+ destinations.',
        description: 'Compare travel insurance cover and prices for your age, destination and dates. Explore tours, tickets and transfers separately through Viator.',
        faq: [
            'Can I also book tours and activities?',
            'Yes. Voyelis shows more than 300,000 tours, tickets, day trips and airport transfers from Viator, a Tripadvisor company. You book and pay on Viator, which handles tickets, changes and refunds. Voyelis may earn a commission; your price does not change. Check that your travel insurance covers the activities you book.'
        ]
    }
};

const fr: ExperiencesStrings = {
    nav: 'Activités',
    meta: {
        title: 'Visites, billets, excursions et transferts aéroport | Voyelis',
        description: 'Réservez visites guidées, billets d’entrée, excursions et transferts aéroport dans plus de 2 500 destinations, avec Viator. Annulation gratuite sur la plupart des activités, prix dans votre devise.'
    },
    hero: {
        eyebrow: 'Visites et activités',
        title: 'Organisez vos journées,',
        accent: 'pas seulement votre assurance',
        intro: 'Plus de 300 000 visites, billets, excursions et transferts aéroport dans le monde, avec Viator. Annulation gratuite pour la plupart, prix dans votre devise ; réservation, billets et remboursements gérés par Viator.'
    },
    search: { placeholder: 'Où partez-vous ? Ou essayez « croisière en bateau »', button: 'Rechercher', all: 'Rechercher toutes les activités pour « {q} »', clear: 'Effacer', popular: 'Populaire :' },
    ideasTitle: 'Des idées pour un voyage plus serein',
    ideas: [
        { t: 'Transferts aéroport', b: 'Un chauffeur vous attend à l’arrivée, aide avec les bagages comprise.', q: PLACES_Q.transfer },
        { t: 'Excursions à la journée', b: 'Les sites célèbres des environs, sans organiser trains et horaires.', q: PLACES_Q.day },
        { t: 'Billets coupe-file', b: 'Moins de temps dans la file, plus de temps au musée.', q: PLACES_Q.tickets },
        { t: 'Sorties en bateau', b: 'Côtes, rivières et couchers de soleil, à un rythme tranquille.', q: PLACES_Q.boat },
        { t: 'Visites à pied', b: 'Petits groupes, guides locaux et chaussures confortables.', q: PLACES_Q.walk },
        { t: 'Gastronomie et vin', b: 'Dégustations et marchés avec quelqu’un qui connaît les bonnes adresses.', q: PLACES_Q.food }
    ],
    how: 'Choisissez une destination et une activité, puis réservez sur Viator : Viator encaisse le paiement, envoie les billets et gère les modifications et remboursements. Avant de partir, vérifiez que votre assurance voyage couvre ce que vous avez réservé.',
    results: { heading: 'Activités à {place}', count: '{n} activités', currency: 'Devise', sort: 'Trier', budget: 'Tous budgets', upTo: 'Jusqu’à {x}', didYouMean: 'Vous cherchez une destination ?', prev: 'Précédent', next: 'Suivant', page: 'Page {p} sur {n}' },
    sorts: { recommended: 'Recommandées', rating: 'Mieux notées', 'price-asc': 'Prix croissant', 'price-desc': 'Prix décroissant', 'duration-asc': 'Plus courtes d’abord', newest: 'Nouveautés' },
    flags: { FREE_CANCELLATION: 'Annulation gratuite', SKIP_THE_LINE: 'Coupe-file', PRIVATE_TOUR: 'Privé', SPECIAL_OFFER: 'Offre spéciale', LIKELY_TO_SELL_OUT: 'Bientôt complet', NEW_ON_VIATOR: 'Nouveau', RATING4: '4★ et plus' },
    states: {
        offTitle: 'Les activités ne sont pas disponibles pour le moment.',
        offBody: 'Revenez dans un instant. En attendant, vous pouvez comparer les assurances voyage pour votre séjour.',
        errTitle: 'Le catalogue n’a pas répondu.',
        errBody: 'Réessayez dans un instant ou modifiez les filtres.',
        emptyTitle: 'Aucune activité ne correspond à ces filtres.',
        emptyBody: 'Retirez un filtre ou essayez une autre destination.',
        goneTitle: 'Cette activité n’est plus disponible.',
        goneBody: 'Il y en a beaucoup d’autres dans la même destination.',
        other: 'Voir d’autres activités'
    },
    card: { from: 'dès', seePrices: 'Voir les prix' },
    detail: {
        back: 'Toutes les activités',
        reviews: '{n} avis sur Viator',
        about: 'À propos de cette activité',
        included: 'Inclus',
        excluded: 'Non inclus',
        start: 'Point de rendez-vous',
        info: 'Bon à savoir',
        perPerson: 'par personne',
        perGroup: 'par groupe',
        pickDate: 'Choisissez une date sur Viator pour voir le prix.',
        book: 'Voir les disponibilités et réserver',
        bookNote: 'Vous réservez et payez sur Viator, qui émet les billets et gère les modifications et remboursements. Voyelis peut percevoir une commission, sans frais supplémentaires pour vous.',
        showIn: 'Afficher les prix en'
    },
    booking: {
        title: "Dates et prix",
        loadingDates: "Chargement des dates…",
        noDates: "Aucune date publiée ici. Consultez-les sur Viator.",
        bands: {
            ADULT: "Adultes",
            SENIOR: "Seniors",
            YOUTH: "Jeunes",
            CHILD: "Enfants",
            INFANT: "Bébés",
            TRAVELER: "Voyageurs"
        },
        pickDate: "Choisissez une date pour voir le prix exact pour votre groupe.",
        asking: "Vérification des disponibilités…",
        error: "Impossible de vérifier les disponibilités pour cette date. Essayez une autre date ou consultez Viator.",
        none: "Rien de disponible à cette date pour ce groupe. Essayez un autre jour.",
        starts: "Départ {t}",
        flexible: "Horaire flexible",
        spotsLeft: "Plus que {n} places",
        unavailable: "Indisponible",
        bookFor: "Réserver pour {x} sur Viator",
        onViator: "Sur Viator, choisissez le {date}{time} et les mêmes voyageurs. Le total comprend les taxes et frais affichés par Viator.",
        at: " à {t}",
        prev: "Mois précédent",
        next: "Mois suivant"
    },
    reviews: {
        title: "L’avis des voyageurs",
        total: "{n} avis sur Viator et Tripadvisor",
        more: "Plus d’avis",
        loading: "Chargement…",
        translated: "traduction automatique",
        traveller: "Voyageur"
    },
    nudge: {
        kicker: 'Avant de partir',
        title: 'Activité réservée ? Vérifiez votre assurance voyage.',
        body: 'Certains contrats excluent les sorties en bateau, la randonnée ou d’autres activités, ou les limitent selon l’âge. Comparez les garanties avant de partir.',
        cta: 'Comparer les assurances voyage'
    },
    disclaimer:
        'Les visites, billets, excursions et transferts sont vendus et assurés par Viator, une société de Tripadvisor, qui gère le paiement, les billets, les modifications, annulations et remboursements selon ses propres conditions. Voyelis n’est ni une agence de voyages ni un organisateur de voyages et peut percevoir une commission de Viator ; le prix que vous payez est le même. Les prix sont des prix « à partir de » et peuvent varier selon la date et les options choisies.',
    footer: 'Les visites, billets et transferts sont vendus par Viator (société de Tripadvisor), qui gère le paiement, les billets et les remboursements. Voyelis n’est ni une agence de voyages ni un organisateur de voyages et peut être rémunéré par Viator, sans frais supplémentaires pour vous.',
    home: {
        kicker: 'Visites et activités',
        title: 'Bien assuré ? Organisez',
        accent: 'maintenant vos journées',
        body: 'Réservez visites, billets d’entrée, excursions et transferts aéroport dans plus de 2 500 destinations, avec Viator. Annulation gratuite sur la plupart des activités et prix dans votre devise.',
        cats: [
            { t: 'Transferts aéroport', b: 'Un chauffeur vous attend à l’arrivée.', q: PLACES_Q.transfer },
            { t: 'Excursions à la journée', b: 'Les sites voisins, sans les horaires.', q: PLACES_Q.day },
            { t: 'Billets coupe-file', b: 'Moins d’attente, plus de visite.', q: PLACES_Q.tickets },
            { t: 'Sorties en bateau', b: 'Côtes et rivières à un rythme tranquille.', q: PLACES_Q.boat }
        ],
        places: 'Destinations populaires :',
        cta: 'Trouver des activités',
        introAddon: 'Puis organisez le voyage lui-même : visites, billets et transferts aéroport dans plus de 2 500 destinations.',
        description: 'Comparez gratuitement les garanties et tarifs d’assurance voyage selon votre âge et votre destination. Découvrez aussi les activités et transferts avec Viator.',
        faq: [
            'Puis-je aussi réserver des visites et activités ?',
            'Oui. Voyelis présente plus de 300 000 visites, billets, excursions et transferts aéroport de Viator, une société de Tripadvisor. Vous réservez et payez sur Viator, qui gère les billets, modifications et remboursements. Voyelis peut percevoir une commission ; votre prix ne change pas. Vérifiez que votre assurance voyage couvre les activités réservées.'
        ]
    }
};

const es: ExperiencesStrings = {
    nav: 'Actividades',
    meta: {
        title: 'Tours, entradas, excursiones y traslados al aeropuerto | Voyelis',
        description: 'Reserva tours, entradas, excursiones y traslados al aeropuerto en más de 2.500 destinos, con Viator. Cancelación gratuita en la mayoría de las experiencias y precios en tu moneda.'
    },
    hero: {
        eyebrow: 'Tours y actividades',
        title: 'Planifica los días,',
        accent: 'no solo la cobertura',
        intro: 'Más de 300.000 tours, entradas, excursiones y traslados al aeropuerto en todo el mundo, de Viator. Cancelación gratuita en la mayoría, precios en tu moneda; la reserva, las entradas y los reembolsos los gestiona Viator.'
    },
    search: { placeholder: '¿Adónde viajas? O prueba «paseo en barco»', button: 'Buscar', all: 'Buscar todas las experiencias para «{q}»', clear: 'Borrar', popular: 'Populares:' },
    ideasTitle: 'Ideas para un viaje más tranquilo',
    ideas: [
        { t: 'Traslados al aeropuerto', b: 'Un conductor te espera a la llegada, con ayuda para el equipaje.', q: PLACES_Q.transfer },
        { t: 'Excursiones de un día', b: 'Los lugares famosos de los alrededores, sin organizar trenes ni horarios.', q: PLACES_Q.day },
        { t: 'Entradas sin colas', b: 'Menos tiempo en la cola, más tiempo en el museo.', q: PLACES_Q.tickets },
        { t: 'Paseos en barco', b: 'Costas, ríos y atardeceres, a un ritmo tranquilo.', q: PLACES_Q.boat },
        { t: 'Visitas a pie', b: 'Grupos pequeños, guías locales y calzado cómodo.', q: PLACES_Q.walk },
        { t: 'Gastronomía y vino', b: 'Catas y mercados con alguien que conoce los mejores sitios.', q: PLACES_Q.food }
    ],
    how: 'Elige un destino y una experiencia y reserva en Viator: Viator cobra el pago, envía las entradas y gestiona los cambios y reembolsos. Antes de viajar, comprueba que tu seguro de viaje cubre lo que has reservado.',
    results: { heading: 'Qué hacer en {place}', count: '{n} experiencias', currency: 'Moneda', sort: 'Ordenar', budget: 'Cualquier presupuesto', upTo: 'Hasta {x}', didYouMean: '¿Buscas un destino?', prev: 'Anterior', next: 'Siguiente', page: 'Página {p} de {n}' },
    sorts: { recommended: 'Recomendadas', rating: 'Mejor valoradas', 'price-asc': 'Precio: de menor a mayor', 'price-desc': 'Precio: de mayor a menor', 'duration-asc': 'Más cortas primero', newest: 'Novedades' },
    flags: { FREE_CANCELLATION: 'Cancelación gratuita', SKIP_THE_LINE: 'Sin colas', PRIVATE_TOUR: 'Privado', SPECIAL_OFFER: 'Oferta', LIKELY_TO_SELL_OUT: 'Casi agotado', NEW_ON_VIATOR: 'Nuevo', RATING4: '4★ o más' },
    states: {
        offTitle: 'Las experiencias no están disponibles en este momento.',
        offBody: 'Vuelve dentro de poco. Mientras tanto, puedes comparar seguros de viaje para tu viaje.',
        errTitle: 'El catálogo no ha respondido.',
        errBody: 'Inténtalo de nuevo en un momento o cambia los filtros.',
        emptyTitle: 'Ninguna experiencia coincide con estos filtros.',
        emptyBody: 'Quita un filtro o prueba otro destino.',
        goneTitle: 'Esta experiencia ya no está disponible.',
        goneBody: 'Hay muchas otras en el mismo destino.',
        other: 'Ver otras experiencias'
    },
    card: { from: 'desde', seePrices: 'Ver precios' },
    detail: {
        back: 'Todas las actividades',
        reviews: '{n} opiniones en Viator',
        about: 'Sobre esta experiencia',
        included: 'Incluido',
        excluded: 'No incluido',
        start: 'Punto de encuentro',
        info: 'Conviene saber',
        perPerson: 'por persona',
        perGroup: 'por grupo',
        pickDate: 'Elige una fecha en Viator para ver el precio.',
        book: 'Ver disponibilidad y reservar',
        bookNote: 'Reservas y pagas en Viator, que emite las entradas y gestiona cambios y reembolsos. Voyelis puede recibir una comisión, sin coste adicional para ti.',
        showIn: 'Mostrar precios en'
    },
    booking: {
        title: "Fechas y precios",
        loadingDates: "Cargando fechas…",
        noDates: "No hay fechas publicadas aquí. Consúltalas en Viator.",
        bands: {
            ADULT: "Adultos",
            SENIOR: "Mayores",
            YOUTH: "Jóvenes",
            CHILD: "Niños",
            INFANT: "Bebés",
            TRAVELER: "Viajeros"
        },
        pickDate: "Elige una fecha para ver el precio exacto para tu grupo.",
        asking: "Comprobando disponibilidad…",
        error: "No se ha podido comprobar la disponibilidad para esta fecha. Prueba otra fecha o consulta en Viator.",
        none: "No hay nada disponible ese día para este grupo. Prueba otro día.",
        starts: "Empieza a las {t}",
        flexible: "Horario flexible",
        spotsLeft: "Quedan {n} plazas",
        unavailable: "No disponible",
        bookFor: "Reservar por {x} en Viator",
        onViator: "En Viator, elige el {date}{time} y los mismos viajeros. El total incluye los impuestos y tasas que muestra Viator.",
        at: " a las {t}",
        prev: "Mes anterior",
        next: "Mes siguiente"
    },
    reviews: {
        title: "Lo que dicen los viajeros",
        total: "{n} opiniones en Viator y Tripadvisor",
        more: "Más opiniones",
        loading: "Cargando…",
        translated: "traducción automática",
        traveller: "Viajero"
    },
    nudge: {
        kicker: 'Antes de viajar',
        title: '¿Has reservado una actividad? Comprueba tu seguro de viaje.',
        body: 'Algunas pólizas excluyen los paseos en barco, el senderismo u otras actividades, o los limitan según la edad. Compara coberturas antes de viajar.',
        cta: 'Comparar seguros de viaje'
    },
    disclaimer:
        'Los tours, entradas, excursiones y traslados los vende y presta Viator, una empresa de Tripadvisor, que gestiona el pago, las entradas, los cambios, las cancelaciones y los reembolsos según sus propias condiciones. Voyelis no es una agencia de viajes ni un operador turístico y puede recibir una comisión de Viator; el precio que pagas es el mismo. Los precios son precios «desde» y pueden variar según la fecha y las opciones que elijas.',
    footer: 'Los tours, entradas y traslados los vende Viator (una empresa de Tripadvisor), que gestiona el pago, las entradas y los reembolsos. Voyelis no es una agencia de viajes ni un operador turístico y puede recibir una comisión de Viator, sin coste adicional para ti.',
    home: {
        kicker: 'Tours y actividades',
        title: '¿Bien asegurado? Ahora',
        accent: 'planifica los días',
        body: 'Busca tours, entradas, excursiones y traslados al aeropuerto en el catálogo de Viator, que abarca más de 2.500 destinos. Comprueba los precios disponibles y las condiciones de cancelación de cada actividad.',
        cats: [
            { t: 'Traslados al aeropuerto', b: 'Consulta las modalidades de recogida y los horarios.', q: PLACES_Q.transfer },
            { t: 'Excursiones de un día', b: 'Explora los alrededores al ritmo que te convenga.', q: PLACES_Q.day },
            { t: 'Entradas sin colas', b: 'Comprueba las condiciones de acceso y la hora de entrada.', q: PLACES_Q.tickets },
            { t: 'Paseos en barco', b: 'Costas y ríos a un ritmo tranquilo.', q: PLACES_Q.boat }
        ],
        places: 'Destinos populares:',
        cta: 'Buscar actividades',
        introAddon: 'Y después, planifica el viaje: tours, entradas y traslados al aeropuerto en más de 2.500 destinos.',
        description: 'Compara seguros de viaje según tu edad, destino y fechas. Explora también tours, entradas y traslados a través de Viator.',
        faq: [
            '¿También puedo reservar tours y actividades?',
            'Sí. Voyelis muestra más de 300.000 tours, entradas, excursiones y traslados al aeropuerto de Viator, una empresa de Tripadvisor. Reservas y pagas en Viator, que gestiona las entradas, los cambios y los reembolsos. Voyelis puede recibir una comisión; tu precio no cambia. Comprueba si las actividades que reservas están cubiertas por tu póliza.'
        ]
    }
};

export const EXPERIENCES: Record<Locale, ExperiencesStrings> = { en, fr, es, };

/** Default currency per page language (the visitor's country, when known, comes first). */
export const LOCALE_CURRENCY: Record<Locale, string> = { en: 'GBP', fr: 'EUR', es: 'EUR', };

/** Popular destinations offered as shortcuts (English names: Viator matches them in every language). */
export const POPULAR_PLACES = ['Lisbon', 'Madeira', 'Barcelona', 'Rome', 'Paris', 'Algarve', 'Malta', 'Iceland', 'New York City', 'Tokyo'];

export const fillx = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
