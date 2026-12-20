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
    "de": {
        "button": "Jetzt Angebot berechnen",
        "form": "Reiseversicherung vergleichen und abschließen",
        "prompt": "Gib deinen tatsächlichen Wohnsitz, das Reiseziel, die Daten und das Alter der Reisenden an. Vergleiche kostenlos und schließe bei HelloSafe online ab.",
        "destinations": "Wohin geht die Reise?",
        "destinationIntro": "Wähle ein Reiseziel für deinen Vergleich.",
        "description": "Reiseversicherungen online vergleichen und über HelloSafe abschließen. Prüfe Preise, medizinische Leistungen und Reiserücktritt für deine Reise."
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
    "nl": {
        "button": "Bereken mijn prijs",
        "form": "Reisverzekering vergelijken en afsluiten",
        "prompt": "Vul je werkelijke woonland, bestemming, reisdata en leeftijden in. Vergelijk gratis de beschikbare aanbiedingen en sluit online af via HelloSafe.",
        "destinations": "Waar ga je naartoe?",
        "destinationIntro": "Kies een bestemming om te beginnen.",
        "description": "Vergelijk reisverzekeringen en sluit online af via HelloSafe. Gratis prijsvergelijking op basis van woonland, bestemming, leeftijd en reisdata."
    },
    "pl": {
        "button": "Sprawdź moją składkę",
        "form": "Porównaj i kup ubezpieczenie podróżne",
        "prompt": "Podaj rzeczywisty kraj zamieszkania, cel podróży, daty i wiek podróżnych. Porównaj bezpłatnie dostępne oferty i kup online przez HelloSafe.",
        "destinations": "Dokąd podróżujesz?",
        "destinationIntro": "Wybierz cel podróży, aby rozpocząć wycenę.",
        "description": "Porównaj ceny i zakres ubezpieczeń podróżnych, a następnie kup online przez HelloSafe. Bezpłatna wycena według celu podróży, wieku i miejsca zamieszkania."
    },
    "sv": {
        "button": "Se mitt pris",
        "form": "Jämför och köp reseförsäkring",
        "prompt": "Ange ditt faktiska bosättningsland, resmål, resedatum och resenärernas ålder. Jämför erbjudanden gratis och köp online via HelloSafe.",
        "destinations": "Vart reser du?",
        "destinationIntro": "Välj resmål för att börja jämföra.",
        "description": "Jämför priser och villkor för reseförsäkring och köp online via HelloSafe. Gratis jämförelse utifrån resmål, ålder och bosättningsland."
    },
    "da": {
        "button": "Se min pris",
        "form": "Sammenlign og køb rejseforsikring",
        "prompt": "Angiv dit faktiske bopælsland, rejsemål, datoer og de rejsendes alder. Sammenlign tilbud gratis, og køb online via HelloSafe.",
        "destinations": "Hvor skal du hen?",
        "destinationIntro": "Vælg et rejsemål, og start din sammenligning.",
        "description": "Sammenlign priser og dækninger på rejseforsikring, og køb online via HelloSafe. Gratis sammenligning efter bopælsland, alder og rejsemål."
    }
};
