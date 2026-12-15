import type { Locale } from './routes';

// Senior positioning (December 2026): Voyelis promotes travel insurance for travellers aged 60 and over.
// These strings replace the matching keys of the base interface text (ui.ts, ui-*.ts) in t().
// Arrays replace the base arrays; `home.faqs` is placed before the base "who sells / is it free" answers.
// Facts used here (age limits, insurers) come from the comparison data of December 2026, as on the senior pages.

type Pair = [string, string];
type Type = [string, string, string];

export interface SeniorCopy {
    nav: string;
    meta: { homeTitle: string; homeDescription: string };
    tagline: string;
    home: {
        eyebrow: string;
        title: string;
        accent: string;
        intro: string;
        trust: [string, string, string];
        steps: [Pair, Pair, Pair];
        whyEyebrow: string;
        whyTitle: string;
        whyAccent: string;
        why: [Pair, Pair, Pair];
        covers: Pair[];
        typesEyebrow: string;
        typesTitle: string;
        typesAccent: string;
        /** [title, text, target]: target is a trip purpose for the comparator, or `key:`/`product:` links tried in order, separated by `|`. */
        types: Type[];
        guidesTitle: string;
        guidesAccent: string;
        faqs: Pair[];
    };
    cta: { title: string; text: string; asideTitle: string; asideText: string };
    compare: { title: string; description: string; intro: string };
    guides: { description: string; intro: string };
    insurance: { title: string; description: string; h1: string; accent: string; intro: string };
    about: { description: string; intro: string };
    mobileCta: string;
}

const en: SeniorCopy = {
    nav: 'Seniors 65+',
    meta: {
        homeTitle: 'Compare travel insurance — specialists in over-65s',
        homeDescription:
            'Travel insurance from 65 to 99. A UK resident paid £39.22 for 14 days in Spain at 65, and £52.94 from 70 to 80 (10 December 2026). See which policies accept your age. The price you see is the price you pay.'
    },
    tagline: 'The travel insurance comparison for seniors, where protection comes before price.',
    home: {
        eyebrow: 'Senior travel insurance',
        title: 'Travel insurance from 65 to 99.',
        accent: '14 days in Spain from £39.',
        intro: 'See which policies accept your exact age, then the price. For a UK resident the cheapest 14 days in Spain was £39.22 at 65 and £52.94 at 70, 75 and 80.',
        trust: ['Only policies that accept your age', 'Mutuaide and AIG were in that comparison', 'The price you see is the price you pay'],
        steps: [
            ['Enter each traveller’s age', 'Destination, dates and the exact age of each traveller on the day of departure: the comparison only shows offers available for those ages.'],
            ['Check the medical cover', 'Medical limit, repatriation at actual cost, cancellation and how pre-existing conditions are handled, side by side.'],
            ['Buy with HelloSafe', 'Choose an offer and complete the purchase on HelloSafe, the licensed broker that sells the policy. Answer the medical questions honestly.']
        ],
        whyEyebrow: 'Why seniors compare',
        whyTitle: 'After 65, the right policy is',
        whyAccent: 'the one that accepts you',
        why: [
            ['Age limits differ widely', 'Some policies stop at 69, others at 79 or 84. In our comparison, residents of the EU, the EEA and Switzerland can still be covered up to age 98 or 99.'],
            ['Pre-existing conditions decide the claim', 'Heart, blood pressure, diabetes: an undeclared condition can void a claim. We show which policies list pre-existing conditions as covered.'],
            ['Repatriation is the real risk', 'A stretcher flight or a medical escort home can cost tens of thousands. Look for repatriation at actual cost and a high medical limit.']
        ],
        covers: [
            ['Medical expenses abroad', 'Hospital, surgery and medicines. Hospital stays last longer with age: choose high limits, especially outside Europe.'],
            ['Pre-existing conditions', 'Conditions you already have, covered when declared and stable, depending on the policy.'],
            ['Repatriation and medical escort', 'Transport home or to a suitable hospital, at actual cost, with a doctor or nurse if needed.'],
            ['Trip cancellation', 'Refund of non-refundable costs if illness, a fall or a family emergency, including a grandchild’s, stops you from leaving.'],
            ['Cruises and long stays', 'Ship medical centres, evacuation at sea and winters in the sun need the right maximum trip length.'],
            ['24/7 assistance', 'A phone line that organises care, pays the hospital directly and speaks your language.']
        ],
        typesEyebrow: 'For every senior trip',
        typesTitle: 'Find the right policy for',
        typesAccent: 'your age and your trip',
        types: [
            ['Holidays from 65', 'Single trips, city breaks and visits to family.', 'product:senior|leisure'],
            ['Over 80 and 85', 'Policies that still accept you, up to 99.', 'key:over-80|product:senior'],
            ['Pre-existing conditions', 'What to declare and what is covered.', 'key:pre-existing|product:senior'],
            ['Annual cover to 79', 'Several trips a year with one policy.', 'key:annual-over-65|key:annual|annual'],
            ['Cruises', 'Ship doctors, evacuation at sea and missed ports.', 'key:cruise|cruise'],
            ['Winter sun and long stays', 'Several weeks or months abroad.', 'product:long-stay|key:spain|leisure']
        ],
        guidesTitle: 'Senior travel,',
        guidesAccent: 'clearly explained',
        faqs: [
            ['Is there an upper age limit for travel insurance?', 'It depends on the policy and your country of residence. In our comparison in December 2026, residents of the EU, the EEA and Switzerland could choose Mutuaide Go Protect (up to 99) and AIG SafeTrip Tourism (up to 98); for residents of the UK and other countries, single-trip cover went up to 84. Enter each traveller’s exact age to see what is available today.'],
            ['Can I get travel insurance with pre-existing medical conditions?', 'Yes. Several policies in our comparison list pre-existing conditions as covered, under conditions set in their IPID, often that the condition is declared and stable. Answer the medical questions honestly: an undeclared condition can lead to a refused claim, even for an unrelated emergency.'],
            ['Is travel insurance more expensive after 65 or 70?', 'Usually yes, but less than many expect. The bigger change is the number of policies that accept you. In our live quotes for a UK resident (14 days in Spain, December 2026), the cheapest policy cost £39.22 at 65 and £52.94 at 70, with the same price at 75 and 80.'],
            ['Can seniors buy annual multi-trip insurance?', 'Yes, but annual policies stop accepting travellers earlier than single-trip ones: 74 or 79 in our comparison, with trips of up to 90 days each. Over 80, compare each trip separately.'],
            ['Can I buy travel insurance for my parents?', 'Yes. Enter their exact ages and country of residence in the comparison. The person who buys does not have to travel, but the medical questions concern the travellers, so answer them with your parents.']
        ]
    },
    cta: {
        title: 'See my price',
        text: 'Destination, dates and each traveller’s age. Only policies that accept those ages are shown.',
        asideTitle: 'Buying for someone over 65?',
        asideText: 'Enter their exact age. The price on the screen is the price you pay.'
    },
    compare: {
        title: 'Compare senior travel insurance',
        description: 'See the price for a traveller over 65, 70 or 80. Only policies that accept that age are shown.',
        intro: 'Enter the destination, the dates and each traveller’s exact age. You only see policies that accept those ages. The price on the screen is the price you pay.'
    },
    guides: {
        description: 'Travel insurance guides for seniors and every traveller: age limits, pre-existing conditions, repatriation, cancellation, cruises, destinations and costs.',
        intro: 'Plain-language guides to choose the right cover at any age, avoid the classic exclusions and know what to do if something goes wrong. Each guide includes what changes for travellers over 65.'
    },
    insurance: {
        title: 'Travel insurance for seniors and every traveller profile',
        description: 'Travel insurance for seniors over 65, 70 and 80 first, plus families, long stays and other profiles: what to check and live comparison.',
        h1: 'Cover that fits',
        accent: 'your age and your trip',
        intro: 'Age changes what you need to check: age limits, medical questions, repatriation. Start with our senior page, or choose the profile closest to your trip.'
    },
    about: {
        description: 'Voyelis is a digital marketing and comparison platform for travel insurance, focused on seniors. Policies are sold by HelloSafe. Contact: info@voyelis.com.',
        intro: 'Voyelis was born from a simple conviction: a travel policy is only worth the assistance you get on the day you need it. That matters even more after 65, which is why we focus on senior travellers and put protection before price.'
    },
    mobileCta: 'See my price'
};

