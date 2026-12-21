// Public, reproducible historical quote records. Prices are examples, not current offers.
import type { Locale } from './routes';

const DATA_ROOT = 'https://github.com/ownizo/voyelis/blob/main/docs/';
export const QUOTE_RECORDS = {
    base: DATA_ROOT + 'price-reference-2026-12-10.json',
    uk: DATA_ROOT + 'price-reference-gb-extra-2026-12-10.json',
    seniorEurope: DATA_ROOT + 'price-reference-senior-2026-12-12.json',
    home: DATA_ROOT + 'price-reference-2026-12-15.json'
} as const;

export const SENIOR_LINK: Record<Locale, string> = { en: 'Seniors 65+', fr: 'Seniors 65+', es: 'Mayores de 65' };
export const EDITOR_LABEL: Record<Locale, string> = { en: 'Editorial responsibility:', fr: 'Responsable éditorial :', es: 'Responsable editorial:' };

export const RESEARCH: Record<Locale, { title: string; body: string; process: string; records: string; links: [string, string, string, string] }> = {
    en: {
        title: 'How we research policies and prices',
        body: 'We use dated, hypothetical trips in the HelloSafe comparison to record returned offers, prices and available cover. Residence, exact age, destination, trip dates and cancellation settings matter. Historical prices are examples, not guarantees of price, eligibility or cover.',
        process: 'Our records identify the scenario and quote date. Read the medical limit, excess and exclusions alongside the price. Catalogue flags are not confirmation that an individual condition is covered; the current IPID and full policy terms govern cover. Hugo Gonçalves is responsible for our editorial content; AI tools assist drafting and translations.',
        records: 'Published quote records',
        links: ['Base quotes by market — 10 December 2026', 'UK age, annual and sports examples — 10 December 2026', 'European senior quotes — 12 December 2026', 'Homepage price examples — 15 December 2026']
    },
    fr: {
        title: 'Comment nous étudions les contrats et les prix',
        body: 'Nous utilisons des voyages hypothétiques datés dans le comparateur HelloSafe pour relever les offres, les tarifs et les garanties disponibles. La résidence, l’âge exact, la destination, les dates et l’option annulation comptent. Les tarifs historiques sont des exemples, sans garantie de prix, d’éligibilité ou de couverture.',
        process: 'Nos relevés précisent le scénario et la date du devis. Comparez les plafonds médicaux, franchises et exclusions avec le prix. Les indications du catalogue ne confirment pas la couverture d’une affection individuelle ; l’IPID en vigueur et les conditions du contrat font foi. Hugo Gonçalves est responsable du contenu éditorial ; des outils d’IA aident à rédiger et à traduire.',
        records: 'Relevés de devis publiés',
        links: ['Devis de référence par marché — 10 décembre 2026', 'Exemples britanniques par âge, annuels et sportifs — 10 décembre 2026', 'Devis seniors en Europe — 12 décembre 2026', 'Exemples de prix de l’accueil — 15 décembre 2026']
    },
    es: {
        title: 'Cómo investigamos los contratos y los precios',
        body: 'Utilizamos viajes hipotéticos con fechas concretas en el comparador de HelloSafe para registrar las ofertas, los precios y las coberturas disponibles. Importan la residencia, la edad exacta, el destino, las fechas y la opción de cancelación. Los precios históricos son ejemplos, no garantías de precio, elegibilidad o cobertura.',
        process: 'Los registros identifican el supuesto y la fecha de cotización. Compara los límites médicos, franquicias y exclusiones junto con el precio. Los indicadores del catálogo no confirman la cobertura individual de una enfermedad; el IPID vigente y las condiciones de la póliza determinan la cobertura. Hugo Gonçalves es responsable del contenido editorial; usamos herramientas de IA para apoyar la redacción y traducción.',
        records: 'Registros de cotizaciones publicados',
        links: ['Cotizaciones de referencia por mercado — 10 de diciembre de 2026', 'Ejemplos británicos por edad, anuales y deportivos — 10 de diciembre de 2026', 'Cotizaciones para mayores en Europa — 12 de diciembre de 2026', 'Ejemplos de precios de inicio — 15 de diciembre de 2026']
    }
};
