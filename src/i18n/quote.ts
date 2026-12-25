// Texts of the website comparator (src/components/QuoteForm.astro): form, results and checkout window.
import type { Locale } from './routes';

export interface QuoteUI {
    residence: string;
    destinations: string;
    addDestination: string;
    remove: string;
    departure: string;
    return: string;
    ages: string;
    age: string;
    addTraveller: string;
    purpose: string;
    purposes: Record<string, string>;
    cancellation: string;
    tripCost: string;
    extreme: string;
    submit: string;
    loading: string;
    found: string;
    sort: string;
    sortRecommended: string;
    sortPrice: string;
    sortMedical: string;
    from: string;
    total: string;
    cover: Record<string, string>;
    included: string;
    actualCosts: string;
    unlimited: string;
    excess: string;
    noExcess: string;
    ipid: string;
    terms: string;
    choose: string;
    opening: string;
    showMore: string;
    edit: string;
    none: string;
    errors: Record<string, string>;
    expired: string;
    unavailable: string;
    checkoutTitle: string;
    checkoutNote: string;
    close: string;
    newTab: string;
}

const PURPOSE_KEYS = ['leisure', 'business', 'annual', 'schengen', 'cancellation', 'study', 'working-holiday', 'cruise', 'nomad', 'expat', 'au-pair', 'humanitarian'] as const;
export const QUOTE_PURPOSES: readonly string[] = PURPOSE_KEYS;
const p = (labels: string[]) => Object.fromEntries(PURPOSE_KEYS.map((k, i) => [k, labels[i]]));

const COVER_KEYS = ['hospitalFeesAbroad', 'rapatriationAssistance', 'cancelTrip', 'suitcaseInsurance', 'privateRc'];
const c = (labels: string[]) => Object.fromEntries(COVER_KEYS.map((k, i) => [k, labels[i]]));

