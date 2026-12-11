import type { Locale } from './routes';
import { nl } from './ui-nl';
import { pl } from './ui-pl';
import { sv } from './ui-sv';
import { da } from './ui-da';

// Interface strings in every language. The English object defines the shape; the others must match it.

const en = {
    meta: {
        homeTitle: 'Voyelis — Compare travel insurance, protection first',
        homeDescription:
            'Compare travel insurance from several insurers in real time: medical cover, repatriation, cancellation and 24/7 assistance. Free, no personal details.',
        skip: 'Skip to content'
    },
    brand: {
        slogan: 'Go further. Fully covered.',
        tagline: 'The travel insurance comparison that puts protection before price.'
    },
    nav: { compare: 'Compare', guides: 'Guides', about: 'About us', insurance: 'Travel insurance', simulator: 'Medical cover calculator', cta: 'Compare insurance', menu: 'Open menu', language: 'Language' },
    langSuggest: { text: 'This page is also available in English.', go: 'Switch', dismiss: 'Dismiss' },
    home: {
        eyebrow: 'Travel insurance comparison',
        title: 'Go further.',
        accent: 'Fully covered.',
        intro: 'Compare travel insurance from several insurers in a few clicks. Compare medical cover first, not just price — because the cheapest policy is worth nothing if it fails you in a hospital abroad.',
        trust: ['Free and no personal details', 'Real-time prices from several insurers', 'Policy documents shown with every offer'],
        formTitle: 'Where are you going?',
        stepsEyebrow: 'How it works',
        stepsTitle: 'Three steps,',
        stepsAccent: 'no paperwork',
        steps: [
            ['Describe your trip', 'Destination, dates, ages of the travellers and, if you like, the cost of the trip for cancellation cover.'],
            ['Compare the cover', 'Offers arrive in seconds and you can sort them by cover. Repatriation, cancellation, baggage and liability side by side.'],
            ['Buy with HelloSafe', 'Choose an offer and complete the purchase on HelloSafe, the licensed broker that sells the policy.']
        ],
        whyEyebrow: 'Protection first',
        whyTitle: 'A travel policy is only as good as',
        whyAccent: 'the day you need it',
        why: [
            ['Medical cover before price', 'A hospital stay in the United States, Canada or Japan can cost more than the trip itself. Sort the offers by cover to see the highest medical limits first.'],
            ['Repatriation that actually works', 'Emergency transport home is often the biggest single cost. We show whether it is covered at actual cost or capped.'],
            ['Every exclusion in the open', 'Each offer links to its product information document (IPID) and general conditions before you decide.']
        ],
        coversEyebrow: 'What to look for',
        coversTitle: 'The cover that',
        coversAccent: 'really matters',
        covers: [
            ['Medical expenses abroad', 'Hospital, doctors, surgery and medicines. Look for high limits outside Europe.'],
            ['Repatriation and evacuation', 'Medical transport back home or to the nearest suitable hospital.'],
            ['Trip cancellation', 'Refund of non-refundable costs if illness, accident or a family emergency stops you from leaving.'],
            ['Baggage and delays', 'Lost, stolen or delayed luggage and the essentials you have to buy.'],
            ['Personal liability', 'Damage you accidentally cause to other people or their property.'],
            ['24/7 assistance', 'A phone line that organises care, pays hospitals directly and speaks your language.']
        ],
        typesEyebrow: 'For every kind of trip',
        typesTitle: 'Find the right policy for',
        typesAccent: 'your journey',
        types: [
            ['Holidays', 'Single trips, city breaks and long journeys.', 'leisure'],
            ['Annual multi-trip', 'One policy for every trip of the year.', 'annual'],
            ['Schengen visa', 'Certificates accepted by Schengen consulates.', 'schengen'],
            ['Cancellation only', 'Protect what you have already paid.', 'cancellation'],
            ['Students and interns', 'Study abroad, Erasmus and internships.', 'study'],
            ['Digital nomads', 'Long stays and remote work abroad.', 'nomad']
        ],
        guidesEyebrow: 'Guides',
        guidesTitle: 'Before you',
        guidesAccent: 'leave',
        guidesAll: 'All guides',
        faqTitle: 'Frequently asked questions',
        faqs: [
            ['Who sells the policies I compare on Voyelis?', 'HelloSafe (HELLO SAFE SAS), a regulated insurance broker registered in France with ORIAS no. 21008038. You compare for free on Voyelis, then buy securely online with HelloSafe, which also handles payment and customer service. Voyelis is the digital marketing and comparison platform that brings the offers together.'],
            ['Is the comparison free?', 'Yes. Comparing is free and we do not ask for your name, email or phone number. The price you see is the price you pay on HelloSafe.'],
            ['How are the offers ordered?', 'The comparison is provided by HelloSafe. Offers are listed by price by default and you can sort them by cover at any time. Voyelis does not influence the order.'],
            ['Can I buy insurance if I have already left?', 'Some insurers accept travellers who are already abroad, usually with a waiting period. Enter your real dates and the comparison will only show offers that accept them.'],
            ['Who do I contact if I need to make a claim?', 'Your insurer or its assistance company, using the details in your policy documents. HelloSafe can help with questions about your purchase.']
        ]
    },
    cta: {
        title: 'Compare before you go',
        text: 'Tell us where you are going, when and with whom, and compare the cover available for your trip.',
        button: 'Compare insurance',
        secure: 'Compare for free here. Buy securely online with {partner}, a regulated insurance broker (ORIAS no. {orias}).',
        asideTitle: 'Travelling soon?',
        asideText: 'See the policies available for your trip and compare their medical cover.'
    },
    compare: {
        title: 'Compare travel insurance',
        description: 'Compare travel insurance prices and cover in real time: medical expenses, repatriation, cancellation and baggage. Free, no personal details.',
        eyebrow: 'Compare',
        h1: 'Compare travel insurance',
        accent: 'in real time',
        intro: 'Enter your trip details to see the policies available and compare their medical cover, not just the price. Quote and purchase happen right here, through HelloSafe.'
    },
    guides: {
        title: 'Travel insurance guides',
        description: 'Practical guides to travel insurance: what it covers, cancellation, Schengen visa, the United States, annual policies, credit cards and costs.',
        eyebrow: 'Guides',
        h1: 'Travel insurance,',
        accent: 'clearly explained',
        intro: 'Plain-language guides to choose the right cover, avoid the classic exclusions and know what to do if something goes wrong.',
        all: 'All',
        minRead: 'min read',
        inThisGuide: 'In this guide',
        faq: 'Frequently asked questions',
        keepReading: 'Keep reading',
        breadcrumbHome: 'Home',
        read: 'Read the guide',
        categories: { essentials: 'Essentials', cancellation: 'Cancellation', destinations: 'Destinations', medical: 'Medical', 'trip-types': 'Trip types', claims: 'Claims and problems', buying: 'Before you buy', visas: 'Visas and entry', markets: 'By country of residence' }
    },
    about: {
        title: 'About Voyelis',
        description: 'Voyelis is a digital marketing and comparison platform for travel insurance. Policies are sold by HelloSafe. Contact: info@voyelis.com.',
        eyebrow: 'About us',
        h1: 'Travel insurance compared',
        accent: 'with judgement',
        intro: 'Voyelis was born from a simple conviction: a travel policy is only worth the assistance you get on the day you need it. That is why we put protection before price.',
        p1: 'Voyelis is a <strong>digital marketing and information platform</strong> for travel insurance, run by {operator}, part of the Ownizo group. We publish practical guides and let you compare the cover and prices of several insurers on a single page, in eight languages.',
        p2: '<strong>Compare for free here, buy securely with a regulated broker.</strong> The policies shown are sold by {partnerLegal} ("{partner}"), an insurance broker registered in France with ORIAS no. {orias}. When you choose an offer, the purchase, payment and customer service take place on the {partner} platform, and your contract is with the insurer named in the offer.',
        p3: 'We are paid by {partner} for each policy purchased through the site. This never changes the order: the comparison is provided by HelloSafe, and you can sort offers by price or by cover.',
        cards: [
            ['Independent information', 'Guides on cover, destinations and cancellation, written to help you compare.'],
            ['Several insurers', 'Offers from several insurers, made available by HelloSafe.'],
            ['Protection first', 'Medical cover compared side by side, with the IPID and conditions in plain sight.'],
            ['Sold by HelloSafe', 'Purchase, payment and after-sales support on the HelloSafe platform.']
        ],
        contactTitle: 'Contact',
        contactText: 'Questions about the site or a partnership? Write to us. For questions about a policy you have bought, contact HelloSafe or your insurer.',
        companyTitle: 'Company'
    },
    footer: {
        guides: 'Guides',
        info: 'Information',
        compare: 'Compare insurance',
        about: 'About us',
        terms: 'Terms and conditions',
        privacy: 'Privacy policy',
        cookies: 'Cookie policy',
        notice: 'Legal notice',
        cookieSettings: 'Cookie settings',
        disclaimer:
            '{site} is a brand of {operator} ({address}) and a digital marketing and information platform for travel insurance. {site} is not an insurer, does not sell insurance and does not act as an intermediary in the contracts shown. Policies are sold by {partnerLegal} ({partner}), an insurance broker registered in France with ORIAS no. {orias}, with whom the purchase, payment and customer service take place. {site} is paid by {partner} for each policy purchased through the site. The cover, limits and exclusions of each policy are set out in its IPID and general and specific conditions.',
        rights: 'All rights reserved.'
    },
    cookie: {
        title: 'Cookies',
        text: 'We only use strictly necessary storage and a cookie-free visit counter. With your permission we also store a session identifier for statistics and may use marketing cookies to measure campaigns. You can change your choice at any time.',
        policy: 'Cookie policy',
        customize: 'Customise',
        reject: 'Reject',
        accept: 'Accept all',
        prefs: 'Cookie preferences',
        necessary: 'Strictly necessary',
        necessaryText: 'Store your choice and keep the site working. Always on.',
        analytics: 'Statistics',
        analyticsText: 'Aggregated measurement of how the site is used.',
        marketing: 'Marketing',
        marketingText: 'Campaign measurement and advertising on other platforms.',
        rejectAll: 'Reject all',
        save: 'Save choices',
        manage: 'Manage cookie preferences'
    },
    pwa: {
        install: 'Install the app',
        installShort: 'Install',
        iosTitle: 'Add Voyelis to your Home Screen',
        iosSteps: ['Tap the Share button in Safari', 'Choose “Add to Home Screen”', 'Tap “Add”'],
        close: 'Close'
    },
    article: {
        author: 'Voyelis editorial team',
        reviewed: 'Reviewed',
        published: 'Published',
        sources: 'Sources and further reading',
        sourcesNote: 'Rules and prices change: always check the official source and the policy documents (IPID and conditions) before you travel.',
        disclosureTitle: 'How Voyelis is paid',
        disclosureText: 'You compare for free on Voyelis and buy securely with HelloSafe, the regulated broker that sells the policies. Offers come in real time from HelloSafe, which pays us a commission for each policy bought through the site. The comparison shows the offers HelloSafe makes available for your trip, not every policy on the market. You can sort offers by price or by cover; Voyelis does not influence the order.',
        disclosureLink: 'About Voyelis'
    },
    insurance: {
        title: 'Travel insurance by traveller profile',
        description: 'Travel insurance for families, seniors, students, digital nomads, long stays and adventure sports: what to check and live comparison.',
        eyebrow: 'Travel insurance',
        h1: 'Cover that fits',
        accent: 'the way you travel',
        intro: 'Each profile has its own risks: age, length of stay, activities, children. Choose yours to see what to check and compare the offers available.',
        cardCta: 'See and compare',
        formEyebrow: 'Live comparison',
        formTitle: 'Compare offers for this profile',
        formIntro: 'The comparison opens on the right trip type for this profile where available. Add your destination, dates and ages to see the offers and compare their medical cover.',
        guidesTitle: 'Related guides'
    },
    simulator: {
        title: 'Medical cover calculator for travel insurance',
        seoTitle: 'Travel medical cover calculator',
        description: 'Estimate the medical expenses limit to look for in travel insurance, by destination, length of trip, age and activities. Informative tool.',
        eyebrow: 'Simulator',
        h1: 'How much medical cover',
        accent: 'should you look for?',
        intro: 'Answer four questions to get an indicative medical expenses limit to look for and the factors that matter for your trip. Nothing is stored and no personal details are asked.',
        destination: 'Main destination',
        destinationPick: 'Choose a country',
        duration: 'Length of the trip (days)',
        age: 'Age of the oldest traveller',
        activities: 'Activities',
        activitiesNone: 'Usual tourism',
        activitiesAdventure: 'Adventure sports (skiing, diving, trekking…)',
        preference: 'Level of protection you prefer',
        prefEssential: 'Essential',
        prefBalanced: 'Balanced',
        prefMaximum: 'Maximum',
        submit: 'Estimate',
        resultTitle: 'Indicative medical limit to look for',
        resultIntro: 'Based on your answers, look for policies with at least:',
        unlimited: 'Unlimited or actual costs',
        repatriation: 'Plus repatriation and medical evacuation at actual cost, and direct payment of the hospital by the insurer.',
        factorsTitle: 'What weighs on this estimate',
        f_high: 'Very high hospital prices for visitors in this country: limits in the millions or at actual cost are common in good policies.',
        f_mid: 'Private care, often used by visitors, is expensive and may require a payment guarantee.',
        f_eu: 'In Europe, public care may be partly accessible with an EHIC or GHIC, but it never pays repatriation or private care.',
        f_remote: 'Remote or island destination: evacuation by air to a suitable hospital can be the largest single cost.',
        f_age: 'Above 65 the probability of hospital care rises and some policies cap cover or exclude conditions: read the age limits.',
        f_long: 'Long trip: check the maximum duration per trip and whether cover can be extended while abroad.',
        f_adventure: 'Adventure sports are often excluded unless you add an option; check altitude, depth and guide requirements.',
        f_max: 'You prefer maximum protection: the estimate is raised one level.',
        disclaimer: 'Indicative estimate based on general cost factors. It is not a medical recommendation, not a quote and does not guarantee that a given limit will be enough. The cover, limits and exclusions of each policy are in its IPID and conditions.',
        compare: 'Compare policies for this trip',
        errDestination: 'Choose a destination country.'
    },
    mobileCta: 'Compare travel insurance',
    legal: { updated: 'Last updated', eyebrow: 'Legal' },
    notFound: { title: 'Page not found', text: 'The page you are looking for does not exist or has moved.', home: 'Back to the home page' }
};

