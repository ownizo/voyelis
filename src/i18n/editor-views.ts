// Opinions of Hugo Gonçalves on the main guide of each topic. He read and approved every one (21 December 2026).
// Do not add or change an opinion without his approval, and never attribute a case or client to him that he has not told.
import type { Locale } from './routes';

export const EDITOR_VIEW_TITLE: Record<Locale, string> = { en: 'Hugo Gonçalves’s view', fr: 'L’avis de Hugo Gonçalves', es: 'La opinión de Hugo Gonçalves' };

export const EDITOR_VIEWS: Record<string, Record<Locale, string>> = {
    'what-it-covers': {
        en: 'I start with the exclusions. The cover tells you what the insurer wants to sell; the exclusions tell you what I will have to pay myself.',
        fr: 'Je commence par les exclusions. Les garanties disent ce que l’assureur veut vendre ; les exclusions disent ce que je devrai payer moi-même.',
        es: 'Yo empiezo por las exclusiones. Las coberturas dicen lo que la aseguradora quiere vender; las exclusiones dicen lo que voy a pagar yo.'
    },
    cancellation: {
        en: 'The price of the trip is the wrong number for choosing your limit. The right one is what you cannot get back.',
        fr: 'Le prix du voyage est le mauvais chiffre pour choisir son plafond. Le bon, c’est ce que l’on ne peut pas récupérer.',
        es: 'El precio del viaje es la cifra equivocada para elegir el límite. La correcta es lo que no puedes recuperar.'
    },
    'pre-existing': {
        en: 'I would rather have a refusal in writing before the trip than a doubt in the hospital. If the answer is not clear, I do not buy.',
        fr: 'Je préfère un refus écrit avant le voyage à un doute à l’hôpital. Si la réponse n’est pas claire, je n’achète pas.',
        es: 'Prefiero un rechazo por escrito antes del viaje a una duda en el hospital. Si la respuesta no es clara, no compro.'
    },
    'accident-hospital': {
        en: 'The assistance number is worth more than the printed policy. Save it on the phone of the person travelling with you, not only on yours.',
        fr: 'Le numéro d’assistance vaut plus que le contrat imprimé. Enregistrez-le dans le téléphone de la personne qui voyage avec vous, pas seulement dans le vôtre.',
        es: 'El número de asistencia vale más que la póliza impresa. Guárdalo en el teléfono de quien viaja contigo, no solo en el tuyo.'
    },
    mandatory: {
        en: 'A certificate accepted by the consulate proves that you meet the minimum. It does not prove that you are well protected.',
        fr: 'Une attestation acceptée par le consulat prouve que vous respectez le minimum. Elle ne prouve pas que vous êtes bien protégé.',
        es: 'Un certificado aceptado por el consulado demuestra que cumples el mínimo. No demuestra que estés bien protegido.'
    },
    'medical-cover': {
        en: 'Between a higher limit and a lower excess, I choose the limit. The excess costs me a few hundred; a limit that is too low could cost me my home.',
        fr: 'Entre un plafond plus élevé et une franchise plus basse, je choisis le plafond. La franchise me coûte quelques centaines d’euros ; un plafond trop bas peut me coûter ma maison.',
        es: 'Entre un límite más alto y una franquicia más baja, elijo el límite. La franquicia me cuesta unos cientos; un límite corto puede costarme la casa.'
    },
    annual: {
        en: 'Not everyone needs an annual policy. If you take one or two short trips a year, do the sums before you pay for twelve months.',
        fr: 'Tout le monde n’a pas besoin d’un contrat annuel. Si vous faites un ou deux courts voyages par an, faites le calcul avant de payer pour douze mois.',
        es: 'No todo el mundo necesita un seguro anual. Quien hace uno o dos viajes cortos al año debe hacer cuentas antes de pagar por doce meses.'
    }
};


// These two opinions were separately approved by Hugo for the Viagem Garantida editorial project.
// Translations preserve the approved meaning. Do not invent further first-person opinions.
export const PRODUCT_EDITOR_VIEWS: Record<string, Record<Locale, string>> = {
    senior: {
        en: 'After the age of 65, the quality of medical cover should carry more weight in the decision than the price.',
        fr: 'Après 65 ans, la qualité de la couverture médicale doit peser davantage dans la décision que le prix.',
        es: 'Después de los 65 años, la calidad de la cobertura médica debe pesar más en la decisión que el precio.'
    },
    adventure: {
        en: 'Every activity has different risks. The insurance needs to match the itinerary you actually plan to follow.',
        fr: 'Chaque activité présente des risques différents. L’assurance doit correspondre à l’itinéraire que vous envisagez réellement de suivre.',
        es: 'Cada actividad tiene riesgos diferentes. El seguro debe ajustarse al itinerario que realmente tienes previsto realizar.'
    }
};

export function editorOpinion(kind: 'guide' | 'product', key: string, locale: Locale): string | undefined {
    return (kind === 'product' ? PRODUCT_EDITOR_VIEWS : EDITOR_VIEWS)[key]?.[locale];
}

export const EDITOR_OPINION_NOTE: Record<Locale, string> = {
    en: 'Editorial opinion, not personalised insurance advice.',
    fr: 'Opinion éditoriale, et non conseil personnalisé en assurance.',
    es: 'Opinión editorial, no asesoramiento personalizado en seguros.'
};
