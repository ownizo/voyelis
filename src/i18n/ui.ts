import type { Locale } from './routes';
import { nl } from './ui-nl';
import { pl } from './ui-pl';
import { sv } from './ui-sv';
import { da } from './ui-da';

// Interface strings in every language. The English object defines the shape; the others must match it.

const en = {
    meta: {
        homeTitle: 'Travel Insurance Comparison: Cover & Prices | Voyelis',
        homeDescription:
            'Compare travel insurance prices, medical cover, exclusions and cancellation options for your age, destination and dates. Free comparison.',
        skip: 'Skip to content'
    },
    brand: {
        slogan: 'Go further. Fully covered.',
        tagline: 'The travel insurance comparison that puts protection before price.'
    },
    nav: { compare: 'Compare', guides: 'Guides', about: 'About us', insurance: 'Travel insurance', simulator: 'Medical cover calculator', cta: 'See my price', menu: 'Open menu', language: 'Language' },
    langSuggest: { text: 'This page is also available in English.', go: 'Switch', dismiss: 'Dismiss' },
    home: {
        eyebrow: 'Compare cover before you travel',
        title: 'Find travel insurance',
        accent: 'that fits your trip',
        intro: 'Start with your destination, travel dates and age. Compare available prices alongside medical limits, cancellation options and exclusions, rather than choosing a policy on price alone. The comparison is free and does not ask for your name or telephone number.',
        trust: ['Free comparison without a name or phone number', 'Compare available offers from several insurers', 'Review the policy documents before choosing'],
        formTitle: 'See my price',
        broker: 'Policies are sold by HelloSafe, a regulated insurance broker (ORIAS no. 21008038). We earn a commission if you buy, at no extra cost to you.',
        brokerMore: 'How Voyelis is paid',
        stepsEyebrow: 'How to compare',
        stepsTitle: 'Start with the trip,',
        stepsAccent: 'then compare the cover',
        steps: [
            ['Give the details of your journey', 'Enter where you live, where you are travelling, the dates and each traveller’s age. If cancellation cover matters, include the trip cost.'],
            ['Read the offers side by side', 'Check the medical limit, excess, repatriation, cancellation and relevant exclusions. Sort the available offers by cover or price.'],
            ['Choose and book through HelloSafe', 'If an offer meets your needs, review its documents and complete the insurance purchase with HelloSafe, the broker.']
        ],
        whyEyebrow: 'What makes a useful comparison?',
        whyTitle: 'Look beyond the premium,',
        whyAccent: 'especially for longer or senior trips',
        why: [
            ['Medical limits for your destination', 'Think about how you would pay for treatment abroad. Check the medical limit, excess and conditions rather than assuming a policy covers every emergency.'],
            ['Repatriation and coordination of care', 'Read how emergency transport is arranged, what amount is covered and when the assistance service must authorise treatment or transport.'],
            ['Age, existing conditions and exclusions', 'If you are travelling in retirement or have a medical history, confirm the age and trip-duration limits, what you must declare and how the contract handles existing conditions.']
        ],
        coversEyebrow: 'Check the contract',
        coversTitle: 'Which benefits matter',
        coversAccent: 'for your plans?',
        covers: [
            ['Medical expenses abroad', 'Check eligible emergency treatment, hospitals, consultations, medicines, the limit and any excess.'],
            ['Repatriation and evacuation', 'Check eligibility for medical transport and who decides when or where it is arranged.'],
            ['Trip cancellation', 'Check the listed reasons, limits and non-refundable costs that may be eligible for reimbursement.'],
            ['Baggage and delays', 'Look at the covered events, item limits, proof requirements and delay thresholds.'],
            ['Personal liability', 'Check what accidental damage to other people or their property the contract covers.'],
            ['Assistance 24/7', 'Keep the assistance contact details accessible and check the procedure for authorisation or payment of eligible expenses.']
        ],
        typesEyebrow: 'Choose by traveller and trip',
        typesTitle: 'Find the right starting point',
        typesAccent: 'for your situation',
        types: [
            ['Senior travellers', 'Check age eligibility, medical history and trip duration before choosing cover.', 'product:senior|leisure'],
            ['Holidays', 'Compare a policy for a city break, a holiday or a longer single trip.', 'leisure'],
            ['Annual multi-trip', 'Check whether an annual policy fits your destinations and each planned trip length.', 'annual'],
            ['Schengen visa', 'Check the visa requirements and whether the insurance certificate meets them.', 'schengen'],
            ['Cancellation only', 'Check the prepaid, non-refundable expenses and covered cancellation reasons.', 'cancellation'],
            ['Students and interns', 'Compare options for studying abroad, Erasmus or internships.', 'study'],
            ['Digital nomads', 'Check suitable options and eligibility for long stays and remote work abroad.', 'nomad']
        ],
        guidesEyebrow: 'Practical guides',
        guidesTitle: 'Know what to check',
        guidesAccent: 'before you book',
        guidesAll: 'Explore all guides',
        faqTitle: 'Questions before comparing travel insurance',
        faqs: [
            ['Who sells the insurance compared on Voyelis?', 'HelloSafe (HELLO SAFE SAS), a regulated insurance broker registered in France with ORIAS no. 21008038, handles the insurance purchase, payment and customer service. Voyelis is a digital marketing and comparison platform that brings offers together.'],
            ['Does it cost anything to compare?', 'No. The comparison is free and we do not ask for your name or telephone number. You can optionally leave an email address after seeing offers if you want a reminder.'],
            ['Can I sort offers by medical cover?', 'The comparison is provided by HelloSafe. Offers are listed by price by default, and you can sort them by cover at any time. Voyelis does not influence the order.'],
            ['What if I have already started my trip?', 'Some insurers accept travellers who are already abroad, usually subject to a waiting period. Enter your actual departure and return dates to check available offers and their terms.'],
            ['Whom do I contact for a claim or emergency?', 'Use the insurer or assistance company contact details in your policy documents. HelloSafe can help with questions about the insurance purchase.']
        ]
    },
    cta: {
        title: 'Compare before you go',
        text: 'Tell us where you are going, when and with whom, and compare the cover available for your trip.',
        button: 'See my price',
        secure: 'The price you see is the price you pay.',
        asideTitle: 'Travelling soon?',
        asideText: 'See the policies available for your trip and compare their medical cover.'
    },
    lead: {
        title: 'Not ready to buy? Get 5% off',
        text: 'Leave your email and we\'ll send you this comparison and a promo code for 5% off HelloSafe\'s service fee. No phone calls, no newsletter.',
        placeholder: 'Email address',
        button: 'Email me my 5% code',
        thanks: 'Done. Check your inbox for the link back to this comparison and your code.',
        error: 'Enter a valid email address.',
        privacy: 'We use your address only to send this comparison and one reminder about it, then delete it after 30 days.'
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
        p1: 'Voyelis is a <strong>digital marketing and information platform</strong> for travel insurance, run by {operator}, part of the Ownizo group. We publish practical guides and let you compare the cover and prices of several insurers on one page, in eight languages.',
        p2: '<strong>Compare here for free, buy securely from a licensed broker.</strong> The policies shown are sold by {partnerLegal} ("{partner}"), an insurance broker registered in France with ORIAS under no. {orias}. When you choose an offer, purchase, payment and customer service take place on the {partner} platform, and your contract is with the insurer named in the offer.',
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
        homeTitle: 'Reiseversicherung vergleichen: mehrere Versicherer | Voyelis',
        homeDescription:
            'Reiseversicherungen mehrerer Versicherer vergleichen: Krankenschutz, Rücktransport, Reiserücktritt und Assistance. Kostenlos, ohne persönliche Daten.',
        skip: 'Zum Inhalt springen'
    },
    brand: {
        slogan: 'Weiter reisen. Rundum geschützt.',
        tagline: 'Der Reiseversicherungsvergleich, bei dem Schutz vor Preis kommt.'
    },
    nav: { compare: 'Vergleich', guides: 'Ratgeber', about: 'Über uns', insurance: 'Reiseversicherung', simulator: 'Krankenschutz-Rechner', cta: 'Meinen Preis sehen', menu: 'Menü öffnen', language: 'Sprache' },
    langSuggest: { text: 'Diese Seite gibt es auch auf Deutsch.', go: 'Wechseln', dismiss: 'Schließen' },
    home: {
        eyebrow: 'Reiseversicherungsvergleich',
        title: 'Reiseversicherung vergleichen',
        accent: 'bei mehreren Versicherern in wenigen Minuten',
        intro: 'Preise in Echtzeit, Krankenschutz-Limits und Ausschlüsse im direkten Vergleich. Kostenlos, ohne persönliche Daten – und der angezeigte Preis ist der Preis, den Sie zahlen.',
        trust: ['Kostenlos und ohne persönliche Daten', 'Echtzeitpreise mehrerer Versicherer', 'Vertragsunterlagen bei jedem Angebot'],
        formTitle: 'Meinen Preis sehen',
        broker: 'Die Policen vermittelt HelloSafe, ein regulierter Versicherungsmakler (ORIAS-Nr. 21008038). Wir erhalten eine Provision, wenn Sie abschließen – für Sie entstehen keine Mehrkosten.',
        brokerMore: 'So verdient Voyelis',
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
            ['Ist der Vergleich kostenlos?', 'Ja. Der Vergleich ist kostenlos und wir fragen nicht nach Name oder Telefon. Nach dem Preis können Sie eine E-Mail hinterlassen, wenn Sie erinnert werden möchten. Der angezeigte Preis ist der Preis, den Sie zahlen.'],
            ['Wie werden die Angebote sortiert?', 'Der Vergleich wird von HelloSafe bereitgestellt. Standardmäßig sind die Angebote nach Preis geordnet; Sie können sie jederzeit nach Leistung sortieren. Voyelis hat keinen Einfluss auf die Reihenfolge.'],
            ['Kann ich mich auch noch versichern, wenn ich schon unterwegs bin?', 'Einige Versicherer akzeptieren Reisende, die bereits im Ausland sind, meist mit einer Wartezeit. Geben Sie Ihre tatsächlichen Daten ein; der Vergleich zeigt nur passende Angebote.'],
            ['An wen wende ich mich im Schadensfall?', 'An Ihren Versicherer oder dessen Assistance-Dienst, mit den Kontaktdaten aus Ihren Vertragsunterlagen. Bei Fragen zum Abschluss hilft HelloSafe.']
        ]
    },
    cta: {
        title: 'Vergleichen, bevor es losgeht',
        text: 'Sagen Sie uns, wohin, wann und mit wem Sie reisen, und vergleichen Sie die verfügbaren Leistungen für Ihre Reise.',
        button: 'Meinen Preis sehen',
        secure: 'Der Preis, den Sie sehen, ist der Preis, den Sie zahlen.',
        asideTitle: 'Bald unterwegs?',
        asideText: 'Sehen Sie die verfügbaren Policen für Ihre Reise und vergleichen Sie den Krankenschutz.'
    },
    lead: {
        title: 'Noch nicht bereit? 5 % Rabatt sichern',
        text: 'Hinterlassen Sie Ihre E-Mail: Wir schicken Ihnen diesen Vergleich und einen Code für 5 % Rabatt auf die Servicegebühr von HelloSafe. Kein Anruf, kein Newsletter.',
        placeholder: 'E-Mail-Adresse',
        button: 'Meinen 5-%-Code senden',
        thanks: 'Erledigt. In Ihrem Postfach finden Sie den Link zu diesem Vergleich und Ihren Code.',
        error: 'Geben Sie eine gültige E-Mail-Adresse ein.',
        privacy: 'Wir nutzen die Adresse nur, um Ihnen diesen Vergleich und eine Erinnerung daran zu senden, und löschen sie nach 30 Tagen.'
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
        homeTitle: 'Comparateur d’assurance voyage : garanties et prix | Voyelis',
        homeDescription:
            'Comparez les tarifs, frais médicaux, annulation et exclusions selon votre âge, votre destination et vos dates. Comparaison gratuite.',
        skip: 'Aller au contenu'
    },
    brand: {
        slogan: 'Partez loin. Partez couvert.',
        tagline: 'Le comparateur d’assurances voyage qui place la protection avant le prix.'
    },
    nav: { compare: 'Comparer', guides: 'Guides', about: 'À propos', insurance: 'Assurance voyage', simulator: 'Simulateur frais médicaux', cta: 'Voir mon prix', menu: 'Ouvrir le menu', language: 'Langue' },
    langSuggest: { text: 'Cette page existe aussi en français.', go: 'Changer', dismiss: 'Fermer' },
    home: {
        eyebrow: 'Comparez avant de réserver',
        title: 'Assurance voyage : comparez',
        accent: 'les garanties adaptées à votre séjour',
        intro: 'Indiquez votre destination, vos dates et votre âge pour comparer les tarifs et les garanties disponibles : frais médicaux, rapatriement, annulation et exclusions. La comparaison est gratuite, sans demander votre nom ni votre numéro de téléphone.',
        trust: ['Comparaison gratuite, sans nom ni téléphone', 'Offres disponibles de plusieurs assureurs', 'Documents contractuels à consulter avant de choisir'],
        formTitle: 'Voir mon prix',
        broker: 'Les contrats sont vendus par HelloSafe, courtier en assurance immatriculé à l’ORIAS sous le n° 21008038. Nous percevons une commission si vous souscrivez, sans frais supplémentaires pour vous.',
        brokerMore: 'Comment Voyelis est rémunéré',
        stepsEyebrow: 'Comment comparer',
        stepsTitle: 'Partez de votre projet,',
        stepsAccent: 'puis examinez les garanties',
        steps: [
            ['Renseignez les caractéristiques du voyage', 'Indiquez votre pays de résidence, la destination, les dates et l’âge de chaque voyageur. Si vous souhaitez une garantie annulation, précisez aussi le coût du séjour.'],
            ['Lisez les offres côte à côte', 'Comparez le plafond médical, les franchises, le rapatriement, l’annulation et les exclusions applicables. Triez les offres disponibles selon le prix ou les garanties.'],
            ['Souscrivez auprès de HelloSafe', 'Si une offre vous convient, lisez ses documents et finalisez la souscription auprès de HelloSafe, le courtier en assurance.']
        ],
        whyEyebrow: 'Comparer au-delà du prix',
        whyTitle: 'Une couverture adaptée à votre situation,',
        whyAccent: 'notamment si vous voyagez à la retraite',
        why: [
            ['Les frais médicaux selon la destination', 'Examinez le plafond de remboursement, la franchise et les conditions de prise en charge plutôt que de présumer que toutes les urgences sont couvertes.'],
            ['Le rapatriement et l’organisation des soins', 'Vérifiez qui organise le transport médical, le montant pris en charge et les situations dans lesquelles un accord préalable de l’assistance est nécessaire.'],
            ['L’âge, les antécédents et les exclusions', 'Pour les voyageurs seniors ou ayant des antécédents médicaux, vérifiez l’âge maximal, la durée de séjour, les déclarations demandées et les exclusions du contrat.']
        ],
        coversEyebrow: 'Ce qu’il faut lire dans le contrat',
        coversTitle: 'Quelles garanties vérifier',
        coversAccent: 'avant votre départ ?',
        covers: [
            ['Frais médicaux à l’étranger', 'Vérifiez les soins d’urgence admissibles, le plafond, les médicaments, les consultations et la franchise éventuelle.'],
            ['Assistance et rapatriement', 'Vérifiez les conditions de transport médical et qui décide de son organisation.'],
            ['Annulation du voyage', 'Examinez les motifs prévus au contrat, les plafonds et les dépenses non remboursables susceptibles d’être prises en charge.'],
            ['Bagages et retards', 'Consultez les événements couverts, les limites par objet, les justificatifs et les délais applicables.'],
            ['Responsabilité civile', 'Vérifiez les dommages accidentels causés à autrui ou à ses biens pris en charge par le contrat.'],
            ['Assistance 24 h/24', 'Gardez les coordonnées de l’assistance et renseignez-vous sur les démarches en cas de soins ou de demande d’accord préalable.']
        ],
        typesEyebrow: 'Selon votre profil et votre voyage',
        typesTitle: 'Trouvez où commencer',
        typesAccent: 'selon votre situation',
        types: [
            ['Voyageurs seniors', 'Vérifiez l’âge admissible, les antécédents médicaux et la durée du séjour.', 'product:senior|leisure'],
            ['Vacances', 'Comparez les offres pour un week-end, des vacances ou un séjour ponctuel plus long.', 'leisure'],
            ['Assurance annuelle multivoyages', 'Vérifiez les destinations et la durée maximale de chaque déplacement.', 'annual'],
            ['Visa Schengen', 'Vérifiez les exigences du visa et la conformité de l’attestation au dossier.', 'schengen'],
            ['Annulation seule', 'Examinez les frais non remboursables et les motifs d’annulation couverts.', 'cancellation'],
            ['Étudiants et stagiaires', 'Comparez les options pour des études à l’étranger, Erasmus ou un stage.', 'study'],
            ['Nomades numériques', 'Vérifiez les conditions d’admission et la durée pour un long séjour ou du télétravail.', 'nomad']
        ],
        guidesEyebrow: 'Conseils pratiques',
        guidesTitle: 'Les points à vérifier',
        guidesAccent: 'avant de réserver',
        guidesAll: 'Consulter tous les guides',
        faqTitle: 'Vos questions avant de comparer',
        faqs: [
            ['Qui vend les contrats comparés sur Voyelis ?', 'HelloSafe (HELLO SAFE SAS), courtier en assurance immatriculé à l’ORIAS sous le n° 21008038, gère la souscription, le paiement et le service client. Voyelis est une plateforme de marketing digital et de comparaison qui réunit les offres.'],
            ['La comparaison est-elle payante ?', 'Non. La comparaison est gratuite et ne demande ni nom ni numéro de téléphone. Après avoir consulté les offres, vous pouvez laisser votre adresse e-mail si vous souhaitez un rappel.'],
            ['Puis-je classer les offres par couverture médicale ?', 'Le comparateur est fourni par HelloSafe. Par défaut, les offres sont affichées par prix, et vous pouvez les trier par garanties à tout moment. Voyelis n’influence pas l’ordre.'],
            ['Puis-je m’assurer si mon voyage a déjà commencé ?', 'Certains assureurs acceptent les voyageurs déjà à l’étranger, généralement avec un délai de carence. Indiquez vos dates réelles pour vérifier les offres disponibles et leurs conditions.'],
            ['Qui dois-je contacter en cas d’urgence ou de sinistre ?', 'Contactez l’assureur ou la société d’assistance dont les coordonnées figurent dans votre contrat. HelloSafe peut répondre aux questions sur votre souscription.']
        ]
    },
    cta: {
        title: 'Comparez avant de partir',
        text: 'Indiquez où, quand et avec qui vous partez, et comparez les garanties disponibles pour votre voyage.',
        button: 'Voir mon prix',
        secure: 'Le prix affiché est le prix que vous payez.',
        asideTitle: 'Vous partez bientôt ?',
        asideText: 'Découvrez les contrats disponibles pour votre voyage et comparez leur couverture médicale.'
    },
    lead: {
        title: 'Pas encore prêt ? Profitez de 5 %',
        text: 'Laissez votre e-mail : nous vous envoyons cette comparaison et un code de 5 % de réduction sur les frais de service de HelloSafe. Pas d’appel, pas de newsletter.',
        placeholder: 'Adresse e-mail',
        button: 'Recevoir mon code de 5 %',
        thanks: 'C’est fait. Vous trouverez dans votre boîte le lien vers cette comparaison et votre code.',
        error: 'Indiquez une adresse e-mail valide.',
        privacy: 'Nous utilisons votre adresse uniquement pour vous envoyer cette comparaison et un rappel, puis nous la supprimons après 30 jours.'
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
        homeTitle: 'Seguro de viaje: compara coberturas y precios | Voyelis',
        homeDescription:
            'Compara seguros de viaje según tu edad, destino y fechas. Revisa límites médicos, repatriación, cancelación y exclusiones. Comparación gratuita.',
        skip: 'Ir al contenido'
    },
    brand: {
        slogan: 'Viaja más lejos. Siempre cubierto.',
        tagline: 'El comparador de seguros de viaje que pone la protección por delante del precio.'
    },
    nav: { compare: 'Comparar', guides: 'Guías', about: 'Quiénes somos', insurance: 'Seguro de viaje', simulator: 'Simulador de cobertura médica', cta: 'Ver mi precio', menu: 'Abrir menú', language: 'Idioma' },
    langSuggest: { text: 'Esta página también está en español.', go: 'Cambiar', dismiss: 'Cerrar' },
    home: {
        eyebrow: 'Compara antes de viajar',
        title: 'Encuentra un seguro de viaje',
        accent: 'que encaje con tus planes',
        intro: 'Indica tu residencia, destino, fechas y edad de los viajeros. Compara los precios disponibles con los límites de gastos médicos, la repatriación, la cancelación y las exclusiones, en lugar de elegir solo por el precio. Consultar las ofertas es gratuito y no requiere nombre ni teléfono.',
        trust: ['Comparación gratuita sin nombre ni teléfono', 'Ofertas disponibles de varias aseguradoras', 'Consulta las condiciones de la póliza antes de elegir'],
        formTitle: 'Ver mi precio',
        broker: 'Las pólizas las vende HelloSafe, corredor de seguros inscrito en el ORIAS con el n.º 21008038. Recibimos una comisión si contratas, sin coste adicional para ti.',
        brokerMore: 'Cómo se remunera Voyelis',
        stepsEyebrow: 'Cómo comparar',
        stepsTitle: 'Empieza por tu viaje',
        stepsAccent: 'y revisa las garantías',
        steps: [
            ['Describe tu viaje', 'Indica tu país de residencia, el destino, las fechas y la edad de cada viajero. Para explorar opciones de cancelación, incluye el coste del viaje.'],
            ['Examina las ofertas lado a lado', 'Comprueba el límite médico, la franquicia, la repatriación, los motivos de cancelación y las exclusiones. Ordena las ofertas disponibles por precio o cobertura.'],
            ['Contrata a través de HelloSafe', 'Si una oferta encaja con tus necesidades, consulta sus documentos y completa la contratación con HelloSafe, el corredor de seguros.']
        ],
        whyEyebrow: 'Más allá de la prima',
        whyTitle: 'Lo que conviene comprobar',
        whyAccent: 'especialmente en viajes de mayores',
        why: [
            ['Gastos médicos según el destino', 'Piensa cómo afrontarías una urgencia fuera de tu país. Comprueba los límites, la franquicia y las condiciones antes de dar por cubierta cualquier asistencia.'],
            ['Repatriación y coordinación de cuidados', 'Revisa quién organiza el transporte sanitario, qué importes contempla el contrato y cuándo debes pedir autorización a la asistencia.'],
            ['Edad, afecciones previas y exclusiones', 'Si viajas después de jubilarte o tienes antecedentes médicos, confirma la edad admisible, la duración del viaje, las declaraciones exigidas y las exclusiones aplicables.']
        ],
        coversEyebrow: 'Lee las condiciones',
        coversTitle: 'Qué garantías revisar',
        coversAccent: 'antes de salir',
        covers: [
            ['Gastos médicos en el extranjero', 'Consulta qué urgencias, medicamentos, consultas y gastos hospitalarios pueden estar cubiertos, el límite y la franquicia.'],
            ['Repatriación y evacuación', 'Comprueba los requisitos del transporte sanitario y quién decide cómo y cuándo se organiza.'],
            ['Cancelación del viaje', 'Revisa los motivos contemplados, los límites y los gastos no recuperables que podrían ser indemnizables.'],
            ['Equipaje y retrasos', 'Comprueba qué incidentes cubre la póliza, los límites por artículo, los plazos y los justificantes que se exigen.'],
            ['Responsabilidad civil', 'Consulta qué daños involuntarios a terceros o sus bienes cubre el contrato y en qué condiciones.'],
            ['Asistencia 24 h', 'Ten a mano sus datos de contacto y comprueba el procedimiento para solicitar atención, autorización o reembolso.']
        ],
        typesEyebrow: 'Según tu perfil',
        typesTitle: 'Un punto de partida',
        typesAccent: 'para cada tipo de viaje',
        types: [
            ['Viajeros mayores', 'Revisa la edad admisible, los antecedentes médicos y la duración de la estancia.', 'product:senior|leisure'],
            ['Vacaciones', 'Compara opciones para escapadas, vacaciones o un viaje puntual más largo.', 'leisure'],
            ['Anual multiviaje', 'Comprueba si se ajusta a tus destinos y a la duración máxima de cada viaje.', 'annual'],
            ['Visado Schengen', 'Contrasta los requisitos de tu visado y las características del certificado de seguro.', 'schengen'],
            ['Solo cancelación', 'Examina los gastos anticipados no recuperables y los motivos de cancelación cubiertos.', 'cancellation'],
            ['Estudiantes y prácticas', 'Consulta opciones para estudios en el extranjero, Erasmus o prácticas.', 'study'],
            ['Nómadas digitales', 'Comprueba los requisitos para estancias prolongadas y teletrabajo fuera de tu residencia habitual.', 'nomad']
        ],
        guidesEyebrow: 'Información práctica',
        guidesTitle: 'Qué debes saber',
        guidesAccent: 'antes de reservar',
        guidesAll: 'Explorar las guías',
        faqTitle: 'Preguntas antes de comparar seguros de viaje',
        faqs: [
            ['¿Quién vende las pólizas que comparo en Voyelis?', 'HelloSafe (HELLO SAFE SAS), corredor de seguros inscrito en Francia en el ORIAS con el n.º 21008038, gestiona la contratación, el pago y la atención al cliente. Voyelis es una plataforma de marketing digital y comparación que reúne las ofertas.'],
            ['¿La comparación tiene algún coste?', 'No. Consultar las ofertas es gratuito y no te pedimos nombre ni teléfono. Puedes dejar tu correo electrónico después de verlas si deseas recibir un recordatorio.'],
            ['¿Puedo ordenar las ofertas por cobertura médica?', 'El comparador lo proporciona HelloSafe. Las ofertas se ordenan por precio de forma predeterminada y puedes clasificarlas por cobertura. Voyelis no influye en el orden.'],
            ['¿Puedo contratar si ya he comenzado mi viaje?', 'Algunas aseguradoras admiten viajeros que ya están en el extranjero, generalmente con un periodo de carencia. Indica tus fechas reales y comprueba las ofertas disponibles y sus condiciones.'],
            ['¿Con quién contacto en caso de emergencia o siniestro?', 'Utiliza los datos de contacto de la aseguradora o la empresa de asistencia que figuren en tu póliza. HelloSafe puede ayudarte con las dudas sobre la contratación.']
        ]
    },
    cta: {
        title: 'Compara antes de salir',
        text: 'Dinos a dónde, cuándo y con quién viajas, y compara las coberturas disponibles para tu viaje.',
        button: 'Ver mi precio',
        secure: 'El precio que ves es el precio que pagas.',
        asideTitle: '¿Viajas pronto?',
        asideText: 'Consulta las pólizas disponibles para tu viaje y compara su cobertura médica.'
    },
    lead: {
        title: '¿Todavía no compras? Llévate un 5 %',
        text: 'Deja tu email y te enviamos esta comparación y un código con un 5 % de descuento en la tarifa de servicio de HelloSafe. Sin llamadas, sin newsletter.',
        placeholder: 'Email',
        button: 'Enviarme mi código del 5 %',
        thanks: 'Listo. En tu correo tienes el enlace a esta comparación y tu código.',
        error: 'Escribe un email válido.',
        privacy: 'Usamos tu dirección solo para enviarte esta comparación y un recordatorio, y la borramos a los 30 días.'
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

export const t = (locale: Locale): UI => UI_STRINGS[locale];

/** Replaces {placeholders} in a string. */
export function fill(template: string, values: Record<string, string>): string {
    return template.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? `{${k}}`);
}
