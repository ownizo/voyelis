// Travel tools: calculators and checklists, in every language. Texts are [English, French, Spanish].
// The arithmetic is in src/lib/tool-logic.ts; the page is src/views/Tool.astro.
import { LOCALES, pagePath, type Locale } from './routes.ts';

export type T3 = [string, string, string];
const IDX: Record<Locale, 0 | 1 | 2> = { en: 0, fr: 1, es: 2 };
export const tr = (locale: Locale, text: T3) => text[IDX[locale]];

export const TOOL_KEYS = ['policy', 'cards', 'cancellation', 'annual', 'flight', 'claims', 'entry', 'age', 'checklist'] as const;
export type ToolKey = (typeof TOOL_KEYS)[number];

/** `when` = "field=value": the question only appears for that answer. */
export type Field = { when?: string } & (
    | { id: string; type: 'number'; label: T3; value: number; min?: number; max?: number; money?: boolean }
    | { id: string; type: 'select'; label: T3; options: [string, T3][] }
    | { id: string; type: 'check'; label: T3 }
);
/** `when` = "field" (ticked) or "field=value"; no `when` = always shown. */
export type Item = { text: T3; when?: string };
export type Source = { title: T3; url: T3 };

export interface ToolDef {
    kind: 'calculator' | 'checklist' | 'lookup' | 'form';
    slug: T3;
    title: T3;
    seoTitle: T3;
    description: T3;
    fields: Field[];
    messages?: Record<string, T3>;
    groups?: { title: T3; items: Item[] }[];
    /** translationKeys of the guides that explain the tool. */
    guides: string[];
    sources: Source[];
}