const de: SeniorCopy = {
    nav: 'Senioren 65+',
    meta: {
        homeTitle: 'Reiseversicherung vergleichen – auch ab 65',
        homeDescription:
            'Reiseversicherung von 65 bis 99. Eine in Deutschland wohnende Person zahlte 33,45 € für 14 Tage in Spanien mit 65, 70 und 75, und 48,93 € mit 80 (12. Dezember 2026). Sehen Sie, welche Tarife Ihr Alter annehmen. Der Preis, den Sie sehen, ist der Preis, den Sie zahlen.'
    },
    tagline: 'Der Reiseversicherungsvergleich für Senioren, bei dem Schutz vor Preis kommt.',
    home: {
        eyebrow: 'Reiseversicherung für Senioren',
        title: 'Reiseversicherung von 65 bis 99.',
        accent: '14 Tage Spanien ab 33 €.',
        intro: 'Sehen Sie zuerst, welche Tarife Ihr genaues Alter annehmen, dann den Preis. Für eine in Deutschland wohnende Person kosteten 14 Tage in Spanien am 12. Dezember 2026 am günstigsten 33,45 € mit 65, 70 und 75, und 48,93 € mit 80.',
        trust: ['Nur Tarife, die Ihr Alter annehmen', 'Mutuaide und AIG waren in diesem Vergleich', 'Der Preis, den Sie sehen, ist der Preis, den Sie zahlen'],
        steps: [
            ['Alter jedes Reisenden angeben', 'Reiseziel, Daten und das genaue Alter jedes Reisenden am Abreisetag: Der Vergleich zeigt nur Angebote, die für dieses Alter verfügbar sind.'],
            ['Krankenschutz prüfen', 'Krankheitskosten, Rücktransport zu tatsächlichen Kosten, Reiserücktritt und Regeln für Vorerkrankungen im direkten Vergleich.'],
            ['Bei HelloSafe abschließen', 'Wählen Sie ein Angebot und schließen Sie bei HelloSafe ab, dem zugelassenen Makler, der die Police verkauft. Beantworten Sie die Gesundheitsfragen ehrlich.']
        ],
        whyEyebrow: 'Warum Senioren vergleichen',
        whyTitle: 'Ab 65 ist die richtige Police',
        whyAccent: 'die, die Sie annimmt',
        why: [
            ['Altersgrenzen sind sehr unterschiedlich', 'Manche Tarife enden mit 69, andere mit 79 oder 84. In unserem Vergleich sind Einwohner der EU, des EWR und der Schweiz noch bis 98 oder 99 Jahre versicherbar.'],
            ['Vorerkrankungen entscheiden über die Leistung', 'Herz, Blutdruck, Diabetes: Eine verschwiegene Erkrankung kann die Leistung kosten. Wir zeigen, welche Tarife Vorerkrankungen als versichert ausweisen.'],
            ['Der Rücktransport ist das eigentliche Risiko', 'Ein Liegendtransport oder eine ärztliche Begleitung nach Hause kann Zehntausende kosten. Achten Sie auf Rücktransport zu tatsächlichen Kosten und hohe Summen.']
        ],
        covers: [
            ['Krankheitskosten im Ausland', 'Krankenhaus, Operationen und Medikamente. Mit dem Alter dauern Klinikaufenthalte länger: Wählen Sie hohe Summen, besonders außerhalb Europas.'],
            ['Vorerkrankungen', 'Bestehende Erkrankungen, versichert, wenn sie angegeben und stabil sind – je nach Tarif.'],
            ['Rücktransport und ärztliche Begleitung', 'Transport nach Hause oder in ein geeignetes Krankenhaus, zu tatsächlichen Kosten, bei Bedarf mit Arzt oder Pflegekraft.'],
            ['Reiserücktritt', 'Erstattung nicht erstattbarer Kosten, wenn Krankheit, ein Sturz oder ein Notfall in der Familie – auch bei den Enkeln – die Reise verhindert.'],
            ['Kreuzfahrten und lange Aufenthalte', 'Bordhospital, Evakuierung auf See und Überwintern im Süden brauchen die passende Höchstreisedauer.'],
            ['Notruf rund um die Uhr', 'Eine Hotline, die die Behandlung organisiert, das Krankenhaus direkt bezahlt und Ihre Sprache spricht.']
        ],
        typesEyebrow: 'Für jede Reise im Ruhestand',
        typesTitle: 'Die richtige Police für',
        typesAccent: 'Ihr Alter und Ihre Reise',
        types: [
            ['Urlaub ab 65', 'Einzelreisen, Städtetrips und Familienbesuche.', 'product:senior|leisure'],
            ['Über 80 und 85', 'Tarife, die Sie noch annehmen, bis 99.', 'key:over-80|product:senior'],
            ['Vorerkrankungen', 'Was Sie angeben müssen und was versichert ist.', 'key:pre-existing|product:senior'],
            ['Jahrespolice bis 79', 'Mehrere Reisen im Jahr mit einer Police.', 'key:annual-over-65|key:annual|annual'],
            ['Kreuzfahrten', 'Bordarzt, Evakuierung auf See und verpasste Häfen.', 'key:cruise|cruise'],
            ['Überwintern und lange Reisen', 'Mehrere Wochen oder Monate im Ausland.', 'product:long-stay|key:spain|leisure']
        ],
        guidesTitle: 'Reisen im Ruhestand,',
        guidesAccent: 'klar erklärt',
        faqs: [
            ['Gibt es eine Altersgrenze für Reiseversicherungen?', 'Das hängt vom Tarif und vom Wohnsitzland ab. In unserem Vergleich (Dezember 2026) konnten Einwohner der EU, des EWR und der Schweiz Mutuaide Go Protect (bis 99) und AIG SafeTrip Tourism (bis 98) wählen; für Einwohner des Vereinigten Königreichs und anderer Länder reichten Einzelreisetarife bis 84. Geben Sie das genaue Alter jedes Reisenden ein, um das heutige Angebot zu sehen.'],
            ['Kann ich mich mit Vorerkrankungen versichern?', 'Ja. Mehrere Tarife in unserem Vergleich weisen Vorerkrankungen als versichert aus, unter den Bedingungen ihres IPID – oft, dass die Erkrankung angegeben und stabil ist. Beantworten Sie die Gesundheitsfragen ehrlich: Eine verschwiegene Erkrankung kann zur Ablehnung führen, selbst bei einem anderen Notfall.'],
            ['Ist die Reiseversicherung ab 65 oder 70 teurer?', 'Oft weniger als erwartet. Am 12. Dezember 2026 kosteten 14 Tage in Spanien für eine in Deutschland wohnende Person am günstigsten 33,45 € mit 65, 70 und 75, und 48,93 € mit 80. Was sich stärker ändert, ist die Zahl der Tarife, die Sie annehmen.'],
            ['Gibt es Jahresreiseversicherungen für Senioren?', 'Ja, aber Jahrespolicen nehmen Reisende früher nicht mehr an als Einzelreisetarife: in unserem Vergleich bis 74 oder 79 Jahre, mit Reisen von bis zu 90 Tagen. Über 80 vergleichen Sie jede Reise einzeln.'],
            ['Kann ich eine Reiseversicherung für meine Eltern abschließen?', 'Ja. Geben Sie ihr genaues Alter und Wohnsitzland im Vergleich ein. Wer abschließt, muss nicht mitreisen, aber die Gesundheitsfragen betreffen die Reisenden: Beantworten Sie sie gemeinsam mit Ihren Eltern.']
        ]
    },
    cta: {
        title: 'Meinen Preis sehen',
        text: 'Reiseziel, Daten und das Alter jedes Reisenden. Es erscheinen nur Tarife, die dieses Alter annehmen.',
        asideTitle: 'Für jemanden über 65?',
        asideText: 'Geben Sie das genaue Alter ein. Der Preis auf dem Bildschirm ist der Preis, den Sie zahlen.'
    },
    compare: {
        title: 'Reiseversicherung für Senioren vergleichen',
        description: 'Sehen Sie den Preis für Reisende über 65, 70 oder 80. Es erscheinen nur Tarife, die dieses Alter annehmen.',
        intro: 'Geben Sie Reiseziel, Daten und das genaue Alter jedes Reisenden ein. Sie sehen nur Tarife, die dieses Alter annehmen. Der Preis auf dem Bildschirm ist der Preis, den Sie zahlen.'
    },
    guides: {
        description: 'Ratgeber zur Reiseversicherung für Senioren und alle Reisenden: Altersgrenzen, Vorerkrankungen, Rücktransport, Reiserücktritt, Kreuzfahrten, Reiseziele und Kosten.',
        intro: 'Verständliche Ratgeber, um in jedem Alter den richtigen Schutz zu wählen, typische Ausschlüsse zu vermeiden und im Ernstfall richtig zu handeln. Jeder Ratgeber zeigt, was sich ab 65 ändert.'
    },
    insurance: {
        title: 'Reiseversicherung für Senioren und jedes Reiseprofil',
        description: 'Reiseversicherung für Senioren ab 65, 70 und 80 zuerst, dazu Familien, lange Reisen und weitere Profile: worauf es ankommt und Live-Vergleich.',
        h1: 'Schutz, der passt –',
        accent: 'zu Ihrem Alter und Ihrer Reise',
        intro: 'Mit dem Alter ändert sich, was Sie prüfen müssen: Altersgrenzen, Gesundheitsfragen, Rücktransport. Beginnen Sie mit unserer Seniorenseite oder wählen Sie das Profil, das zu Ihrer Reise passt.'
    },
    about: {
        description: 'Voyelis ist eine digitale Marketing- und Vergleichsplattform für Reiseversicherungen mit Schwerpunkt Senioren. Verkauf durch HelloSafe. Kontakt: info@voyelis.com.',
        intro: 'Voyelis entstand aus einer einfachen Überzeugung: Eine Reiseversicherung ist nur so viel wert wie die Hilfe am Tag, an dem man sie braucht. Ab 65 gilt das umso mehr – deshalb konzentrieren wir uns auf reisende Senioren und stellen Schutz vor Preis.'
    },
    mobileCta: 'Meinen Preis sehen'
};

