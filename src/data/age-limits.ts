import type { Locale } from '../i18n/routes';

/**
 * Upper age limits shown in the HelloSafe catalogue (read on 21 December 2026 with get_offer_details, and on 19 December
 * for the annual policies). Update the values and AGE_LIMITS_DATE together. Shown by src/components/AgeLimits.astro.
 */
export const AGE_LIMITS_DATE = '2026-12-21';
export const AGE_LIMITS: { name: string; insurer: string; max: number; annual?: true; uk: boolean }[] = [
    { name: 'Go Protect', insurer: 'Mutuaide', max: 99, uk: false },
    { name: 'SafeTrip Tourism', insurer: 'AIG', max: 98, uk: false },
    { name: 'World Travel', insurer: 'Mutuaide', max: 84, uk: true },
    { name: 'Safe World', insurer: 'Mutuaide', max: 79, annual: true, uk: true },
    { name: 'Go Annual', insurer: 'Mutuaide', max: 79, annual: true, uk: false },
    { name: 'Secure Gold', insurer: 'IMA', max: 74, uk: false },
    { name: 'Secure Annual', insurer: 'IMA', max: 74, annual: true, uk: false },
    { name: 'Safe Start', insurer: 'Mutuaide', max: 69, uk: true }
];

/** Pages that show the chart (translationKey). It replaces the AI-generated picture these pages used to have. */
export const AGE_LIMIT_PAGES = { guide: ['over-80', 'annual-over-65', 'parents'], product: ['senior'] };

export const AGE_LIMITS_TEXT: Record<Locale, { title: string; intro: string; until: string; annual: string; single: string; uk: string; eea: string; note: string }> = {
    en: {
        title: 'Up to what age does each policy accept you?',
        intro: 'Upper age limit of the policies in our comparison.',
        until: 'to {n}', annual: 'annual', single: 'single trip', uk: 'UK and EU residents', eea: 'EU/EEA residents only',
        note: 'HelloSafe catalogue, December 2026. The limit does not guarantee acceptance: residence, destination and health also count. Check which date the insurer uses for your age.'
    },
    fr: {
        title: 'Jusqu’à quel âge chaque contrat vous accepte-t-il ?',
        intro: 'Âge limite des contrats de notre comparateur.',
        until: '{n} ans', annual: 'annuel', single: 'voyage unique', uk: 'Résidents UE et Royaume-Uni', eea: 'Résidents UE/EEE seulement',
        note: 'Catalogue HelloSafe, décembre 2026. La limite ne garantit pas l’acceptation : la résidence, la destination et la santé comptent aussi. Vérifiez à quelle date l’assureur apprécie votre âge.'
    },
    es: {
        title: '¿Hasta qué edad te acepta cada póliza?',
        intro: 'Edad máxima de las pólizas de nuestro comparador.',
        until: '{n} años', annual: 'anual', single: 'un viaje', uk: 'Residentes en la UE y Reino Unido', eea: 'Solo residentes en la UE/EEE',
        note: 'Catálogo de HelloSafe, diciembre de 2026. El límite no garantiza la aceptación: también cuentan la residencia, el destino y la salud. Comprueba en qué fecha mira tu edad la aseguradora.'
    }
};
