import type { Locale } from './routes';

// Interface strings in every language. The English object defines the shape; the others must match it.

const en = {
    meta: {
        homeTitle: "Voyelis | Compare Senior Travel Insurance Online",
        homeDescription:
            "Compare travel insurance for seniors aged 65, 70, 80 and 90+. Check live prices, age limits, medical cover and exclusions before buying.",
        skip: 'Skip to content'
    },
    brand: {
        slogan: "Travel well at every age.",
        tagline: "Travel insurance comparison focused on travellers aged 65 and over."
    },
    nav: { compare: 'Compare', guides: 'Guides', about: 'About us', insurance: 'Travel insurance', simulator: 'Medical cover calculator', cta: 'See my price', menu: 'Open menu', language: 'Language' },
    langSuggest: { text: 'This page is also available in English.', go: 'Switch', dismiss: 'Dismiss' },
    home: {
        eyebrow: "Travel insurance for older travellers",
        title: "The travel insurance comparison",
        accent: "for senior travellers",
        intro: "Compare offers for your actual age and country of residence, including medical limits, exclusions and repatriation. Availability varies by traveller and trip.",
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
        typesEyebrow: "Travel in retirement",
        typesTitle: "Find cover",
        typesAccent: "for your plans",
        types: [["Over 65 and 70", "Check age limits, medical cover and exclusions.", "product:senior"], ["Over 80 and 90", "Check offers for your exact age and residence.", "key:over-80"], ["Annual multi-trip", "Compare maximum trip length and age conditions.", "key:annual-over-65"], ["Pre-existing conditions", "Check disclosure rules and policy exclusions.", "key:pre-existing"], ["Heart and blood pressure", "What “stable” means and what to declare.", "key:heart-conditions"], ["Cruises", "Prices from 65 to 80 and evacuation from the ship.", "key:cruise-over-65"], ["United States", "Quotes and medical limits from 65 to 85.", "key:usa-over-65"], ["Winter sun and long stays", "What 30, 60 and 90 days cost.", "key:long-stay-over-65"], ["For your parents", "How to buy a policy for them, step by step.", "key:parents"]],
        guidesEyebrow: 'Practical guides',
        guidesTitle: 'Know what to check',
        guidesAccent: 'before you book',
        guidesAll: 'Explore all guides',
        faqTitle: "Senior travel insurance questions",
        faqs: [
            ["Can I buy travel insurance for my parents?", "Yes. You can compare and pay, but they must agree and the medical answers must be theirs. Follow our guide on [how to buy travel insurance for elderly parents](key:parents)."],
            ["Where do I find prices for my age?", "Prices at 65, 70 and 75 are on our [senior page](product:senior). Those at 80 and 85 are in the [over 80 guide](key:over-80)."],
            ['Who sells the insurance compared on Voyelis?', 'HelloSafe (HELLO SAFE SAS), a regulated insurance broker registered in France with ORIAS no. 21008038, handles the insurance purchase, payment and customer service. Voyelis is a digital marketing and comparison platform that brings offers together.'],
            ['Does it cost anything to compare?', 'No. The comparison is free and we do not ask for your name or telephone number. You can optionally leave an email address after seeing offers if you want a reminder.'],
            ['Can I sort offers by medical cover?', 'Yes. The list opens in the order HelloSafe returns (“Recommended”), and you can sort it by highest medical cover or lowest price at any time. Voyelis does not change HelloSafe’s order.'],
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
        title: "Compare senior travel insurance",
        description: "Compare live travel insurance offers for older travellers; check medical limits, excesses, cancellation and repatriation. Other ages welcome.",
        eyebrow: 'Compare',
        h1: "Compare senior travel insurance",
        accent: 'in real time',
        intro: "Enter every traveller’s exact age, residence, trip dates and destination. Compare available offers and their exclusions; buy through HelloSafe."
    },
    guides: {
        title: "Senior travel insurance guides | Voyelis",
        description: "Guides for older travellers: age limits, annual cover, pre-existing conditions, cruises, medical expenses and repatriation.",
        eyebrow: 'Guides',
        h1: "Senior travel insurance,",
        accent: "clearly explained",
        intro: "Check eligibility, medical exclusions and trip duration before choosing an insurance policy. Start with age-specific guides.",
        all: 'All',
        minRead: 'min read',
        inThisGuide: 'In this guide',
        faq: 'Frequently asked questions',
        keepReading: 'Keep reading',
        breadcrumbHome: 'Home',
        read: 'Read the guide'
    },
    about: {
        title: 'About Voyelis',
        description: "Voyelis specialises in senior travel insurance comparison. Policies are distributed by HelloSafe; Voyelis is a marketing platform.",
        eyebrow: 'About us',
        h1: "Senior travel insurance",
        accent: "compared with care",
        intro: "Our focus is travellers aged 65 and over. We use dated quote records and policy information to help you compare eligibility, medical cover and exclusions before you buy.",
        p1: 'Voyelis is a <strong>digital marketing and information platform</strong> for travel insurance, run by {operator}, part of the Ownizo group. We publish practical guides and let you compare the cover and prices of several insurers on one page, in three languages.',
        p2: '<strong>Compare here for free, buy securely from a licensed broker.</strong> The policies shown are sold by {partnerLegal} ("{partner}"), an insurance broker registered in France with ORIAS under no. {orias}. When you choose an offer, purchase, payment and customer service take place on the {partner} platform, and your contract is with the insurer named in the offer.',
        p3: 'We are paid by {partner} for each policy purchased through the site. We do not change the order of the offers because of it: the list opens in the order HelloSafe returns, and you can sort it by price or by medical cover.',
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
        reviewed: 'Updated',
        published: 'Published',
        sources: 'Sources and further reading',
        sourcesNote: 'Rules and prices change: always check the official source and the policy documents (IPID and conditions) before you travel.',
        disclosureTitle: 'How Voyelis is paid',
        disclosureText: 'You compare for free on Voyelis and buy securely with HelloSafe, the regulated broker that sells the policies. Offers come in real time from HelloSafe, which pays us a commission for each policy bought through the site. The comparison shows the offers HelloSafe makes available for your trip, not every policy on the market. You can sort offers by price or by cover; Voyelis does not influence the order.',
        disclosureLink: 'About Voyelis'
    },
    insurance: {
        title: "Senior travel insurance options | Voyelis",
        description: "Senior travel insurance and long-stay options: check age limits, medical expenses, repatriation and cancellation.",
        eyebrow: 'Travel insurance',
        h1: "Travel insurance",
        accent: "for your retirement journeys",
        intro: "Start with the age-specific guide and compare available cover for your dates, residence and destination.",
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

const fr: UI = {
    meta: {
        homeTitle: "Voyelis | Comparateur d’assurance voyage senior",
        homeDescription:
            "Comparez les assurances voyage seniors dès 65 ans : devis, âge limite, frais médicaux, rapatriement et exclusions.",
        skip: 'Aller au contenu'
    },
    brand: {
        slogan: "Voyagez à tout âge.",
        tagline: "Le comparateur d’assurance voyage spécialisé pour les voyageurs de 65 ans et plus."
    },
    nav: { compare: 'Comparer', guides: 'Guides', about: 'À propos', insurance: 'Assurance voyage', simulator: 'Simulateur frais médicaux', cta: 'Voir mon prix', menu: 'Ouvrir le menu', language: 'Langue' },
    langSuggest: { text: 'Cette page existe aussi en français.', go: 'Changer', dismiss: 'Fermer' },
    home: {
        eyebrow: "Assurance voyage senior",
        title: "Le comparateur d’assurance voyage",
        accent: "pour les seniors",
        intro: "Comparez les offres selon votre âge exact et votre résidence. Vérifiez les frais médicaux, exclusions et conditions de rapatriement.",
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
        typesEyebrow: "Voyager à la retraite",
        typesTitle: "Choisissez une assurance",
        typesAccent: "adaptée à votre séjour",
        types: [["Après 65 et 70 ans", "Vérifiez l’âge limite et les exclusions médicales.", "product:senior"], ["Après 80 et 90 ans", "Comparez selon votre âge exact et votre résidence.", "key:over-80"], ["Assurance annuelle", "Vérifiez la durée maximale de chaque voyage.", "key:annual-over-65"], ["Antécédents médicaux", "Vérifiez les déclarations et exclusions du contrat.", "key:pre-existing"], ["Cœur et tension", "Ce que veut dire « stable » et quoi déclarer.", "key:heart-conditions"], ["Croisières", "Prix de 65 à 80 ans et évacuation du navire.", "key:cruise-over-65"], ["États-Unis", "Devis et plafonds médicaux de 65 à 85 ans.", "key:usa-over-65"], ["Hiver au soleil", "Ce que coûtent 30 et 90 jours.", "key:long-stay-over-65"], ["Pour vos parents", "Comment souscrire pour eux, étape par étape.", "key:parents"]],
        guidesEyebrow: 'Conseils pratiques',
        guidesTitle: 'Les points à vérifier',
        guidesAccent: 'avant de réserver',
        guidesAll: 'Consulter tous les guides',
        faqTitle: "Questions sur l’assurance voyage senior",
        faqs: [
            ["Puis-je souscrire pour mes parents ?", "Oui. Vous pouvez comparer et payer, mais ils doivent être d’accord et les réponses médicales doivent être les leurs. Suivez notre guide pour [assurer ses parents âgés](key:parents)."],
            ["Où trouver les prix pour mon âge ?", "Les prix à 65 et 70 ans sont sur notre [page senior](product:senior). Ceux à 80 et 85 ans sont dans le [guide après 80 ans](key:over-80)."],
            ['Qui vend les contrats comparés sur Voyelis ?', 'HelloSafe (HELLO SAFE SAS), courtier en assurance immatriculé à l’ORIAS sous le n° 21008038, gère la souscription, le paiement et le service client. Voyelis est une plateforme de marketing digital et de comparaison qui réunit les offres.'],
            ['La comparaison est-elle payante ?', 'Non. La comparaison est gratuite et ne demande ni nom ni numéro de téléphone. Après avoir consulté les offres, vous pouvez laisser votre adresse e-mail si vous souhaitez un rappel.'],
            ['Puis-je classer les offres par couverture médicale ?', 'Oui. La liste s’ouvre dans l’ordre transmis par HelloSafe (« Recommandées »), et vous pouvez la trier à tout moment par couverture médicale ou par prix. Voyelis ne modifie pas l’ordre de HelloSafe.'],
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
        title: "Comparer les assurances voyage seniors",
        description: "Comparez les offres selon votre âge et vérifiez frais médicaux, franchises, rapatriement et annulation.",
        eyebrow: 'Comparer',
        h1: "Comparez les assurances voyage seniors",
        accent: 'en temps réel',
        intro: "Indiquez les âges exacts, la résidence, les dates et la destination. Comparez les offres et exclusions ; souscrivez via HelloSafe."
    },
    guides: {
        title: "Guides assurance voyage senior | Voyelis",
        description: "Guides seniors : limites d’âge, assurance annuelle, antécédents, croisières, frais médicaux et rapatriement.",
        eyebrow: 'Guides',
        h1: "Assurance voyage senior,",
        accent: "clairement expliquée",
        intro: "Vérifiez l’âge admissible, les exclusions médicales et la durée du séjour. Commencez par les guides adaptés aux seniors.",
        all: 'Tous',
        minRead: 'min de lecture',
        inThisGuide: 'Dans ce guide',
        faq: 'Questions fréquentes',
        keepReading: 'À lire aussi',
        breadcrumbHome: 'Accueil',
        read: 'Lire le guide'
    },
    about: {
        title: 'À propos de Voyelis',
        description: "Voyelis est un comparateur spécialisé dans l’assurance voyage senior. Les contrats sont distribués par HelloSafe.",
        eyebrow: 'À propos',
        h1: "Assurance voyage senior",
        accent: "comparée avec attention",
        intro: "Notre spécialité : les voyageurs de 65 ans et plus. Nos relevés de devis datés aident à comparer l’éligibilité, les frais médicaux et les exclusions.",
        p1: 'Voyelis est une <strong>plateforme de marketing digital et d’information</strong> sur l’assurance voyage, exploitée par {operator}, société du groupe Ownizo. Nous publions des guides pratiques et permettons de comparer sur une seule page les garanties et les prix de plusieurs assureurs, en trois langues.',
        p2: '<strong>Comparez gratuitement ici, souscrivez en toute sécurité auprès d’un courtier immatriculé.</strong> Les contrats présentés sont commercialisés par {partnerLegal} (« {partner} »), courtier en assurance immatriculé à l’ORIAS sous le n° {orias}. Lorsque vous choisissez une offre, la souscription, le paiement et le service client ont lieu sur la plateforme {partner}, et votre contrat est conclu avec l’assureur indiqué dans l’offre.',
        p3: 'Nous sommes rémunérés par {partner} pour chaque contrat souscrit via le site. Nous ne modifions pas l’ordre des offres pour cette raison : la liste s’ouvre dans l’ordre transmis par HelloSafe, et vous pouvez la trier par prix ou par couverture médicale.',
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
        reviewed: 'Mis à jour le',
        published: 'Publié le',
        sources: 'Sources et pour aller plus loin',
        sourcesNote: 'Les règles et les prix évoluent : vérifiez toujours la source officielle et les documents du contrat (IPID et conditions) avant de partir.',
        disclosureTitle: 'Comment Voyelis est rémunéré',
        disclosureText: 'Vous comparez gratuitement sur Voyelis et souscrivez en toute sécurité avec HelloSafe, le courtier immatriculé qui vend les contrats. Les offres proviennent en temps réel de HelloSafe, qui nous verse une commission pour chaque contrat souscrit via le site. Le comparateur affiche les offres que HelloSafe propose pour votre voyage, pas l’ensemble du marché. Vous pouvez trier les offres par prix ou par garanties ; Voyelis n’influence pas l’ordre.',
        disclosureLink: 'À propos de Voyelis'
    },
    insurance: {
        title: "Assurance voyage senior et longs séjours | Voyelis",
        description: "Comparez les assurances voyage seniors et longs séjours : âge limite, frais médicaux, rapatriement et annulation.",
        eyebrow: 'Assurance voyage',
        h1: "Assurance voyage",
        accent: "pour vos voyages à la retraite",
        intro: "Consultez les guides par âge pour comparer les offres selon votre résidence, votre destination et vos dates.",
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
        homeTitle: "Voyelis | Comparador de seguros de viaje para mayores",
        homeDescription:
            "Compara seguros de viaje para mayores de 65, 70, 80 y 90 años: precios, límites de edad, gastos médicos y exclusiones.",
        skip: 'Ir al contenido'
    },
    brand: {
        slogan: "Viaja a cualquier edad.",
        tagline: "El comparador de seguros de viaje especializado en viajeros mayores de 65 años."
    },
    nav: { compare: 'Comparar', guides: 'Guías', about: 'Quiénes somos', insurance: 'Seguro de viaje', simulator: 'Simulador de cobertura médica', cta: 'Ver mi precio', menu: 'Abrir menú', language: 'Idioma' },
    langSuggest: { text: 'Esta página también está en español.', go: 'Cambiar', dismiss: 'Cerrar' },
    home: {
        eyebrow: "Seguros para viajeros sénior",
        title: "El comparador de seguros de viaje",
        accent: "para personas mayores",
        intro: "Compara ofertas según tu edad exacta y residencia. Revisa gastos médicos, exclusiones y condiciones de repatriación.",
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
        typesEyebrow: "Viajar en la jubilación",
        typesTitle: "Encuentra cobertura",
        typesAccent: "para tus planes",
        types: [["Mayores de 65 y 70", "Revisa la edad límite y las exclusiones médicas.", "product:senior"], ["Mayores de 80 y 90", "Compara según tu edad exacta y residencia.", "key:over-80"], ["Seguro anual", "Revisa la duración máxima de cada viaje.", "key:annual-over-65"], ["Enfermedades preexistentes", "Revisa declaración y exclusiones.", "key:pre-existing"], ["Corazón y tensión", "Qué significa «estable» y qué declarar.", "key:heart-conditions"], ["Cruceros", "Precios de 65 a 80 años y evacuación del barco.", "key:cruise-over-65"], ["Estados Unidos", "Cotizaciones y límites médicos de 65 a 85 años.", "key:usa-over-65"], ["Invierno al sol", "Lo que cuestan 30 y 90 días.", "key:long-stay-over-65"], ["Para tus padres", "Cómo contratar por ellos, paso a paso.", "key:parents"]],
        guidesEyebrow: 'Información práctica',
        guidesTitle: 'Qué debes saber',
        guidesAccent: 'antes de reservar',
        guidesAll: 'Explorar las guías',
        faqTitle: "Preguntas sobre seguros de viaje para mayores",
        faqs: [
            ["¿Puedo contratar el seguro de mis padres?", "Sí. Puedes comparar y pagar, pero ellos deben estar de acuerdo y las respuestas médicas deben ser suyas. Sigue la guía para [asegurar a tus padres mayores](key:parents)."],
            ["¿Dónde veo precios para mi edad?", "Los precios a los 65 y 70 años están en nuestra [página para mayores](product:senior). Los de 80 y 85, en la [guía para mayores de 80](key:over-80)."],
            ['¿Quién vende las pólizas que comparo en Voyelis?', 'HelloSafe (HELLO SAFE SAS), corredor de seguros inscrito en Francia en el ORIAS con el n.º 21008038, gestiona la contratación, el pago y la atención al cliente. Voyelis es una plataforma de marketing digital y comparación que reúne las ofertas.'],
            ['¿La comparación tiene algún coste?', 'No. Consultar las ofertas es gratuito y no te pedimos nombre ni teléfono. Puedes dejar tu correo electrónico después de verlas si deseas recibir un recordatorio.'],
            ['¿Puedo ordenar las ofertas por cobertura médica?', 'Sí. La lista se abre en el orden que envía HelloSafe («Recomendadas») y puedes ordenarla en cualquier momento por mayor cobertura médica o por precio más bajo. Voyelis no modifica el orden de HelloSafe.'],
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
        title: "Comparar seguros de viaje para mayores",
        description: "Compara ofertas según la edad, gastos médicos, franquicias, repatriación y cancelación.",
        eyebrow: 'Comparar',
        h1: "Compara seguros de viaje para mayores",
        accent: 'en tiempo real',
        intro: "Indica las edades exactas, residencia, fechas y destino. Compara ofertas y exclusiones; contrata vía HelloSafe."
    },
    guides: {
        title: "Guías de seguros de viaje para mayores | Voyelis",
        description: "Guías para mayores: límites de edad, seguro anual, enfermedades preexistentes, cruceros y repatriación.",
        eyebrow: 'Guías',
        h1: "Seguro de viaje para mayores,",
        accent: "bien explicado",
        intro: "Revisa la edad admitida, las exclusiones médicas y la duración del viaje antes de elegir una póliza.",
        all: 'Todas',
        minRead: 'min de lectura',
        inThisGuide: 'En esta guía',
        faq: 'Preguntas frecuentes',
        keepReading: 'Sigue leyendo',
        breadcrumbHome: 'Inicio',
        read: 'Leer la guía'
    },
    about: {
        title: 'Quiénes somos',
        description: "Voyelis se especializa en comparar seguros de viaje para mayores. HelloSafe distribuye las pólizas.",
        eyebrow: 'Quiénes somos',
        h1: "Seguro de viaje para mayores",
        accent: "comparado con cuidado",
        intro: "Nos centramos en viajeros mayores de 65 años. Nuestros registros de cotizaciones ayudan a comparar elegibilidad, gastos médicos y exclusiones.",
        p1: 'Voyelis es una <strong>plataforma de marketing digital e información</strong> sobre seguros de viaje, gestionada por {operator}, empresa del grupo Ownizo. Publicamos guías prácticas y permitimos comparar en una sola página las coberturas y los precios de varias aseguradoras, en tres idiomas.',
        p2: '<strong>Compara gratis aquí y contrata de forma segura con un corredor registrado.</strong> Las pólizas que se muestran las comercializa {partnerLegal} («{partner}»), corredor de seguros inscrito en Francia en el ORIAS con el n.º {orias}. Cuando eliges una oferta, la contratación, el pago y la atención al cliente se realizan en la plataforma de {partner}, y tu contrato es con la aseguradora indicada en la oferta.',
        p3: 'Recibimos de {partner} una remuneración por cada póliza contratada a través del sitio. No cambiamos el orden de las ofertas por ello: la lista se abre en el orden que envía HelloSafe y puedes ordenarla por precio o por cobertura médica.',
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
        reviewed: 'Actualizado el',
        published: 'Publicado el',
        sources: 'Fuentes y más información',
        sourcesNote: 'Las normas y los precios cambian: comprueba siempre la fuente oficial y los documentos de la póliza (IPID y condiciones) antes de viajar.',
        disclosureTitle: 'Cómo se remunera Voyelis',
        disclosureText: 'Comparas gratis en Voyelis y contratas de forma segura con HelloSafe, el corredor registrado que vende las pólizas. Las ofertas llegan en tiempo real de HelloSafe, que nos paga una comisión por cada póliza contratada a través del sitio. El comparador muestra las ofertas que HelloSafe pone a disposición para tu viaje, no todo el mercado. Puedes ordenarlas por precio o por coberturas; Voyelis no influye en el orden.',
        disclosureLink: 'Quiénes somos'
    },
    insurance: {
        title: "Seguros de viaje para mayores y largas estancias",
        description: "Seguros de viaje para mayores y largas estancias: límites de edad, gastos médicos, repatriación y cancelación.",
        eyebrow: 'Seguro de viaje',
        h1: "Seguros de viaje",
        accent: "para tus viajes de jubilación",
        intro: "Empieza por las guías de edad y compara ofertas según tu residencia, destino y fechas.",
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

export const UI_STRINGS: Record<Locale, UI> = { en, fr, es, };

export const t = (locale: Locale): UI => UI_STRINGS[locale];

/** Replaces {placeholders} in a string. */
export function fill(template: string, values: Record<string, string>): string {
    return template.replace(/\{(\w+)\}/g, (_, k) => values[k] ?? `{${k}}`);
}
