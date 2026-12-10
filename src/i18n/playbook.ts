import type { Locale } from './routes';

/**
 * Text for the conversion blocks of the "near page 1" playbook: direct answer at the top, comparator embedded in the
 * guide, indicative price table from real quotes (src/data/price-reference.ts) and the excess/deductible reminder.
 * Placeholders: {date} {n} {age} {days} {country} {min}.
 */
export interface PlaybookText {
    /** Residence country of the price table for this language (same default as QuoteForm.astro). */
    market: 'GB' | 'DE' | 'FR' | 'ES' | 'NL' | 'PL' | 'SE' | 'DK';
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
        widgetTitle: 'See prices for your trip',
        widgetIntro: 'Enter your destination, dates and ages: offers from several insurers appear here, with the medical cover, the excess and the IPID of each policy.',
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
    de: {
        market: 'DE',
        answer: 'Kurz gesagt',
        widgetEyebrow: 'Live-Vergleich',
        widgetTitle: 'Preise für Ihre Reise ansehen',
        widgetIntro: 'Reiseziel, Daten und Alter eingeben: Hier erscheinen die Angebote mehrerer Versicherer, mit Krankenschutz, Selbstbeteiligung und dem IPID jedes Tarifs.',
        priceTitle: 'Was eine Reiseversicherung kostet: echte Angebote',
        priceIntro: 'Preise aus unserem Vergleich vom {date} für {n} Reisenden ({age} Jahre), {days} Tage, Wohnsitz {country}, Einzelreise ohne Reiserücktritt.',
        colDestination: 'Reiseziel',
        colFrom: 'Ab (Krankenschutz ab 300.000 €)',
        colMedian: 'Median aller Angebote',
        colOffers: 'Angebote',
        priceNote: 'Richtwerte, kein Angebot. Ihr Preis hängt von Reisedaten, Alter, Wohnsitz und Optionen ab; der Preis im Vergleich ist der Preis, den Sie bei HelloSafe zahlen.',
        excessTitle: 'Vor dem Abschluss die Selbstbeteiligung prüfen',
        excessText: 'Zwei Tarife zum ähnlichen Preis können eine unterschiedliche Selbstbeteiligung bei Krankheitskosten haben: Manche haben keine, andere einen festen Betrag pro Schadenfall. Sie steht in den Details jedes Angebots und im IPID.'
    },
    fr: {
        market: 'FR',
        answer: 'En bref',
        widgetEyebrow: 'Comparaison en direct',
        widgetTitle: 'Voir les tarifs pour votre voyage',
        widgetIntro: 'Indiquez destination, dates et âges : les offres de plusieurs assureurs s’affichent ici, avec les frais médicaux, la franchise et l’IPID de chaque contrat.',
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
        widgetTitle: 'Ver precios para tu viaje',
        widgetIntro: 'Indica destino, fechas y edades: aquí aparecen las ofertas de varias aseguradoras, con la cobertura médica, la franquicia y el IPID de cada póliza.',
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
    nl: {
        market: 'NL',
        answer: 'Kort antwoord',
        widgetEyebrow: 'Live vergelijking',
        widgetTitle: 'Bekijk prijzen voor je reis',
        widgetIntro: 'Vul bestemming, data en leeftijden in: hier verschijnen de aanbiedingen van meerdere verzekeraars, met de medische dekking, het eigen risico en het IPID van elke polis.',
        priceTitle: 'Wat een reisverzekering kost: echte offertes',
        priceIntro: 'Prijzen uit onze vergelijking op {date} voor {n} reiziger van {age} jaar, {days} dagen, woonachtig in {country}, enkele reis zonder annuleringsdekking.',
        colDestination: 'Bestemming',
        colFrom: 'Vanaf (medische dekking van € 300.000 of meer)',
        colMedian: 'Mediaan van alle aanbiedingen',
        colOffers: 'Aanbiedingen',
        priceNote: 'Indicatieve prijzen, geen aanbod. Je prijs hangt af van data, leeftijd, woonland en opties; de prijs in de vergelijking is de prijs die je bij HelloSafe betaalt.',
        excessTitle: 'Controleer het eigen risico voordat je afsluit',
        excessText: 'Twee polissen met een vergelijkbare prijs kunnen een ander eigen risico op medische kosten hebben: sommige hebben er geen, andere houden een vast bedrag per schade in. Je vindt het in de details van elke aanbieding en in het IPID.'
    },
    pl: {
        market: 'PL',
        answer: 'W skrócie',
        widgetEyebrow: 'Porównanie na żywo',
        widgetTitle: 'Sprawdź ceny dla swojej podróży',
        widgetIntro: 'Podaj kierunek, daty i wiek podróżnych: tutaj pojawią się oferty kilku ubezpieczycieli, z sumą kosztów leczenia, udziałem własnym i kartą IPID każdej polisy.',
        priceTitle: 'Ile kosztuje ubezpieczenie turystyczne: prawdziwe oferty',
        priceIntro: 'Ceny z naszej porównywarki z dnia {date} r. dla {n} podróżnego w wieku {age} lat, {days} dni, z miejscem zamieszkania w kraju: {country}, pojedyncza podróż bez ubezpieczenia od rezygnacji.',
        colDestination: 'Kierunek',
        colFrom: 'Od (koszty leczenia co najmniej 300 000 €)',
        colMedian: 'Mediana wszystkich ofert',
        colOffers: 'Oferty',
        priceNote: 'Ceny orientacyjne, nie stanowią oferty. Twoja cena zależy od dat, wieku, kraju zamieszkania i opcji; cena w porównywarce to cena, którą płacisz w HelloSafe.',
        excessTitle: 'Przed zakupem sprawdź udział własny',
        excessText: 'Dwie polisy w podobnej cenie mogą mieć inny udział własny w kosztach leczenia: niektóre nie mają go wcale, inne potrącają stałą kwotę od każdej szkody. Znajdziesz go w szczegółach każdej oferty i w karcie IPID.'
    },
    sv: {
        market: 'SE',
        answer: 'Kort svar',
        widgetEyebrow: 'Jämförelse i realtid',
        widgetTitle: 'Se priser för din resa',
        widgetIntro: 'Ange resmål, datum och åldrar: här visas erbjudanden från flera försäkringsbolag, med sjukvårdsbelopp, självrisk och IPID för varje försäkring.',
        priceTitle: 'Vad en reseförsäkring kostar: riktiga offerter',
        priceIntro: 'Priser från vår jämförelse den {date} för {n} resenär, {age} år, {days} dagar, bosatt i {country}, enkelresa utan avbeställningsskydd.',
        colDestination: 'Resmål',
        colFrom: 'Från (sjukvård minst 300 000 €)',
        colMedian: 'Median av alla erbjudanden',
        colOffers: 'Erbjudanden',
        priceNote: 'Riktpriser, inget erbjudande. Ditt pris beror på datum, ålder, bosättningsland och tillval; priset i jämförelsen är det pris du betalar hos HelloSafe.',
        excessTitle: 'Kontrollera självrisken innan du köper',
        excessText: 'Två försäkringar med liknande pris kan ha olika självrisk för sjukvårdskostnader: vissa har ingen, andra drar ett fast belopp per skada. Du hittar den i detaljerna för varje erbjudande och i dess IPID.'
    },
    da: {
        market: 'DK',
        answer: 'Kort svar',
        widgetEyebrow: 'Sammenligning i realtid',
        widgetTitle: 'Se priser til din rejse',
        widgetIntro: 'Angiv rejsemål, datoer og alder: her vises tilbud fra flere forsikringsselskaber, med sygedækning, selvrisiko og IPID for hver forsikring.',
        priceTitle: 'Hvad en rejseforsikring koster: rigtige tilbud',
        priceIntro: 'Priser fra vores sammenligning den {date} for {n} rejsende på {age} år, {days} dage, bosat i {country}, enkeltrejse uden afbestillingsdækning.',
        colDestination: 'Rejsemål',
        colFrom: 'Fra (sygedækning på mindst 300.000 €)',
        colMedian: 'Median af alle tilbud',
        colOffers: 'Tilbud',
        priceNote: 'Vejledende priser, ikke et tilbud. Din pris afhænger af datoer, alder, bopælsland og tilvalg; prisen i sammenligningen er den pris, du betaler hos HelloSafe.',
        excessTitle: 'Tjek selvrisikoen, før du køber',
        excessText: 'To forsikringer til næsten samme pris kan have forskellig selvrisiko på sygeudgifter: nogle har ingen, andre trækker et fast beløb pr. skade. Du finder den i detaljerne for hvert tilbud og i dets IPID.'
    }
};

export const fillPb = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
