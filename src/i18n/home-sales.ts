import type { Locale } from "./routes";

// Homepage-only commercial copy; editorial guides and checkout are unchanged.
export const HOME_SALES: Record<Locale, { button: string; form: string; prompt: string; destinations: string; destinationIntro: string; description: string }> = {
    "en": {
        "button": "Compare my insurance",
        "form": "Compare senior travel insurance",
        "prompt": "Enter your residence, destination, dates and exact ages. Compare available offers, medical limits, excesses and repatriation before choosing; buy through HelloSafe.",
        "destinations": "Where are you heading?",
        "destinationIntro": "Choose a destination to start a quote.",
        "description": "Compare travel insurance for seniors over 65, 70, 80 and 90. Live offers by age, residence and trip; check medical cover and exclusions."
    },
    "fr": {
        "button": "Comparer mon assurance",
        "form": "Comparer les assurances voyage seniors",
        "prompt": "Indiquez résidence, destination, dates et âges exacts. Comparez les offres, frais médicaux, franchises et rapatriement ; souscrivez via HelloSafe.",
        "destinations": "Où partez-vous ?",
        "destinationIntro": "Choisissez une destination pour commencer votre devis.",
        "description": "Comparez les assurances voyage senior à 65, 70, 80 et 90 ans. Devis selon votre âge, votre résidence et votre séjour."
    },
    "es": {
        "button": "Comparar mi seguro",
        "form": "Compara seguros de viaje para mayores",
        "prompt": "Indica residencia, destino, fechas y edades exactas. Compara coberturas, franquicias y repatriación; contrata a través de HelloSafe.",
        "destinations": "¿Adónde viajas?",
        "destinationIntro": "Elige un destino para empezar tu cotización.",
        "description": "Comparador de seguros de viaje para mayores de 65, 70, 80 y 90 años. Cotizaciones según edad, residencia y viaje."
    },
};
