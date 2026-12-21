import type { Locale } from "./routes";

// Homepage-only commercial copy; editorial guides and checkout are unchanged.
export const HOME_SALES: Record<Locale, { button: string; form: string; prompt: string; destinations: string; destinationIntro: string; description: string }> = {
    "en": {
        "button": "Get my quote",
        "form": "Compare & buy travel insurance",
        "prompt": "Enter your actual residence, destination, dates and travellers’ ages. Compare available offers for free, then choose a policy and buy online through HelloSafe.",
        "destinations": "Where are you heading?",
        "destinationIntro": "Choose a destination to start a quote.",
        "description": "Compare prices and buy travel insurance online with HelloSafe. Check medical, cancellation and other cover for your trip, age and country of residence."
    },
    "fr": {
        "button": "Obtenir mon devis",
        "form": "Comparer et souscrire une assurance voyage",
        "prompt": "Indiquez votre résidence réelle, la destination, les dates et l’âge des voyageurs. Comparez gratuitement les offres, puis souscrivez en ligne via HelloSafe.",
        "destinations": "Où partez-vous ?",
        "destinationIntro": "Choisissez une destination pour commencer votre devis.",
        "description": "Comparez les prix et garanties d’assurance voyage, puis souscrivez en ligne via HelloSafe. Devis gratuit selon votre résidence, votre âge et votre destination."
    },
    "es": {
        "button": "Ver mi cotización",
        "form": "Compara y contrata tu seguro de viaje",
        "prompt": "Indica tu residencia real, el destino, las fechas y la edad de los viajeros. Compara las ofertas gratis y contrata en línea a través de HelloSafe.",
        "destinations": "¿Adónde viajas?",
        "destinationIntro": "Elige un destino para empezar tu cotización.",
        "description": "Compara precios y coberturas de seguros de viaje y contrata en línea con HelloSafe. Cotización gratuita según tu residencia, edad y destino."
    },
};
