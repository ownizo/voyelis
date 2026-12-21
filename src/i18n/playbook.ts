import type { Locale } from './routes';

/**
 * Text for the conversion blocks of the "near page 1" playbook: direct answer at the top, comparator embedded in the
 * guide, indicative price table from real quotes (src/data/price-reference.ts) and the excess/deductible reminder.
 * Placeholders: {date} {n} {age} {days} {country} {min}.
 */
export interface PlaybookText {
    /** Residence country of the price table for this language (same default as QuoteForm.astro). */
    market: 'GB' | 'FR' | 'ES';
    answer: string;
    widgetEyebrow: string;
    widgetTitle: string;
    widgetIntro: string;
    priceTitle: string;
    priceIntro: string;
    colDestination: string;
    colFrom: string;
    colMedian: string;
    colOffers: string;
    priceNote: string;
    excessTitle: string;
    excessText: string;
}

export const PLAYBOOK: Record<Locale, PlaybookText> = {
    en: {
        market: 'GB',
        answer: 'Short answer',
        widgetEyebrow: 'Live comparison',
        widgetTitle: 'See my price',
        widgetIntro: 'Destination is filled in when this guide is about a country, and age when it is about 65 or 80. Add your dates. The price you see is the price you pay.',
        priceTitle: 'What travel insurance costs: real quotes',
        priceIntro: 'Prices shown by our comparison on {date} for {n} traveller aged {age}, {days} days, resident in the UK, single trip without cancellation cover.',
        colDestination: 'Destination',
        colFrom: 'From (medical cover of €300,000 or more)',
        colMedian: 'Median of all offers',
        colOffers: 'Offers',
        priceNote: 'Indicative prices, not an offer. Your price depends on your dates, ages, residence and options; the price in the comparison is the price you pay on HelloSafe.',
        excessTitle: 'Check the excess before you buy',
        excessText: 'Two policies at a similar price can have a different excess (deductible) on medical expenses: some have none, others charge a fixed amount per claim. You find it in each offer’s details and in its IPID.'
    },
    fr: {
        market: 'FR',
        answer: 'En bref',
        widgetEyebrow: 'Comparaison en direct',
        widgetTitle: 'Voir mon prix',
        widgetIntro: 'La destination est préremplie quand le guide porte sur un pays, et l’âge quand il porte sur 65 ou 80 ans. Ajoutez vos dates. Le prix affiché est le prix que vous payez.',
        priceTitle: 'Prix d’une assurance voyage : des devis réels',
        priceIntro: 'Tarifs affichés par notre comparateur le {date} pour {n} voyageur de {age} ans, {days} jours, résidant en {country}, voyage unique sans garantie annulation.',
        colDestination: 'Destination',
        colFrom: 'À partir de (frais médicaux d’au moins 300 000 €)',
        colMedian: 'Prix médian des offres',
        colOffers: 'Offres',
        priceNote: 'Prix indicatifs, pas une offre. Votre tarif dépend de vos dates, de l’âge, du pays de résidence et des options ; le prix affiché dans le comparateur est celui que vous payez chez HelloSafe.',
        excessTitle: 'Vérifiez la franchise avant de souscrire',
        excessText: 'Deux contrats au prix proche peuvent avoir une franchise différente sur les frais médicaux : certains n’en ont pas, d’autres retiennent un montant fixe par sinistre. Elle figure dans le détail de chaque offre et dans son IPID.'
    },
    es: {
        market: 'ES',
        answer: 'En resumen',
        widgetEyebrow: 'Comparación en directo',
        widgetTitle: 'Ver mi precio',
        widgetIntro: 'El destino viene relleno si la guía trata de un país, y la edad si trata de 65 u 80 años. Añade tus fechas. El precio que ves es el precio que pagas.',
        priceTitle: 'Cuánto cuesta un seguro de viaje: precios reales',
        priceIntro: 'Precios mostrados por nuestro comparador el {date} para {n} viajero de {age} años, {days} días, residente en {country}, viaje único sin cobertura de cancelación.',
        colDestination: 'Destino',
        colFrom: 'Desde (cobertura médica de 300.000 € o más)',
        colMedian: 'Mediana de las ofertas',
        colOffers: 'Ofertas',
        priceNote: 'Precios orientativos, no son una oferta. Tu precio depende de las fechas, la edad, el país de residencia y las opciones; el precio del comparador es el que pagas en HelloSafe.',
        excessTitle: 'Revisa la franquicia antes de contratar',
        excessText: 'Dos pólizas de precio parecido pueden tener una franquicia distinta en gastos médicos: algunas no tienen, otras descuentan un importe fijo por siniestro. Figura en el detalle de cada oferta y en su IPID.'
    },
};

export const fillPb = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