export type UI = typeof en;

const de: UI = {
    meta: {
        homeTitle: 'Voyelis — Reiseversicherungen vergleichen',
        homeDescription:
            'Reiseversicherungen mehrerer Versicherer vergleichen: Krankenschutz, Rücktransport, Reiserücktritt und Assistance. Kostenlos, ohne persönliche Daten.',
        skip: 'Zum Inhalt springen'
    },
    brand: {
        slogan: 'Weiter reisen. Rundum geschützt.',
        tagline: 'Der Reiseversicherungsvergleich, bei dem Schutz vor Preis kommt.'
    },
    nav: { compare: 'Vergleich', guides: 'Ratgeber', about: 'Über uns', insurance: 'Reiseversicherung', simulator: 'Krankenschutz-Rechner', cta: 'Jetzt vergleichen', menu: 'Menü öffnen', language: 'Sprache' },
    langSuggest: { text: 'Diese Seite gibt es auch auf Deutsch.', go: 'Wechseln', dismiss: 'Schließen' },
    home: {
        eyebrow: 'Reiseversicherungsvergleich',
        title: 'Weiter reisen.',
        accent: 'Rundum geschützt.',
        intro: 'Vergleichen Sie Reiseversicherungen mehrerer Versicherer mit wenigen Klicks. Vergleichen Sie zuerst den Krankenschutz, nicht nur den Preis – denn die günstigste Police nützt nichts, wenn sie im Krankenhaus im Ausland versagt.',
        trust: ['Kostenlos und ohne persönliche Daten', 'Echtzeitpreise mehrerer Versicherer', 'Vertragsunterlagen bei jedem Angebot'],
        formTitle: 'Wohin geht die Reise?',
        stepsEyebrow: 'So funktioniert es',
        stepsTitle: 'Drei Schritte,',
        stepsAccent: 'kein Papierkram',
        steps: [
            ['Reise beschreiben', 'Reiseziel, Daten, Alter der Reisenden und auf Wunsch die Reisekosten für den Rücktrittsschutz.'],
            ['Leistungen vergleichen', 'Die Angebote kommen in Sekunden und lassen sich nach Leistung sortieren. Rücktransport, Storno, Gepäck und Haftpflicht im direkten Vergleich.'],
            ['Bei HelloSafe abschließen', 'Angebot wählen und den Abschluss bei HelloSafe erledigen, dem zugelassenen Makler, der die Police verkauft.']
        ],
        whyEyebrow: 'Schutz zuerst',
        whyTitle: 'Eine Reiseversicherung ist nur so gut wie',
        whyAccent: 'der Tag, an dem Sie sie brauchen',
        why: [
            ['Krankenschutz vor Preis', 'Ein Krankenhausaufenthalt in den USA, Kanada oder Japan kann mehr kosten als die ganze Reise. Sortieren Sie nach Leistung, um die höchsten Krankenkosten-Summen zuerst zu sehen.'],
            ['Rücktransport, der wirklich greift', 'Der medizinische Rücktransport ist oft der größte Einzelposten. Wir zeigen, ob er nach tatsächlichen Kosten oder nur bis zu einer Grenze gedeckt ist.'],
            ['Alle Ausschlüsse offen', 'Jedes Angebot verlinkt das Produktinformationsblatt (IPID) und die Versicherungsbedingungen – bevor Sie entscheiden.']
        ],
        coversEyebrow: 'Worauf es ankommt',
        coversTitle: 'Die Leistungen, die',
        coversAccent: 'wirklich zählen',
        covers: [
            ['Krankheitskosten im Ausland', 'Krankenhaus, Ärzte, Operationen und Medikamente. Außerhalb Europas auf hohe Summen achten.'],
            ['Rücktransport und Evakuierung', 'Medizinischer Transport nach Hause oder ins nächste geeignete Krankenhaus.'],
            ['Reiserücktritt', 'Erstattung nicht erstattungsfähiger Kosten, wenn Krankheit, Unfall oder ein familiärer Notfall die Abreise verhindern.'],
            ['Gepäck und Verspätung', 'Verlorenes, gestohlenes oder verspätetes Gepäck und notwendige Ersatzkäufe.'],
            ['Privathaftpflicht', 'Schäden, die Sie anderen Personen oder deren Eigentum versehentlich zufügen.'],
            ['24/7-Assistance', 'Eine Notrufnummer, die Behandlung organisiert, Krankenhäuser direkt bezahlt und Ihre Sprache spricht.']
        ],
        typesEyebrow: 'Für jede Art von Reise',
        typesTitle: 'Die passende Police für',
        typesAccent: 'Ihre Reise',
        types: [
            ['Urlaub', 'Einzelreisen, Städtetrips und Fernreisen.', 'leisure'],
            ['Jahresversicherung', 'Eine Police für alle Reisen des Jahres.', 'annual'],
            ['Schengen-Visum', 'Nachweise für Schengen-Konsulate.', 'schengen'],
            ['Nur Reiserücktritt', 'Schützen Sie, was Sie schon bezahlt haben.', 'cancellation'],
            ['Studium und Praktikum', 'Auslandssemester, Erasmus und Praktika.', 'study'],
            ['Digitale Nomaden', 'Langzeitaufenthalte und Remote-Arbeit.', 'nomad']
        ],
        guidesEyebrow: 'Ratgeber',
        guidesTitle: 'Bevor Sie',
        guidesAccent: 'losfahren',
        guidesAll: 'Alle Ratgeber',
        faqTitle: 'Häufige Fragen',
        faqs: [
            ['Wer verkauft die Policen, die ich bei Voyelis vergleiche?', 'HelloSafe (HELLO SAFE SAS), ein zugelassener, in Frankreich bei ORIAS unter Nr. 21008038 registrierter Versicherungsmakler. Sie vergleichen kostenlos bei Voyelis und schließen dann sicher online bei HelloSafe ab, das auch Zahlung und Kundenservice übernimmt. Voyelis ist die digitale Marketing- und Vergleichsplattform, die die Angebote zusammenführt.'],
            ['Ist der Vergleich kostenlos?', 'Ja. Der Vergleich ist kostenlos, und wir fragen weder nach Name noch nach E-Mail oder Telefonnummer. Der angezeigte Preis ist der Preis, den Sie bei HelloSafe zahlen.'],
            ['Wie werden die Angebote sortiert?', 'Der Vergleich wird von HelloSafe bereitgestellt. Standardmäßig sind die Angebote nach Preis geordnet; Sie können sie jederzeit nach Leistung sortieren. Voyelis hat keinen Einfluss auf die Reihenfolge.'],
            ['Kann ich mich auch noch versichern, wenn ich schon unterwegs bin?', 'Einige Versicherer akzeptieren Reisende, die bereits im Ausland sind, meist mit einer Wartezeit. Geben Sie Ihre tatsächlichen Daten ein; der Vergleich zeigt nur passende Angebote.'],
            ['An wen wende ich mich im Schadensfall?', 'An Ihren Versicherer oder dessen Assistance-Dienst, mit den Kontaktdaten aus Ihren Vertragsunterlagen. Bei Fragen zum Abschluss hilft HelloSafe.']
        ]
    },
    cta: {
        title: 'Vergleichen, bevor es losgeht',
        text: 'Sagen Sie uns, wohin, wann und mit wem Sie reisen, und vergleichen Sie die verfügbaren Leistungen für Ihre Reise.',
        button: 'Jetzt vergleichen',
        secure: 'Hier kostenlos vergleichen. Sicher online abschließen bei {partner}, einem zugelassenen Versicherungsmakler (ORIAS Nr. {orias}).',
        asideTitle: 'Bald unterwegs?',
        asideText: 'Sehen Sie die verfügbaren Policen für Ihre Reise und vergleichen Sie den Krankenschutz.'
    },
    compare: {
        title: 'Reiseversicherung vergleichen',
        description: 'Reiseversicherungen in Echtzeit vergleichen: Preise und Leistungen für Krankheitskosten, Rücktransport, Reiserücktritt und Gepäck. Kostenlos.',
        eyebrow: 'Vergleich',
        h1: 'Reiseversicherungen vergleichen',
        accent: 'in Echtzeit',
        intro: 'Geben Sie Ihre Reisedaten ein, sehen Sie die verfügbaren Policen und vergleichen Sie den Krankenschutz, nicht nur den Preis. Angebot und Abschluss erfolgen direkt hier, über HelloSafe.'
    },
    guides: {
        title: 'Ratgeber Reiseversicherung',
        description: 'Praktische Ratgeber zur Reiseversicherung: Leistungen, Reiserücktritt, Schengen-Visum, USA, Jahrespolicen, Kreditkarten und Kosten.',
        eyebrow: 'Ratgeber',
        h1: 'Reiseversicherung,',
        accent: 'klar erklärt',
        intro: 'Verständliche Ratgeber, um den richtigen Schutz zu wählen, typische Ausschlüsse zu vermeiden und zu wissen, was im Ernstfall zu tun ist.',
        all: 'Alle',
        minRead: 'Min. Lesezeit',
        inThisGuide: 'In diesem Ratgeber',
        faq: 'Häufige Fragen',
        keepReading: 'Weiterlesen',
        breadcrumbHome: 'Startseite',
        read: 'Ratgeber lesen',
        categories: { essentials: 'Grundlagen', cancellation: 'Reiserücktritt', destinations: 'Reiseziele', medical: 'Krankenschutz', 'trip-types': 'Reisearten', claims: 'Schadenfall', buying: 'Vor dem Abschluss', visas: 'Visum und Einreise', markets: 'Nach Wohnsitzland' }
    },
    about: {
        title: 'Über Voyelis',
        description: 'Voyelis ist eine digitale Marketing- und Vergleichsplattform für Reiseversicherungen. Die Policen verkauft HelloSafe. Kontakt: info@voyelis.com.',
        eyebrow: 'Über uns',
        h1: 'Reiseversicherungen vergleichen',
        accent: 'mit Urteilsvermögen',
        intro: 'Voyelis entstand aus einer einfachen Überzeugung: Eine Reiseversicherung ist nur so viel wert wie die Hilfe an dem Tag, an dem Sie sie brauchen. Darum stellen wir Schutz vor Preis.',
        p1: 'Voyelis ist eine <strong>digitale Marketing- und Informationsplattform</strong> für Reiseversicherungen, betrieben von {operator}, Teil der Ownizo-Gruppe. Wir veröffentlichen praktische Ratgeber und ermöglichen den Vergleich von Leistungen und Preisen mehrerer Versicherer auf einer Seite – in acht Sprachen.',
        p2: '<strong>Hier kostenlos vergleichen, sicher bei einem zugelassenen Makler abschließen.</strong> Die gezeigten Policen verkauft {partnerLegal} („{partner}“), ein in Frankreich bei ORIAS unter Nr. {orias} registrierter Versicherungsmakler. Wenn Sie ein Angebot wählen, erfolgen Abschluss, Zahlung und Kundenservice auf der Plattform von {partner}; Ihr Vertrag besteht mit dem im Angebot genannten Versicherer.',
        p3: 'Wir erhalten von {partner} eine Vergütung für jede über die Website abgeschlossene Police. Das ändert die Reihenfolge nie: Der Vergleich wird von HelloSafe bereitgestellt, und Sie können nach Preis oder nach Leistung sortieren.',
        cards: [
            ['Unabhängige Information', 'Ratgeber zu Leistungen, Reisezielen und Reiserücktritt – geschrieben, um beim Vergleich zu helfen.'],
            ['Mehrere Versicherer', 'Angebote mehrerer Versicherer, bereitgestellt von HelloSafe.'],
            ['Schutz zuerst', 'Krankenschutz im direkten Vergleich, IPID und Bedingungen immer sichtbar.'],
            ['Verkauf durch HelloSafe', 'Abschluss, Zahlung und Betreuung nach dem Kauf auf der HelloSafe-Plattform.']
        ],
        contactTitle: 'Kontakt',
        contactText: 'Fragen zur Website oder zu einer Partnerschaft? Schreiben Sie uns. Bei Fragen zu einer abgeschlossenen Police wenden Sie sich an HelloSafe oder Ihren Versicherer.',
        companyTitle: 'Unternehmen'
    },
    footer: {
        guides: 'Ratgeber',
        info: 'Informationen',
        compare: 'Versicherungen vergleichen',
        about: 'Über uns',
        terms: 'AGB',
        privacy: 'Datenschutzerklärung',
        cookies: 'Cookie-Richtlinie',
        notice: 'Impressum',
        cookieSettings: 'Cookie-Einstellungen',
        disclaimer:
            '{site} ist eine Marke der {operator} ({address}) und eine digitale Marketing- und Informationsplattform für Reiseversicherungen. {site} ist kein Versicherer, verkauft keine Versicherungen und tritt bei den gezeigten Verträgen nicht als Vermittler auf. Die Policen verkauft {partnerLegal} ({partner}), ein in Frankreich bei ORIAS unter Nr. {orias} registrierter Versicherungsmakler, bei dem Abschluss, Zahlung und Kundenservice erfolgen. {site} erhält von {partner} eine Vergütung für jede über die Website abgeschlossene Police. Leistungen, Summen und Ausschlüsse jeder Police ergeben sich aus dem IPID und den Allgemeinen und Besonderen Bedingungen.',
        rights: 'Alle Rechte vorbehalten.'
    },
    cookie: {
        title: 'Cookies',
        text: 'Wir nutzen nur unbedingt notwendigen Speicher und einen cookiefreien Besuchszähler. Mit Ihrer Erlaubnis speichern wir zusätzlich eine Sitzungskennung für Statistiken und nutzen ggf. Marketing-Cookies zur Kampagnenmessung. Sie können Ihre Wahl jederzeit ändern.',
        policy: 'Cookie-Richtlinie',
        customize: 'Anpassen',
        reject: 'Ablehnen',
        accept: 'Alle akzeptieren',
        prefs: 'Cookie-Einstellungen',
        necessary: 'Unbedingt notwendig',
        necessaryText: 'Speichern Ihre Wahl und sichern den Betrieb der Website. Immer aktiv.',
        analytics: 'Statistik',
        analyticsText: 'Aggregierte Messung der Website-Nutzung.',
        marketing: 'Marketing',
        marketingText: 'Kampagnenmessung und Werbung auf anderen Plattformen.',
        rejectAll: 'Alle ablehnen',
        save: 'Auswahl speichern',
        manage: 'Cookie-Einstellungen verwalten'
    },
    pwa: {
        install: 'App installieren',
        installShort: 'Installieren',
        iosTitle: 'Voyelis zum Home-Bildschirm hinzufügen',
        iosSteps: ['Tippen Sie in Safari auf „Teilen“', 'Wählen Sie „Zum Home-Bildschirm“', 'Tippen Sie auf „Hinzufügen“'],
        close: 'Schließen'
    },
    article: {
        author: 'Redaktion Voyelis',
        reviewed: 'Geprüft am',
        published: 'Veröffentlicht',
        sources: 'Quellen und weiterführende Informationen',
        sourcesNote: 'Regeln und Preise ändern sich: Prüfen Sie vor der Reise immer die offizielle Quelle und die Vertragsunterlagen (IPID und Bedingungen).',
        disclosureTitle: 'Wie Voyelis bezahlt wird',
        disclosureText: 'Sie vergleichen kostenlos bei Voyelis und schließen sicher bei HelloSafe ab, dem zugelassenen Makler, der die Policen verkauft. Die Angebote kommen in Echtzeit von HelloSafe, das uns für jede über die Website abgeschlossene Police eine Provision zahlt. Der Vergleich zeigt die Angebote, die HelloSafe für Ihre Reise bereitstellt, nicht den gesamten Markt. Sie können nach Preis oder nach Leistung sortieren; Voyelis hat keinen Einfluss auf die Reihenfolge.',
        disclosureLink: 'Über Voyelis'
    },
    insurance: {
        title: 'Reiseversicherung nach Reiseprofil',
        description: 'Reiseversicherung für Familien, Senioren, Studierende, digitale Nomaden, Langzeitreisen und Abenteuersport: worauf achten und live vergleichen.',
        eyebrow: 'Reiseversicherung',
        h1: 'Schutz, der passt',
        accent: 'zu Ihrer Art zu reisen',
        intro: 'Jedes Profil hat eigene Risiken: Alter, Reisedauer, Aktivitäten, Kinder. Wählen Sie Ihres, um zu sehen, worauf es ankommt, und die verfügbaren Angebote zu vergleichen.',
        cardCta: 'Ansehen und vergleichen',
        formEyebrow: 'Live-Vergleich',
        formTitle: 'Angebote für dieses Profil vergleichen',
        formIntro: 'Der Vergleich öffnet, wo möglich, mit der passenden Reiseart für dieses Profil. Ergänzen Sie Reiseziel, Daten und Alter, um die Angebote zu sehen und den Krankenschutz zu vergleichen.',
        guidesTitle: 'Passende Ratgeber'
    },
    simulator: {
        title: 'Rechner: Wie viel Auslandskrankenschutz brauche ich?',
        seoTitle: 'Rechner für den Auslandskrankenschutz',
        description: 'Schätzen Sie, welche Versicherungssumme für Krankheitskosten sinnvoll ist – nach Reiseziel, Dauer, Alter und Aktivitäten. Informatives Tool.',
        eyebrow: 'Rechner',
        h1: 'Wie viel Krankenschutz',
        accent: 'sollten Sie wählen?',
        intro: 'Beantworten Sie vier Fragen und erhalten Sie eine Orientierung für die Versicherungssumme sowie die Faktoren, die für Ihre Reise zählen. Es wird nichts gespeichert und es werden keine persönlichen Daten abgefragt.',
        destination: 'Hauptreiseziel',
        destinationPick: 'Land wählen',
        duration: 'Reisedauer (Tage)',
        age: 'Alter der ältesten Person',
        activities: 'Aktivitäten',
        activitiesNone: 'Üblicher Tourismus',
        activitiesAdventure: 'Abenteuersport (Ski, Tauchen, Trekking…)',
        preference: 'Gewünschtes Schutzniveau',
        prefEssential: 'Basis',
        prefBalanced: 'Ausgewogen',
        prefMaximum: 'Maximal',
        submit: 'Berechnen',
        resultTitle: 'Orientierung für die Versicherungssumme',
        resultIntro: 'Nach Ihren Angaben sollten Sie Tarife mit mindestens folgender Summe wählen:',
        unlimited: 'Unbegrenzt oder tatsächliche Kosten',
        repatriation: 'Dazu Rücktransport und medizinische Evakuierung nach tatsächlichen Kosten sowie Direktabrechnung mit dem Krankenhaus.',
        factorsTitle: 'Was diese Einschätzung beeinflusst',
        f_high: 'Sehr hohe Krankenhauspreise für Besucher in diesem Land: Gute Tarife bieten Summen in Millionenhöhe oder die tatsächlichen Kosten.',
        f_mid: 'Private Versorgung, die Reisende meist nutzen, ist teuer und verlangt oft eine Kostenzusage.',
        f_eu: 'In Europa ist staatliche Versorgung mit der EHIC teilweise zugänglich, sie zahlt aber nie Rücktransport oder Privatbehandlung.',
        f_remote: 'Abgelegenes Ziel oder Insel: Eine Evakuierung per Flugzeug in ein geeignetes Krankenhaus kann der größte Einzelposten sein.',
        f_age: 'Ab 65 steigt die Wahrscheinlichkeit einer Behandlung; manche Tarife begrenzen Leistungen oder schließen Vorerkrankungen aus: Altersgrenzen lesen.',
        f_long: 'Lange Reise: Prüfen Sie die maximale Dauer pro Reise und ob eine Verlängerung im Ausland möglich ist.',
        f_adventure: 'Abenteuersport ist oft ausgeschlossen, wenn Sie keine Option wählen; Höhe, Tiefe und Begleitpflichten prüfen.',
        f_max: 'Sie wünschen maximalen Schutz: Die Einschätzung wird um eine Stufe erhöht.',
        disclaimer: 'Unverbindliche Orientierung auf Basis allgemeiner Kostenfaktoren. Keine medizinische Empfehlung, kein Angebot und keine Garantie, dass eine bestimmte Summe ausreicht. Leistungen, Summen und Ausschlüsse stehen im IPID und in den Bedingungen jedes Tarifs.',
        compare: 'Tarife für diese Reise vergleichen',
        errDestination: 'Wählen Sie ein Reiseziel.'
    },
    mobileCta: 'Reiseversicherung vergleichen',
    legal: { updated: 'Stand', eyebrow: 'Rechtliches' },
    notFound: { title: 'Seite nicht gefunden', text: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', home: 'Zur Startseite' }
};

const fr: UI = {
    meta: {
        homeTitle: 'Voyelis — Comparateur d’assurance voyage',
        homeDescription:
            'Comparez les assurances voyage de plusieurs assureurs : frais médicaux, rapatriement, annulation et assistance 24 h/24. Gratuit, sans données personnelles.',
        skip: 'Aller au contenu'
    },
    brand: {
        slogan: 'Partez loin. Partez couvert.',
        tagline: 'Le comparateur d’assurances voyage qui place la protection avant le prix.'
    },
    nav: { compare: 'Comparer', guides: 'Guides', about: 'À propos', insurance: 'Assurance voyage', simulator: 'Simulateur frais médicaux', cta: 'Comparer les assurances', menu: 'Ouvrir le menu', language: 'Langue' },
    langSuggest: { text: 'Cette page existe aussi en français.', go: 'Changer', dismiss: 'Fermer' },
    home: {
        eyebrow: 'Comparateur d’assurance voyage',
        title: 'Partez loin.',
        accent: 'Partez couvert.',
        intro: 'Comparez les assurances voyage de plusieurs assureurs en quelques clics. Comparez d’abord la couverture médicale, pas seulement le prix — car le contrat le moins cher ne vaut rien s’il vous lâche dans un hôpital à l’étranger.',
        trust: ['Gratuit et sans données personnelles', 'Prix en temps réel de plusieurs assureurs', 'Documents contractuels avec chaque offre'],
        formTitle: 'Où partez-vous ?',
        stepsEyebrow: 'Comment ça marche',
        stepsTitle: 'Trois étapes,',
        stepsAccent: 'zéro paperasse',
        steps: [
            ['Décrivez votre voyage', 'Destination, dates, âge des voyageurs et, si vous le souhaitez, le prix du voyage pour la garantie annulation.'],
            ['Comparez les garanties', 'Les offres arrivent en quelques secondes et peuvent être triées par garanties. Rapatriement, annulation, bagages et responsabilité civile côte à côte.'],
            ['Souscrivez avec HelloSafe', 'Choisissez une offre et finalisez la souscription chez HelloSafe, le courtier agréé qui vend le contrat.']
        ],
        whyEyebrow: 'La protection d’abord',
        whyTitle: 'Une assurance voyage ne vaut que',
        whyAccent: 'le jour où vous en avez besoin',
        why: [
            ['La couverture médicale avant le prix', 'Une hospitalisation aux États-Unis, au Canada ou au Japon peut coûter plus cher que le voyage lui-même. Notre classement par défaut place en tête les plafonds médicaux les plus élevés.'],
            ['Un rapatriement qui fonctionne vraiment', 'Le rapatriement sanitaire est souvent la dépense la plus lourde. Nous indiquons s’il est pris en charge aux frais réels ou plafonné.'],
            ['Toutes les exclusions au grand jour', 'Chaque offre renvoie à son document d’information (IPID) et à ses conditions générales avant que vous ne décidiez.']
        ],
        coversEyebrow: 'Ce qu’il faut regarder',
        coversTitle: 'Les garanties qui',
        coversAccent: 'comptent vraiment',
        covers: [
            ['Frais médicaux à l’étranger', 'Hôpital, médecins, chirurgie et médicaments. Visez des plafonds élevés hors d’Europe.'],
            ['Rapatriement et évacuation', 'Transport médical vers votre domicile ou l’hôpital adapté le plus proche.'],
            ['Annulation de voyage', 'Remboursement des frais non remboursables si une maladie, un accident ou un imprévu familial vous empêche de partir.'],
            ['Bagages et retards', 'Bagages perdus, volés ou retardés et achats de première nécessité.'],
            ['Responsabilité civile', 'Dommages causés involontairement à autrui ou à ses biens.'],
            ['Assistance 24 h/24', 'Une ligne qui organise les soins, paie directement l’hôpital et parle votre langue.']
        ],
        typesEyebrow: 'Pour chaque voyage',
        typesTitle: 'Le bon contrat pour',
        typesAccent: 'votre voyage',
        types: [
            ['Vacances', 'Voyages ponctuels, city breaks et longs périples.', 'leisure'],
            ['Multivoyages annuelle', 'Un seul contrat pour tous les voyages de l’année.', 'annual'],
            ['Visa Schengen', 'Attestations acceptées par les consulats Schengen.', 'schengen'],
            ['Annulation seule', 'Protégez ce que vous avez déjà payé.', 'cancellation'],
            ['Étudiants et stagiaires', 'Études à l’étranger, Erasmus et stages.', 'study'],
            ['Nomades digitaux', 'Longs séjours et télétravail à l’étranger.', 'nomad']
        ],
        guidesEyebrow: 'Guides',
        guidesTitle: 'Avant de',
        guidesAccent: 'partir',
        guidesAll: 'Tous les guides',
        faqTitle: 'Questions fréquentes',
        faqs: [
            ['Qui vend les contrats que je compare sur Voyelis ?', 'HelloSafe (HELLO SAFE SAS), courtier en assurance immatriculé à l’ORIAS sous le n° 21008038. Vous comparez gratuitement sur Voyelis, puis vous souscrivez en ligne en toute sécurité avec HelloSafe, qui gère aussi le paiement et le service client. Voyelis est la plateforme de marketing digital et de comparaison qui réunit les offres.'],
            ['La comparaison est-elle gratuite ?', 'Oui. Comparer est gratuit et nous ne demandons ni nom, ni e-mail, ni téléphone. Le prix affiché est celui que vous payez chez HelloSafe.'],
            ['Comment les offres sont-elles classées ?', 'Le comparateur est fourni par HelloSafe. Par défaut, les offres sont affichées par prix et vous pouvez les trier par garanties à tout moment. Voyelis n’influence pas l’ordre.'],
            ['Puis-je m’assurer si je suis déjà parti ?', 'Certains assureurs acceptent les voyageurs déjà à l’étranger, généralement avec un délai de carence. Indiquez vos dates réelles : la comparaison n’affichera que les offres compatibles.'],
            ['Qui contacter en cas de sinistre ?', 'Votre assureur ou sa société d’assistance, avec les coordonnées figurant dans vos documents contractuels. HelloSafe peut vous aider pour toute question sur votre souscription.']
        ]
    },
    cta: {
        title: 'Comparez avant de partir',
        text: 'Indiquez où, quand et avec qui vous partez, et comparez les garanties disponibles pour votre voyage.',
        button: 'Comparer les assurances',
        secure: 'Comparez gratuitement ici. Souscription en ligne sécurisée avec {partner}, courtier en assurance immatriculé à l’ORIAS (n° {orias}).',
        asideTitle: 'Vous partez bientôt ?',
        asideText: 'Découvrez les contrats disponibles pour votre voyage et comparez leur couverture médicale.'
    },
    compare: {
        title: 'Comparer les assurances voyage',
        description: 'Comparez en temps réel les prix et garanties des assurances voyage : frais médicaux, rapatriement, annulation et bagages. Gratuit, sans données personnelles.',
        eyebrow: 'Comparer',
        h1: 'Comparez les assurances voyage',
        accent: 'en temps réel',
        intro: 'Renseignez votre voyage pour voir les contrats disponibles et comparer leur couverture médicale, pas seulement le prix. Devis et souscription se font ici même, via HelloSafe.'
    },
    guides: {
        title: 'Guides de l’assurance voyage',
        description: 'Guides pratiques sur l’assurance voyage : garanties, annulation, visa Schengen, États-Unis, contrats annuels, cartes bancaires et prix.',
        eyebrow: 'Guides',
        h1: 'L’assurance voyage,',
        accent: 'expliquée clairement',
        intro: 'Des guides simples pour choisir la bonne couverture, éviter les exclusions classiques et savoir quoi faire en cas de pépin.',
        all: 'Tous',
        minRead: 'min de lecture',
        inThisGuide: 'Dans ce guide',
        faq: 'Questions fréquentes',
        keepReading: 'À lire aussi',
        breadcrumbHome: 'Accueil',
        read: 'Lire le guide',
        categories: { essentials: 'Les bases', cancellation: 'Annulation', destinations: 'Destinations', medical: 'Santé', 'trip-types': 'Types de voyage', claims: 'Sinistres et imprévus', buying: 'Avant de souscrire', visas: 'Visas et entrée', markets: 'Par pays de résidence' }
    },
    about: {
        title: 'À propos de Voyelis',
        description: 'Voyelis est une plateforme de marketing digital et de comparaison d’assurances voyage. Les contrats sont vendus par HelloSafe. Contact : info@voyelis.com.',
        eyebrow: 'À propos',
        h1: 'Comparer l’assurance voyage',
        accent: 'avec discernement',
        intro: 'Voyelis est né d’une conviction simple : une assurance voyage ne vaut que l’assistance reçue le jour où l’on en a besoin. C’est pourquoi nous plaçons la protection avant le prix.',
        p1: 'Voyelis est une <strong>plateforme de marketing digital et d’information</strong> sur l’assurance voyage, exploitée par {operator}, société du groupe Ownizo. Nous publions des guides pratiques et permettons de comparer sur une seule page les garanties et les prix de plusieurs assureurs, en huit langues.',
        p2: '<strong>Comparez gratuitement ici, souscrivez en toute sécurité auprès d’un courtier immatriculé.</strong> Les contrats présentés sont commercialisés par {partnerLegal} (« {partner} »), courtier en assurance immatriculé à l’ORIAS sous le n° {orias}. Lorsque vous choisissez une offre, la souscription, le paiement et le service client ont lieu sur la plateforme {partner}, et votre contrat est conclu avec l’assureur indiqué dans l’offre.',
        p3: 'Nous sommes rémunérés par {partner} pour chaque contrat souscrit via le site. Cela ne modifie jamais l’ordre : le comparateur est fourni par HelloSafe, et vous pouvez trier les offres par prix ou par garanties.',
        cards: [
            ['Information indépendante', 'Des guides sur les garanties, les destinations et l’annulation, écrits pour vous aider à comparer.'],
            ['Plusieurs assureurs', 'Des offres de plusieurs assureurs, mises à disposition par HelloSafe.'],
            ['La protection d’abord', 'Couverture médicale comparée côte à côte, IPID et conditions toujours visibles.'],
            ['Vendu par HelloSafe', 'Souscription, paiement et suivi après-vente sur la plateforme HelloSafe.']
        ],
        contactTitle: 'Contact',
        contactText: 'Une question sur le site ou un partenariat ? Écrivez-nous. Pour toute question sur un contrat souscrit, contactez HelloSafe ou votre assureur.',
        companyTitle: 'Société'
    },
    footer: {
        guides: 'Guides',
        info: 'Informations',
        compare: 'Comparer les assurances',
        about: 'À propos',
        terms: 'Conditions générales d’utilisation',
        privacy: 'Politique de confidentialité',
        cookies: 'Politique cookies',
        notice: 'Mentions légales',
        cookieSettings: 'Paramètres des cookies',
        disclaimer:
            '{site} est une marque de {operator} ({address}) et une plateforme de marketing digital et d’information sur l’assurance voyage. {site} n’est pas un assureur, ne vend pas d’assurance et n’intervient pas comme intermédiaire dans les contrats présentés. Les contrats sont commercialisés par {partnerLegal} ({partner}), courtier en assurance immatriculé à l’ORIAS sous le n° {orias}, auprès duquel ont lieu la souscription, le paiement et le service client. {site} est rémunéré par {partner} pour chaque contrat souscrit via le site. Les garanties, plafonds et exclusions de chaque contrat figurent dans son IPID et ses conditions générales et particulières.',
        rights: 'Tous droits réservés.'
    },
    cookie: {
        title: 'Cookies',
        text: 'Nous n’utilisons que le stockage strictement nécessaire et un compteur de visites sans cookies. Avec votre accord, nous enregistrons aussi un identifiant de session à des fins statistiques et pouvons utiliser des cookies marketing pour mesurer nos campagnes. Vous pouvez modifier votre choix à tout moment.',
        policy: 'Politique cookies',
        customize: 'Personnaliser',
        reject: 'Refuser',
        accept: 'Tout accepter',
        prefs: 'Préférences cookies',
        necessary: 'Strictement nécessaires',
        necessaryText: 'Enregistrent votre choix et assurent le fonctionnement du site. Toujours actifs.',
        analytics: 'Statistiques',
        analyticsText: 'Mesure agrégée de l’utilisation du site.',
        marketing: 'Marketing',
        marketingText: 'Mesure des campagnes et publicité sur d’autres plateformes.',
        rejectAll: 'Tout refuser',
        save: 'Enregistrer mes choix',
        manage: 'Gérer mes préférences cookies'
    },
    pwa: {
        install: 'Installer l’application',
        installShort: 'Installer',
        iosTitle: 'Ajouter Voyelis à l’écran d’accueil',
        iosSteps: ['Touchez le bouton Partager dans Safari', 'Choisissez « Sur l’écran d’accueil »', 'Touchez « Ajouter »'],
        close: 'Fermer'
    },
    article: {
        author: 'Rédaction Voyelis',
        reviewed: 'Mis à jour le',
        published: 'Publié le',
        sources: 'Sources et pour aller plus loin',
        sourcesNote: 'Les règles et les prix évoluent : vérifiez toujours la source officielle et les documents du contrat (IPID et conditions) avant de partir.',
        disclosureTitle: 'Comment Voyelis est rémunéré',
        disclosureText: 'Vous comparez gratuitement sur Voyelis et souscrivez en toute sécurité avec HelloSafe, le courtier immatriculé qui vend les contrats. Les offres proviennent en temps réel de HelloSafe, qui nous verse une commission pour chaque contrat souscrit via le site. Le comparateur affiche les offres que HelloSafe propose pour votre voyage, pas l’ensemble du marché. Vous pouvez trier les offres par prix ou par garanties ; Voyelis n’influence pas l’ordre.',
        disclosureLink: 'À propos de Voyelis'
    },
    insurance: {
        title: 'Assurance voyage selon votre profil',
        description: 'Assurance voyage pour familles, seniors, étudiants, nomades digitaux, longs séjours et sports d’aventure : points à vérifier et comparaison en direct.',
        eyebrow: 'Assurance voyage',
        h1: 'Une protection adaptée',
        accent: 'à votre façon de voyager',
        intro: 'Chaque profil a ses risques : âge, durée, activités, enfants. Choisissez le vôtre pour voir ce qu’il faut vérifier et comparer les offres disponibles.',
        cardCta: 'Voir et comparer',
        formEyebrow: 'Comparaison en direct',
        formTitle: 'Comparer les offres pour ce profil',
        formIntro: 'Le comparateur s’ouvre, si possible, sur le type de voyage adapté à ce profil. Ajoutez destination, dates et âges pour voir les offres et comparer leur couverture médicale.',
        guidesTitle: 'Guides associés'
    },
    simulator: {
        title: 'Simulateur : quel plafond de frais médicaux pour votre voyage ?',
        seoTitle: 'Simulateur de plafond de frais médicaux',
        description: 'Estimez le plafond de frais médicaux à rechercher dans une assurance voyage selon la destination, la durée, l’âge et les activités. Outil informatif.',
        eyebrow: 'Simulateur',
        h1: 'Quel plafond de frais médicaux',
        accent: 'rechercher ?',
        intro: 'Répondez à quatre questions pour obtenir un plafond indicatif à rechercher et les facteurs qui comptent pour votre voyage. Rien n’est enregistré et aucune donnée personnelle n’est demandée.',
        destination: 'Destination principale',
        destinationPick: 'Choisissez un pays',
        duration: 'Durée du voyage (jours)',
        age: 'Âge du voyageur le plus âgé',
        activities: 'Activités',
        activitiesNone: 'Tourisme classique',
        activitiesAdventure: 'Sports d’aventure (ski, plongée, trek…)',
        preference: 'Niveau de protection souhaité',
        prefEssential: 'Essentiel',
        prefBalanced: 'Équilibré',
        prefMaximum: 'Maximal',
        submit: 'Estimer',
        resultTitle: 'Plafond de frais médicaux indicatif',
        resultIntro: 'D’après vos réponses, recherchez des contrats offrant au moins :',
        unlimited: 'Illimité ou frais réels',
        repatriation: 'Avec rapatriement et évacuation sanitaire aux frais réels, et paiement direct de l’hôpital par l’assureur.',
        factorsTitle: 'Ce qui pèse sur cette estimation',
        f_high: 'Prix hospitaliers très élevés pour les visiteurs dans ce pays : les bons contrats proposent des plafonds en millions ou aux frais réels.',
        f_mid: 'Les soins privés, utilisés le plus souvent par les voyageurs, sont chers et peuvent exiger une garantie de paiement.',
        f_eu: 'En Europe, les soins publics sont en partie accessibles avec la carte européenne d’assurance maladie, qui ne paie jamais le rapatriement ni le privé.',
        f_remote: 'Destination isolée ou insulaire : l’évacuation aérienne vers un hôpital adapté peut être le poste le plus coûteux.',
        f_age: 'Après 65 ans, la probabilité de soins augmente et certains contrats plafonnent ou excluent des pathologies : lisez les limites d’âge.',
        f_long: 'Long voyage : vérifiez la durée maximale par séjour et la possibilité de prolonger depuis l’étranger.',
        f_adventure: 'Les sports d’aventure sont souvent exclus sans option ; vérifiez altitude, profondeur et encadrement exigés.',
        f_max: 'Vous préférez une protection maximale : l’estimation est relevée d’un niveau.',
        disclaimer: 'Estimation indicative fondée sur des facteurs de coût généraux. Ce n’est ni une recommandation médicale, ni un devis, ni une garantie qu’un plafond suffira. Garanties, plafonds et exclusions figurent dans l’IPID et les conditions de chaque contrat.',
        compare: 'Comparer les contrats pour ce voyage',
        errDestination: 'Choisissez un pays de destination.'
    },
    mobileCta: 'Comparer les assurances voyage',
    legal: { updated: 'Dernière mise à jour', eyebrow: 'Informations légales' },
    notFound: { title: 'Page introuvable', text: 'La page que vous cherchez n’existe pas ou a été déplacée.', home: 'Retour à l’accueil' }
};

const es: UI = {
    meta: {
        homeTitle: 'Voyelis — Compara seguros de viaje',
        homeDescription:
            'Compara seguros de viaje de varias aseguradoras: gastos médicos, repatriación, cancelación y asistencia 24 h. Gratis y sin datos personales.',
        skip: 'Ir al contenido'
    },
    brand: {
        slogan: 'Viaja más lejos. Siempre cubierto.',
        tagline: 'El comparador de seguros de viaje que pone la protección por delante del precio.'
    },
    nav: { compare: 'Comparar', guides: 'Guías', about: 'Quiénes somos', insurance: 'Seguro de viaje', simulator: 'Simulador de cobertura médica', cta: 'Comparar seguros', menu: 'Abrir menú', language: 'Idioma' },
    langSuggest: { text: 'Esta página también está en español.', go: 'Cambiar', dismiss: 'Cerrar' },
    home: {
        eyebrow: 'Comparador de seguros de viaje',
        title: 'Viaja más lejos.',
        accent: 'Siempre cubierto.',
        intro: 'Compara seguros de viaje de varias aseguradoras en pocos clics. Compara primero la cobertura médica, no solo el precio, porque la póliza más barata no vale nada si te falla en un hospital en el extranjero.',
        trust: ['Gratis y sin datos personales', 'Precios en tiempo real de varias aseguradoras', 'Documentación de la póliza en cada oferta'],
        formTitle: '¿A dónde viajas?',
        stepsEyebrow: 'Cómo funciona',
        stepsTitle: 'Tres pasos,',
        stepsAccent: 'sin papeleo',
        steps: [
            ['Describe tu viaje', 'Destino, fechas, edad de los viajeros y, si quieres, el coste del viaje para la cobertura de cancelación.'],
            ['Compara las coberturas', 'Las ofertas llegan en segundos y puedes ordenarlas por coberturas. Repatriación, cancelación, equipaje y responsabilidad civil, lado a lado.'],
            ['Contrata con HelloSafe', 'Elige una oferta y completa la contratación en HelloSafe, el corredor autorizado que vende la póliza.']
        ],
        whyEyebrow: 'La protección primero',
        whyTitle: 'Un seguro de viaje vale lo que vale',
        whyAccent: 'el día que lo necesitas',
        why: [
            ['Cobertura médica antes que precio', 'Una hospitalización en Estados Unidos, Canadá o Japón puede costar más que el propio viaje. Nuestro orden por defecto pone arriba los límites médicos más altos.'],
            ['Una repatriación que funciona', 'El traslado sanitario a casa suele ser el gasto más alto. Mostramos si está cubierto a coste real o con límite.'],
            ['Todas las exclusiones a la vista', 'Cada oferta enlaza su documento de información (IPID) y sus condiciones generales antes de que decidas.']
        ],
        coversEyebrow: 'En qué fijarse',
        coversTitle: 'Las coberturas que',
        coversAccent: 'de verdad importan',
        covers: [
            ['Gastos médicos en el extranjero', 'Hospital, médicos, cirugía y medicamentos. Busca límites altos fuera de Europa.'],
            ['Repatriación y evacuación', 'Traslado sanitario a casa o al hospital adecuado más cercano.'],
            ['Cancelación del viaje', 'Reembolso de gastos no recuperables si una enfermedad, un accidente o un imprevisto familiar te impide viajar.'],
            ['Equipaje y retrasos', 'Equipaje perdido, robado o retrasado y compras de primera necesidad.'],
            ['Responsabilidad civil', 'Daños que causes sin querer a otras personas o a sus bienes.'],
            ['Asistencia 24 h', 'Un teléfono que organiza la atención, paga directamente al hospital y habla tu idioma.']
        ],
        typesEyebrow: 'Para cada viaje',
        typesTitle: 'La póliza adecuada para',
        typesAccent: 'tu viaje',
        types: [
            ['Vacaciones', 'Viajes puntuales, escapadas y grandes viajes.', 'leisure'],
            ['Anual multiviaje', 'Una sola póliza para todos los viajes del año.', 'annual'],
            ['Visado Schengen', 'Certificados aceptados por los consulados Schengen.', 'schengen'],
            ['Solo cancelación', 'Protege lo que ya has pagado.', 'cancellation'],
            ['Estudiantes y prácticas', 'Estudios en el extranjero, Erasmus y prácticas.', 'study'],
            ['Nómadas digitales', 'Estancias largas y teletrabajo en el extranjero.', 'nomad']
        ],
        guidesEyebrow: 'Guías',
        guidesTitle: 'Antes de',
        guidesAccent: 'salir',
        guidesAll: 'Todas las guías',
        faqTitle: 'Preguntas frecuentes',
        faqs: [
            ['¿Quién vende las pólizas que comparo en Voyelis?', 'HelloSafe (HELLO SAFE SAS), corredor de seguros inscrito en Francia en el ORIAS con el n.º 21008038. Comparas gratis en Voyelis y contratas online de forma segura con HelloSafe, que también gestiona el pago y la atención al cliente. Voyelis es la plataforma de marketing digital y comparación que reúne las ofertas.'],
            ['¿La comparación es gratuita?', 'Sí. Comparar es gratis y no pedimos nombre, email ni teléfono. El precio que ves es el que pagas en HelloSafe.'],
            ['¿Cómo se ordenan las ofertas?', 'El comparador lo ofrece HelloSafe. Por defecto, las ofertas se muestran por precio y puedes ordenarlas por coberturas cuando quieras. Voyelis no influye en el orden.'],
            ['¿Puedo contratar si ya estoy de viaje?', 'Algunas aseguradoras aceptan viajeros que ya están en el extranjero, normalmente con un periodo de carencia. Indica tus fechas reales y la comparación solo mostrará las ofertas que las admiten.'],
            ['¿A quién acudo si tengo un siniestro?', 'A tu aseguradora o a su compañía de asistencia, con los datos de contacto de la documentación de tu póliza. HelloSafe puede ayudarte con dudas sobre la contratación.']
        ]
    },
    cta: {
        title: 'Compara antes de salir',
        text: 'Dinos a dónde, cuándo y con quién viajas, y compara las coberturas disponibles para tu viaje.',
        button: 'Comparar seguros',
        secure: 'Compara gratis aquí. Contratación online segura con {partner}, corredor de seguros registrado (ORIAS n.º {orias}).',
        asideTitle: '¿Viajas pronto?',
        asideText: 'Consulta las pólizas disponibles para tu viaje y compara su cobertura médica.'
    },
    compare: {
        title: 'Comparar seguros de viaje',
        description: 'Compara en tiempo real precios y coberturas de seguros de viaje: gastos médicos, repatriación, cancelación y equipaje. Gratis y sin datos personales.',
        eyebrow: 'Comparar',
        h1: 'Compara seguros de viaje',
        accent: 'en tiempo real',
        intro: 'Introduce los datos de tu viaje para ver las pólizas disponibles y comparar su cobertura médica, no solo el precio. La cotización y la contratación se hacen aquí mismo, a través de HelloSafe.'
    },
    guides: {
        title: 'Guías de seguros de viaje',
        description: 'Guías prácticas sobre seguros de viaje: coberturas, cancelación, visado Schengen, Estados Unidos, pólizas anuales, tarjetas de crédito y precios.',
        eyebrow: 'Guías',
        h1: 'El seguro de viaje,',
        accent: 'explicado con claridad',
        intro: 'Guías sencillas para elegir la cobertura adecuada, evitar las exclusiones típicas y saber qué hacer si algo sale mal.',
        all: 'Todas',
        minRead: 'min de lectura',
        inThisGuide: 'En esta guía',
        faq: 'Preguntas frecuentes',
        keepReading: 'Sigue leyendo',
        breadcrumbHome: 'Inicio',
        read: 'Leer la guía',
        categories: { essentials: 'Lo básico', cancellation: 'Cancelación', destinations: 'Destinos', medical: 'Salud', 'trip-types': 'Tipos de viaje', claims: 'Siniestros e imprevistos', buying: 'Antes de contratar', visas: 'Visados y entrada', markets: 'Por país de residencia' }
    },
    about: {
        title: 'Quiénes somos',
        description: 'Voyelis es una plataforma de marketing digital y comparación de seguros de viaje. Las pólizas las vende HelloSafe. Contacto: info@voyelis.com.',
        eyebrow: 'Quiénes somos',
        h1: 'Seguros de viaje comparados',
        accent: 'con criterio',
        intro: 'Voyelis nació de una convicción sencilla: un seguro de viaje solo vale la asistencia que recibes el día que la necesitas. Por eso ponemos la protección por delante del precio.',
        p1: 'Voyelis es una <strong>plataforma de marketing digital e información</strong> sobre seguros de viaje, gestionada por {operator}, empresa del grupo Ownizo. Publicamos guías prácticas y permitimos comparar en una sola página las coberturas y los precios de varias aseguradoras, en ocho idiomas.',
        p2: '<strong>Compara gratis aquí y contrata de forma segura con un corredor registrado.</strong> Las pólizas que se muestran las comercializa {partnerLegal} («{partner}»), corredor de seguros inscrito en Francia en el ORIAS con el n.º {orias}. Cuando eliges una oferta, la contratación, el pago y la atención al cliente se realizan en la plataforma de {partner}, y tu contrato es con la aseguradora indicada en la oferta.',
        p3: 'Recibimos de {partner} una remuneración por cada póliza contratada a través del sitio. Eso nunca cambia el orden: el comparador lo ofrece HelloSafe, y puedes ordenar las ofertas por precio o por coberturas.',
        cards: [
            ['Información independiente', 'Guías sobre coberturas, destinos y cancelación, escritas para ayudarte a comparar.'],
            ['Varias aseguradoras', 'Ofertas de varias aseguradoras, puestas a disposición por HelloSafe.'],
            ['La protección primero', 'Cobertura médica comparada lado a lado, con el IPID y las condiciones a la vista.'],
            ['Venta por HelloSafe', 'Contratación, pago y atención posventa en la plataforma de HelloSafe.']
        ],
        contactTitle: 'Contacto',
        contactText: '¿Preguntas sobre el sitio o una colaboración? Escríbenos. Para dudas sobre una póliza contratada, contacta con HelloSafe o con tu aseguradora.',
        companyTitle: 'Empresa'
    },
    footer: {
        guides: 'Guías',
        info: 'Información',
        compare: 'Comparar seguros',
        about: 'Quiénes somos',
        terms: 'Términos y condiciones',
        privacy: 'Política de privacidad',
        cookies: 'Política de cookies',
        notice: 'Aviso legal',
        cookieSettings: 'Configuración de cookies',
        disclaimer:
            '{site} es una marca de {operator} ({address}) y una plataforma de marketing digital e información sobre seguros de viaje. {site} no es una aseguradora, no vende seguros y no actúa como mediador en los contratos que se muestran. Las pólizas las comercializa {partnerLegal} ({partner}), corredor de seguros inscrito en Francia en el ORIAS con el n.º {orias}, con quien se realizan la contratación, el pago y la atención al cliente. {site} recibe de {partner} una remuneración por cada póliza contratada a través del sitio. Las coberturas, límites y exclusiones de cada póliza figuran en su IPID y en sus condiciones generales y particulares.',
        rights: 'Todos los derechos reservados.'
    },
    cookie: {
        title: 'Cookies',
        text: 'Solo usamos el almacenamiento estrictamente necesario y un contador de visitas sin cookies. Con tu permiso, guardamos también un identificador de sesión para estadísticas y podemos usar cookies de marketing para medir campañas. Puedes cambiar tu elección cuando quieras.',
        policy: 'Política de cookies',
        customize: 'Personalizar',
        reject: 'Rechazar',
        accept: 'Aceptar todas',
        prefs: 'Preferencias de cookies',
        necessary: 'Estrictamente necesarias',
        necessaryText: 'Guardan tu elección y aseguran el funcionamiento del sitio. Siempre activas.',
        analytics: 'Estadísticas',
        analyticsText: 'Medición agregada del uso del sitio.',
        marketing: 'Marketing',
        marketingText: 'Medición de campañas y publicidad en otras plataformas.',
        rejectAll: 'Rechazar todas',
        save: 'Guardar preferencias',
        manage: 'Gestionar preferencias de cookies'
    },
    pwa: {
        install: 'Instalar la app',
        installShort: 'Instalar',
        iosTitle: 'Añade Voyelis a tu pantalla de inicio',
        iosSteps: ['Toca el botón Compartir en Safari', 'Elige «Añadir a pantalla de inicio»', 'Toca «Añadir»'],
        close: 'Cerrar'
    },
    article: {
        author: 'Equipo editorial de Voyelis',
        reviewed: 'Revisado el',
        published: 'Publicado el',
        sources: 'Fuentes y más información',
        sourcesNote: 'Las normas y los precios cambian: comprueba siempre la fuente oficial y los documentos de la póliza (IPID y condiciones) antes de viajar.',
        disclosureTitle: 'Cómo se remunera Voyelis',
        disclosureText: 'Comparas gratis en Voyelis y contratas de forma segura con HelloSafe, el corredor registrado que vende las pólizas. Las ofertas llegan en tiempo real de HelloSafe, que nos paga una comisión por cada póliza contratada a través del sitio. El comparador muestra las ofertas que HelloSafe pone a disposición para tu viaje, no todo el mercado. Puedes ordenarlas por precio o por coberturas; Voyelis no influye en el orden.',
        disclosureLink: 'Quiénes somos'
    },
    insurance: {
        title: 'Seguro de viaje según tu perfil',
        description: 'Seguro de viaje para familias, mayores, estudiantes, nómadas digitales, estancias largas y deportes de aventura: qué revisar y comparación en directo.',
        eyebrow: 'Seguro de viaje',
        h1: 'Una protección a la medida',
        accent: 'de tu forma de viajar',
        intro: 'Cada perfil tiene sus riesgos: edad, duración, actividades, niños. Elige el tuyo para ver qué revisar y comparar las ofertas disponibles.',
        cardCta: 'Ver y comparar',
        formEyebrow: 'Comparación en directo',
        formTitle: 'Comparar ofertas para este perfil',
        formIntro: 'El comparador se abre, cuando es posible, con el tipo de viaje adecuado para este perfil. Añade destino, fechas y edades para ver las ofertas y comparar su cobertura médica.',
        guidesTitle: 'Guías relacionadas'
    },
    simulator: {
        title: 'Simulador: ¿cuánta cobertura médica necesitas en tu seguro de viaje?',
        seoTitle: 'Simulador de cobertura médica de viaje',
        description: 'Calcula el límite de gastos médicos orientativo para tu seguro de viaje según destino, duración, edad y actividades. Herramienta informativa.',
        eyebrow: 'Simulador',
        h1: '¿Cuánta cobertura médica',
        accent: 'deberías buscar?',
        intro: 'Responde a cuatro preguntas y obtén un límite orientativo de gastos médicos y los factores que importan en tu viaje. No se guarda nada ni se piden datos personales.',
        destination: 'Destino principal',
        destinationPick: 'Elige un país',
        duration: 'Duración del viaje (días)',
        age: 'Edad del viajero de más edad',
        activities: 'Actividades',
        activitiesNone: 'Turismo habitual',
        activitiesAdventure: 'Deportes de aventura (esquí, buceo, trekking…)',
        preference: 'Nivel de protección que prefieres',
        prefEssential: 'Básico',
        prefBalanced: 'Equilibrado',
        prefMaximum: 'Máximo',
        submit: 'Calcular',
        resultTitle: 'Límite médico orientativo',
        resultIntro: 'Según tus respuestas, busca pólizas con al menos:',
        unlimited: 'Ilimitado o gastos reales',
        repatriation: 'Además, repatriación y evacuación médica por el coste real, y pago directo del hospital por la aseguradora.',
        factorsTitle: 'Qué influye en esta estimación',
        f_high: 'Precios hospitalarios muy altos para visitantes en este país: las buenas pólizas ofrecen límites millonarios o por gasto real.',
        f_mid: 'La sanidad privada, la que suelen usar los viajeros, es cara y puede exigir garantía de pago.',
        f_eu: 'En Europa, la sanidad pública es en parte accesible con la Tarjeta Sanitaria Europea, que nunca paga la repatriación ni la privada.',
        f_remote: 'Destino remoto o insular: la evacuación aérea a un hospital adecuado puede ser el mayor gasto.',
        f_age: 'A partir de 65 años aumenta la probabilidad de atención médica y algunas pólizas limitan coberturas o excluyen patologías: revisa los límites de edad.',
        f_long: 'Viaje largo: comprueba la duración máxima por viaje y si se puede ampliar desde el extranjero.',
        f_adventure: 'Los deportes de aventura suelen estar excluidos sin una opción; revisa altitud, profundidad y requisitos de guía.',
        f_max: 'Prefieres la máxima protección: la estimación sube un nivel.',
        disclaimer: 'Estimación orientativa basada en factores de coste generales. No es una recomendación médica, ni un presupuesto, ni garantiza que un límite sea suficiente. Coberturas, límites y exclusiones figuran en el IPID y las condiciones de cada póliza.',
        compare: 'Comparar pólizas para este viaje',
        errDestination: 'Elige un país de destino.'
    },
    mobileCta: 'Comparar seguros de viaje',
    legal: { updated: 'Última actualización', eyebrow: 'Legal' },
    notFound: { title: 'Página no encontrada', text: 'La página que buscas no existe o se ha movido.', home: 'Volver al inicio' }
};

export const UI_STRINGS: Record<Locale, UI> = { en, de, fr, es, nl, pl, sv, da };

const SENIOR_COPY: Record<Locale, [string, string, string, string]> = {
  "en": [
    "Senior travel insurance",
    "Travel with confidence",
    "At every age.",
    "Compare eligible travel insurance for travellers over 60, 65, 70, 75, 80, 85 and 90. Check medical limits, repatriation, cancellation and pre-existing condition exclusions. Availability depends on age, residence and policy terms."
  ],
  "de": [
    "Reiseversicherung für Senioren",
    "Sicher reisen",
    "In jedem Alter.",
    "Vergleichen Sie Reiseversicherungen ab 60, 65, 70, 75, 80, 85 und 90 Jahren. Prüfen Sie Krankenschutz, Rücktransport, Reiserücktritt und Ausschlüsse bei Vorerkrankungen. Angebote hängen von Alter, Wohnsitz und Bedingungen ab."
  ],
  "fr": [
    "Assurance voyage senior",
    "Voyagez sereinement",
    "À tout âge.",
    "Comparez les assurances voyage dès 60, 65, 70, 75, 80, 85 et 90 ans. Vérifiez les frais médicaux, le rapatriement, l’annulation et les exclusions liées aux maladies préexistantes. Les offres dépendent de l’âge, du domicile et des conditions."
  ],
  "es": [
    "Seguro de viaje para mayores",
    "Viaja con tranquilidad",
    "A cualquier edad.",
    "Compara seguros de viaje desde los 60, 65, 70, 75, 80, 85 y 90 años. Revisa gastos médicos, repatriación, cancelación y exclusiones por enfermedades preexistentes. La disponibilidad depende de la edad, residencia y condiciones."
  ],
  "nl": [
    "Reisverzekering voor senioren",
    "Reis met vertrouwen",
    "Op elke leeftijd.",
    "Vergelijk reisverzekeringen vanaf 60, 65, 70, 75, 80, 85 en 90 jaar. Controleer medische kosten, repatriëring, annulering en uitsluitingen voor bestaande aandoeningen. Aanbod hangt af van leeftijd, woonland en voorwaarden."
  ],
  "pl": [
    "Ubezpieczenie podróżne dla seniorów",
    "Podróżuj spokojnie",
    "W każdym wieku.",
    "Porównaj ubezpieczenia podróżne dla osób po 60, 65, 70, 75, 80, 85 i 90 roku życia. Sprawdź koszty leczenia, transport medyczny, rezygnację i wyłączenia chorób przewlekłych. Dostępność zależy od wieku, kraju zamieszkania i warunków."
  ],
  "sv": [
    "Reseförsäkring för seniorer",
    "Res med trygghet",
    "I alla åldrar.",
    "Jämför reseförsäkringar från 60, 65, 70, 75, 80, 85 och 90 år. Kontrollera sjukvård, hemtransport, avbeställning och undantag för befintliga sjukdomar. Utbudet beror på ålder, bosättningsland och villkor."
  ],
  "da": [
    "Rejseforsikring for seniorer",
    "Rejs med tryghed",
    "I alle aldre.",
    "Sammenlign rejseforsikringer fra 60, 65, 70, 75, 80, 85 og 90 år. Tjek sygdomsdækning, hjemtransport, afbestilling og undtagelser for eksisterende sygdomme. Tilbud afhænger af alder, bopæl og vilkår."
  ]
};
export const t = (locale: Locale): UI => {
    const base = UI_STRINGS[locale];
    const [label, title, accent, intro] = SENIOR_COPY[locale];
    return { ...base, meta: { ...base.meta, homeTitle: 'Voyelis — ' + label, homeDescription: intro }, brand: { ...base.brand, slogan: title + '. ' + accent, tagline: label }, home: { ...base.home, eyebrow: label, title, accent, intro, types: base.home.types.filter((entry) => !['study', 'nomad'].includes(entry[2])) }, insurance: { ...base.insurance, title: label, eyebrow: label, h1: title, accent, intro, description: intro }, compare: { ...base.compare, title: label, eyebrow: label, h1: title, accent, intro, description: intro }, about: { ...base.about, title: 'Voyelis — ' + label, eyebrow: label, h1: title, accent, intro, description: intro } };
};

/** Replaces {placeholders} in a string. */
export function fill(template: string, values: Record<string, string>): string {
    return template.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? `{${k}}`);
}