const fr: SeniorCopy = {
    nav: 'Seniors 65+',
    meta: {
        homeTitle: 'Comparateur d’assurance voyage, seniors inclus',
        homeDescription:
            'Assurance voyage de 65 à 99 ans. Un résident en France a payé 33,45 € pour 14 jours en Espagne à 65, 70 et 75 ans, et 48,93 € à 80 ans (12 décembre 2026). Voyez quels contrats acceptent votre âge. Le prix affiché est le prix que vous payez.'
    },
    tagline: 'Le comparateur d’assurance voyage pour seniors, où la protection passe avant le prix.',
    home: {
        eyebrow: 'Assurance voyage senior',
        title: 'Assurance voyage de 65 à 99 ans.',
        accent: '14 jours en Espagne dès 33 €.',
        intro: 'Voyez d’abord quels contrats acceptent votre âge exact, puis le prix. Pour un résident en France, 14 jours en Espagne coûtaient au minimum 33,45 € à 65, 70 et 75 ans, et 48,93 € à 80 ans, le 12 décembre 2026.',
        trust: ['Seulement les contrats qui acceptent votre âge', 'Mutuaide et IMA figuraient dans ce comparatif', 'Le prix affiché est le prix que vous payez'],
        steps: [
            ['Indiquez l’âge de chaque voyageur', 'Destination, dates et âge exact de chaque voyageur au départ : le comparateur n’affiche que les offres disponibles pour ces âges.'],
            ['Vérifiez la couverture médicale', 'Plafond de frais médicaux, rapatriement aux frais réels, annulation et traitement des maladies préexistantes, côte à côte.'],
            ['Souscrivez avec HelloSafe', 'Choisissez une offre et finalisez l’achat sur HelloSafe, le courtier agréé qui vend le contrat. Répondez honnêtement au questionnaire médical.']
        ],
        whyEyebrow: 'Pourquoi comparer après 65 ans',
        whyTitle: 'Après 65 ans, le bon contrat est',
        whyAccent: 'celui qui vous accepte',
        why: [
            ['Des limites d’âge très variables', 'Certains contrats s’arrêtent à 69 ans, d’autres à 79 ou 84 ans. Dans notre comparateur, les résidents de l’UE, de l’EEE et de Suisse restent assurables jusqu’à 98 ou 99 ans.'],
            ['Les maladies préexistantes décident du remboursement', 'Cœur, tension, diabète : une maladie non déclarée peut faire refuser un sinistre. Nous indiquons les contrats qui mentionnent les maladies préexistantes comme couvertes.'],
            ['Le rapatriement, vrai risque financier', 'Un retour sur civière ou avec escorte médicale peut coûter des dizaines de milliers d’euros. Cherchez un rapatriement aux frais réels et un plafond médical élevé.']
        ],
        covers: [
            ['Frais médicaux à l’étranger', 'Hôpital, chirurgie et médicaments. Les hospitalisations durent plus longtemps avec l’âge : choisissez des plafonds élevés, surtout hors d’Europe.'],
            ['Maladies préexistantes', 'Les affections que vous avez déjà, couvertes si elles sont déclarées et stables, selon le contrat.'],
            ['Rapatriement et escorte médicale', 'Retour à domicile ou transfert vers un hôpital adapté, aux frais réels, avec médecin ou infirmier si besoin.'],
            ['Annulation de voyage', 'Remboursement des frais non remboursables si une maladie, une chute ou un imprévu familial, y compris d’un petit-enfant, vous empêche de partir.'],
            ['Croisières et longs séjours', 'Infirmerie de bord, évacuation en mer et hivernage au soleil exigent la bonne durée maximale de voyage.'],
            ['Assistance 24 h/24', 'Une ligne qui organise les soins, paie directement l’hôpital et parle votre langue.']
        ],
        typesEyebrow: 'Pour chaque voyage senior',
        typesTitle: 'Le bon contrat pour',
        typesAccent: 'votre âge et votre voyage',
        types: [
            ['Vacances dès 65 ans', 'Voyages ponctuels, city-breaks et visites en famille.', 'product:senior|leisure'],
            ['Après 80 et 85 ans', 'Les contrats qui vous acceptent encore, jusqu’à 99 ans.', 'key:over-80|product:senior'],
            ['Maladies préexistantes', 'Ce qu’il faut déclarer et ce qui est couvert.', 'key:pre-existing|product:senior'],
            ['Annuelle jusqu’à 79 ans', 'Plusieurs voyages par an avec un seul contrat.', 'key:annual-over-65|key:annual|annual'],
            ['Croisières', 'Médecin de bord, évacuation en mer et escales manquées.', 'key:cruise|cruise'],
            ['Hivernage et longs séjours', 'Plusieurs semaines ou mois à l’étranger.', 'product:long-stay|key:spain|leisure']
        ],
        guidesTitle: 'Voyager senior,',
        guidesAccent: 'clairement expliqué',
        faqs: [
            ['Existe-t-il un âge limite pour l’assurance voyage ?', 'Cela dépend du contrat et du pays de résidence. Dans notre comparateur en décembre 2026, les résidents de l’UE, de l’EEE et de Suisse pouvaient choisir Mutuaide Go Protect (jusqu’à 99 ans) et AIG SafeTrip Tourism (jusqu’à 98 ans) ; pour les résidents du Royaume-Uni et d’autres pays, les contrats au voyage allaient jusqu’à 84 ans. Saisissez l’âge exact de chaque voyageur pour voir l’offre du jour.'],
            ['Puis-je m’assurer avec une maladie préexistante ?', 'Oui. Plusieurs contrats de notre comparateur mentionnent les maladies préexistantes comme couvertes, aux conditions de leur IPID, souvent si la maladie est déclarée et stable. Répondez honnêtement au questionnaire : une maladie non déclarée peut entraîner un refus, même pour une urgence sans rapport.'],
            ['L’assurance voyage coûte-t-elle plus cher après 65 ou 70 ans ?', 'Souvent moins qu’on ne le pense. Le 12 décembre 2026, 14 jours en Espagne pour un résident en France coûtaient au minimum 33,45 € à 65, 70 et 75 ans, et 48,93 € à 80 ans. Ce qui change davantage, c’est le nombre de contrats qui vous acceptent.'],
            ['Un senior peut-il souscrire une assurance voyage annuelle ?', 'Oui, mais les contrats annuels cessent d’accepter les voyageurs plus tôt que les contrats au voyage : 74 ou 79 ans dans notre comparateur, avec des voyages de 90 jours maximum. Après 80 ans, comparez voyage par voyage.'],
            ['Puis-je assurer le voyage de mes parents ?', 'Oui. Indiquez leur âge exact et leur pays de résidence dans le comparateur. Le souscripteur n’a pas à voyager, mais le questionnaire médical concerne les voyageurs : remplissez-le avec vos parents.']
        ]
    },
    cta: {
        title: 'Voir mon prix',
        text: 'Destination, dates et âge de chaque voyageur. Seuls les contrats qui acceptent ces âges s’affichent.',
        asideTitle: 'Vous achetez pour quelqu’un de plus de 65 ans ?',
        asideText: 'Indiquez son âge exact. Le prix à l’écran est le prix que vous payez.'
    },
    compare: {
        title: 'Comparer l’assurance voyage senior',
        description: 'Voyez le prix pour un voyageur de plus de 65, 70 ou 80 ans. Seuls les contrats qui acceptent cet âge s’affichent.',
        intro: 'Indiquez la destination, les dates et l’âge exact de chaque voyageur. Vous ne voyez que les contrats qui acceptent ces âges. Le prix à l’écran est le prix que vous payez.'
    },
    guides: {
        description: 'Guides d’assurance voyage pour seniors et tous les voyageurs : limites d’âge, maladies préexistantes, rapatriement, annulation, croisières, destinations et prix.',
        intro: 'Des guides clairs pour choisir la bonne couverture à tout âge, éviter les exclusions classiques et savoir quoi faire en cas de problème. Chaque guide précise ce qui change après 65 ans.'
    },
    insurance: {
        title: 'Assurance voyage pour seniors et chaque profil de voyageur',
        description: 'Assurance voyage pour seniors de 65, 70 et 80 ans d’abord, puis familles, longs séjours et autres profils : points à vérifier et comparaison en direct.',
        h1: 'Une couverture adaptée',
        accent: 'à votre âge et à votre voyage',
        intro: 'L’âge change ce qu’il faut vérifier : limites d’âge, questionnaire médical, rapatriement. Commencez par notre page senior ou choisissez le profil le plus proche de votre voyage.'
    },
    about: {
        description: 'Voyelis est une plateforme de marketing digital et de comparaison d’assurance voyage, spécialisée seniors. Contrats vendus par HelloSafe. Contact : info@voyelis.com.',
        intro: 'Voyelis est né d’une conviction simple : une assurance voyage ne vaut que par l’assistance reçue le jour où l’on en a besoin. C’est encore plus vrai après 65 ans : voilà pourquoi nous nous consacrons aux voyageurs seniors et plaçons la protection avant le prix.'
    },
    mobileCta: 'Voir mon prix'
};