const QUOTE: Record<Locale, QuoteUI> = {
    en: {
        residence: 'Country of residence',
        destinations: 'Destination(s)',
        addDestination: 'Add a country',
        remove: 'Remove',
        departure: 'Departure',
        return: 'Return',
        ages: 'Travellers’ ages',
        age: 'Age',
        addTraveller: '+ Add a traveller',
        purpose: 'Trip type',
        purposes: p(['Holiday', 'Business trip', 'Annual multi-trip', 'Schengen visa', 'Cancellation only', 'Studies or internship', 'Working holiday', 'Cruise', 'Digital nomad', 'Expatriate', 'Au pair', 'Humanitarian mission']),
        cancellation: 'Include trip cancellation',
        tripCost: 'Total prepaid trip cost',
        extreme: 'Adventure or extreme sports',
        submit: 'Compare offers',
        loading: 'Searching live prices…',
        found: '{n} offers for your trip',
        sort: 'Sort by',
        sortRecommended: 'Recommended',
        sortPrice: 'Lowest price',
        sortMedical: 'Highest medical cover',
        from: 'from',
        total: 'total for all travellers',
        cover: c(['Medical expenses', 'Repatriation', 'Trip cancellation', 'Baggage', 'Personal liability']),
        included: 'Included',
        actualCosts: 'Actual costs',
        unlimited: 'Unlimited',
        excess: 'excess',
        noExcess: 'no excess',
        ipid: 'IPID',
        terms: 'Policy terms',
        choose: 'Choose this policy',
        opening: 'Opening…',
        showMore: 'Show more offers',
        edit: 'Change trip details',
        none: 'No priced offer for this trip. Try other dates or another trip type.',
        errors: {
            residence: 'Choose your country of residence.',
            destinations: 'Add at least one destination.',
            start: 'Choose a departure date from today.',
            end: 'The return date must be on or after the departure date.',
            ages: 'Enter the age of each traveller (up to 10).',
            tripCost: 'Enter the total prepaid trip cost for cancellation cover.',
            trip: 'Check the trip details and try again.'
        },
        expired: 'These prices have expired. Search again for up-to-date offers.',
        unavailable: 'The quote service is temporarily unavailable. Please try again in a moment.',
        checkoutTitle: 'Secure checkout with HelloSafe',
        checkoutNote: 'Payment and your policy are handled by HelloSafe, the regulated broker.',
        close: 'Close',
        newTab: 'Open in a new tab'
    },
    fr: {
        residence: 'Pays de résidence',
        destinations: 'Destination(s)',
        addDestination: 'Ajouter un pays',
        remove: 'Retirer',
        departure: 'Départ',
        return: 'Retour',
        ages: 'Âge des voyageurs',
        age: 'Âge',
        addTraveller: '+ Ajouter un voyageur',
        purpose: 'Type de voyage',
        purposes: p(['Vacances', 'Voyage d’affaires', 'Multi-voyages annuel', 'Visa Schengen', 'Annulation seule', 'Études ou stage', 'Permis vacances-travail (PVT)', 'Croisière', 'Nomade digital', 'Expatriation', 'Au pair', 'Mission humanitaire']),
        cancellation: 'Inclure l’annulation de voyage',
        tripCost: 'Prix total du voyage payé',
        extreme: 'Sports d’aventure ou extrêmes',
        submit: 'Comparer les offres',
        loading: 'Recherche des prix en direct…',
        found: '{n} offres pour votre voyage',
        sort: 'Trier par',
        sortRecommended: 'Recommandées',
        sortPrice: 'Prix le plus bas',
        sortMedical: 'Meilleure couverture médicale',
        from: 'dès',
        total: 'total pour tous les voyageurs',
        cover: c(['Frais médicaux', 'Rapatriement', 'Annulation', 'Bagages', 'Responsabilité civile']),
        included: 'Inclus',
        actualCosts: 'Frais réels',
        unlimited: 'Illimité',
        excess: 'franchise',
        noExcess: 'sans franchise',
        ipid: 'IPID',
        terms: 'Conditions générales',
        choose: 'Choisir cette offre',
        opening: 'Ouverture…',
        showMore: 'Voir plus d’offres',
        edit: 'Modifier le voyage',
        none: 'Aucune offre tarifée pour ce voyage. Essayez d’autres dates ou un autre type de voyage.',
        errors: {
            residence: 'Choisissez votre pays de résidence.',
            destinations: 'Ajoutez au moins une destination.',
            start: 'Choisissez une date de départ à partir d’aujourd’hui.',
            end: 'La date de retour doit être égale ou postérieure au départ.',
            ages: 'Indiquez l’âge de chaque voyageur (10 au maximum).',
            tripCost: 'Indiquez le prix total du voyage pour la garantie annulation.',
            trip: 'Vérifiez les informations du voyage et réessayez.'
        },
        expired: 'Ces prix ont expiré. Relancez la recherche pour des offres à jour.',
        unavailable: 'Le service de devis est momentanément indisponible. Réessayez dans un instant.',
        checkoutTitle: 'Souscription sécurisée avec HelloSafe',
        checkoutNote: 'Le paiement et votre contrat sont gérés par HelloSafe, courtier en assurance réglementé.',
        close: 'Fermer',
        newTab: 'Ouvrir dans un nouvel onglet'
    },
    es: {
        residence: 'País de residencia',
        destinations: 'Destino(s)',
        addDestination: 'Añadir un país',
        remove: 'Quitar',
        departure: 'Salida',
        return: 'Regreso',
        ages: 'Edad de los viajeros',
        age: 'Edad',
        addTraveller: '+ Añadir un viajero',
        purpose: 'Tipo de viaje',
        purposes: p(['Vacaciones', 'Viaje de negocios', 'Multiviaje anual', 'Visado Schengen', 'Solo cancelación', 'Estudios o prácticas', 'Working holiday', 'Crucero', 'Nómada digital', 'Expatriado', 'Au pair', 'Misión humanitaria']),
        cancellation: 'Incluir cancelación del viaje',
        tripCost: 'Coste total del viaje pagado',
        extreme: 'Deportes de aventura o extremos',
        submit: 'Comparar ofertas',
        loading: 'Buscando precios en tiempo real…',
        found: '{n} ofertas para tu viaje',
        sort: 'Ordenar por',
        sortRecommended: 'Recomendadas',
        sortPrice: 'Precio más bajo',
        sortMedical: 'Mayor cobertura médica',
        from: 'desde',
        total: 'total para todos los viajeros',
        cover: c(['Gastos médicos', 'Repatriación', 'Cancelación', 'Equipaje', 'Responsabilidad civil']),
        included: 'Incluido',
        actualCosts: 'Gastos reales',
        unlimited: 'Ilimitado',
        excess: 'franquicia',
        noExcess: 'sin franquicia',
        ipid: 'IPID',
        terms: 'Condiciones generales',
        choose: 'Elegir esta póliza',
        opening: 'Abriendo…',
        showMore: 'Ver más ofertas',
        edit: 'Cambiar datos del viaje',
        none: 'No hay ofertas con precio para este viaje. Prueba otras fechas u otro tipo de viaje.',
        errors: {
            residence: 'Elige tu país de residencia.',
            destinations: 'Añade al menos un destino.',
            start: 'Elige una fecha de salida a partir de hoy.',
            end: 'La fecha de regreso debe ser igual o posterior a la de salida.',
            ages: 'Indica la edad de cada viajero (hasta 10).',
            tripCost: 'Indica el coste total del viaje para la cobertura de cancelación.',
            trip: 'Revisa los datos del viaje e inténtalo de nuevo.'
        },
        expired: 'Estos precios han caducado. Vuelve a buscar para ver ofertas actualizadas.',
        unavailable: 'El servicio de presupuestos no está disponible en este momento. Inténtalo de nuevo en unos instantes.',
        checkoutTitle: 'Contratación segura con HelloSafe',
        checkoutNote: 'El pago y tu póliza los gestiona HelloSafe, corredor de seguros regulado.',
        close: 'Cerrar',
        newTab: 'Abrir en una pestaña nueva'
    },
};

export const quoteUI = (locale: Locale): QuoteUI => QUOTE[locale];