const same = (u: string): T3 => [u, u, u];
const YES_NO: [string, T3][] = [['yes', ['Yes', 'Oui', 'Sí']], ['no', ['No', 'Non', 'No']]];
const IPID: Source = { title: ['EU — the standard insurance information document (IPID), Regulation 2017/1469', 'UE — le document d’information normalisé (IPID), règlement 2017/1469', 'UE — el documento de información normalizado (IPID), Reglamento 2017/1469'], url: same('https://eur-lex.europa.eu/eli/reg_impl/2017/1469/oj') };
const AIR: Source = { title: ['Your Europe — Air passenger rights', 'L’Europe est à vous — Droits des passagers aériens', 'Tu Europa — Derechos de los pasajeros aéreos'], url: ['https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_en.htm', 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_fr.htm', 'https://europa.eu/youreurope/citizens/travel/passenger-rights/air/index_es.htm'] };
export const TRAVEL_ADVICE: Source = { title: ['GOV.UK — Foreign travel advice', 'France Diplomatie — Conseils aux voyageurs', 'Ministerio de Asuntos Exteriores — Recomendaciones de viaje'], url: ['https://www.gov.uk/foreign-travel-advice', 'https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/', 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Recomendaciones-de-viaje.aspx'] };

export const TOOLS: Record<ToolKey, ToolDef> = {
    policy: {
        kind: 'checklist',
        slug: ['policy-checklist', 'checklist-contrat', 'lista-revisar-poliza'],
        title: ['What to check in a policy before you buy', 'Que vérifier dans un contrat avant de souscrire ?', 'Qué revisar en una póliza antes de contratar'],
        seoTitle: ['Travel Insurance Policy Checklist', 'Checklist : vérifier un contrat d’assurance voyage', 'Lista para revisar una póliza de viaje'],
        description: ['Tick what applies to your trip and get the clauses to look for in the policy documents. You can print the list.', 'Cochez ce qui concerne votre voyage et obtenez les clauses à rechercher dans les documents du contrat. La liste s’imprime.', 'Marca lo que se aplica a tu viaje y obtén las cláusulas que debes buscar en los documentos. Puedes imprimir la lista.'],
        fields: [
            { id: 'cancel', type: 'check', label: ['I want cancellation cover', 'Je veux une garantie annulation', 'Quiero cobertura de cancelación'] },
            { id: 'history', type: 'check', label: ['A traveller has a medical condition or takes regular medication', 'Un voyageur a une maladie ou un traitement régulier', 'Un viajero tiene una enfermedad o toma medicación habitual'] },
            { id: 'senior', type: 'check', label: ['A traveller is 65 or older', 'Un voyageur a 65 ans ou plus', 'Un viajero tiene 65 años o más'] },
            { id: 'sport', type: 'check', label: ['Skiing, diving, trekking or another adventure activity', 'Ski, plongée, trekking ou autre activité à risque', 'Esquí, buceo, senderismo de montaña u otra actividad de aventura'] },
            { id: 'cruise', type: 'check', label: ['A cruise', 'Une croisière', 'Un crucero'] },
            { id: 'motor', type: 'check', label: ['Hiring a car, scooter or motorbike', 'Location de voiture, scooter ou moto', 'Alquiler de coche, escúter o moto'] },
            { id: 'long', type: 'check', label: ['More than 30 days away', 'Plus de 30 jours d’absence', 'Más de 30 días fuera'] }
        ],
        groups: [
            { title: ['Every trip', 'Pour tout voyage', 'En cualquier viaje'], items: [
                { text: ['Medical expenses limit, per person, in every country you will cross', 'Plafond des frais médicaux, par personne, dans chaque pays traversé', 'Límite de gastos médicos por persona en todos los países que cruzas'] },
                { text: ['Repatriation and evacuation: actual cost or a fixed limit?', 'Rapatriement et évacuation : frais réels ou plafond ?', 'Repatriación y evacuación: ¿coste real o un límite fijo?'] },
                { text: ['Excess (what you pay) on medical claims and on baggage', 'Franchise restant à votre charge, pour les soins et les bagages', 'Franquicia que pagas tú en gastos médicos y en equipaje'] },
                { text: ['Dates: the first and last day of cover match your trip', 'Dates : le premier et le dernier jour correspondent au voyage', 'Fechas: el primer y el último día coinciden con tu viaje'] },
                { text: ['24-hour assistance number, and whether you must call before treatment', 'Numéro d’assistance 24 h/24, et obligation éventuelle d’appeler avant les soins', 'Teléfono de asistencia 24 h y si hay que llamar antes del tratamiento'] },
                { text: ['Travel-advice exclusion: areas your government advises against', 'Exclusion des zones déconseillées par les autorités', 'Exclusión de zonas desaconsejadas por las autoridades'] }
            ] },
            { title: ['For your trip', 'Pour votre voyage', 'Para tu viaje'], items: [
                { when: 'cancel', text: ['Named reasons, any justified reason, or any reason at all?', 'Motifs listés, toutes causes justifiées ou sans motif ?', '¿Motivos tasados, cualquier causa justificada o cualquier motivo?'] },
                { when: 'cancel', text: ['Insured amount covers the full non-refundable cost for everyone', 'Le montant assuré couvre tous les frais non remboursables, pour tous', 'El importe asegurado cubre todo el coste no reembolsable de todos'] },
                { when: 'cancel', text: ['Deadline to buy after booking, and any waiting period', 'Délai de souscription après la réservation et délai de carence', 'Plazo para contratar tras la reserva y periodo de carencia'] },
                { when: 'history', text: ['How the policy defines a pre-existing condition, and since when', 'La définition de la maladie préexistante et la période examinée', 'Cómo define la póliza una enfermedad previa y desde qué fecha'] },
                { when: 'history', text: ['Written confirmation that the declared condition is covered', 'Confirmation écrite que la maladie déclarée est couverte', 'Confirmación escrita de que la enfermedad declarada está cubierta'] },
                { when: 'senior', text: ['Maximum age on the departure date, and lower limits above a certain age', 'Âge maximal au départ et plafonds réduits à partir d’un certain âge', 'Edad máxima en la fecha de salida y límites reducidos a partir de cierta edad'] },
                { when: 'sport', text: ['Your exact activity is on the covered list, with its depth or altitude limit', 'Votre activité figure dans la liste couverte, avec sa limite de profondeur ou d’altitude', 'Tu actividad figura en la lista cubierta, con su límite de profundidad o altitud'] },
                { when: 'sport', text: ['Search and rescue costs, which are separate from medical care', 'Frais de recherche et de secours, distincts des soins', 'Gastos de búsqueda y rescate, distintos de los médicos'] },
                { when: 'cruise', text: ['Treatment on board and evacuation from sea', 'Soins à bord et évacuation en mer', 'Atención a bordo y evacuación desde el mar'] },
                { when: 'cruise', text: ['Missed departure or missed port of call', 'Départ manqué ou escale manquée', 'Pérdida de la salida o de una escala'] },
                { when: 'motor', text: ['Injuries while driving: licence, helmet, engine size and alcohol conditions', 'Blessures en conduisant : permis, casque, cylindrée et alcool', 'Lesiones al conducir: permiso, casco, cilindrada y alcohol'] },
                { when: 'motor', text: ['Damage to the vehicle and to others is usually insured separately', 'Les dommages au véhicule et aux tiers s’assurent en général à part', 'Los daños al vehículo y a terceros suelen asegurarse aparte'] },
                { when: 'long', text: ['Maximum days per trip, and whether you can extend from abroad', 'Durée maximale par voyage et prolongation possible depuis l’étranger', 'Días máximos por viaje y posibilidad de prórroga desde el extranjero'] }
            ] }
        ],
        guides: ['what-it-covers', 'how-to-compare', 'medication-abroad'],
        sources: [IPID]
    },
    cards: {
        kind: 'calculator',
        slug: ['card-insurance-check', 'comparateur-cartes-bancaires', 'comparador-seguros-tarjetas'],
        title: ['Is your bank card insurance enough for this trip?', 'L’assurance de votre carte suffit-elle pour ce voyage ?', '¿Basta el seguro de tu tarjeta para este viaje?'],
        seoTitle: ['Is Your Card’s Travel Insurance Enough? Check', 'L’assurance de votre carte bancaire suffit-elle ?', '¿Basta el seguro de viaje de tu tarjeta?'],
        description: ['Copy the figures from your card’s insurance document and see where they fall short of your trip.', 'Recopiez les chiffres de la notice de votre carte et voyez où ils sont insuffisants pour votre voyage.', 'Copia las cifras del documento de tu tarjeta y comprueba dónde se quedan cortas para tu viaje.'],
        fields: [
            { id: 'paid', type: 'select', label: ['Did you pay for the trip with the card, as its terms require?', 'Avez-vous payé le voyage avec la carte, comme l’exige la notice ?', '¿Has pagado el viaje con la tarjeta, como exigen sus condiciones?'], options: [...YES_NO, ['unknown', ['I don’t know', 'Je ne sais pas', 'No lo sé']]] },
            { id: 'zone', type: 'select', label: ['Where are you going?', 'Où allez-vous ?', '¿Adónde vas?'], options: [['eu', ['Europe', 'Europe', 'Europa']], ['us', ['USA or Canada', 'États-Unis ou Canada', 'Estados Unidos o Canadá']], ['other', ['Elsewhere', 'Ailleurs', 'Otro destino']]] },
            { id: 'cardDays', type: 'number', label: ['Maximum days abroad covered by the card', 'Durée maximale couverte par la carte (jours)', 'Días máximos cubiertos por la tarjeta'], value: 90, min: 1, max: 365 },
            { id: 'tripDays', type: 'number', label: ['Length of your trip (days)', 'Durée de votre voyage (jours)', 'Duración de tu viaje (días)'], value: 14, min: 1, max: 730 },
            { id: 'medical', type: 'number', money: true, label: ['Card’s medical limit', 'Plafond médical de la carte', 'Límite médico de la tarjeta'], value: 150000 },
            { id: 'cancel', type: 'number', money: true, label: ['Card’s cancellation limit', 'Plafond annulation de la carte', 'Límite de cancelación de la tarjeta'], value: 0 },
            { id: 'cost', type: 'number', money: true, label: ['Non-refundable cost of your trip', 'Frais non remboursables de votre voyage', 'Coste no reembolsable de tu viaje'], value: 1500 },
            { id: 'history', type: 'select', label: ['Does anyone have a pre-existing medical condition?', 'Un voyageur a-t-il une maladie préexistante ?', '¿Alguien tiene una enfermedad previa?'], options: [YES_NO[1], YES_NO[0]] },
            { id: 'sport', type: 'select', label: ['Skiing, diving or other adventure activities?', 'Ski, plongée ou autres activités à risque ?', '¿Esquí, buceo u otras actividades de aventura?'], options: [YES_NO[1], YES_NO[0]] }
        ],
        messages: {
            gaps: ['Points to resolve: {count}', 'Points à régler : {count}', 'Puntos por resolver: {count}'],
            noGaps: ['No gap found in the figures you entered', 'Aucun manque dans les chiffres saisis', 'Sin carencias en las cifras introducidas'],
            notPaid: ['Many cards only insure trips paid with the card. Check the payment condition before you rely on it.', 'De nombreuses cartes n’assurent que les voyages payés avec la carte. Vérifiez la condition de paiement.', 'Muchas tarjetas solo aseguran los viajes pagados con ellas. Revisa la condición de pago.'],
            paidUnknown: ['Find the payment condition in the card document: it decides whether cover exists at all.', 'Cherchez la condition de paiement dans la notice : elle détermine si la garantie existe.', 'Busca la condición de pago en el documento: decide si existe cobertura.'],
            days: ['Your trip lasts {trip} days; the card stops after {card}.', 'Votre voyage dure {trip} jours ; la carte s’arrête après {card}.', 'Tu viaje dura {trip} días; la tarjeta termina a los {card}.'],
            medicalUs: ['A medical limit of {medical} is low for the USA or Canada. Look for limits in the millions.', 'Un plafond médical de {medical} est faible pour les États-Unis ou le Canada. Visez des plafonds en millions.', 'Un límite médico de {medical} es bajo para Estados Unidos o Canadá. Busca límites de millones.'],
            medicalLow: ['The medical limit of {medical} is below €300,000, the level we use as a reference in our price comparisons.', 'Le plafond médical de {medical} est inférieur à 300 000 €, le niveau de référence de nos comparaisons de prix.', 'El límite médico de {medical} está por debajo de 300.000 €, el nivel de referencia de nuestras comparaciones de precios.'],
            cancel: ['If you cancel, {short} of the trip is not covered by the card.', 'En cas d’annulation, {short} ne sont pas couverts par la carte.', 'Si cancelas, {short} del viaje no quedan cubiertos por la tarjeta.'],
            history: ['Check how the card treats pre-existing conditions: many documents exclude them.', 'Vérifiez le traitement des maladies préexistantes : beaucoup de notices les excluent.', 'Comprueba cómo trata la tarjeta las enfermedades previas: muchos documentos las excluyen.'],
            sport: ['Check that your activity is listed, including rescue costs.', 'Vérifiez que votre activité est prévue, secours compris.', 'Comprueba que tu actividad está incluida, también el rescate.'],
            note: ['This compares figures only. Your bank’s insurance document decides what is covered.', 'Cet outil compare seulement des chiffres. La notice de votre banque détermine les garanties.', 'Esta herramienta solo compara cifras. El documento de tu banco determina la cobertura.']
        },
        guides: ['credit-card', 'medical-cover'],
        sources: [IPID]
    },
    cancellation: {
        kind: 'calculator',
        slug: ['cancellation-amount-calculator', 'calculateur-annulation-voyage', 'calculadora-cancelacion-viaje'],
        title: ['How much cancellation cover do you need?', 'Quel montant assurer en annulation ?', '¿Cuánta cobertura de cancelación necesitas?'],
        seoTitle: ['Trip Cancellation Cover Calculator', 'Calculateur : montant à assurer en annulation', 'Calculadora del importe para cancelación'],
        description: ['Add up what you would lose if you cancelled, and compare it with a policy’s limit per person.', 'Additionnez ce que vous perdriez en annulant et comparez avec le plafond par personne d’un contrat.', 'Suma lo que perderías al cancelar y compáralo con el límite por persona de una póliza.'],
        fields: [
            { id: 'people', type: 'number', label: ['Travellers', 'Voyageurs', 'Viajeros'], value: 2, min: 1, max: 50 },
            { id: 'transport', type: 'number', money: true, label: ['Flights and transport, total', 'Vols et transports, total', 'Vuelos y transporte, total'], value: 800 },
            { id: 'hotel', type: 'number', money: true, label: ['Accommodation, total', 'Hébergement, total', 'Alojamiento, total'], value: 700 },
            { id: 'other', type: 'number', money: true, label: ['Tours, tickets and other bookings', 'Excursions, billets et autres réservations', 'Excursiones, entradas y otras reservas'], value: 200 },
            { id: 'refund', type: 'number', money: true, label: ['Refunds the providers owe you', 'Remboursements dus par les prestataires', 'Reembolsos que te deben los proveedores'], value: 400 },
            { id: 'cap', type: 'number', money: true, label: ['Policy’s cancellation limit per person (0 if unknown)', 'Plafond annulation par personne (0 si inconnu)', 'Límite de cancelación por persona (0 si no lo sabes)'], value: 0 }
        ],
        messages: {
            insure: ['Amount to insure: {net}', 'Montant à assurer : {net}', 'Importe a asegurar: {net}'],
            perPerson: ['Per traveller: {each}', 'Par voyageur : {each}', 'Por viajero: {each}'],
            refundHigh: ['The refunds you entered are higher than the total. Check the figures.', 'Les remboursements saisis dépassent le total. Vérifiez les montants.', 'Los reembolsos superan el total. Revisa los importes.'],
            gap: ['With that limit, {gap} would stay uninsured.', 'Avec ce plafond, {gap} resteraient non assurés.', 'Con ese límite, {gap} quedarían sin asegurar.'],
            enough: ['That limit covers the amount you entered, before any excess.', 'Ce plafond couvre le montant saisi, avant franchise.', 'Ese límite cubre el importe introducido, antes de la franquicia.'],
            note: ['Insure payments still due as well as those already made, if you cannot get out of them. A refund still depends on a covered reason.', 'Incluez les paiements à venir que vous ne pouvez pas éviter. Le remboursement dépend toujours d’un motif couvert.', 'Incluye también los pagos pendientes que no puedas evitar. El reembolso siempre depende de un motivo cubierto.']
        },
        guides: ['cancellation', 'cancellation-reasons'],
        sources: [IPID, { title: ['Your Europe — Package travel rights', 'L’Europe est à vous — Voyages à forfait', 'Tu Europa — Viajes combinados'], url: ['https://europa.eu/youreurope/citizens/travel/holidays/package-travel/index_en.htm', 'https://europa.eu/youreurope/citizens/travel/holidays/package-travel/index_fr.htm', 'https://europa.eu/youreurope/citizens/travel/holidays/package-travel/index_es.htm'] }]
    },
    annual: {
        kind: 'calculator',
        slug: ['annual-or-single-trip-calculator', 'calculateur-annuel-ou-ponctuel', 'calculadora-anual-o-un-viaje'],
        title: ['Annual or single-trip insurance: which costs less?', 'Assurance annuelle ou ponctuelle : laquelle coûte moins ?', '¿Seguro anual o por viaje: cuál cuesta menos?'],
        seoTitle: ['Annual vs Single-Trip Insurance Calculator', 'Calculateur : assurance annuelle ou ponctuelle', 'Calculadora: seguro anual o por viaje'],
        description: ['Enter two real quotes and your number of trips to find the break-even point.', 'Saisissez deux devis réels et votre nombre de voyages pour trouver le seuil de rentabilité.', 'Introduce dos presupuestos reales y tu número de viajes para encontrar el punto de equilibrio.'],
        fields: [
            { id: 'trips', type: 'number', label: ['Trips in the next 12 months', 'Voyages dans les 12 prochains mois', 'Viajes en los próximos 12 meses'], value: 3, min: 1, max: 50 },
            { id: 'single', type: 'number', money: true, label: ['Average quote for one trip', 'Devis moyen pour un voyage', 'Presupuesto medio para un viaje'], value: 45 },
            { id: 'yearly', type: 'number', money: true, label: ['Quote for an annual policy', 'Devis d’un contrat annuel', 'Presupuesto de una póliza anual'], value: 120 },
            { id: 'longest', type: 'number', label: ['Your longest trip (days)', 'Votre voyage le plus long (jours)', 'Tu viaje más largo (días)'], value: 21, min: 1, max: 365 },
            { id: 'limit', type: 'number', label: ['Annual policy’s maximum days per trip', 'Durée maximale par voyage du contrat annuel (jours)', 'Días máximos por viaje de la póliza anual'], value: 31, min: 1, max: 365 }
        ],
        messages: {
            annualWins: ['The annual policy costs {diff} less', 'Le contrat annuel coûte {diff} de moins', 'La póliza anual cuesta {diff} menos'],
            singleWins: ['Single-trip policies cost {diff} less', 'Les contrats ponctuels coûtent {diff} de moins', 'Las pólizas por viaje cuestan {diff} menos'],
            equal: ['Both options cost the same', 'Les deux options coûtent autant', 'Las dos opciones cuestan lo mismo'],
            totals: ['Single trips: {total}. Annual: {year}.', 'Contrats ponctuels : {total}. Annuel : {year}.', 'Por viaje: {total}. Anual: {year}.'],
            breakEven: ['The annual policy becomes cheaper from trip number {count}.', 'Le contrat annuel devient moins cher à partir du voyage n° {count}.', 'La póliza anual sale más barata a partir del viaje número {count}.'],
            tooLong: ['Your longest trip ({longest} days) exceeds the annual policy’s limit ({limit} days). That trip needs separate cover.', 'Votre voyage le plus long ({longest} jours) dépasse la limite du contrat annuel ({limit} jours). Il faut l’assurer à part.', 'Tu viaje más largo ({longest} días) supera el límite de la póliza anual ({limit} días). Necesita un seguro aparte.'],
            same: ['Compare like with like: the same medical limit, countries, excess and cancellation cover.', 'Comparez à garanties égales : plafond médical, pays, franchise et annulation.', 'Compara en igualdad de condiciones: límite médico, países, franquicia y cancelación.']
        },
        guides: ['annual', 'cost'],
        sources: [IPID]
    },
    flight: {
        kind: 'calculator',
        slug: ['flight-compensation-calculator', 'calculateur-indemnisation-vol', 'calculadora-compensacion-vuelo'],
        title: ['Flight delayed or cancelled: what does the airline owe you?', 'Vol retardé ou annulé : que vous doit la compagnie ?', 'Vuelo retrasado o cancelado: ¿qué te debe la aerolínea?'],
        seoTitle: ['EU Flight Compensation Calculator (EC 261)', 'Calculateur d’indemnisation de vol (CE 261)', 'Calculadora de compensación de vuelos (CE 261)'],
        description: ['Answer a few questions to see the fixed compensation set by EU Regulation 261/2004 and your other rights.', 'Répondez à quelques questions pour connaître l’indemnité fixée par le règlement CE 261/2004 et vos autres droits.', 'Responde a unas preguntas para ver la compensación fijada por el Reglamento CE 261/2004 y tus otros derechos.'],
        fields: [
            { id: 'scope', type: 'select', label: ['Did the flight leave an EU airport, or arrive in the EU on an EU airline? (Iceland, Norway and Switzerland count too)', 'Le vol partait-il d’un aéroport de l’UE, ou y arrivait-il avec une compagnie de l’UE ? (Islande, Norvège et Suisse incluses)', '¿El vuelo salía de un aeropuerto de la UE o llegaba a la UE con una aerolínea de la UE? (también Islandia, Noruega y Suiza)'], options: YES_NO },
            { id: 'problem', type: 'select', label: ['What happened?', 'Que s’est-il passé ?', '¿Qué ocurrió?'], options: [['delay', ['Late arrival', 'Arrivée en retard', 'Llegada con retraso']], ['cancel', ['Flight cancelled', 'Vol annulé', 'Vuelo cancelado']], ['denied', ['Boarding refused against my will', 'Embarquement refusé contre ma volonté', 'Embarque denegado contra mi voluntad']]] },
            { id: 'band', type: 'select', label: ['Distance', 'Distance', 'Distancia'], options: [['short', ['Up to 1,500 km', 'Jusqu’à 1 500 km', 'Hasta 1.500 km']], ['mid', ['Within the EU over 1,500 km, or other flights of 1,500 to 3,500 km', 'Dans l’UE au-delà de 1 500 km, ou autre vol de 1 500 à 3 500 km', 'Dentro de la UE de más de 1.500 km, u otros de 1.500 a 3.500 km']], ['long', ['Over 3,500 km', 'Plus de 3 500 km', 'Más de 3.500 km']]] },
            { id: 'hours', when: 'problem=delay', type: 'number', label: ['Delay at arrival, in hours', 'Retard à l’arrivée, en heures', 'Retraso en la llegada, en horas'], value: 4, min: 0, max: 72 },
            { id: 'notice', when: 'problem=cancel', type: 'select', label: ['When were you told?', 'Quand avez-vous été prévenu ?', '¿Cuándo te avisaron?'], options: [['0', ['Less than 7 days before', 'Moins de 7 jours avant', 'Menos de 7 días antes']], ['7', ['7 to 13 days before', '7 à 13 jours avant', 'De 7 a 13 días antes']], ['14', ['14 days before or more', '14 jours avant ou plus', '14 días antes o más']]] },
            { id: 'reroute', when: 'problem=cancel', type: 'select', label: ['Did the airline offer another flight at nearly the same times?', 'La compagnie a-t-elle proposé un autre vol à des horaires proches ?', '¿Te ofreció la aerolínea otro vuelo con horarios muy parecidos?'], options: [YES_NO[1], YES_NO[0]] },
            { id: 'cause', type: 'select', label: ['Cause given by the airline', 'Cause indiquée par la compagnie', 'Causa indicada por la aerolínea'], options: [['airline', ['Technical, crew, airline’s own strike, or unknown', 'Technique, équipage, grève interne ou inconnue', 'Técnica, tripulación, huelga propia o desconocida']], ['extraordinary', ['Severe weather, air traffic control, security', 'Météo extrême, contrôle aérien, sécurité', 'Meteorología extrema, control aéreo, seguridad']]] }
        ],
        messages: {
            amount: ['Compensation: {amount} per passenger', 'Indemnité : {amount} par passager', 'Compensación: {amount} por pasajero'],
            half: ['Between 3 and 4 hours late on a flight over 3,500 km, the airline may halve the €600.', 'Entre 3 et 4 heures de retard sur un vol de plus de 3 500 km, la compagnie peut réduire de moitié les 600 €.', 'Con 3 a 4 horas de retraso en vuelos de más de 3.500 km, la aerolínea puede reducir a la mitad los 600 €.'],
            under3: ['Less than 3 hours late: no fixed compensation', 'Moins de 3 heures de retard : pas d’indemnité fixe', 'Menos de 3 horas de retraso: sin compensación fija'],
            extraordinary: ['Probably no compensation, but other rights remain', 'Probablement pas d’indemnité, mais d’autres droits demeurent', 'Probablemente sin compensación, pero conservas otros derechos'],
            care: ['Care: meals and, if you must stay overnight, a hotel and transfers, depending on distance and waiting time.', 'Assistance : repas et, si une nuit sur place est nécessaire, hôtel et transferts, selon la distance et l’attente.', 'Asistencia: comidas y, si debes pasar la noche, hotel y traslados, según la distancia y la espera.'],
            refund5: ['At 5 hours or more at departure you may give up the flight and get the ticket refunded.', 'À partir de 5 heures de retard au départ, vous pouvez renoncer au vol et être remboursé.', 'Con 5 horas o más de retraso en la salida puedes renunciar al vuelo y recuperar el importe.'],
            choice: ['You may choose a refund or another flight to your destination.', 'Vous pouvez choisir le remboursement ou un autre vol vers votre destination.', 'Puedes elegir el reembolso u otro vuelo a tu destino.'],
            reduced: ['The airline may halve the amount if its replacement flight arrived only slightly later.', 'La compagnie peut réduire de moitié si le vol de remplacement est arrivé avec peu de retard.', 'La aerolínea puede reducir la mitad si el vuelo alternativo llegó con poco retraso.'],
            notice14: ['Told 14 days ahead or more: no compensation', 'Prévenu 14 jours avant ou plus : pas d’indemnité', 'Aviso con 14 días o más: sin compensación'],
            reroute7: ['No compensation if the new flight left no more than 2 hours earlier and arrived less than 4 hours later', 'Pas d’indemnité si le nouveau vol partait au plus 2 heures plus tôt et arrivait moins de 4 heures plus tard', 'Sin compensación si el nuevo vuelo salía como mucho 2 horas antes y llegaba menos de 4 horas después'],
            reroute0: ['No compensation if the new flight left no more than 1 hour earlier and arrived less than 2 hours later', 'Pas d’indemnité si le nouveau vol partait au plus 1 heure plus tôt et arrivait moins de 2 heures plus tard', 'Sin compensación si el nuevo vuelo salía como mucho 1 hora antes y llegaba menos de 2 horas después'],
            deniedNote: ['The amount can be halved if another flight got you there with little delay.', 'Le montant peut être réduit de moitié si un autre vol vous a amené avec peu de retard.', 'El importe puede reducirse a la mitad si otro vuelo te llevó con poco retraso.'],
            insurance: ['This is where travel insurance may help: check the delay benefit and the hours it requires.', 'L’assurance voyage peut alors aider : vérifiez la garantie retard et le nombre d’heures exigé.', 'Aquí puede ayudar el seguro de viaje: revisa la garantía de retraso y las horas que exige.'],
            claim: ['Claim from the operating airline in writing. It must prove any extraordinary circumstances.', 'Adressez une demande écrite à la compagnie qui a opéré le vol. C’est à elle de prouver les circonstances extraordinaires.', 'Reclama por escrito a la aerolínea que operó el vuelo. Ella debe demostrar las circunstancias extraordinarias.'],
            outOfScope: ['EU Regulation 261/2004 does not cover this flight', 'Le règlement CE 261/2004 ne couvre pas ce vol', 'El Reglamento CE 261/2004 no cubre este vuelo'],
            outOfScopeNote: ['Flights from the UK, or to the UK on a UK or EU airline, have a similar UK scheme in pounds. Elsewhere, check local rules and your policy’s delay benefit.', 'Les vols au départ du Royaume-Uni relèvent d’un régime britannique similaire. Ailleurs, vérifiez les règles locales et la garantie retard de votre contrat.', 'Los vuelos desde el Reino Unido tienen un régimen británico similar. En otros casos, consulta las normas locales y la garantía de retraso de tu póliza.']
        },
        guides: ['flight-delay-cancellation', 'missed-flight'],
        sources: [{ title: ['EUR-Lex — Regulation (EC) No 261/2004', 'EUR-Lex — Règlement (CE) nº 261/2004', 'EUR-Lex — Reglamento (CE) n.º 261/2004'], url: same('https://eur-lex.europa.eu/eli/reg/2004/261/oj') }, AIR]
    },
    claims: {
        kind: 'checklist',
        slug: ['claim-checklist', 'checklist-sinistre', 'lista-reclamacion-seguro'],
        title: ['What to do and what to keep for your claim', 'Que faire et que garder pour votre dossier ?', 'Qué hacer y qué guardar para reclamar'],
        seoTitle: ['Travel Insurance Claim Checklist', 'Checklist : déclarer un sinistre voyage', 'Lista para reclamar al seguro de viaje'],
        description: ['Choose what happened and get the first steps and the documents insurers usually ask for.', 'Choisissez ce qui s’est passé : les premiers gestes et les pièces que les assureurs demandent en général.', 'Elige qué ha pasado y obtén los primeros pasos y los documentos que suelen pedir las aseguradoras.'],
        fields: [{ id: 'event', type: 'select', label: ['What happened?', 'Que s’est-il passé ?', '¿Qué ha ocurrido?'], options: [
            ['medical', ['Illness, accident or hospital', 'Maladie, accident ou hôpital', 'Enfermedad, accidente u hospital']],
            ['cancel', ['I have to cancel the trip', 'Je dois annuler le voyage', 'Tengo que cancelar el viaje']],
            ['delay', ['Flight delayed, cancelled or missed', 'Vol retardé, annulé ou manqué', 'Vuelo retrasado, cancelado o perdido']],
            ['luggage', ['Luggage lost, late or damaged', 'Bagages perdus, en retard ou abîmés', 'Equipaje perdido, retrasado o dañado']],
            ['theft', ['Theft', 'Vol d’objets', 'Robo']],
            ['car', ['Accident in a rental car', 'Accident avec une voiture de location', 'Accidente con coche de alquiler']]
        ] }],
        groups: [
            { title: ['Do this first', 'Les premiers gestes', 'Lo primero'], items: [
                { when: 'event=medical', text: ['Call the local emergency number if life is at risk (112 in the EU)', 'Appelez les secours locaux en cas de danger vital (112 dans l’UE)', 'Llama a emergencias si hay riesgo vital (112 en la UE)'] },
                { when: 'event=medical', text: ['Call the insurer’s assistance line before non-urgent treatment or transport', 'Appelez l’assistance avant tout soin ou transport non urgent', 'Llama a la asistencia antes de un tratamiento o traslado no urgente'] },
                { when: 'event=medical', text: ['Ask whether the insurer can pay the hospital directly', 'Demandez si l’assureur peut payer l’hôpital directement', 'Pregunta si la aseguradora puede pagar directamente al hospital'] },
                { when: 'event=cancel', text: ['Cancel with each provider at once: waiting can raise the fees, and the insurer may refuse the difference', 'Annulez tout de suite auprès de chaque prestataire : attendre peut augmenter les frais, et l’assureur peut refuser la différence', 'Cancela de inmediato con cada proveedor: esperar puede subir los gastos y la aseguradora puede rechazar la diferencia'] },
                { when: 'event=cancel', text: ['Ask airlines to refund the taxes on tickets you will not use', 'Demandez à la compagnie le remboursement des taxes des billets non utilisés', 'Pide a la aerolínea la devolución de las tasas de los billetes no usados'] },
                { when: 'event=delay', text: ['Ask the airline for meals, a hotel or another flight', 'Demandez à la compagnie repas, hôtel ou autre vol', 'Pide a la aerolínea comidas, hotel u otro vuelo'] },
                { when: 'event=delay', text: ['Get the cause and the length of the delay in writing', 'Obtenez par écrit la cause et la durée du retard', 'Consigue por escrito la causa y la duración del retraso'] },
                { when: 'event=luggage', text: ['Report it at the airline desk before you leave the airport and get the report number (PIR)', 'Déclarez-le au comptoir avant de quitter l’aéroport et obtenez le numéro de dossier (PIR)', 'Comunícalo en el mostrador antes de salir del aeropuerto y pide el número de parte (PIR)'] },
                { when: 'event=luggage', text: ['Write to the airline within 7 days for damage, or within 21 days of receiving a late bag', 'Écrivez à la compagnie sous 7 jours en cas de dommage, ou sous 21 jours après la remise d’un bagage en retard', 'Escribe a la aerolínea en 7 días si hay daños, o en 21 días desde que recibes la maleta retrasada'] },
                { when: 'event=theft', text: ['Report it to the police: many policies set a short deadline, often 24 to 48 hours', 'Portez plainte : beaucoup de contrats fixent un délai court, souvent 24 à 48 heures', 'Denuncia ante la policía: muchas pólizas fijan un plazo corto, a menudo de 24 a 48 horas'] },
                { when: 'event=theft', text: ['Block cards and phones; contact your consulate if the passport is gone', 'Bloquez cartes et téléphones ; contactez votre consulat si le passeport a disparu', 'Bloquea tarjetas y móviles; contacta con el consulado si falta el pasaporte'] },
                { when: 'event=car', text: ['Make the area safe, call for help and call the police if anyone is hurt', 'Sécurisez les lieux, appelez les secours et la police en cas de blessé', 'Asegura la zona, pide ayuda y llama a la policía si hay heridos'] },
                { when: 'event=car', text: ['Tell the rental company straight away and do not sign an admission of fault you do not understand', 'Prévenez aussitôt le loueur et ne signez aucune reconnaissance de responsabilité que vous ne comprenez pas', 'Avisa enseguida a la empresa de alquiler y no firmes un reconocimiento de culpa que no entiendas'] },
                { text: ['Notify your insurer within the deadline in your policy', 'Déclarez le sinistre à l’assureur dans le délai prévu au contrat', 'Comunica el siniestro a la aseguradora en el plazo de la póliza'] }
            ] },
            { title: ['Keep these documents', 'Les documents à garder', 'Documentos que debes guardar'], items: [
                { when: 'event=medical', text: ['Medical report with diagnosis and date the symptoms began', 'Rapport médical avec diagnostic et date des premiers symptômes', 'Informe médico con diagnóstico y fecha de los primeros síntomas'] },
                { when: 'event=medical', text: ['Itemised invoices, prescriptions and proof of payment', 'Factures détaillées, ordonnances et preuves de paiement', 'Facturas detalladas, recetas y justificantes de pago'] },
                { when: 'event=cancel', text: ['Proof of the reason: medical certificate, death certificate, employer’s letter, summons', 'Preuve du motif : certificat médical ou de décès, lettre de l’employeur, convocation', 'Prueba del motivo: certificado médico o de defunción, carta de la empresa, citación'] },
                { when: 'event=cancel', text: ['Booking invoices, cancellation terms and each provider’s confirmation', 'Factures, conditions d’annulation et confirmation de chaque prestataire', 'Facturas, condiciones de cancelación y confirmación de cada proveedor'] },
                { when: 'event=delay', text: ['Boarding pass, booking and the airline’s written confirmation', 'Carte d’embarquement, réservation et confirmation écrite de la compagnie', 'Tarjeta de embarque, reserva y confirmación escrita de la aerolínea'] },
                { when: 'event=delay', text: ['Receipts for meals, hotel, transport and lost bookings', 'Reçus des repas, de l’hôtel, des transports et des réservations perdues', 'Recibos de comidas, hotel, transporte y reservas perdidas'] },
                { when: 'event=luggage', text: ['PIR, baggage tag, boarding pass and all letters to the airline', 'PIR, étiquette bagage, carte d’embarquement et courriers à la compagnie', 'PIR, etiqueta del equipaje, tarjeta de embarque y escritos a la aerolínea'] },
                { when: 'event=luggage', text: ['Receipts for essentials bought, and proof of what was in the bag', 'Reçus des achats de première nécessité et preuve du contenu', 'Recibos de compras de primera necesidad y prueba del contenido'] },
                { when: 'event=theft', text: ['Police report listing each stolen item', 'Dépôt de plainte avec la liste des objets volés', 'Denuncia con la lista de objetos robados'] },
                { when: 'event=theft', text: ['Purchase receipts, serial numbers or photos', 'Factures d’achat, numéros de série ou photos', 'Facturas de compra, números de serie o fotos'] },
                { when: 'event=car', text: ['Rental contract, accident report and police report', 'Contrat de location, constat et rapport de police', 'Contrato de alquiler, parte de accidente e informe policial'] },
                { when: 'event=car', text: ['Photos of the vehicles, the place and the plates', 'Photos des véhicules, du lieu et des plaques', 'Fotos de los vehículos, del lugar y de las matrículas'] },
                { text: ['A note of every call: date, name and case number', 'Une trace de chaque appel : date, nom et numéro de dossier', 'Un registro de cada llamada: fecha, nombre y número de expediente'] }
            ] }
        ],
        guides: ['accident-hospital', 'claims-process', 'luggage'],
        sources: [AIR]
    },
    entry: {
        kind: 'lookup',
        slug: ['mandatory-insurance-by-country', 'assurance-voyage-obligatoire-par-pays', 'seguro-obligatorio-por-pais'],
        title: ['Is travel insurance compulsory for your destination?', 'L’assurance est-elle obligatoire pour votre destination ?', '¿Es obligatorio el seguro en tu destino?'],
        seoTitle: ['Is Travel Insurance Mandatory? Check by Country', 'Assurance voyage obligatoire : vérifier par pays', 'Seguro de viaje obligatorio: consulta por país'],
        description: ['Check the insurance rules we have verified, with the official source for each one.', 'Consultez les règles d’assurance que nous avons vérifiées, avec la source officielle de chacune.', 'Consulta las normas de seguro que hemos verificado, con la fuente oficial de cada una.'],
        fields: [
            { id: 'visa', type: 'select', label: ['Are you applying for a short-stay Schengen visa?', 'Demandez-vous un visa Schengen de court séjour ?', '¿Solicitas un visado Schengen de corta duración?'], options: [YES_NO[1], YES_NO[0]] }
        ],
        guides: ['mandatory', 'schengen'],
        sources: [TRAVEL_ADVICE]
    },
    age: {
        kind: 'form',
        slug: ['travel-insurance-by-age', 'assurance-voyage-par-age', 'seguro-de-viaje-por-edad'],
        title: ['Which travel insurance accepts your age?', 'Quelles assurances voyage acceptent votre âge ?', '¿Qué seguros de viaje aceptan tu edad?'],
        seoTitle: ['Travel Insurance by Age: See Who Accepts You', 'Assurance voyage par âge : voir les offres', 'Seguro de viaje por edad: ver ofertas'],
        description: ['Enter your age, home country and destination to see the offers actually available to you.', 'Indiquez votre âge, votre pays de résidence et votre destination pour voir les offres réellement disponibles.', 'Indica tu edad, país de residencia y destino para ver las ofertas realmente disponibles.'],
        fields: [],
        guides: ['annual-over-65', 'over-80'],
        sources: []
    },
    checklist: {
        kind: 'checklist',
        slug: ['before-you-travel-checklist', 'checklist-voyage', 'lista-preparativos-viaje'],
        title: ['Before you leave: your travel checklist', 'Avant de partir : votre checklist de voyage', 'Antes de salir: tu lista de viaje'],
        seoTitle: ['Before You Travel Checklist (Printable)', 'Checklist voyage à imprimer avant le départ', 'Lista de preparativos de viaje para imprimir'],
        description: ['Documents, health and insurance steps for your trip, in a list you can tick and print.', 'Documents, santé et assurance : une liste à cocher et à imprimer pour votre voyage.', 'Documentos, salud y seguro: una lista para marcar e imprimir antes de tu viaje.'],
        fields: [
            { id: 'zone', type: 'select', label: ['Where are you going?', 'Où allez-vous ?', '¿Adónde vas?'], options: [['europe', ['EU, Iceland, Norway or Switzerland', 'UE, Islande, Norvège ou Suisse', 'UE, Islandia, Noruega o Suiza']], ['other', ['Another country', 'Un autre pays', 'Otro país']]] },
            { id: 'children', type: 'check', label: ['Travelling with children', 'Avec des enfants', 'Con niños'] },
            { id: 'medicine', type: 'check', label: ['Taking regular medication', 'Avec un traitement régulier', 'Con medicación habitual'] },
            { id: 'car', type: 'check', label: ['Driving abroad', 'Conduite à l’étranger', 'Conducir en el extranjero'] },
            { id: 'sport', type: 'check', label: ['Skiing, diving or trekking', 'Ski, plongée ou trekking', 'Esquí, buceo o trekking'] },
            { id: 'cruise', type: 'check', label: ['Cruise', 'Croisière', 'Crucero'] }
        ],
        groups: [
            { title: ['Documents', 'Documents', 'Documentos'], items: [
                { text: ['Passport or ID valid for the whole trip; many countries ask for six months more', 'Passeport ou carte d’identité valable pendant tout le séjour ; de nombreux pays exigent six mois de plus', 'Pasaporte o DNI válido durante todo el viaje; muchos países exigen seis meses más'] },
                { when: 'zone=other', text: ['Visa or electronic authorisation, checked on the official site', 'Visa ou autorisation électronique, vérifiés sur le site officiel', 'Visado o autorización electrónica, comprobados en la web oficial'] },
                { text: ['Copies of documents stored online and on paper, apart from the originals', 'Copies en ligne et sur papier, séparées des originaux', 'Copias en línea y en papel, separadas de los originales'] },
                { when: 'children', text: ['Each child’s own document, and parental authorisation if one parent is absent', 'Le document de chaque enfant et l’autorisation de sortie si besoin', 'Documento de cada niño y autorización si falta uno de los progenitores'] },
                { when: 'car', text: ['Licence, international permit if required, and the car’s insurance conditions', 'Permis, permis international si nécessaire et conditions d’assurance du véhicule', 'Permiso de conducir, permiso internacional si se exige y condiciones del seguro del coche'] }
            ] },
            { title: ['Health', 'Santé', 'Salud'], items: [
                { when: 'zone=europe', text: ['European health card (EHIC, or GHIC for UK residents), in date', 'Carte européenne d’assurance maladie (CEAM) en cours de validité', 'Tarjeta Sanitaria Europea (TSE) en vigor'] },
                { when: 'zone=other', text: ['Vaccines and health advice, ideally six to eight weeks ahead', 'Vaccins et conseils de santé, idéalement six à huit semaines avant', 'Vacunas y consejos sanitarios, mejor entre seis y ocho semanas antes'] },
                { when: 'medicine', text: ['Medication in its original box, with the prescription, in hand luggage', 'Médicaments dans leur boîte, avec l’ordonnance, en cabine', 'Medicación en su envase original, con la receta, en el equipaje de mano'] },
                { when: 'medicine', text: ['Check that your medicine is allowed in every country you cross', 'Vérifiez que votre médicament est autorisé dans chaque pays traversé', 'Comprueba que tu medicamento está permitido en cada país que cruzas'] }
            ] },
            { title: ['Insurance', 'Assurance', 'Seguro'], items: [
                { text: ['Policy number and 24-hour assistance number saved offline', 'Numéro de contrat et d’assistance 24 h/24 enregistrés hors ligne', 'Número de póliza y de asistencia 24 h guardados sin conexión'] },
                { text: ['Someone at home knows your itinerary and insurer', 'Un proche connaît votre itinéraire et votre assureur', 'Alguien en casa conoce tu itinerario y tu aseguradora'] },
                { when: 'sport', text: ['Your activity and rescue costs are covered', 'Votre activité et les frais de secours sont couverts', 'Tu actividad y los gastos de rescate están cubiertos'] },
                { when: 'cruise', text: ['Medical evacuation at sea is covered, and you arrive in port the day before', 'L’évacuation en mer est couverte et vous arrivez au port la veille', 'La evacuación en el mar está cubierta y llegas al puerto el día anterior'] },
                { when: 'car', text: ['You know the excess on the rental car', 'Vous connaissez la franchise de la voiture louée', 'Conoces la franquicia del coche alquilado'] }
            ] }
        ],
        guides: ['what-it-covers', 'when-to-buy'],
        sources: [TRAVEL_ADVICE]
    }
};

/** Insurance rules checked in December 2026 (details and exemptions in the guide with translationKey "mandatory"). */
export const ENTRY_CHECKED = '2026-12-19';
export const ENTRY_RULES: Record<string, { text: T3; url: string }> = {
    GE: { text: ['Tourists need health and accident insurance of at least 30,000 GEL for the whole stay, in English or Georgian, since 1 January 2026.', 'Depuis le 1er janvier 2026, les touristes doivent avoir une assurance santé et accident d’au moins 30 000 GEL pour tout le séjour, en anglais ou en géorgien.', 'Desde el 1 de enero de 2026, los turistas necesitan un seguro de salud y accidentes de al menos 30.000 GEL para toda la estancia, en inglés o georgiano.'], url: 'https://ge.usembassy.gov/georgia-to-require-insurance-for-all-tourists-starting-1-1-2026/' },
    KE: { text: ['Most foreign visitors, children included, must buy the official inbound health insurance since 5 October 2026. Exemptions apply. A private policy does not replace it.', 'Depuis le 5 octobre 2026, la plupart des visiteurs étrangers, enfants compris, doivent souscrire l’assurance santé officielle. Il existe des exemptions. Un contrat privé ne la remplace pas.', 'Desde el 5 de octubre de 2026, la mayoría de los visitantes extranjeros, niños incluidos, deben contratar el seguro sanitario oficial. Hay exenciones. Una póliza privada no lo sustituye.'], url: 'https://insurance.ecitizen.go.ke/dashboard/travel/' },
    TZ: { text: ['Official inbound insurance is required on the mainland (since 1 October 2026) and in Zanzibar (since 1 October 2024). Some regional travellers are exempt. A private policy does not replace it.', 'Une assurance officielle est exigée sur le continent (depuis le 1er octobre 2026) et à Zanzibar (depuis le 1er octobre 2024). Certains voyageurs de la région sont exemptés. Un contrat privé ne la remplace pas.', 'Se exige un seguro oficial en el continente (desde el 1 de octubre de 2026) y en Zanzíbar (desde el 1 de octubre de 2024). Algunos viajeros de la región están exentos. Una póliza privada no lo sustituye.'], url: 'https://zic.co.tz/inbound-insurance' },
    CU: { text: ['You may be asked for proof of medical insurance on arrival. Check that your policy really covers Cuba.', 'Une preuve d’assurance médicale peut être demandée à l’arrivée. Vérifiez que votre contrat couvre bien Cuba.', 'Pueden pedirte un justificante de seguro médico a la llegada. Comprueba que tu póliza cubre realmente Cuba.'], url: 'https://travel.gc.ca/destinations/cuba' },
    BY: { text: ['Travellers subject to the rule need medical insurance of at least €10,000 valid in Belarus. Read your government’s travel advice first.', 'Les voyageurs concernés doivent avoir une assurance médicale d’au moins 10 000 € valable au Bélarus. Lisez d’abord les conseils officiels de votre pays.', 'Los viajeros sujetos a la norma necesitan un seguro médico de al menos 10.000 € válido en Bielorrusia. Lee antes las recomendaciones oficiales de tu país.'], url: 'https://mfa.gov.by/en/visa/useful' },
    QA: { text: ['Stays of more than 30 days need cover from an insurer registered in Qatar.', 'Les séjours de plus de 30 jours exigent un assureur enregistré au Qatar.', 'Las estancias de más de 30 días requieren una aseguradora registrada en Catar.'], url: 'https://visitqatar.com/intl-en/plan-your-trip/healthcare/health-insurance' },
    CA: { text: ['Not required for ordinary visits. The parents’ and grandparents’ super visa requires at least CAD 100,000 of emergency cover for one year.', 'Non exigée pour une visite ordinaire. Le super visa pour parents et grands-parents exige au moins 100 000 CAD de couverture d’urgence pendant un an.', 'No se exige en visitas ordinarias. La «super visa» para padres y abuelos exige al menos 100.000 CAD de cobertura de urgencia durante un año.'], url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/parent-grandparent-super-visa/get-documents.html' },
    AE: { text: ['Some visa routes require health insurance. Check yours before you apply.', 'Certains visas exigent une assurance santé. Vérifiez le vôtre avant la demande.', 'Algunos visados exigen seguro médico. Comprueba el tuyo antes de solicitarlo.'], url: 'https://u.ae/en/information-and-services/visa-and-emirates-id' }
};
export const ENTRY_UI: Record<'destination' | 'pick' | 'schengen' | 'unlisted' | 'official' | 'checked', T3> = {
    destination: ['Destination', 'Destination', 'Destino'],
    pick: ['Choose a country', 'Choisir un pays', 'Elige un país'],
    schengen: ['Schengen visa: you need travel medical insurance of at least €30,000, valid in all Schengen states for your whole stay, including repatriation.', 'Visa Schengen : il faut une assurance médicale de voyage d’au moins 30 000 €, valable dans tous les États Schengen pendant tout le séjour, rapatriement compris.', 'Visado Schengen: necesitas un seguro médico de viaje de al menos 30.000 €, válido en todos los Estados Schengen durante toda la estancia, repatriación incluida.'],
    unlisted: ['We have no compulsory insurance rule recorded for this country. That does not prove there is none: check the official advice for your nationality and visa.', 'Nous n’avons pas recensé d’obligation d’assurance pour ce pays. Cela ne prouve pas qu’il n’y en a pas : vérifiez les conseils officiels selon votre nationalité et votre visa.', 'No tenemos registrada ninguna obligación de seguro para este país. Eso no demuestra que no exista: consulta la información oficial según tu nacionalidad y visado.'],
    official: ['Official source', 'Source officielle', 'Fuente oficial'],
    checked: ['Rules checked on {date}.', 'Règles vérifiées le {date}.', 'Normas verificadas el {date}.']
};

export const TOOLS_UI = {
    nav: ['Tools', 'Outils', 'Herramientas'],
    all: ['All tools', 'Tous les outils', 'Todas las herramientas'],
    title: ['Travel insurance tools: calculators and checklists', 'Outils d’assurance voyage : calculateurs et checklists', 'Herramientas de seguro de viaje: calculadoras y listas'],
    seoTitle: ['Travel Insurance Calculators & Checklists | Voyelis', 'Calculateurs et checklists d’assurance voyage | Voyelis', 'Calculadoras y listas de seguro de viaje | Voyelis'],
    description: ['Ten free tools to choose cover, check your bank card, work out flight compensation and prepare a claim. Nothing you enter is stored.', 'Dix outils gratuits pour choisir vos garanties, vérifier votre carte, calculer une indemnité de vol et préparer un dossier. Vos saisies ne sont pas conservées.', 'Diez herramientas gratuitas para elegir coberturas, revisar tu tarjeta, calcular la compensación de un vuelo y preparar una reclamación. No guardamos tus datos.'],
    eyebrow: ['Tools', 'Outils', 'Herramientas'],
    calculator: ['Calculator', 'Calculateur', 'Calculadora'],
    checklist: ['Checklist', 'Checklist', 'Lista'],
    lookup: ['Country check', 'Vérification par pays', 'Consulta por país'],
    form: ['Live offers', 'Offres en direct', 'Ofertas en directo'],
    result: ['Show the result', 'Afficher le résultat', 'Ver el resultado'],
    list: ['Show my list', 'Afficher ma liste', 'Ver mi lista'],
    print: ['Print', 'Imprimer', 'Imprimir'],
    done: ['{done} of {total} done', '{done} sur {total} faits', '{done} de {total} hechos'],
    applies: ['Tick what applies', 'Cochez ce qui s’applique', 'Marca lo que corresponda'],
    guides: ['The guides behind this tool', 'Les guides associés', 'Las guías relacionadas'],
    sources: ['Sources', 'Sources', 'Fuentes'],
    other: ['Other tools', 'Autres outils', 'Otras herramientas'],
    privacy: ['The calculation runs in your browser. Nothing you enter is stored or sent.', 'Le calcul se fait dans votre navigateur. Rien n’est conservé ni transmis.', 'El cálculo se hace en tu navegador. No se guarda ni se envía nada.'],
    disclaimer: ['General information, not advice on a specific policy.', 'Information générale, pas un conseil sur un contrat précis.', 'Información general, no asesoramiento sobre una póliza concreta.'],
    compare: ['Compare travel insurance', 'Comparer les assurances voyage', 'Comparar seguros de viaje'],
    ageField: ['Your age on departure', 'Votre âge au départ', 'Tu edad al salir'],
    residence: ['Country where you live', 'Pays de résidence', 'País de residencia'],
    destination: ['Destination', 'Destination', 'Destino'],
    choose: ['Choose', 'Choisir', 'Elegir'],
    tripType: ['Type of trip', 'Type de voyage', 'Tipo de viaje'],
    leisure: ['One trip', 'Un voyage', 'Un viaje'],
    yearly: ['Several trips a year', 'Plusieurs voyages par an', 'Varios viajes al año'],
    cruise: ['Cruise', 'Croisière', 'Crucero'],
    ageSubmit: ['See the offers for my age', 'Voir les offres pour mon âge', 'Ver ofertas para mi edad'],
    ageNote: ['You add the exact dates on the next page. Only the offers HelloSafe returns confirm availability; the insurer decides whether to accept you.', 'Vous ajouterez les dates exactes à la page suivante. Seules les offres renvoyées par HelloSafe confirment la disponibilité ; l’assureur décide de l’acceptation.', 'Añadirás las fechas exactas en la página siguiente. Solo las ofertas que devuelve HelloSafe confirman la disponibilidad; la aseguradora decide si te acepta.']
} satisfies Record<string, T3>;

export const toolPath = (locale: Locale, key: ToolKey) => `${pagePath('tools', locale)}/${tr(locale, TOOLS[key].slug)}`;
export const toolAlternates = (key: ToolKey) => Object.fromEntries(LOCALES.map((l) => [l, toolPath(l, key)])) as Record<Locale, string>;