const es: SeniorCopy = {
    nav: 'Mayores 65+',
    meta: {
        homeTitle: 'Compara seguros de viaje, también para mayores',
        homeDescription:
            'Seguro de viaje de 65 a 99 años. Un residente en España pagó 33,45 € por 14 días en Italia con al menos 300.000 € de gastos médicos a los 65, 70 y 75, y 48,93 € a los 80 (12 de diciembre de 2026). El precio que ves es el que pagas.'
    },
    tagline: 'El comparador de seguros de viaje para mayores, donde la protección va antes que el precio.',
    home: {
        eyebrow: 'Seguro de viaje para mayores',
        title: 'Seguro de viaje de 65 a 99 años.',
        accent: '14 días en Italia desde 33 €.',
        intro: 'Mira primero qué pólizas aceptan tu edad exacta y después el precio. Para un residente en España, 14 días en Italia con al menos 300.000 € de gastos médicos costaron 33,45 € a los 65, 70 y 75, y 48,93 € a los 80, el 12 de diciembre de 2026.',
        trust: ['Solo pólizas que aceptan tu edad', 'Mutuaide y AIG estaban en esa comparación', 'El precio que ves es el que pagas'],
        steps: [
            ['Indica la edad de cada viajero', 'Destino, fechas y edad exacta de cada viajero el día de salida: el comparador solo muestra ofertas disponibles para esas edades.'],
            ['Revisa la cobertura médica', 'Límite de gastos médicos, repatriación a coste real, cancelación y trato de las enfermedades preexistentes, lado a lado.'],
            ['Contrata con HelloSafe', 'Elige una oferta y completa la compra en HelloSafe, el corredor autorizado que vende la póliza. Responde con sinceridad al cuestionario médico.']
        ],
        whyEyebrow: 'Por qué comparar después de los 65',
        whyTitle: 'Después de los 65, la póliza adecuada es',
        whyAccent: 'la que te acepta',
        why: [
            ['Límites de edad muy distintos', 'Algunas pólizas terminan a los 69, otras a los 79 u 84. En nuestro comparador, los residentes de la UE, el EEE y Suiza siguen siendo asegurables hasta los 98 o 99 años.'],
            ['Las preexistentes deciden el reembolso', 'Corazón, tensión, diabetes: una enfermedad no declarada puede anular un siniestro. Indicamos qué pólizas mencionan las enfermedades preexistentes como cubiertas.'],
            ['La repatriación es el riesgo real', 'Un traslado en camilla o con escolta médica puede costar decenas de miles de euros. Busca repatriación a coste real y un límite médico alto.']
        ],
        covers: [
            ['Gastos médicos en el extranjero', 'Hospital, cirugía y medicamentos. Con la edad las hospitalizaciones duran más: elige límites altos, sobre todo fuera de Europa.'],
            ['Enfermedades preexistentes', 'Las que ya tienes, cubiertas si se declaran y están estables, según la póliza.'],
            ['Repatriación y escolta médica', 'Regreso a casa o traslado a un hospital adecuado, a coste real, con médico o enfermero si hace falta.'],
            ['Cancelación del viaje', 'Reembolso de los gastos no recuperables si una enfermedad, una caída o un imprevisto familiar, también de un nieto, te impide salir.'],
            ['Cruceros y estancias largas', 'Enfermería a bordo, evacuación en el mar e inviernos al sol exigen la duración máxima de viaje adecuada.'],
            ['Asistencia 24 horas', 'Una línea que organiza la atención, paga directamente al hospital y habla tu idioma.']
        ],
        typesEyebrow: 'Para cada viaje después de los 65',
        typesTitle: 'La póliza adecuada para',
        typesAccent: 'tu edad y tu viaje',
        types: [
            ['Vacaciones desde los 65', 'Viajes sueltos, escapadas y visitas a la familia.', 'product:senior|leisure'],
            ['Mayores de 80 y 85', 'Pólizas que aún te aceptan, hasta los 99.', 'key:over-80|product:senior'],
            ['Enfermedades preexistentes', 'Qué declarar y qué está cubierto.', 'key:pre-existing|product:senior'],
            ['Anual hasta los 79', 'Varios viajes al año con una sola póliza.', 'key:annual-over-65|key:annual|annual'],
            ['Cruceros', 'Médico a bordo, evacuación en el mar y escalas perdidas.', 'key:cruise|cruise'],
            ['Inviernos al sol y estancias largas', 'Varias semanas o meses en el extranjero.', 'product:long-stay|key:spain|leisure']
        ],
        guidesTitle: 'Viajar después de los 65,',
        guidesAccent: 'explicado con claridad',
        faqs: [
            ['¿Hay una edad máxima para el seguro de viaje?', 'Depende de la póliza y del país de residencia. En nuestro comparador, en diciembre de 2026, los residentes de la UE, el EEE y Suiza podían elegir Mutuaide Go Protect (hasta 99 años) y AIG SafeTrip Tourism (hasta 98); para residentes del Reino Unido y otros países, las pólizas por viaje llegaban hasta los 84. Indica la edad exacta de cada viajero para ver la oferta de hoy.'],
            ['¿Puedo asegurarme con enfermedades preexistentes?', 'Sí. Varias pólizas de nuestro comparador mencionan las enfermedades preexistentes como cubiertas, en las condiciones de su IPID, a menudo si están declaradas y estables. Responde con sinceridad: una enfermedad no declarada puede llevar al rechazo de un siniestro, incluso por una urgencia sin relación.'],
            ['¿El seguro de viaje es más caro después de los 65 o 70?', 'A menudo menos de lo que se cree. El 12 de diciembre de 2026, 14 días en Italia para un residente en España, con al menos 300.000 € de gastos médicos, costaron 33,45 € a los 65, 70 y 75, y 48,93 € a los 80. Hay pólizas más baratas, pero solo con 30.000 € de gastos médicos. Lo que más cambia es cuántas pólizas te aceptan.'],
            ['¿Pueden los mayores contratar un seguro anual multiviaje?', 'Sí, pero las pólizas anuales dejan de aceptar viajeros antes que las de un solo viaje: 74 o 79 años en nuestro comparador, con viajes de hasta 90 días. Después de los 80, compara viaje por viaje.'],
            ['¿Puedo contratar el seguro de viaje de mis padres?', 'Sí. Indica su edad exacta y su país de residencia en el comparador. Quien contrata no tiene que viajar, pero el cuestionario médico se refiere a los viajeros: complétalo con tus padres.']
        ]
    },
    cta: {
        title: 'Ver mi precio',
        text: 'Destino, fechas y edad de cada viajero. Solo aparecen las pólizas que aceptan esas edades.',
        asideTitle: '¿Lo contratas para alguien de más de 65?',
        asideText: 'Indica su edad exacta. El precio en pantalla es el precio que pagas.'
    },
    compare: {
        title: 'Comparar seguros de viaje para mayores',
        description: 'Mira el precio para un viajero de más de 65, 70 u 80 años. Solo aparecen las pólizas que aceptan esa edad.',
        intro: 'Indica el destino, las fechas y la edad exacta de cada viajero. Solo ves pólizas que aceptan esas edades. El precio en pantalla es el precio que pagas.'
    },
    guides: {
        description: 'Guías de seguro de viaje para mayores y todos los viajeros: límites de edad, preexistentes, repatriación, cancelación, cruceros, destinos y precios.',
        intro: 'Guías claras para elegir la cobertura adecuada a cualquier edad, evitar las exclusiones típicas y saber qué hacer si algo sale mal. Cada guía explica qué cambia después de los 65.'
    },
    insurance: {
        title: 'Seguro de viaje para mayores y cada perfil de viajero',
        description: 'Seguro de viaje para mayores de 65, 70 y 80 primero, y también familias, estancias largas y otros perfiles: qué revisar y comparación en directo.',
        h1: 'Una cobertura a la medida',
        accent: 'de tu edad y tu viaje',
        intro: 'La edad cambia lo que hay que revisar: límites de edad, cuestionario médico, repatriación. Empieza por nuestra página para mayores o elige el perfil más cercano a tu viaje.'
    },
    about: {
        description: 'Voyelis es una plataforma de marketing digital y comparación de seguros de viaje, especializada en mayores. Pólizas vendidas por HelloSafe. Contacto: info@voyelis.com.',
        intro: 'Voyelis nació de una convicción sencilla: un seguro de viaje vale lo que vale la asistencia el día que la necesitas. Después de los 65 eso importa aún más; por eso nos centramos en los viajeros mayores y ponemos la protección antes que el precio.'
    },
    mobileCta: 'Ver mi precio'
};

