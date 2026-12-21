import type { Locale } from "./routes";

// Homepage-only commercial copy; editorial guides and checkout are unchanged.
export const HOME_SALES: Record<Locale, { button: string; form: string; prompt: string; destinations: string; destinationIntro: string; description: string }> = {
    "en": {
        "button": "Compare my insurance",
        "form": "Compare senior travel insurance",
        "prompt": "Enter your residence, destination, dates and exact ages. Compare available offers, medical limits, excesses and repatriation before choosing; buy through HelloSafe.",
        "destinations": "Where are you heading?",
        "destinationIntro": "Choose a destination to start a quote.",
        "description": "Voyelis compares travel insurance for older travellers: live offers from several insurers, dated price records and guides. Purchase through HelloSafe."
    },
    "fr": {
        "button": "Comparer mon assurance",
        "form": "Comparer les assurances voyage seniors",
        "prompt": "Indiquez résidence, destination, dates et âges exacts. Comparez les offres, frais médicaux, franchises et rapatriement ; souscrivez via HelloSafe.",
        "destinations": "Où partez-vous ?",
        "destinationIntro": "Choisissez une destination pour commencer votre devis.",
        "description": "Voyelis compare les assurances voyage pour les seniors : offres en direct de plusieurs assureurs, prix datés et guides. Souscription via HelloSafe."
    },
    "es": {
        "button": "Comparar mi seguro",
        "form": "Compara seguros de viaje para mayores",
        "prompt": "Indica residencia, destino, fechas y edades exactas. Compara coberturas, franquicias y repatriación; contrata a través de HelloSafe.",
        "destinations": "¿Adónde viajas?",
        "destinationIntro": "Elige un destino para empezar tu cotización.",
        "description": "Voyelis compara seguros de viaje para personas mayores: ofertas en directo de varias aseguradoras, precios con fecha y guías. Contratación en HelloSafe."
    },
};
