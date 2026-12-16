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
        description: 'Compare travel insurance from several insurers in real time, then book tours, tickets, day trips and airport transfers worldwide. Free, no personal details.',
        faq: [
            'Can I also book tours and activities?',
            'Yes. Voyelis shows more than 300,000 tours, tickets, day trips and airport transfers from Viator, a Tripadvisor company. You book and pay on Viator, which handles tickets, changes and refunds. Voyelis may earn a commission; your price does not change. Check that your travel insurance covers the activities you book.'
        ]
    }
};

const de: ExperiencesStrings = {
    nav: 'Aktivitäten',
    meta: {
        title: 'Touren, Tickets, Tagesausflüge & Flughafentransfers | Voyelis',
        description: 'Touren, Eintrittskarten, Tagesausflüge und Flughafentransfers in über 2.500 Reisezielen buchen, mit Viator. Bei den meisten Erlebnissen kostenlose Stornierung, Preise in Ihrer Währung.'
    },
    hero: {
        eyebrow: 'Touren und Aktivitäten',
        title: 'Planen Sie die Reisetage,',
        accent: 'nicht nur den Schutz',
        intro: 'Über 300.000 Touren, Tickets, Tagesausflüge und Flughafentransfers weltweit, von Viator. Bei den meisten kostenlose Stornierung, Preise in Ihrer Währung; Buchung, Tickets und Erstattungen übernimmt Viator.'
    },
    search: { placeholder: 'Wohin reisen Sie? Oder z. B. „Bootstour“', button: 'Suchen', all: 'Alle Erlebnisse für „{q}“ suchen', clear: 'Löschen', popular: 'Beliebt:' },
    ideasTitle: 'Ideen für eine entspanntere Reise',
    ideas: [
        { t: 'Flughafentransfers', b: 'Ein Fahrer wartet in der Ankunftshalle, Hilfe mit dem Gepäck inklusive.', q: PLACES_Q.transfer },
        { t: 'Tagesausflüge', b: 'Die bekannten Sehenswürdigkeiten der Umgebung, ohne Fahrpläne zu studieren.', q: PLACES_Q.day },
        { t: 'Tickets ohne Anstehen', b: 'Weniger Zeit in der Schlange, mehr Zeit im Museum.', q: PLACES_Q.tickets },
        { t: 'Bootsausflüge', b: 'Küsten, Flüsse und Sonnenuntergänge in gemütlichem Tempo.', q: PLACES_Q.boat },
        { t: 'Stadtführungen', b: 'Kleine Gruppen, örtliche Guides und bequeme Schuhe.', q: PLACES_Q.walk },
        { t: 'Essen und Wein', b: 'Verkostungen und Märkte mit jemandem, der sich auskennt.', q: PLACES_Q.food }
    ],
    how: 'Wählen Sie ein Reiseziel und ein Erlebnis und buchen Sie bei Viator: Viator übernimmt die Zahlung, versendet die Tickets und kümmert sich um Änderungen und Erstattungen. Prüfen Sie vor der Reise, ob Ihre Reiseversicherung die gebuchten Aktivitäten abdeckt.',
    results: { heading: 'Aktivitäten in {place}', count: '{n} Erlebnisse', currency: 'Währung', sort: 'Sortieren', budget: 'Jedes Budget', upTo: 'Bis {x}', didYouMean: 'Suchen Sie ein Reiseziel?', prev: 'Zurück', next: 'Weiter', page: 'Seite {p} von {n}' },
    sorts: { recommended: 'Empfohlen', rating: 'Beste Bewertung', 'price-asc': 'Preis aufsteigend', 'price-desc': 'Preis absteigend', 'duration-asc': 'Kürzeste zuerst', newest: 'Neueste' },
    flags: { FREE_CANCELLATION: 'Kostenlose Stornierung', SKIP_THE_LINE: 'Ohne Anstehen', PRIVATE_TOUR: 'Privat', SPECIAL_OFFER: 'Angebot', LIKELY_TO_SELL_OUT: 'Bald ausverkauft', NEW_ON_VIATOR: 'Neu', RATING4: 'Ab 4★' },
    states: {
        offTitle: 'Erlebnisse sind gerade nicht verfügbar.',
        offBody: 'Bitte schauen Sie bald wieder vorbei. Bis dahin können Sie Reiseversicherungen für Ihre Reise vergleichen.',
        errTitle: 'Der Katalog hat nicht geantwortet.',
        errBody: 'Bitte versuchen Sie es gleich noch einmal oder ändern Sie die Filter.',
        emptyTitle: 'Keine Erlebnisse für diese Filter.',
        emptyBody: 'Entfernen Sie einen Filter oder wählen Sie ein anderes Reiseziel.',
        goneTitle: 'Dieses Erlebnis ist nicht mehr verfügbar.',
        goneBody: 'Am selben Reiseziel gibt es viele andere.',
        other: 'Andere Erlebnisse ansehen'
    },
    card: { from: 'ab', seePrices: 'Preise ansehen' },
    detail: {
        back: 'Alle Aktivitäten',
        reviews: '{n} Bewertungen bei Viator',
        about: 'Über dieses Erlebnis',
        included: 'Inbegriffen',
        excluded: 'Nicht inbegriffen',
        start: 'Treffpunkt',
        info: 'Gut zu wissen',
        perPerson: 'pro Person',
        perGroup: 'pro Gruppe',
        pickDate: 'Wählen Sie bei Viator ein Datum, um den Preis zu sehen.',
        book: 'Verfügbarkeit prüfen und buchen',
        bookNote: 'Sie buchen und bezahlen bei Viator, das die Tickets ausstellt und Änderungen und Erstattungen abwickelt. Voyelis erhält ggf. eine Provision, ohne Mehrkosten für Sie.',
        showIn: 'Preise anzeigen in'
    },
    booking: {
        title: "Termine und Preise prüfen",
        loadingDates: "Termine werden geladen…",
        noDates: "Hier sind keine Termine veröffentlicht. Bitte bei Viator prüfen.",
        bands: {
            ADULT: "Erwachsene",
            SENIOR: "Senioren",
            YOUTH: "Jugendliche",
            CHILD: "Kinder",
            INFANT: "Kleinkinder",
            TRAVELER: "Reisende"
        },
        pickDate: "Wählen Sie ein Datum, um den genauen Preis für Ihre Gruppe zu sehen.",
        asking: "Verfügbarkeit wird geprüft…",
        error: "Die Verfügbarkeit konnte für dieses Datum nicht geprüft werden. Wählen Sie ein anderes Datum oder prüfen Sie bei Viator.",
        none: "An diesem Tag ist für diese Gruppe nichts frei. Versuchen Sie einen anderen Tag.",
        starts: "Beginn {t}",
        flexible: "Flexible Zeit",
        spotsLeft: "Noch {n} Plätze",
        unavailable: "Nicht verfügbar",
        bookFor: "Für {x} bei Viator buchen",
        onViator: "Wählen Sie bei Viator den {date}{time} und dieselben Reisenden. Der Gesamtpreis enthält die von Viator angezeigten Steuern und Gebühren.",
        at: " um {t}",
        prev: "Vorheriger Monat",
        next: "Nächster Monat"
    },
    reviews: {
        title: "Das sagen Reisende",
        total: "{n} Bewertungen bei Viator und Tripadvisor",
        more: "Weitere Bewertungen",
        loading: "Wird geladen…",
        translated: "maschinell übersetzt",
        traveller: "Reisende/r"
    },
    nudge: {
        kicker: 'Vor der Reise',
        title: 'Aktivität gebucht? Prüfen Sie Ihren Reiseschutz.',
        body: 'Manche Tarife schließen Bootsausflüge, Wanderungen oder andere Aktivitäten aus oder begrenzen sie nach Alter. Vergleichen Sie die Leistungen vor der Reise.',
        cta: 'Reiseversicherung vergleichen'
    },
    disclaimer:
        'Touren, Tickets, Tagesausflüge und Transfers werden von Viator, einem Unternehmen von Tripadvisor, verkauft und durchgeführt; Viator übernimmt Zahlung, Tickets, Änderungen, Stornierungen und Erstattungen nach seinen eigenen Bedingungen. Voyelis ist weder Reisebüro noch Reiseveranstalter und erhält ggf. eine Provision von Viator; Ihr Preis bleibt gleich. Die Preise sind „ab“-Preise und können sich je nach Datum und Optionen ändern.',
    footer: 'Touren, Tickets und Transfers verkauft Viator (ein Unternehmen von Tripadvisor), das Zahlung, Tickets und Erstattungen abwickelt. Voyelis ist weder Reisebüro noch Reiseveranstalter und erhält ggf. eine Provision von Viator, ohne Mehrkosten für Sie.',
    home: {
        kicker: 'Touren und Aktivitäten',
        title: 'Gut versichert? Jetzt',
        accent: 'die Reisetage planen',
        body: 'Buchen Sie Touren, Eintrittskarten, Tagesausflüge und Flughafentransfers in über 2.500 Reisezielen, mit Viator. Bei den meisten Erlebnissen kostenlose Stornierung und Preise in Ihrer Währung.',
        cats: [
            { t: 'Flughafentransfers', b: 'Ein Fahrer wartet in der Ankunftshalle.', q: PLACES_Q.transfer },
            { t: 'Tagesausflüge', b: 'Sehenswertes in der Nähe, ohne Fahrpläne.', q: PLACES_Q.day },
            { t: 'Tickets ohne Anstehen', b: 'Weniger warten, mehr erleben.', q: PLACES_Q.tickets },
            { t: 'Bootsausflüge', b: 'Küsten und Flüsse in gemütlichem Tempo.', q: PLACES_Q.boat }
        ],
        places: 'Beliebte Reiseziele:',
        cta: 'Aktivitäten finden',
        introAddon: 'Danach planen Sie die Reise selbst: Touren, Tickets und Flughafentransfers in über 2.500 Reisezielen.',
        description: 'Reiseversicherungen mehrerer Versicherer in Echtzeit vergleichen, dann Touren, Tickets, Tagesausflüge und Flughafentransfers weltweit buchen. Kostenlos, ohne persönliche Daten.',
        faq: [
            'Kann ich auch Touren und Aktivitäten buchen?',
            'Ja. Voyelis zeigt über 300.000 Touren, Tickets, Tagesausflüge und Flughafentransfers von Viator, einem Unternehmen von Tripadvisor. Sie buchen und bezahlen bei Viator, das Tickets, Änderungen und Erstattungen abwickelt. Voyelis erhält ggf. eine Provision; Ihr Preis ändert sich nicht. Prüfen Sie, ob Ihre Reiseversicherung die gebuchten Aktivitäten abdeckt.'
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
        description: 'Comparez en temps réel les assurances voyage de plusieurs assureurs, puis réservez visites, billets, excursions et transferts aéroport dans le monde entier. Gratuit, sans données personnelles.',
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
        body: 'Reserva tours, entradas, excursiones y traslados al aeropuerto en más de 2.500 destinos, con Viator. Cancelación gratuita en la mayoría de las experiencias y precios en tu moneda.',
        cats: [
            { t: 'Traslados al aeropuerto', b: 'Un conductor te espera a la llegada.', q: PLACES_Q.transfer },
            { t: 'Excursiones de un día', b: 'Lo mejor de los alrededores, sin horarios.', q: PLACES_Q.day },
            { t: 'Entradas sin colas', b: 'Menos espera, más visita.', q: PLACES_Q.tickets },
            { t: 'Paseos en barco', b: 'Costas y ríos a un ritmo tranquilo.', q: PLACES_Q.boat }
        ],
        places: 'Destinos populares:',
        cta: 'Buscar actividades',
        introAddon: 'Y después, planifica el viaje: tours, entradas y traslados al aeropuerto en más de 2.500 destinos.',
        description: 'Compara en tiempo real seguros de viaje de varias aseguradoras y reserva tours, entradas, excursiones y traslados al aeropuerto en todo el mundo. Gratis y sin datos personales.',
        faq: [
            '¿También puedo reservar tours y actividades?',
            'Sí. Voyelis muestra más de 300.000 tours, entradas, excursiones y traslados al aeropuerto de Viator, una empresa de Tripadvisor. Reservas y pagas en Viator, que gestiona las entradas, los cambios y los reembolsos. Voyelis puede recibir una comisión; tu precio no cambia. Comprueba que tu seguro de viaje cubre las actividades que reservas.'
        ]
    }
};

const nl: ExperiencesStrings = {
    nav: 'Activiteiten',
    meta: {
        title: 'Tours, tickets, dagtrips en luchthaventransfers | Voyelis',
        description: 'Boek tours, toegangskaarten, dagtrips en luchthaventransfers in meer dan 2.500 bestemmingen, via Viator. Gratis annuleren bij de meeste ervaringen, prijzen in uw valuta.'
    },
    hero: {
        eyebrow: 'Tours en activiteiten',
        title: 'Plan uw dagen,',
        accent: 'niet alleen uw dekking',
        intro: 'Meer dan 300.000 tours, tickets, dagtrips en luchthaventransfers wereldwijd, van Viator. Bij de meeste gratis annuleren, prijzen in uw valuta; boeking, tickets en terugbetalingen regelt Viator.'
    },
    search: { placeholder: 'Waar gaat u naartoe? Of probeer „boottocht”', button: 'Zoeken', all: 'Alle ervaringen zoeken voor „{q}”', clear: 'Wissen', popular: 'Populair:' },
    ideasTitle: 'Ideeën voor een ontspannen reis',
    ideas: [
        { t: 'Luchthaventransfers', b: 'Een chauffeur wacht bij aankomst, hulp met de bagage inbegrepen.', q: PLACES_Q.transfer },
        { t: 'Dagtrips', b: 'De bekende bezienswaardigheden in de buurt, zonder dienstregelingen.', q: PLACES_Q.day },
        { t: 'Tickets zonder wachtrij', b: 'Minder tijd in de rij, meer tijd in het museum.', q: PLACES_Q.tickets },
        { t: 'Boottochten', b: 'Kusten, rivieren en zonsondergangen, in een rustig tempo.', q: PLACES_Q.boat },
        { t: 'Wandeltours', b: 'Kleine groepen, lokale gidsen en comfortabele schoenen.', q: PLACES_Q.walk },
        { t: 'Eten en wijn', b: 'Proeverijen en markten met iemand die de weg kent.', q: PLACES_Q.food }
    ],
    how: 'Kies een bestemming en een ervaring en boek bij Viator: Viator ontvangt de betaling, stuurt de tickets en regelt wijzigingen en terugbetalingen. Controleer voor vertrek of uw reisverzekering dekt wat u hebt geboekt.',
    results: { heading: 'Activiteiten in {place}', count: '{n} ervaringen', currency: 'Valuta', sort: 'Sorteren', budget: 'Elk budget', upTo: 'Tot {x}', didYouMean: 'Zoekt u een bestemming?', prev: 'Vorige', next: 'Volgende', page: 'Pagina {p} van {n}' },
    sorts: { recommended: 'Aanbevolen', rating: 'Best beoordeeld', 'price-asc': 'Prijs: laag naar hoog', 'price-desc': 'Prijs: hoog naar laag', 'duration-asc': 'Kortste eerst', newest: 'Nieuwste' },
    flags: { FREE_CANCELLATION: 'Gratis annuleren', SKIP_THE_LINE: 'Zonder wachtrij', PRIVATE_TOUR: 'Privé', SPECIAL_OFFER: 'Aanbieding', LIKELY_TO_SELL_OUT: 'Bijna uitverkocht', NEW_ON_VIATOR: 'Nieuw', RATING4: '4★ en hoger' },
    states: {
        offTitle: 'Ervaringen zijn op dit moment niet beschikbaar.',
        offBody: 'Kom straks terug. Intussen kunt u reisverzekeringen voor uw reis vergelijken.',
        errTitle: 'De catalogus reageerde niet.',
        errBody: 'Probeer het zo opnieuw of wijzig de filters.',
        emptyTitle: 'Geen ervaringen voor deze filters.',
        emptyBody: 'Verwijder een filter of kies een andere bestemming.',
        goneTitle: 'Deze ervaring is niet meer beschikbaar.',
        goneBody: 'Er zijn er veel andere op dezelfde bestemming.',
        other: 'Andere ervaringen bekijken'
    },
    card: { from: 'vanaf', seePrices: 'Prijzen bekijken' },
    detail: {
        back: 'Alle activiteiten',
        reviews: '{n} beoordelingen op Viator',
        about: 'Over deze ervaring',
        included: 'Inbegrepen',
        excluded: 'Niet inbegrepen',
        start: 'Ontmoetingspunt',
        info: 'Goed om te weten',
        perPerson: 'per persoon',
        perGroup: 'per groep',
        pickDate: 'Kies een datum op Viator om de prijs te zien.',
        book: 'Beschikbaarheid bekijken en boeken',
        bookNote: 'U boekt en betaalt bij Viator, dat de tickets uitgeeft en wijzigingen en terugbetalingen afhandelt. Voyelis kan een commissie ontvangen, zonder extra kosten voor u.',
        showIn: 'Prijzen tonen in'
    },
    booking: {
        title: "Data en prijzen bekijken",
        loadingDates: "Data laden…",
        noDates: "Hier zijn geen data gepubliceerd. Bekijk ze op Viator.",
        bands: {
            ADULT: "Volwassenen",
            SENIOR: "Senioren",
            YOUTH: "Jongeren",
            CHILD: "Kinderen",
            INFANT: "Baby’s",
            TRAVELER: "Reizigers"
        },
        pickDate: "Kies een datum om de exacte prijs voor uw groep te zien.",
        asking: "Beschikbaarheid controleren…",
        error: "De beschikbaarheid voor deze datum kon niet worden gecontroleerd. Probeer een andere datum of kijk op Viator.",
        none: "Op deze datum is niets beschikbaar voor deze groep. Probeer een andere dag.",
        starts: "Begint om {t}",
        flexible: "Flexibele tijd",
        spotsLeft: "Nog {n} plaatsen",
        unavailable: "Niet beschikbaar",
        bookFor: "Boek voor {x} op Viator",
        onViator: "Kies op Viator {date}{time} en dezelfde reizigers. Het totaal is inclusief de belastingen en kosten die Viator toont.",
        at: " om {t}",
        prev: "Vorige maand",
        next: "Volgende maand"
    },
    reviews: {
        title: "Wat reizigers zeggen",
        total: "{n} beoordelingen op Viator en Tripadvisor",
        more: "Meer beoordelingen",
        loading: "Laden…",
        translated: "machinaal vertaald",
        traveller: "Reiziger"
    },
    nudge: {
        kicker: 'Voor vertrek',
        title: 'Activiteit geboekt? Controleer uw reisverzekering.',
        body: 'Sommige polissen sluiten boottochten, wandelen of andere activiteiten uit, of beperken ze naar leeftijd. Vergelijk de dekking voor vertrek.',
        cta: 'Reisverzekeringen vergelijken'
    },
    disclaimer:
        'Tours, tickets, dagtrips en transfers worden verkocht en uitgevoerd door Viator, een bedrijf van Tripadvisor, dat betaling, tickets, wijzigingen, annuleringen en terugbetalingen afhandelt volgens zijn eigen voorwaarden. Voyelis is geen reisbureau of touroperator en kan een commissie van Viator ontvangen; uw prijs blijft gelijk. Prijzen zijn „vanaf”-prijzen en kunnen wijzigen afhankelijk van datum en opties.',
    footer: 'Tours, tickets en transfers worden verkocht door Viator (een bedrijf van Tripadvisor), dat betaling, tickets en terugbetalingen afhandelt. Voyelis is geen reisbureau of touroperator en kan een commissie van Viator ontvangen, zonder extra kosten voor u.',
    home: {
        kicker: 'Tours en activiteiten',
        title: 'Goed verzekerd? Plan nu',
        accent: 'de dagen zelf',
        body: 'Boek tours, toegangskaarten, dagtrips en luchthaventransfers in meer dan 2.500 bestemmingen, via Viator. Gratis annuleren bij de meeste ervaringen en prijzen in uw valuta.',
        cats: [
            { t: 'Luchthaventransfers', b: 'Een chauffeur wacht bij aankomst.', q: PLACES_Q.transfer },
            { t: 'Dagtrips', b: 'Bezienswaardigheden in de buurt, zonder dienstregeling.', q: PLACES_Q.day },
            { t: 'Tickets zonder wachtrij', b: 'Minder wachten, meer bezoeken.', q: PLACES_Q.tickets },
            { t: 'Boottochten', b: 'Kusten en rivieren in een rustig tempo.', q: PLACES_Q.boat }
        ],
        places: 'Populaire bestemmingen:',
        cta: 'Activiteiten zoeken',
        introAddon: 'Plan daarna de reis zelf: tours, tickets en luchthaventransfers in meer dan 2.500 bestemmingen.',
        description: 'Vergelijk in realtime reisverzekeringen van meerdere verzekeraars en boek daarna tours, tickets, dagtrips en luchthaventransfers wereldwijd. Gratis, zonder persoonsgegevens.',
        faq: [
            'Kan ik ook tours en activiteiten boeken?',
            'Ja. Voyelis toont meer dan 300.000 tours, tickets, dagtrips en luchthaventransfers van Viator, een bedrijf van Tripadvisor. U boekt en betaalt bij Viator, dat tickets, wijzigingen en terugbetalingen afhandelt. Voyelis kan een commissie ontvangen; uw prijs verandert niet. Controleer of uw reisverzekering de geboekte activiteiten dekt.'
        ]
    }
};

const pl: ExperiencesStrings = {
    nav: 'Atrakcje',
    meta: {
        title: 'Wycieczki, bilety, wyjazdy jednodniowe i transfery lotniskowe | Voyelis',
        description: 'Rezerwuj wycieczki, bilety wstępu, wyjazdy jednodniowe i transfery lotniskowe w ponad 2500 miejscach, z Viator. Bezpłatne anulowanie większości atrakcji, ceny w Twojej walucie.'
    },
    hero: {
        eyebrow: 'Wycieczki i atrakcje',
        title: 'Zaplanuj dni podróży,',
        accent: 'nie tylko ubezpieczenie',
        intro: 'Ponad 300 000 wycieczek, biletów, wyjazdów jednodniowych i transferów lotniskowych na całym świecie, z Viator. Większość z bezpłatnym anulowaniem, ceny w Twojej walucie; rezerwacją, biletami i zwrotami zajmuje się Viator. Opisy atrakcji są w języku angielskim.'
    },
    search: { placeholder: 'Dokąd jedziesz? Albo wpisz „rejs statkiem”', button: 'Szukaj', all: 'Szukaj wszystkich atrakcji dla „{q}”', clear: 'Wyczyść', popular: 'Popularne:' },
    ideasTitle: 'Pomysły na spokojniejszą podróż',
    ideas: [
        { t: 'Transfery lotniskowe', b: 'Kierowca czeka w hali przylotów i pomaga z bagażem.', q: PLACES_Q.transfer },
        { t: 'Wyjazdy jednodniowe', b: 'Słynne miejsca w okolicy bez planowania pociągów i rozkładów.', q: PLACES_Q.day },
        { t: 'Bilety bez kolejki', b: 'Mniej czasu w kolejce, więcej w muzeum.', q: PLACES_Q.tickets },
        { t: 'Rejsy statkiem', b: 'Wybrzeża, rzeki i zachody słońca w spokojnym tempie.', q: PLACES_Q.boat },
        { t: 'Piesze wycieczki', b: 'Małe grupy, lokalni przewodnicy i wygodne buty.', q: PLACES_Q.walk },
        { t: 'Kuchnia i wino', b: 'Degustacje i targi z kimś, kto zna dobre miejsca.', q: PLACES_Q.food }
    ],
    how: 'Wybierz miejsce i atrakcję, a następnie zarezerwuj ją w Viator: Viator przyjmuje płatność, wysyła bilety i obsługuje zmiany oraz zwroty. Przed wyjazdem sprawdź, czy Twoje ubezpieczenie turystyczne obejmuje zarezerwowane atrakcje.',
    results: { heading: 'Atrakcje: {place}', count: '{n} atrakcji', currency: 'Waluta', sort: 'Sortuj', budget: 'Dowolny budżet', upTo: 'Do {x}', didYouMean: 'Szukasz miejsca docelowego?', prev: 'Poprzednia', next: 'Następna', page: 'Strona {p} z {n}' },
    sorts: { recommended: 'Polecane', rating: 'Najlepiej oceniane', 'price-asc': 'Cena: od najniższej', 'price-desc': 'Cena: od najwyższej', 'duration-asc': 'Najkrótsze', newest: 'Najnowsze' },
    flags: { FREE_CANCELLATION: 'Bezpłatne anulowanie', SKIP_THE_LINE: 'Bez kolejki', PRIVATE_TOUR: 'Prywatna', SPECIAL_OFFER: 'Oferta specjalna', LIKELY_TO_SELL_OUT: 'Wkrótce wyprzedane', NEW_ON_VIATOR: 'Nowość', RATING4: 'Od 4★' },
    states: {
        offTitle: 'Atrakcje są chwilowo niedostępne.',
        offBody: 'Wróć za chwilę. W międzyczasie możesz porównać ubezpieczenia turystyczne na swoją podróż.',
        errTitle: 'Katalog nie odpowiedział.',
        errBody: 'Spróbuj ponownie za chwilę lub zmień filtry.',
        emptyTitle: 'Brak atrakcji dla tych filtrów.',
        emptyBody: 'Usuń filtr lub wybierz inne miejsce.',
        goneTitle: 'Ta atrakcja nie jest już dostępna.',
        goneBody: 'W tym samym miejscu jest wiele innych.',
        other: 'Zobacz inne atrakcje'
    },
    card: { from: 'od', seePrices: 'Zobacz ceny' },
    detail: {
        back: 'Wszystkie atrakcje',
        reviews: '{n} opinii w Viator',
        about: 'O tej atrakcji',
        included: 'W cenie',
        excluded: 'Poza ceną',
        start: 'Miejsce zbiórki',
        info: 'Warto wiedzieć',
        perPerson: 'za osobę',
        perGroup: 'za grupę',
        pickDate: 'Wybierz datę w Viator, aby zobaczyć cenę.',
        book: 'Sprawdź dostępność i zarezerwuj',
        bookNote: 'Rezerwujesz i płacisz w Viator, który wystawia bilety i obsługuje zmiany oraz zwroty. Voyelis może otrzymać prowizję, bez dodatkowych kosztów dla Ciebie.',
        showIn: 'Pokaż ceny w'
    },
    booking: {
        title: "Sprawdź terminy i ceny",
        loadingDates: "Wczytywanie terminów…",
        noDates: "Brak opublikowanych terminów. Sprawdź je w Viator.",
        bands: {
            ADULT: "Dorośli",
            SENIOR: "Seniorzy",
            YOUTH: "Młodzież",
            CHILD: "Dzieci",
            INFANT: "Niemowlęta",
            TRAVELER: "Podróżni"
        },
        pickDate: "Wybierz datę, aby zobaczyć dokładną cenę dla swojej grupy.",
        asking: "Sprawdzanie dostępności…",
        error: "Nie udało się sprawdzić dostępności na ten dzień. Wybierz inną datę lub sprawdź w Viator.",
        none: "W tym dniu brak miejsc dla tej grupy. Wybierz inny dzień.",
        starts: "Start {t}",
        flexible: "Elastyczna godzina",
        spotsLeft: "Zostało {n} miejsc",
        unavailable: "Niedostępne",
        bookFor: "Zarezerwuj za {x} w Viator",
        onViator: "W Viator wybierz {date}{time} i tych samych podróżnych. Suma obejmuje podatki i opłaty pokazane przez Viator.",
        at: " o {t}",
        prev: "Poprzedni miesiąc",
        next: "Następny miesiąc"
    },
    reviews: {
        title: "Opinie podróżnych",
        total: "{n} opinii w Viator i Tripadvisor",
        more: "Więcej opinii",
        loading: "Wczytywanie…",
        translated: "tłumaczenie maszynowe",
        traveller: "Podróżny"
    },
    nudge: {
        kicker: 'Przed wyjazdem',
        title: 'Zarezerwowana atrakcja? Sprawdź ubezpieczenie turystyczne.',
        body: 'Niektóre polisy wyłączają rejsy, wędrówki lub inne aktywności albo ograniczają je ze względu na wiek. Porównaj zakres ochrony przed wyjazdem.',
        cta: 'Porównaj ubezpieczenia turystyczne'
    },
    disclaimer:
        'Wycieczki, bilety, wyjazdy jednodniowe i transfery sprzedaje i realizuje Viator, spółka Tripadvisor, która obsługuje płatności, bilety, zmiany, anulowania i zwroty na własnych warunkach. Voyelis nie jest biurem podróży ani organizatorem turystyki i może otrzymywać prowizję od Viator; płacisz tę samą cenę. Ceny są cenami „od” i mogą się zmienić w zależności od daty i wybranych opcji.',
    footer: 'Wycieczki, bilety i transfery sprzedaje Viator (spółka Tripadvisor), który obsługuje płatności, bilety i zwroty. Voyelis nie jest biurem podróży ani organizatorem turystyki i może otrzymywać prowizję od Viator, bez dodatkowych kosztów dla Ciebie.',
    home: {
        kicker: 'Wycieczki i atrakcje',
        title: 'Masz ubezpieczenie? Teraz',
        accent: 'zaplanuj dni podróży',
        body: 'Rezerwuj wycieczki, bilety wstępu, wyjazdy jednodniowe i transfery lotniskowe w ponad 2500 miejscach, z Viator. Większość atrakcji z bezpłatnym anulowaniem i cenami w Twojej walucie.',
        cats: [
            { t: 'Transfery lotniskowe', b: 'Kierowca czeka w hali przylotów.', q: PLACES_Q.transfer },
            { t: 'Wyjazdy jednodniowe', b: 'Okoliczne atrakcje bez rozkładów jazdy.', q: PLACES_Q.day },
            { t: 'Bilety bez kolejki', b: 'Mniej czekania, więcej zwiedzania.', q: PLACES_Q.tickets },
            { t: 'Rejsy statkiem', b: 'Wybrzeża i rzeki w spokojnym tempie.', q: PLACES_Q.boat }
        ],
        places: 'Popularne kierunki:',
        cta: 'Znajdź atrakcje',
        introAddon: 'Potem zaplanuj samą podróż: wycieczki, bilety i transfery lotniskowe w ponad 2500 miejscach.',
        description: 'Porównaj w czasie rzeczywistym ubezpieczenia turystyczne kilku ubezpieczycieli, a potem rezerwuj wycieczki, bilety, wyjazdy jednodniowe i transfery lotniskowe na całym świecie. Bezpłatnie, bez danych osobowych.',
        faq: [
            'Czy mogę też rezerwować wycieczki i atrakcje?',
            'Tak. Voyelis pokazuje ponad 300 000 wycieczek, biletów, wyjazdów jednodniowych i transferów lotniskowych z Viator, spółki Tripadvisor. Rezerwujesz i płacisz w Viator, który obsługuje bilety, zmiany i zwroty. Voyelis może otrzymać prowizję; Twoja cena się nie zmienia. Sprawdź, czy ubezpieczenie turystyczne obejmuje zarezerwowane atrakcje.'
        ]
    }
};

const sv: ExperiencesStrings = {
    nav: 'Aktiviteter',
    meta: {
        title: 'Turer, biljetter, dagsutflykter och flygplatstransfer | Voyelis',
        description: 'Boka turer, inträdesbiljetter, dagsutflykter och flygplatstransfer på över 2 500 resmål, via Viator. Fri avbokning på de flesta upplevelser, priser i din valuta.'
    },
    hero: {
        eyebrow: 'Turer och aktiviteter',
        title: 'Planera dagarna,',
        accent: 'inte bara skyddet',
        intro: 'Över 300 000 turer, biljetter, dagsutflykter och flygplatstransfer världen över, från Viator. Fri avbokning på de flesta, priser i din valuta; bokning, biljetter och återbetalningar sköts av Viator.'
    },
    search: { placeholder: 'Vart ska du? Eller prova ”båttur”', button: 'Sök', all: 'Sök alla upplevelser för ”{q}”', clear: 'Rensa', popular: 'Populärt:' },
    ideasTitle: 'Idéer för en enklare resa',
    ideas: [
        { t: 'Flygplatstransfer', b: 'En chaufför väntar i ankomsthallen och hjälper till med bagaget.', q: PLACES_Q.transfer },
        { t: 'Dagsutflykter', b: 'De kända sevärdheterna i närheten, utan tåg och tidtabeller.', q: PLACES_Q.day },
        { t: 'Biljetter utan kö', b: 'Mindre tid i kö, mer tid på museet.', q: PLACES_Q.tickets },
        { t: 'Båtturer', b: 'Kuster, floder och solnedgångar i lugnt tempo.', q: PLACES_Q.boat },
        { t: 'Stadsvandringar', b: 'Små grupper, lokala guider och bekväma skor.', q: PLACES_Q.walk },
        { t: 'Mat och vin', b: 'Provningar och marknader med någon som hittar rätt.', q: PLACES_Q.food }
    ],
    how: 'Välj resmål och upplevelse och boka hos Viator: Viator tar betalt, skickar biljetterna och sköter ändringar och återbetalningar. Kontrollera före resan att din reseförsäkring täcker det du har bokat.',
    results: { heading: 'Aktiviteter i {place}', count: '{n} upplevelser', currency: 'Valuta', sort: 'Sortera', budget: 'Alla budgetar', upTo: 'Upp till {x}', didYouMean: 'Letar du efter ett resmål?', prev: 'Föregående', next: 'Nästa', page: 'Sida {p} av {n}' },
    sorts: { recommended: 'Rekommenderade', rating: 'Bäst betyg', 'price-asc': 'Pris: lägst först', 'price-desc': 'Pris: högst först', 'duration-asc': 'Kortast först', newest: 'Nyast' },
    flags: { FREE_CANCELLATION: 'Fri avbokning', SKIP_THE_LINE: 'Utan kö', PRIVATE_TOUR: 'Privat', SPECIAL_OFFER: 'Erbjudande', LIKELY_TO_SELL_OUT: 'Snart slutsåld', NEW_ON_VIATOR: 'Nyhet', RATING4: '4★ och högre' },
    states: {
        offTitle: 'Upplevelserna är inte tillgängliga just nu.',
        offBody: 'Kom tillbaka om en stund. Under tiden kan du jämföra reseförsäkringar för din resa.',
        errTitle: 'Katalogen svarade inte.',
        errBody: 'Försök igen om en stund eller ändra filtren.',
        emptyTitle: 'Inga upplevelser matchar filtren.',
        emptyBody: 'Ta bort ett filter eller välj ett annat resmål.',
        goneTitle: 'Upplevelsen är inte längre tillgänglig.',
        goneBody: 'Det finns många andra på samma resmål.',
        other: 'Se andra upplevelser'
    },
    card: { from: 'från', seePrices: 'Se priser' },
    detail: {
        back: 'Alla aktiviteter',
        reviews: '{n} omdömen på Viator',
        about: 'Om upplevelsen',
        included: 'Ingår',
        excluded: 'Ingår inte',
        start: 'Mötesplats',
        info: 'Bra att veta',
        perPerson: 'per person',
        perGroup: 'per grupp',
        pickDate: 'Välj ett datum hos Viator för att se priset.',
        book: 'Se tillgänglighet och boka',
        bookNote: 'Du bokar och betalar hos Viator, som utfärdar biljetterna och sköter ändringar och återbetalningar. Voyelis kan få provision, utan extra kostnad för dig.',
        showIn: 'Visa priser i'
    },
    booking: {
        title: "Se datum och priser",
        loadingDates: "Laddar datum…",
        noDates: "Inga datum publicerade här. Se dem hos Viator.",
        bands: {
            ADULT: "Vuxna",
            SENIOR: "Seniorer",
            YOUTH: "Ungdomar",
            CHILD: "Barn",
            INFANT: "Spädbarn",
            TRAVELER: "Resenärer"
        },
        pickDate: "Välj ett datum för att se det exakta priset för din grupp.",
        asking: "Kontrollerar tillgänglighet…",
        error: "Tillgängligheten kunde inte kontrolleras för det här datumet. Prova ett annat datum eller se hos Viator.",
        none: "Inget ledigt det här datumet för gruppen. Prova en annan dag.",
        starts: "Start {t}",
        flexible: "Flexibel tid",
        spotsLeft: "{n} platser kvar",
        unavailable: "Inte tillgänglig",
        bookFor: "Boka för {x} hos Viator",
        onViator: "Välj {date}{time} och samma resenärer hos Viator. Totalpriset inkluderar de skatter och avgifter som Viator visar.",
        at: " kl. {t}",
        prev: "Föregående månad",
        next: "Nästa månad"
    },
    reviews: {
        title: "Vad resenärer säger",
        total: "{n} omdömen på Viator och Tripadvisor",
        more: "Fler omdömen",
        loading: "Laddar…",
        translated: "maskinöversatt",
        traveller: "Resenär"
    },
    nudge: {
        kicker: 'Före resan',
        title: 'Bokat en aktivitet? Kontrollera din reseförsäkring.',
        body: 'Vissa försäkringar undantar båtturer, vandring eller andra aktiviteter, eller begränsar dem efter ålder. Jämför skyddet före resan.',
        cta: 'Jämför reseförsäkringar'
    },
    disclaimer:
        'Turer, biljetter, dagsutflykter och transfer säljs och genomförs av Viator, ett Tripadvisor-företag, som sköter betalning, biljetter, ändringar, avbokningar och återbetalningar enligt sina egna villkor. Voyelis är varken resebyrå eller researrangör och kan få provision från Viator; ditt pris är detsamma. Priserna är ”från”-priser och kan ändras beroende på datum och tillval.',
    footer: 'Turer, biljetter och transfer säljs av Viator (ett Tripadvisor-företag), som sköter betalning, biljetter och återbetalningar. Voyelis är varken resebyrå eller researrangör och kan få provision från Viator, utan extra kostnad för dig.',
    home: {
        kicker: 'Turer och aktiviteter',
        title: 'Väl försäkrad? Planera nu',
        accent: 'själva resdagarna',
        body: 'Boka turer, inträdesbiljetter, dagsutflykter och flygplatstransfer på över 2 500 resmål, via Viator. Fri avbokning på de flesta upplevelser och priser i din valuta.',
        cats: [
            { t: 'Flygplatstransfer', b: 'En chaufför väntar i ankomsthallen.', q: PLACES_Q.transfer },
            { t: 'Dagsutflykter', b: 'Sevärdheter i närheten, utan tidtabeller.', q: PLACES_Q.day },
            { t: 'Biljetter utan kö', b: 'Mindre köande, mer upplevande.', q: PLACES_Q.tickets },
            { t: 'Båtturer', b: 'Kuster och floder i lugnt tempo.', q: PLACES_Q.boat }
        ],
        places: 'Populära resmål:',
        cta: 'Hitta aktiviteter',
        introAddon: 'Planera sedan själva resan: turer, biljetter och flygplatstransfer på över 2 500 resmål.',
        description: 'Jämför reseförsäkringar från flera försäkringsbolag i realtid och boka sedan turer, biljetter, dagsutflykter och flygplatstransfer världen över. Gratis, utan personuppgifter.',
        faq: [
            'Kan jag också boka turer och aktiviteter?',
            'Ja. Voyelis visar över 300 000 turer, biljetter, dagsutflykter och flygplatstransfer från Viator, ett Tripadvisor-företag. Du bokar och betalar hos Viator, som sköter biljetter, ändringar och återbetalningar. Voyelis kan få provision; ditt pris ändras inte. Kontrollera att din reseförsäkring täcker de aktiviteter du bokar.'
        ]
    }
};

const da: ExperiencesStrings = {
    nav: 'Oplevelser',
    meta: {
        title: 'Ture, billetter, dagsudflugter og lufthavnstransfer | Voyelis',
        description: 'Book ture, entrébilletter, dagsudflugter og lufthavnstransfer på over 2.500 rejsemål, via Viator. Gratis afbestilling på de fleste oplevelser, priser i din valuta.'
    },
    hero: {
        eyebrow: 'Ture og oplevelser',
        title: 'Planlæg dagene,',
        accent: 'ikke kun dækningen',
        intro: 'Over 300.000 ture, billetter, dagsudflugter og lufthavnstransfer verden over, fra Viator. Gratis afbestilling på de fleste, priser i din valuta; booking, billetter og refusioner klares af Viator.'
    },
    search: { placeholder: 'Hvor skal du hen? Eller prøv ”bådtur”', button: 'Søg', all: 'Søg alle oplevelser for ”{q}”', clear: 'Ryd', popular: 'Populært:' },
    ideasTitle: 'Idéer til en lettere rejse',
    ideas: [
        { t: 'Lufthavnstransfer', b: 'En chauffør venter i ankomsthallen og hjælper med bagagen.', q: PLACES_Q.transfer },
        { t: 'Dagsudflugter', b: 'De kendte seværdigheder i nærheden, uden tog og køreplaner.', q: PLACES_Q.day },
        { t: 'Billetter uden kø', b: 'Mindre tid i kø, mere tid på museet.', q: PLACES_Q.tickets },
        { t: 'Bådture', b: 'Kyster, floder og solnedgange i roligt tempo.', q: PLACES_Q.boat },
        { t: 'Byvandringer', b: 'Små grupper, lokale guider og gode sko.', q: PLACES_Q.walk },
        { t: 'Mad og vin', b: 'Smagninger og markeder med en, der kender stederne.', q: PLACES_Q.food }
    ],
    how: 'Vælg rejsemål og oplevelse, og book hos Viator: Viator modtager betalingen, sender billetterne og klarer ændringer og refusioner. Tjek før rejsen, at din rejseforsikring dækker det, du har booket.',
    results: { heading: 'Oplevelser i {place}', count: '{n} oplevelser', currency: 'Valuta', sort: 'Sortér', budget: 'Alle budgetter', upTo: 'Op til {x}', didYouMean: 'Leder du efter et rejsemål?', prev: 'Forrige', next: 'Næste', page: 'Side {p} af {n}' },
    sorts: { recommended: 'Anbefalede', rating: 'Bedst bedømt', 'price-asc': 'Pris: lavest først', 'price-desc': 'Pris: højest først', 'duration-asc': 'Korteste først', newest: 'Nyeste' },
    flags: { FREE_CANCELLATION: 'Gratis afbestilling', SKIP_THE_LINE: 'Uden kø', PRIVATE_TOUR: 'Privat', SPECIAL_OFFER: 'Tilbud', LIKELY_TO_SELL_OUT: 'Snart udsolgt', NEW_ON_VIATOR: 'Ny', RATING4: '4★ og op' },
    states: {
        offTitle: 'Oplevelserne er ikke tilgængelige lige nu.',
        offBody: 'Kom tilbage om lidt. I mellemtiden kan du sammenligne rejseforsikringer til din rejse.',
        errTitle: 'Kataloget svarede ikke.',
        errBody: 'Prøv igen om lidt, eller ændr filtrene.',
        emptyTitle: 'Ingen oplevelser passer til filtrene.',
        emptyBody: 'Fjern et filter, eller vælg et andet rejsemål.',
        goneTitle: 'Oplevelsen er ikke længere tilgængelig.',
        goneBody: 'Der er mange andre på samme rejsemål.',
        other: 'Se andre oplevelser'
    },
    card: { from: 'fra', seePrices: 'Se priser' },
    detail: {
        back: 'Alle oplevelser',
        reviews: '{n} anmeldelser på Viator',
        about: 'Om oplevelsen',
        included: 'Inkluderet',
        excluded: 'Ikke inkluderet',
        start: 'Mødested',
        info: 'Godt at vide',
        perPerson: 'pr. person',
        perGroup: 'pr. gruppe',
        pickDate: 'Vælg en dato hos Viator for at se prisen.',
        book: 'Se ledighed og book',
        bookNote: 'Du booker og betaler hos Viator, som udsteder billetterne og klarer ændringer og refusioner. Voyelis kan modtage provision, uden ekstra omkostninger for dig.',
        showIn: 'Vis priser i'
    },
    booking: {
        title: "Se datoer og priser",
        loadingDates: "Indlæser datoer…",
        noDates: "Ingen datoer offentliggjort her. Se dem hos Viator.",
        bands: {
            ADULT: "Voksne",
            SENIOR: "Seniorer",
            YOUTH: "Unge",
            CHILD: "Børn",
            INFANT: "Spædbørn",
            TRAVELER: "Rejsende"
        },
        pickDate: "Vælg en dato for at se den præcise pris for din gruppe.",
        asking: "Tjekker ledighed…",
        error: "Ledigheden kunne ikke tjekkes for denne dato. Prøv en anden dato, eller se hos Viator.",
        none: "Intet ledigt denne dag for gruppen. Prøv en anden dag.",
        starts: "Start {t}",
        flexible: "Fleksibelt tidspunkt",
        spotsLeft: "{n} pladser tilbage",
        unavailable: "Ikke ledig",
        bookFor: "Book for {x} hos Viator",
        onViator: "Vælg {date}{time} og de samme rejsende hos Viator. Totalprisen inkluderer de skatter og gebyrer, som Viator viser.",
        at: " kl. {t}",
        prev: "Forrige måned",
        next: "Næste måned"
    },
    reviews: {
        title: "Det siger de rejsende",
        total: "{n} anmeldelser på Viator og Tripadvisor",
        more: "Flere anmeldelser",
        loading: "Indlæser…",
        translated: "maskinoversat",
        traveller: "Rejsende"
    },
    nudge: {
        kicker: 'Før rejsen',
        title: 'Booket en oplevelse? Tjek din rejseforsikring.',
        body: 'Nogle forsikringer udelukker bådture, vandring eller andre aktiviteter, eller begrænser dem efter alder. Sammenlign dækningen før rejsen.',
        cta: 'Sammenlign rejseforsikringer'
    },
    disclaimer:
        'Ture, billetter, dagsudflugter og transfer sælges og udføres af Viator, et Tripadvisor-selskab, som håndterer betaling, billetter, ændringer, afbestillinger og refusioner efter egne vilkår. Voyelis er hverken rejsebureau eller rejsearrangør og kan modtage provision fra Viator; din pris er den samme. Priserne er ”fra”-priser og kan ændre sig afhængigt af dato og tilvalg.',
    footer: 'Ture, billetter og transfer sælges af Viator (et Tripadvisor-selskab), som håndterer betaling, billetter og refusioner. Voyelis er hverken rejsebureau eller rejsearrangør og kan modtage provision fra Viator, uden ekstra omkostninger for dig.',
    home: {
        kicker: 'Ture og oplevelser',
        title: 'Godt forsikret? Planlæg nu',
        accent: 'selve rejsedagene',
        body: 'Book ture, entrébilletter, dagsudflugter og lufthavnstransfer på over 2.500 rejsemål, via Viator. Gratis afbestilling på de fleste oplevelser og priser i din valuta.',
        cats: [
            { t: 'Lufthavnstransfer', b: 'En chauffør venter i ankomsthallen.', q: PLACES_Q.transfer },
            { t: 'Dagsudflugter', b: 'Seværdigheder i nærheden, uden køreplaner.', q: PLACES_Q.day },
            { t: 'Billetter uden kø', b: 'Mindre ventetid, flere oplevelser.', q: PLACES_Q.tickets },
            { t: 'Bådture', b: 'Kyster og floder i roligt tempo.', q: PLACES_Q.boat }
        ],
        places: 'Populære rejsemål:',
        cta: 'Find oplevelser',
        introAddon: 'Planlæg derefter selve rejsen: ture, billetter og lufthavnstransfer på over 2.500 rejsemål.',
        description: 'Sammenlign rejseforsikringer fra flere selskaber i realtid, og book derefter ture, billetter, dagsudflugter og lufthavnstransfer verden over. Gratis, uden personoplysninger.',
        faq: [
            'Kan jeg også booke ture og oplevelser?',
            'Ja. Voyelis viser over 300.000 ture, billetter, dagsudflugter og lufthavnstransfer fra Viator, et Tripadvisor-selskab. Du booker og betaler hos Viator, som klarer billetter, ændringer og refusioner. Voyelis kan modtage provision; din pris ændrer sig ikke. Tjek, at din rejseforsikring dækker de oplevelser, du booker.'
        ]
    }
};

export const EXPERIENCES: Record<Locale, ExperiencesStrings> = { en, de, fr, es, nl, pl, sv, da };

/** Default currency per page language (the visitor's country, when known, comes first). */
export const LOCALE_CURRENCY: Record<Locale, string> = { en: 'GBP', de: 'EUR', fr: 'EUR', es: 'EUR', nl: 'EUR', pl: 'PLN', sv: 'SEK', da: 'DKK' };

/** Popular destinations offered as shortcuts (English names: Viator matches them in every language). */
export const POPULAR_PLACES = ['Lisbon', 'Madeira', 'Barcelona', 'Rome', 'Paris', 'Algarve', 'Malta', 'Iceland', 'New York City', 'Tokyo'];

export const fillx = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