const nl: SeniorCopy = {
    nav: 'Senioren 65+',
    meta: {
        homeTitle: 'Reisverzekeringen vergelijken, ook voor 65-plussers',
        homeDescription:
            'Reisverzekering van 65 tot 99. Een inwoner van Nederland betaalde € 33,45 voor 14 dagen Spanje op 65, 70 en 75, en € 48,93 op 80 (12 december 2026). Zie welke polissen jouw leeftijd accepteren. De prijs die je ziet, is de prijs die je betaalt.'
    },
    tagline: 'De reisverzekeringsvergelijker voor senioren, waar bescherming vóór prijs gaat.',
    home: {
        eyebrow: 'Reisverzekering voor senioren',
        title: 'Reisverzekering van 65 tot 99.',
        accent: '14 dagen Spanje vanaf € 33.',
        intro: 'Zie eerst welke polissen jouw exacte leeftijd accepteren, daarna de prijs. Voor een inwoner van Nederland kostten 14 dagen Spanje op 12 december 2026 minimaal € 33,45 op 65, 70 en 75, en € 48,93 op 80.',
        trust: ['Alleen polissen die jouw leeftijd accepteren', 'Mutuaide en AIG zaten in die vergelijking', 'De prijs die je ziet, is de prijs die je betaalt'],
        steps: [
            ['Vul de leeftijd van elke reiziger in', 'Bestemming, data en de exacte leeftijd van elke reiziger op de vertrekdag: de vergelijker toont alleen aanbiedingen voor die leeftijden.'],
            ['Controleer de medische dekking', 'Medische kosten, repatriëring tegen werkelijke kosten, annulering en de regels voor bestaande aandoeningen naast elkaar.'],
            ['Afsluiten bij HelloSafe', 'Kies een aanbod en rond de aankoop af bij HelloSafe, de erkende makelaar die de polis verkoopt. Beantwoord de medische vragen eerlijk.']
        ],
        whyEyebrow: 'Waarom senioren vergelijken',
        whyTitle: 'Na je 65e is de juiste polis',
        whyAccent: 'de polis die jou accepteert',
        why: [
            ['Leeftijdsgrenzen lopen sterk uiteen', 'Sommige polissen stoppen bij 69, andere bij 79 of 84. In onze vergelijker zijn inwoners van de EU, de EER en Zwitserland nog verzekerbaar tot 98 of 99 jaar.'],
            ['Bestaande aandoeningen bepalen de uitkering', 'Hart, bloeddruk, diabetes: een niet-gemelde aandoening kan een claim kosten. We tonen welke polissen bestaande aandoeningen als gedekt vermelden.'],
            ['Repatriëring is het echte risico', 'Liggend vervoer of medische begeleiding naar huis kan tienduizenden euro’s kosten. Kies repatriëring tegen werkelijke kosten en een hoge medische limiet.']
        ],
        covers: [
            ['Medische kosten in het buitenland', 'Ziekenhuis, operaties en medicijnen. Opnames duren langer naarmate je ouder bent: kies hoge limieten, zeker buiten Europa.'],
            ['Bestaande aandoeningen', 'Aandoeningen die je al hebt, gedekt als ze gemeld en stabiel zijn, afhankelijk van de polis.'],
            ['Repatriëring en medische begeleiding', 'Vervoer naar huis of naar een geschikt ziekenhuis, tegen werkelijke kosten, zo nodig met arts of verpleegkundige.'],
            ['Annulering', 'Vergoeding van niet-terugbetaalbare kosten als ziekte, een val of een noodgeval in de familie, ook bij een kleinkind, je vertrek verhindert.'],
            ['Cruises en lange verblijven', 'Scheepsarts, evacuatie op zee en overwinteren in de zon vragen de juiste maximale reisduur.'],
            ['24/7 hulpverlening', 'Een alarmlijn die zorg regelt, het ziekenhuis rechtstreeks betaalt en jouw taal spreekt.']
        ],
        typesEyebrow: 'Voor elke reis na je 65e',
        typesTitle: 'De juiste polis voor',
        typesAccent: 'jouw leeftijd en jouw reis',
        types: [
            ['Vakantie vanaf 65', 'Losse reizen, stedentrips en familiebezoek.', 'product:senior|leisure'],
            ['80 en 85 plus', 'Polissen die je nog accepteren, tot 99.', 'key:over-80|product:senior'],
            ['Bestaande aandoeningen', 'Wat je moet melden en wat gedekt is.', 'key:pre-existing|product:senior'],
            ['Doorlopend tot 79', 'Meerdere reizen per jaar met één polis.', 'key:annual-over-65|key:annual|annual'],
            ['Cruises', 'Scheepsarts, evacuatie op zee en gemiste havens.', 'key:cruise|cruise'],
            ['Overwinteren en lange reizen', 'Weken of maanden in het buitenland.', 'product:long-stay|key:spain|leisure']
        ],
        guidesTitle: 'Reizen als senior,',
        guidesAccent: 'helder uitgelegd',
        faqs: [
            ['Is er een maximumleeftijd voor een reisverzekering?', 'Dat hangt af van de polis en je woonland. In onze vergelijker (december 2026) konden inwoners van de EU, de EER en Zwitserland kiezen voor Mutuaide Go Protect (tot 99) en AIG SafeTrip Tourism (tot 98); voor inwoners van het VK en andere landen liepen reispolissen tot 84. Vul de exacte leeftijd van elke reiziger in om het actuele aanbod te zien.'],
            ['Kan ik me verzekeren met een bestaande aandoening?', 'Ja. Verschillende polissen in onze vergelijker vermelden bestaande aandoeningen als gedekt, onder de voorwaarden in hun IPID, vaak als de aandoening gemeld en stabiel is. Beantwoord de medische vragen eerlijk: een niet-gemelde aandoening kan tot afwijzing leiden, zelfs bij een ander noodgeval.'],
            ['Is een reisverzekering na 65 of 70 duurder?', 'Vaak minder dan gedacht. Op 12 december 2026 kostten 14 dagen Spanje voor een inwoner van Nederland minimaal € 33,45 op 65, 70 en 75, en € 48,93 op 80. Wat meer verandert, is hoeveel polissen je accepteren.'],
            ['Kunnen senioren een doorlopende reisverzekering afsluiten?', 'Ja, maar doorlopende polissen stoppen eerder met het accepteren van reizigers dan reispolissen: tot 74 of 79 jaar in onze vergelijker, met reizen van maximaal 90 dagen. Boven de 80 vergelijk je per reis.'],
            ['Kan ik een reisverzekering voor mijn ouders afsluiten?', 'Ja. Vul hun exacte leeftijd en woonland in de vergelijker in. Wie afsluit hoeft niet mee te reizen, maar de medische vragen gaan over de reizigers: beantwoord ze samen met je ouders.']
        ]
    },
    cta: {
        title: 'Mijn prijs zien',
        text: 'Bestemming, data en de leeftijd van elke reiziger. Alleen polissen die die leeftijden accepteren verschijnen.',
        asideTitle: 'Koop je voor iemand ouder dan 65?',
        asideText: 'Vul de exacte leeftijd in. De prijs op het scherm is de prijs die je betaalt.'
    },
    compare: {
        title: 'Reisverzekering voor senioren vergelijken',
        description: 'Zie de prijs voor een reiziger ouder dan 65, 70 of 80. Alleen polissen die die leeftijd accepteren verschijnen.',
        intro: 'Vul de bestemming, de data en de exacte leeftijd van elke reiziger in. Je ziet alleen polissen die die leeftijden accepteren. De prijs op het scherm is de prijs die je betaalt.'
    },
    guides: {
        description: 'Gidsen over reisverzekeringen voor senioren en alle reizigers: leeftijdsgrenzen, bestaande aandoeningen, repatriëring, annulering, bestemmingen en kosten.',
        intro: 'Heldere gidsen om op elke leeftijd de juiste dekking te kiezen, klassieke uitsluitingen te vermijden en te weten wat je doet als er iets misgaat. Elke gids vertelt wat er na je 65e verandert.'
    },
    insurance: {
        title: 'Reisverzekering voor senioren en elk reizigersprofiel',
        description: 'Reisverzekering voor senioren van 65, 70 en 80 voorop, plus gezinnen en andere profielen: waar je op let en live vergelijken.',
        h1: 'Dekking die past',
        accent: 'bij jouw leeftijd en reis',
        intro: 'Je leeftijd bepaalt wat je moet controleren: leeftijdsgrenzen, medische vragen, repatriëring. Begin bij onze seniorenpagina of kies het profiel dat het best bij je reis past.'
    },
    about: {
        description: 'Voyelis is een digitaal marketing- en vergelijkingsplatform voor reisverzekeringen, gericht op senioren. Verkoop via HelloSafe. Contact: info@voyelis.com.',
        intro: 'Voyelis ontstond uit een eenvoudige overtuiging: een reisverzekering is maar zoveel waard als de hulp op de dag dat je die nodig hebt. Na je 65e geldt dat nog meer; daarom richten we ons op reizende senioren en gaat bescherming vóór prijs.'
    },
    mobileCta: 'Mijn prijs zien'
};

const pl: SeniorCopy = {
    nav: 'Seniorzy 65+',
    meta: {
        homeTitle: 'Porównaj ubezpieczenia turystyczne, także dla seniorów',
        homeDescription:
            'Ubezpieczenie turystyczne od 65 do 99 lat. Osoba mieszkająca w Polsce zapłaciła 155,43 zł za 14 dni w Hiszpanii z co najmniej 300 000 € kosztów leczenia w wieku 65, 70 i 75 lat oraz 227,36 zł w wieku 80 lat (12 grudnia 2026). Cena, którą widzisz, to cena, którą płacisz.'
    },
    tagline: 'Porównywarka ubezpieczeń turystycznych dla seniorów, w której ochrona jest ważniejsza niż cena.',
    home: {
        eyebrow: 'Ubezpieczenie turystyczne dla seniora',
        title: 'Ubezpieczenie turystyczne od 65 do 99 lat.',
        accent: '14 dni w Hiszpanii od 155 zł.',
        intro: 'Najpierw sprawdź, które polisy akceptują Twój dokładny wiek, a potem cenę. Dla osoby mieszkającej w Polsce 14 dni w Hiszpanii z co najmniej 300 000 € kosztów leczenia kosztowało 12 grudnia 2026 r. 155,43 zł w wieku 65, 70 i 75 lat oraz 227,36 zł w wieku 80 lat.',
        trust: ['Tylko polisy, które akceptują Twój wiek', 'Mutuaide i AIG były w tym porównaniu', 'Cena, którą widzisz, to cena, którą płacisz'],
        steps: [
            ['Podaj wiek każdego podróżnego', 'Cel, daty i dokładny wiek każdego podróżnego w dniu wyjazdu: porównywarka pokazuje tylko oferty dostępne dla tego wieku.'],
            ['Sprawdź ochronę medyczną', 'Suma kosztów leczenia, transport medyczny według rzeczywistych kosztów, rezygnacja i zasady dla chorób przewlekłych obok siebie.'],
            ['Kup w HelloSafe', 'Wybierz ofertę i dokończ zakup w HelloSafe, licencjonowanym brokerze, który sprzedaje polisę. Odpowiedz szczerze na pytania o zdrowie.']
        ],
        whyEyebrow: 'Dlaczego seniorzy porównują',
        whyTitle: 'Po 65. roku życia dobra polisa to',
        whyAccent: 'ta, która Cię przyjmie',
        why: [
            ['Limity wieku bardzo się różnią', 'Niektóre polisy kończą się na 69 latach, inne na 79 lub 84. W naszej porównywarce mieszkańcy UE, EOG i Szwajcarii mogą się ubezpieczyć nawet do 98 lub 99 lat.'],
            ['Choroby przewlekłe decydują o wypłacie', 'Serce, ciśnienie, cukrzyca: niezgłoszona choroba może pozbawić Cię odszkodowania. Pokazujemy, które polisy wymieniają choroby przewlekłe jako objęte ochroną.'],
            ['Transport do kraju to prawdziwe ryzyko', 'Transport na noszach lub z opieką medyczną może kosztować dziesiątki tysięcy euro. Szukaj transportu według rzeczywistych kosztów i wysokiej sumy leczenia.']
        ],
        covers: [
            ['Koszty leczenia za granicą', 'Szpital, operacje i leki. Z wiekiem pobyty w szpitalu są dłuższe: wybieraj wysokie sumy, zwłaszcza poza Europą.'],
            ['Choroby przewlekłe', 'Choroby, które już masz, objęte ochroną, jeśli są zgłoszone i stabilne – zależnie od polisy.'],
            ['Transport medyczny i opieka', 'Powrót do domu lub do odpowiedniego szpitala, według rzeczywistych kosztów, w razie potrzeby z lekarzem lub pielęgniarką.'],
            ['Rezygnacja z podróży', 'Zwrot bezzwrotnych kosztów, gdy choroba, upadek lub nagła sytuacja w rodzinie, także u wnuka, uniemożliwia wyjazd.'],
            ['Rejsy i długie pobyty', 'Ambulatorium na statku, ewakuacja z morza i zimowanie w ciepłych krajach wymagają odpowiedniej maksymalnej długości podróży.'],
            ['Assistance 24/7', 'Linia, która organizuje leczenie, płaci bezpośrednio szpitalowi i mówi w Twoim języku.']
        ],
        typesEyebrow: 'Na każdą podróż seniora',
        typesTitle: 'Właściwa polisa na',
        typesAccent: 'Twój wiek i Twoją podróż',
        types: [
            ['Urlop od 65 lat', 'Pojedyncze wyjazdy, city breaki i odwiedziny u rodziny.', 'product:senior|leisure'],
            ['Po 80 i 85 roku życia', 'Polisy, które wciąż Cię przyjmą, do 99 lat.', 'key:over-80|product:senior'],
            ['Choroby przewlekłe', 'Co zgłosić i co jest objęte ochroną.', 'key:pre-existing|product:senior'],
            ['Roczna do 79 lat', 'Kilka podróży w roku z jedną polisą.', 'key:annual-over-65|key:annual|annual'],
            ['Rejsy', 'Lekarz na statku, ewakuacja z morza i opuszczone porty.', 'key:cruise|cruise'],
            ['Zimowanie i długie pobyty', 'Kilka tygodni lub miesięcy za granicą.', 'product:long-stay|key:spain|leisure']
        ],
        guidesTitle: 'Podróże seniora,',
        guidesAccent: 'jasno wyjaśnione',
        faqs: [
            ['Czy jest górny limit wieku w ubezpieczeniu turystycznym?', 'To zależy od polisy i kraju zamieszkania. W naszej porównywarce w grudniu 2026 r. mieszkańcy UE, EOG i Szwajcarii mogli wybrać Mutuaide Go Protect (do 99 lat) i AIG SafeTrip Tourism (do 98 lat); dla mieszkańców Wielkiej Brytanii i innych krajów polisy na pojedynczą podróż sięgały 84 lat. Podaj dokładny wiek każdego podróżnego, aby zobaczyć dzisiejszą ofertę.'],
            ['Czy mogę się ubezpieczyć z chorobą przewlekłą?', 'Tak. Kilka polis w naszej porównywarce wymienia choroby przewlekłe jako objęte ochroną, na warunkach z dokumentu IPID, często pod warunkiem zgłoszenia i stabilnego stanu. Odpowiadaj szczerze: niezgłoszona choroba może skutkować odmową, nawet przy innym nagłym zdarzeniu.'],
            ['Czy po 65. lub 70. roku życia ubezpieczenie jest droższe?', 'Często mniej, niż się wydaje. 12 grudnia 2026 r. 14 dni w Hiszpanii dla osoby mieszkającej w Polsce, z co najmniej 300 000 € kosztów leczenia, kosztowało 155,43 zł w wieku 65, 70 i 75 lat oraz 227,36 zł w wieku 80 lat. Tańsze polisy mają tylko 30 000 € kosztów leczenia. Bardziej zmienia się liczba polis, które Cię przyjmą.'],
            ['Czy senior może kupić roczne ubezpieczenie turystyczne?', 'Tak, ale polisy roczne przestają przyjmować podróżnych wcześniej niż polisy na pojedynczą podróż: do 74 lub 79 lat w naszej porównywarce, z wyjazdami do 90 dni. Po 80. roku życia porównuj każdą podróż osobno.'],
            ['Czy mogę kupić ubezpieczenie dla rodziców?', 'Tak. Podaj ich dokładny wiek i kraj zamieszkania w porównywarce. Kupujący nie musi podróżować, ale pytania o zdrowie dotyczą podróżnych: odpowiedz na nie razem z rodzicami.']
        ]
    },
    cta: {
        title: 'Zobacz moją cenę',
        text: 'Kierunek, daty i wiek każdego podróżnego. Pojawiają się tylko polisy, które akceptują ten wiek.',
        asideTitle: 'Kupujesz dla kogoś po 65. roku życia?',
        asideText: 'Podaj dokładny wiek. Cena na ekranie to cena, którą płacisz.'
    },
    compare: {
        title: 'Porównaj ubezpieczenia turystyczne dla seniorów',
        description: 'Zobacz cenę dla podróżnego po 65., 70. lub 80. roku życia. Pojawiają się tylko polisy, które akceptują ten wiek.',
        intro: 'Podaj kierunek, daty i dokładny wiek każdego podróżnego. Widzisz tylko polisy, które akceptują ten wiek. Cena na ekranie to cena, którą płacisz.'
    },
    guides: {
        description: 'Poradniki o ubezpieczeniach turystycznych dla seniorów i wszystkich podróżnych: limity wieku, choroby przewlekłe, transport, rezygnacja, kierunki i koszty.',
        intro: 'Jasne poradniki, które pomogą wybrać właściwą ochronę w każdym wieku, uniknąć typowych wyłączeń i wiedzieć, co robić, gdy coś pójdzie nie tak. Każdy poradnik wyjaśnia, co zmienia się po 65. roku życia.'
    },
    insurance: {
        title: 'Ubezpieczenie turystyczne dla seniorów i każdego profilu',
        description: 'Ubezpieczenie turystyczne przede wszystkim dla seniorów 65+, 70+ i 80+, a także dla rodzin: co sprawdzić i porównanie na żywo.',
        h1: 'Ochrona dopasowana',
        accent: 'do Twojego wieku i podróży',
        intro: 'Wiek zmienia to, co trzeba sprawdzić: limity wieku, pytania o zdrowie, transport do kraju. Zacznij od naszej strony dla seniorów lub wybierz profil najbliższy Twojej podróży.'
    },
    about: {
        description: 'Voyelis to cyfrowa platforma marketingowa i porównywarka ubezpieczeń turystycznych, skupiona na seniorach. Sprzedaż: HelloSafe. Kontakt: info@voyelis.com.',
        intro: 'Voyelis powstał z prostego przekonania: polisa turystyczna jest warta tyle, ile pomoc w dniu, w którym jej potrzebujesz. Po 65. roku życia to jeszcze ważniejsze, dlatego skupiamy się na podróżujących seniorach i stawiamy ochronę przed ceną.'
    },
    mobileCta: 'Zobacz moją cenę'
};

const sv: SeniorCopy = {
    nav: 'Seniorer 65+',
    meta: {
        homeTitle: 'Jämför reseförsäkringar, även för dig över 65',
        homeDescription:
            'Reseförsäkring från 65 till 99. En person bosatt i Sverige betalade 391,91 kr för 14 dagar i Spanien vid 65, 70 och 75, och 573,28 kr vid 80 (12 december 2026). Se vilka försäkringar som godtar din ålder. Priset du ser är priset du betalar.'
    },
    tagline: 'Jämförelsen av reseförsäkringar för seniorer, där skyddet går före priset.',
    home: {
        eyebrow: 'Reseförsäkring för seniorer',
        title: 'Reseförsäkring från 65 till 99.',
        accent: '14 dagar i Spanien från 391 kr.',
        intro: 'Se först vilka försäkringar som godtar din exakta ålder, sedan priset. För en person bosatt i Sverige kostade 14 dagar i Spanien den 12 december 2026 minst 391,91 kr vid 65, 70 och 75, och 573,28 kr vid 80.',
        trust: ['Bara försäkringar som godtar din ålder', 'Mutuaide och AIG fanns med i den jämförelsen', 'Priset du ser är priset du betalar'],
        steps: [
            ['Ange varje resenärs ålder', 'Resmål, datum och varje resenärs exakta ålder på avresedagen: jämförelsen visar bara erbjudanden för de åldrarna.'],
            ['Kontrollera sjukvårdsskyddet', 'Belopp för sjukvård, hemtransport till faktisk kostnad, avbeställning och regler för befintliga sjukdomar sida vid sida.'],
            ['Köp hos HelloSafe', 'Välj ett erbjudande och slutför köpet hos HelloSafe, den auktoriserade mäklaren som säljer försäkringen. Svara ärligt på hälsofrågorna.']
        ],
        whyEyebrow: 'Därför jämför seniorer',
        whyTitle: 'Efter 65 är rätt försäkring',
        whyAccent: 'den som godtar dig',
        why: [
            ['Åldersgränserna skiljer sig mycket', 'Vissa försäkringar slutar vid 69, andra vid 79 eller 84. I vår jämförelse kan boende i EU, EES och Schweiz försäkras upp till 98 eller 99 år.'],
            ['Befintliga sjukdomar avgör ersättningen', 'Hjärta, blodtryck, diabetes: en sjukdom du inte uppgett kan kosta dig ersättningen. Vi visar vilka försäkringar som anger befintliga sjukdomar som täckta.'],
            ['Hemtransporten är den verkliga risken', 'Båretransport eller medicinsk eskort hem kan kosta hundratusentals kronor. Välj hemtransport till faktisk kostnad och ett högt sjukvårdsbelopp.']
        ],
        covers: [
            ['Sjukvård utomlands', 'Sjukhus, operationer och läkemedel. Sjukhusvistelser blir längre med åldern: välj höga belopp, särskilt utanför Europa.'],
            ['Befintliga sjukdomar', 'Sjukdomar du redan har, täckta om de är uppgivna och stabila, beroende på försäkringen.'],
            ['Hemtransport och medicinsk eskort', 'Transport hem eller till lämpligt sjukhus, till faktisk kostnad, vid behov med läkare eller sjuksköterska.'],
            ['Avbeställning', 'Ersättning för kostnader som inte återbetalas om sjukdom, ett fall eller något akut i familjen, även hos ett barnbarn, hindrar resan.'],
            ['Kryssningar och långa vistelser', 'Fartygsläkare, evakuering till havs och övervintring i solen kräver rätt maximal reslängd.'],
            ['Assistans dygnet runt', 'En larmtjänst som ordnar vården, betalar sjukhuset direkt och talar ditt språk.']
        ],
        typesEyebrow: 'För varje resa efter 65',
        typesTitle: 'Rätt försäkring för',
        typesAccent: 'din ålder och din resa',
        types: [
            ['Semester från 65', 'Enstaka resor, storstadsresor och besök hos familjen.', 'product:senior|leisure'],
            ['Över 80 och 85', 'Försäkringar som fortfarande godtar dig, upp till 99.', 'key:over-80|product:senior'],
            ['Befintliga sjukdomar', 'Vad du ska uppge och vad som täcks.', 'key:pre-existing|product:senior'],
            ['Årsresa till 79', 'Flera resor om året med en försäkring.', 'key:annual-over-65|key:annual|annual'],
            ['Kryssningar', 'Fartygsläkare, evakuering till havs och missade hamnar.', 'key:cruise|cruise'],
            ['Övervintring och långa resor', 'Flera veckor eller månader utomlands.', 'product:long-stay|key:spain|leisure']
        ],
        guidesTitle: 'Resa som senior,',
        guidesAccent: 'tydligt förklarat',
        faqs: [
            ['Finns det en övre åldersgräns för reseförsäkring?', 'Det beror på försäkringen och bosättningslandet. I vår jämförelse i december 2026 kunde boende i EU, EES och Schweiz välja Mutuaide Go Protect (till 99 år) och AIG SafeTrip Tourism (till 98 år); för boende i Storbritannien och andra länder gick enkelresförsäkringar upp till 84 år. Ange varje resenärs exakta ålder för att se dagens utbud.'],
            ['Kan jag försäkra mig med en befintlig sjukdom?', 'Ja. Flera försäkringar i vår jämförelse anger befintliga sjukdomar som täckta, på villkoren i deras IPID, ofta att sjukdomen är uppgiven och stabil. Svara ärligt på hälsofrågorna: en sjukdom du inte uppgett kan leda till avslag, även vid en annan akut händelse.'],
            ['Blir reseförsäkringen dyrare efter 65 eller 70?', 'Ofta mindre än man tror. Den 12 december 2026 kostade 14 dagar i Spanien för en person bosatt i Sverige minst 391,91 kr vid 65, 70 och 75, och 573,28 kr vid 80. Det som ändras mer är hur många försäkringar som godtar dig.'],
            ['Kan seniorer teckna en årsreseförsäkring?', 'Ja, men årsförsäkringar slutar godta resenärer tidigare än enkelresförsäkringar: 74 eller 79 år i vår jämförelse, med resor på högst 90 dagar. Efter 80 jämför du varje resa för sig.'],
            ['Kan jag köpa reseförsäkring åt mina föräldrar?', 'Ja. Ange deras exakta ålder och bosättningsland i jämförelsen. Den som köper behöver inte resa, men hälsofrågorna gäller resenärerna: besvara dem tillsammans med dina föräldrar.']
        ]
    },
    cta: {
        title: 'Se mitt pris',
        text: 'Resmål, datum och varje resenärs ålder. Bara försäkringar som godtar de åldrarna visas.',
        asideTitle: 'Köper du åt någon över 65?',
        asideText: 'Ange den exakta åldern. Priset på skärmen är priset du betalar.'
    },
    compare: {
        title: 'Jämför reseförsäkring för seniorer',
        description: 'Se priset för en resenär över 65, 70 eller 80. Bara försäkringar som godtar den åldern visas.',
        intro: 'Ange resmål, datum och varje resenärs exakta ålder. Du ser bara försäkringar som godtar de åldrarna. Priset på skärmen är priset du betalar.'
    },
    guides: {
        description: 'Guider om reseförsäkring för seniorer och alla resenärer: åldersgränser, befintliga sjukdomar, hemtransport, avbeställning, resmål och kostnader.',
        intro: 'Tydliga guider för att välja rätt skydd i alla åldrar, undvika de vanliga undantagen och veta vad du gör om något händer. Varje guide förklarar vad som ändras efter 65.'
    },
    insurance: {
        title: 'Reseförsäkring för seniorer och alla resenärsprofiler',
        description: 'Reseförsäkring främst för seniorer 65+, 70+ och 80+, men även för familjer: vad du ska kontrollera och jämförelse i realtid.',
        h1: 'Skydd som passar',
        accent: 'din ålder och din resa',
        intro: 'Åldern ändrar vad du behöver kontrollera: åldersgränser, hälsofrågor, hemtransport. Börja med vår seniorsida eller välj den profil som ligger närmast din resa.'
    },
    about: {
        description: 'Voyelis är en digital marknadsförings- och jämförelseplattform för reseförsäkringar med fokus på seniorer. Säljs av HelloSafe. Kontakt: info@voyelis.com.',
        intro: 'Voyelis bygger på en enkel övertygelse: en reseförsäkring är bara värd den hjälp du får den dag du behöver den. Efter 65 betyder det ännu mer, därför fokuserar vi på resande seniorer och sätter skyddet före priset.'
    },
    mobileCta: 'Se mitt pris'
};

const da: SeniorCopy = {
    nav: 'Seniorer 65+',
    meta: {
        homeTitle: 'Sammenlign rejseforsikringer, også over 65',
        homeDescription:
            'Rejseforsikring fra 65 til 99. En person bosat i Danmark betalte 260,08 kr. for 14 dage i Spanien som 65-, 70- og 75-årig, og 380,45 kr. som 80-årig (12. december 2026). Se hvilke forsikringer der accepterer din alder. Prisen, du ser, er prisen, du betaler.'
    },
    tagline: 'Sammenligningen af rejseforsikringer til seniorer, hvor beskyttelse kommer før pris.',
    home: {
        eyebrow: 'Rejseforsikring til seniorer',
        title: 'Rejseforsikring fra 65 til 99.',
        accent: '14 dage i Spanien fra 260 kr.',
        intro: 'Se først hvilke forsikringer der accepterer din præcise alder, og derefter prisen. For en person bosat i Danmark kostede 14 dage i Spanien den 12. december 2026 mindst 260,08 kr. som 65-, 70- og 75-årig, og 380,45 kr. som 80-årig.',
        trust: ['Kun forsikringer, der accepterer din alder', 'Mutuaide og AIG var med i den sammenligning', 'Prisen, du ser, er prisen, du betaler'],
        steps: [
            ['Angiv hver rejsendes alder', 'Rejsemål, datoer og hver rejsendes præcise alder på afrejsedagen: sammenligningen viser kun tilbud for de aldre.'],
            ['Tjek sygdomsdækningen', 'Sum for sygdomsudgifter, hjemtransport til faktiske omkostninger, afbestilling og reglerne for eksisterende sygdomme side om side.'],
            ['Køb hos HelloSafe', 'Vælg et tilbud og gennemfør købet hos HelloSafe, den autoriserede mægler, der sælger forsikringen. Svar ærligt på helbredsspørgsmålene.']
        ],
        whyEyebrow: 'Derfor sammenligner seniorer',
        whyTitle: 'Efter 65 er den rigtige forsikring',
        whyAccent: 'den, der accepterer dig',
        why: [
            ['Aldersgrænserne varierer meget', 'Nogle forsikringer stopper ved 69, andre ved 79 eller 84. I vores sammenligning kan bosatte i EU, EØS og Schweiz forsikres helt op til 98 eller 99 år.'],
            ['Eksisterende sygdomme afgør erstatningen', 'Hjerte, blodtryk, diabetes: en sygdom, du ikke har oplyst, kan koste dig erstatningen. Vi viser, hvilke forsikringer der angiver eksisterende sygdomme som dækket.'],
            ['Hjemtransporten er den reelle risiko', 'Båretransport eller lægeledsagelse hjem kan koste hundredtusindvis af kroner. Vælg hjemtransport til faktiske omkostninger og en høj sum for sygdomsudgifter.']
        ],
        covers: [
            ['Sygdomsudgifter i udlandet', 'Hospital, operationer og medicin. Indlæggelser varer længere med alderen: vælg høje summer, især uden for Europa.'],
            ['Eksisterende sygdomme', 'Sygdomme, du allerede har, dækket når de er oplyst og stabile, afhængigt af forsikringen.'],
            ['Hjemtransport og lægeledsagelse', 'Transport hjem eller til et egnet hospital, til faktiske omkostninger, om nødvendigt med læge eller sygeplejerske.'],
            ['Afbestilling', 'Refusion af udgifter, der ikke kan refunderes, hvis sygdom, et fald eller noget akut i familien, også hos et barnebarn, forhindrer rejsen.'],
            ['Krydstogter og lange ophold', 'Skibslæge, evakuering til søs og vinterophold i solen kræver den rette maksimale rejselængde.'],
            ['Alarmcentral døgnet rundt', 'En linje, der organiserer behandlingen, betaler hospitalet direkte og taler dit sprog.']
        ],
        typesEyebrow: 'Til hver rejse efter 65',
        typesTitle: 'Den rigtige forsikring til',
        typesAccent: 'din alder og din rejse',
        types: [
            ['Ferie fra 65', 'Enkeltrejser, storbyferier og besøg hos familien.', 'product:senior|leisure'],
            ['Over 80 og 85', 'Forsikringer, der stadig accepterer dig, op til 99.', 'key:over-80|product:senior'],
            ['Eksisterende sygdomme', 'Hvad du skal oplyse, og hvad der er dækket.', 'key:pre-existing|product:senior'],
            ['Årsrejse til 79', 'Flere rejser om året med én forsikring.', 'key:annual-over-65|key:annual|annual'],
            ['Krydstogter', 'Skibslæge, evakuering til søs og missede havne.', 'key:cruise|cruise'],
            ['Vinterophold og lange rejser', 'Flere uger eller måneder i udlandet.', 'product:long-stay|key:spain|leisure']
        ],
        guidesTitle: 'Rejser som senior,',
        guidesAccent: 'klart forklaret',
        faqs: [
            ['Er der en øvre aldersgrænse for rejseforsikring?', 'Det afhænger af forsikringen og bopælslandet. I vores sammenligning i december 2026 kunne bosatte i EU, EØS og Schweiz vælge Mutuaide Go Protect (op til 99 år) og AIG SafeTrip Tourism (op til 98 år); for bosatte i Storbritannien og andre lande gik enkeltrejseforsikringer op til 84 år. Angiv hver rejsendes præcise alder for at se dagens udbud.'],
            ['Kan jeg forsikre mig med en eksisterende sygdom?', 'Ja. Flere forsikringer i vores sammenligning angiver eksisterende sygdomme som dækket på betingelserne i deres IPID, ofte at sygdommen er oplyst og stabil. Svar ærligt på helbredsspørgsmålene: en sygdom, du ikke har oplyst, kan føre til afslag, selv ved en anden akut hændelse.'],
            ['Bliver rejseforsikringen dyrere efter 65 eller 70?', 'Ofte mindre end man tror. Den 12. december 2026 kostede 14 dage i Spanien for en person bosat i Danmark mindst 260,08 kr. som 65-, 70- og 75-årig, og 380,45 kr. som 80-årig. Det, der ændrer sig mere, er hvor mange forsikringer der accepterer dig.'],
            ['Kan seniorer købe en årsrejseforsikring?', 'Ja, men årsforsikringer stopper med at acceptere rejsende tidligere end enkeltrejseforsikringer: 74 eller 79 år i vores sammenligning, med rejser på højst 90 dage. Over 80 sammenligner du hver rejse for sig.'],
            ['Kan jeg købe rejseforsikring til mine forældre?', 'Ja. Angiv deres præcise alder og bopælsland i sammenligningen. Den, der køber, behøver ikke rejse med, men helbredsspørgsmålene gælder de rejsende: besvar dem sammen med dine forældre.']
        ]
    },
    cta: {
        title: 'Se min pris',
        text: 'Rejsemål, datoer og hver rejsendes alder. Kun forsikringer, der accepterer de aldre, vises.',
        asideTitle: 'Køber du til en over 65?',
        asideText: 'Angiv den præcise alder. Prisen på skærmen er prisen, du betaler.'
    },
    compare: {
        title: 'Sammenlign rejseforsikring til seniorer',
        description: 'Se prisen for en rejsende over 65, 70 eller 80. Kun forsikringer, der accepterer den alder, vises.',
        intro: 'Angiv rejsemål, datoer og hver rejsendes præcise alder. Du ser kun forsikringer, der accepterer de aldre. Prisen på skærmen er prisen, du betaler.'
    },
    guides: {
        description: 'Guider om rejseforsikring til seniorer og alle rejsende: aldersgrænser, eksisterende sygdomme, hjemtransport, afbestilling, rejsemål og priser.',
        intro: 'Klare guider til at vælge den rigtige dækning i alle aldre, undgå de typiske undtagelser og vide, hvad du gør, hvis noget går galt. Hver guide forklarer, hvad der ændrer sig efter 65.'
    },
    insurance: {
        title: 'Rejseforsikring til seniorer og alle rejseprofiler',
        description: 'Rejseforsikring først og fremmest til seniorer 65+, 70+ og 80+, men også til familier: hvad du skal tjekke og sammenligning i realtid.',
        h1: 'Dækning der passer',
        accent: 'til din alder og din rejse',
        intro: 'Alderen ændrer, hvad du skal tjekke: aldersgrænser, helbredsspørgsmål, hjemtransport. Start med vores seniorside, eller vælg den profil, der ligger tættest på din rejse.'
    },
    about: {
        description: 'Voyelis er en digital marketing- og sammenligningsplatform for rejseforsikring med fokus på seniorer. Sælges af HelloSafe. Kontakt: info@voyelis.com.',
        intro: 'Voyelis bygger på en enkel overbevisning: en rejseforsikring er kun det værd, som hjælpen er den dag, du har brug for den. Efter 65 betyder det endnu mere, derfor fokuserer vi på rejsende seniorer og sætter beskyttelse før pris.'
    },
    mobileCta: 'Se min pris'
};

export const SENIOR: Record<Locale, SeniorCopy> = { en, de, fr, es, nl, pl, sv, da };
