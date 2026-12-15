// Editor page, methodology page and byline texts, per language (E-E-A-T).
// Keep every line true: a real person, real experience, no credential that cannot be shown,
// and always the reminder that Voyelis is a marketing site, not an insurance intermediary.
import type { Locale } from './routes';

export const AUTHOR_NAME = 'Hugo Gonçalves';
export const AUTHOR_LINKEDIN = 'https://www.linkedin.com/in/hugogon%C3%A7alvestech/';
/** Public profiles that prove the person exists (sameAs). */
export const AUTHOR_SAME_AS: string[] = [AUTHOR_LINKEDIN];
export const AUTHOR_PHOTO = '/images/hugo-goncalves-640.jpg';
export const AUTHOR_PHOTO_WEBP = '/images/hugo-goncalves-640.webp';
export const AUTHOR_AVATAR = '/images/hugo-goncalves-avatar.webp';
/** ISO date of the last review of the methodology page. */
export const METHODOLOGY_REVIEWED = '2026-12-15';

type Pair = [string, string];

export interface EeatText {
    byline: { by: string; howWeWrite: string };
    footer: { author: string; methodology: string };
    /** Paragraph added to the About page. {author} and {method} are replaced by links. */
    aboutEditor: string;
    /** Link text for {method} in aboutEditor. */
    methodLink: string;
    author: {
        title: string;
        description: string;
        eyebrow: string;
        role: string;
        paragraphs: string[];
        roleTitle: string;
        roleText: string;
        ctaGuides: string;
        ctaMethod: string;
    };
    method: {
        title: string;
        description: string;
        eyebrow: string;
        h1: string;
        reviewed: string;
        by: string;
        sections: Pair[];
        checksTitle: string;
        checks: Pair[];
        checksNote: string;
        mistakeTitle: string;
        mistakeText: string;
    };
}

const en: EeatText = {
    byline: { by: 'By', howWeWrite: 'How we write' },
    footer: { author: 'Our editor', methodology: 'How we compare' },
    aboutEditor:
        'The guides are written and reviewed by {author}, who spent more than 20 years in tourism before moving into insurance. His role on Voyelis is editorial. How offers are sourced and sorted, and how guides are reviewed, is explained on our {method}.',
    methodLink: 'methodology page',
    author: {
        title: 'Hugo Gonçalves, editor of Voyelis',
        description: 'Hugo Gonçalves writes and reviews the Voyelis travel insurance guides: 20+ years in tourism, now in insurance. Voyelis is a marketing site, not an insurance intermediary.',
        eyebrow: 'Who writes the guides',
        role: 'Editor of Voyelis',
        paragraphs: [
            'Hugo Gonçalves spent more than 20 years in tourism and hospitality, including at Hotelbeds (HBX). He has seen what happens to trips after they are booked: cancellations, delays, medical emergencies far from home, and travellers who find out too late what their policy did not cover.',
            'He now works in insurance. He founded the Ownizo group, which runs Voyelis, and the insurance agency Adler & Rochefort in Portugal, and keeps up ongoing professional qualifications with the Chartered Insurance Institute (CII, London).',
            'At Voyelis he writes and reviews the guides, checks them against official sources and the way travel insurance policies are usually worded, and updates them when rules change.'
        ],
        roleTitle: 'His role on Voyelis',
        roleText:
            'Voyelis is a digital marketing and information platform. It promotes the travel insurance comparison of HelloSafe (HELLO SAFE SAS, insurance broker, ORIAS 21008038), which sells the policies and pays Voyelis a commission. On Voyelis, neither Hugo Gonçalves nor Ownizo acts as an insurance intermediary: we do not advise on a specific policy, sell or bind policies, collect premiums or handle claims. His role here is editorial.',
        ctaGuides: 'Read the guides',
        ctaMethod: 'How we compare'
    },
    method: {
        title: 'How we compare and how we write | Voyelis',
        description: 'Where the Voyelis travel insurance offers come from, how they are sorted, what we suggest you check, how the guides are reviewed and how Voyelis is paid.',
        eyebrow: 'Methodology',
        h1: 'How we compare and how we write',
        reviewed: 'Last reviewed',
        by: 'by',
        sections: [
            ['Where the offers come from', 'The comparison on Voyelis is the HelloSafe marketplace, embedded on our pages. HELLO SAFE SAS is an insurance broker registered in France (ORIAS 21008038). HelloSafe states that its panel includes more than 40 insurers; which of them quote depends on your country of residence, destination, dates and ages. Voyelis does not add, remove or edit offers and does not set prices.'],
            ['How they are sorted', 'By price by default. You can sort by cover at any time. Nobody pays Voyelis for a higher place in the list, and the commission we receive does not change the order.'],
            ['How the guides are written', 'Every guide is written and reviewed by Hugo Gonçalves. Each guide shows its publication or review date and, where relevant, the official sources it relies on. We review guides when rules change (entry requirements, visas, common exclusions) and when a reader reports a mistake.'],
            ['How Voyelis is paid', 'Voyelis is a marketing and information platform run by Ownizo, Unipessoal Lda. It is not an insurer and does not act as an insurance intermediary. HelloSafe pays Voyelis a commission for each policy bought through the site. You pay the same price as buying from HelloSafe directly.']
        ],
        checksTitle: 'What we suggest you check before the price',
        checks: [
            ['Medical expenses limit', 'For the United States, Canada or Japan, look for limits in the millions.'],
            ['Repatriation and medical evacuation', 'The cost of getting you home or to a suitable hospital.'],
            ['Excess', 'What you pay yourself before the insurer pays anything.'],
            ['Cancellation', 'The covered reasons and a limit that matches what you have already paid.'],
            ['Pre-existing conditions and age limits', 'Declare your conditions and check any maximum age or extra conditions.']
        ],
        checksNote: 'This is general information, not advice on a specific policy. The cover is what the policy documents say on the day you buy: read the product information document (IPID) and the conditions shown before you pay.',
        mistakeTitle: 'Found a mistake?',
        mistakeText: 'Write to {email}. We correct facts quickly and update the review date when we do. Questions about a policy you bought go to HelloSafe or the insurer.'
    }
};

const de: EeatText = {
    byline: { by: 'Von', howWeWrite: 'So arbeiten wir' },
    footer: { author: 'Unser Redakteur', methodology: 'So vergleichen wir' },
    aboutEditor:
        'Die Ratgeber werden von {author} geschrieben und geprüft. Er war mehr als 20 Jahre im Tourismus tätig, bevor er in die Versicherungsbranche wechselte. Seine Rolle bei Voyelis ist redaktionell. Woher die Angebote kommen, wie sie sortiert werden und wie wir Ratgeber prüfen, erklärt unsere {method}.',
    methodLink: 'Methodik-Seite',
    author: {
        title: 'Hugo Gonçalves, Redakteur von Voyelis',
        description: 'Hugo Gonçalves schreibt und prüft die Reiseversicherungs-Ratgeber von Voyelis: über 20 Jahre im Tourismus, heute in der Versicherungsbranche. Voyelis ist eine Marketingplattform, kein Versicherungsvermittler.',
        eyebrow: 'Wer die Ratgeber schreibt',
        role: 'Redakteur von Voyelis',
        paragraphs: [
            'Hugo Gonçalves war mehr als 20 Jahre im Tourismus und in der Hotellerie tätig, unter anderem bei Hotelbeds (HBX). Er weiß, was mit Reisen nach der Buchung passiert: Stornierungen, Verspätungen, medizinische Notfälle weit weg von zu Hause und Reisende, die zu spät merken, was ihre Police nicht abdeckt.',
            'Heute arbeitet er in der Versicherungsbranche. Er hat die Ownizo-Gruppe gegründet, die Voyelis betreibt, sowie die Versicherungsagentur Adler & Rochefort in Portugal, und bildet sich laufend beim Chartered Insurance Institute (CII, London) weiter.',
            'Bei Voyelis schreibt und prüft er die Ratgeber, gleicht sie mit offiziellen Quellen und den üblichen Formulierungen von Reiseversicherungen ab und aktualisiert sie, wenn sich Regeln ändern.'
        ],
        roleTitle: 'Seine Rolle bei Voyelis',
        roleText:
            'Voyelis ist eine digitale Marketing- und Informationsplattform. Sie bewirbt den Reiseversicherungsvergleich von HelloSafe (HELLO SAFE SAS, Versicherungsmakler, ORIAS 21008038), der die Policen verkauft und Voyelis eine Provision zahlt. Auf Voyelis handeln weder Hugo Gonçalves noch Ownizo als Versicherungsvermittler: Wir beraten nicht zu einer bestimmten Police, verkaufen oder schließen keine Policen ab, ziehen keine Prämien ein und bearbeiten keine Schadenfälle. Seine Rolle ist hier redaktionell.',
        ctaGuides: 'Zu den Ratgebern',
        ctaMethod: 'So vergleichen wir'
    },
    method: {
        title: 'So vergleichen und schreiben wir | Voyelis',
        description: 'Woher die Reiseversicherungsangebote auf Voyelis kommen, wie sie sortiert werden, was Sie prüfen sollten, wie Ratgeber geprüft werden und wie Voyelis bezahlt wird.',
        eyebrow: 'Methodik',
        h1: 'So vergleichen und schreiben wir',
        reviewed: 'Zuletzt geprüft am',
        by: 'von',
        sections: [
            ['Woher die Angebote kommen', 'Der Vergleich auf Voyelis ist der HelloSafe-Marktplatz, eingebettet in unsere Seiten. HELLO SAFE SAS ist ein in Frankreich registrierter Versicherungsmakler (ORIAS 21008038). Laut HelloSafe umfasst das Angebot mehr als 40 Versicherer; welche davon ein Angebot machen, hängt von Wohnsitzland, Reiseziel, Reisedaten und Alter ab. Voyelis fügt keine Angebote hinzu, entfernt oder ändert keine und legt keine Preise fest.'],
            ['Wie sie sortiert werden', 'Standardmäßig nach Preis. Sie können jederzeit nach Leistung sortieren. Niemand bezahlt Voyelis für einen besseren Platz in der Liste, und unsere Provision ändert die Reihenfolge nicht.'],
            ['Wie die Ratgeber entstehen', 'Jeder Ratgeber wird von Hugo Gonçalves geschrieben und geprüft. Jeder Ratgeber zeigt sein Veröffentlichungs- oder Prüfdatum und, wo sinnvoll, die offiziellen Quellen. Wir überarbeiten Ratgeber, wenn sich Regeln ändern (Einreisebestimmungen, Visa, übliche Ausschlüsse) oder wenn uns ein Fehler gemeldet wird.'],
            ['Wie Voyelis bezahlt wird', 'Voyelis ist eine Marketing- und Informationsplattform der Ownizo, Unipessoal Lda. Voyelis ist kein Versicherer und handelt nicht als Versicherungsvermittler. HelloSafe zahlt Voyelis für jede über die Website abgeschlossene Police eine Provision. Sie zahlen denselben Preis wie direkt bei HelloSafe.']
        ],
        checksTitle: 'Was Sie vor dem Preis prüfen sollten',
        checks: [
            ['Höchstbetrag für Krankheitskosten', 'Für die USA, Kanada oder Japan sollten es Millionenbeträge sein.'],
            ['Rücktransport und medizinische Evakuierung', 'Die Kosten, Sie nach Hause oder in ein geeignetes Krankenhaus zu bringen.'],
            ['Selbstbeteiligung', 'Der Betrag, den Sie selbst zahlen, bevor der Versicherer leistet.'],
            ['Reiserücktritt', 'Die versicherten Gründe und eine Summe, die zu Ihren bereits bezahlten Kosten passt.'],
            ['Vorerkrankungen und Altersgrenzen', 'Geben Sie Vorerkrankungen an und prüfen Sie Höchstalter oder Zusatzbedingungen.']
        ],
        checksNote: 'Dies sind allgemeine Informationen, keine Beratung zu einer bestimmten Police. Maßgeblich sind die Vertragsunterlagen am Tag des Abschlusses: Lesen Sie vor der Zahlung das Produktinformationsblatt (IPID) und die angezeigten Bedingungen.',
        mistakeTitle: 'Einen Fehler gefunden?',
        mistakeText: 'Schreiben Sie an {email}. Wir korrigieren Fakten schnell und aktualisieren dann das Prüfdatum. Fragen zu einer abgeschlossenen Police richten Sie bitte an HelloSafe oder den Versicherer.'
    }
};

const fr: EeatText = {
    byline: { by: 'Par', howWeWrite: 'Notre méthode' },
    footer: { author: 'Notre rédacteur', methodology: 'Notre méthodologie' },
    aboutEditor:
        'Les guides sont rédigés et relus par {author}, qui a passé plus de 20 ans dans le tourisme avant de rejoindre le secteur de l’assurance. Son rôle sur Voyelis est éditorial. L’origine des offres, leur classement et la relecture des guides sont expliqués sur notre {method}.',
    methodLink: 'page méthodologie',
    author: {
        title: 'Hugo Gonçalves, rédacteur de Voyelis',
        description: 'Hugo Gonçalves rédige et relit les guides d’assurance voyage de Voyelis : plus de 20 ans dans le tourisme, aujourd’hui dans l’assurance. Voyelis est un site de marketing, pas un intermédiaire d’assurance.',
        eyebrow: 'Qui écrit les guides',
        role: 'Rédacteur de Voyelis',
        paragraphs: [
            'Hugo Gonçalves a passé plus de 20 ans dans le tourisme et l’hôtellerie, notamment chez Hotelbeds (HBX). Il sait ce qui arrive aux voyages une fois réservés : annulations, retards, urgences médicales loin de chez soi, et voyageurs qui découvrent trop tard ce que leur contrat ne couvrait pas.',
            'Il travaille aujourd’hui dans l’assurance. Il a fondé le groupe Ownizo, qui exploite Voyelis, ainsi que l’agence d’assurance Adler & Rochefort au Portugal, et suit une formation professionnelle continue auprès du Chartered Insurance Institute (CII, Londres).',
            'Sur Voyelis, il rédige et relit les guides, les vérifie à partir de sources officielles et de la rédaction habituelle des contrats d’assurance voyage, et les met à jour lorsque les règles changent.'
        ],
        roleTitle: 'Son rôle sur Voyelis',
        roleText:
            'Voyelis est une plateforme de marketing digital et d’information. Elle fait la promotion du comparateur d’assurance voyage de HelloSafe (HELLO SAFE SAS, courtier en assurance, ORIAS 21008038), qui vend les contrats et verse une commission à Voyelis. Sur Voyelis, ni Hugo Gonçalves ni Ownizo n’agissent en tant qu’intermédiaire d’assurance : nous ne conseillons pas sur un contrat précis, ne vendons ni ne souscrivons de contrats, n’encaissons pas de primes et ne gérons pas de sinistres. Son rôle ici est éditorial.',
        ctaGuides: 'Lire les guides',
        ctaMethod: 'Notre méthodologie'
    },
    method: {
        title: 'Comment nous comparons et rédigeons | Voyelis',
        description: 'D’où viennent les offres d’assurance voyage de Voyelis, comment elles sont classées, ce qu’il faut vérifier, comment les guides sont relus et comment Voyelis est rémunéré.',
        eyebrow: 'Méthodologie',
        h1: 'Comment nous comparons et rédigeons',
        reviewed: 'Dernière relecture le',
        by: 'par',
        sections: [
            ['D’où viennent les offres', 'Le comparateur de Voyelis est la place de marché HelloSafe, intégrée à nos pages. HELLO SAFE SAS est un courtier en assurance immatriculé en France (ORIAS 21008038). Selon HelloSafe, son panel compte plus de 40 assureurs ; ceux qui proposent un tarif dépendent de votre pays de résidence, de la destination, des dates et des âges. Voyelis n’ajoute, ne retire ni ne modifie aucune offre et ne fixe pas les prix.'],
            ['Comment elles sont classées', 'Par prix, par défaut. Vous pouvez trier par garanties à tout moment. Personne ne paie Voyelis pour une meilleure place dans la liste, et notre commission ne modifie pas l’ordre.'],
            ['Comment les guides sont rédigés', 'Chaque guide est rédigé et relu par Hugo Gonçalves. Chaque guide indique sa date de publication ou de mise à jour et, le cas échéant, les sources officielles utilisées. Nous révisons les guides lorsque les règles changent (conditions d’entrée, visas, exclusions courantes) et lorsqu’un lecteur signale une erreur.'],
            ['Comment Voyelis est rémunéré', 'Voyelis est une plateforme de marketing et d’information exploitée par Ownizo, Unipessoal Lda. Ce n’est pas un assureur et Voyelis n’agit pas en tant qu’intermédiaire d’assurance. HelloSafe verse une commission à Voyelis pour chaque contrat souscrit via le site. Vous payez le même prix qu’en passant directement par HelloSafe.']
        ],
        checksTitle: 'Ce que nous vous conseillons de vérifier avant le prix',
        checks: [
            ['Plafond des frais médicaux', 'Pour les États-Unis, le Canada ou le Japon, visez des plafonds en millions.'],
            ['Rapatriement et évacuation sanitaire', 'Le coût de votre retour ou de votre transfert vers un hôpital adapté.'],
            ['Franchise', 'Ce que vous payez vous-même avant toute prise en charge.'],
            ['Annulation', 'Les motifs couverts et un plafond adapté à ce que vous avez déjà payé.'],
            ['Antécédents médicaux et limites d’âge', 'Déclarez vos antécédents et vérifiez l’âge maximal ou les conditions particulières.']
        ],
        checksNote: 'Il s’agit d’informations générales, pas d’un conseil sur un contrat précis. Les garanties sont celles des documents contractuels le jour de la souscription : lisez le document d’information (IPID) et les conditions affichées avant de payer.',
        mistakeTitle: 'Vous avez repéré une erreur ?',
        mistakeText: 'Écrivez à {email}. Nous corrigeons rapidement et mettons à jour la date de relecture. Pour un contrat déjà souscrit, contactez HelloSafe ou l’assureur.'
    }
};

const es: EeatText = {
    byline: { by: 'Por', howWeWrite: 'Cómo trabajamos' },
    footer: { author: 'Nuestro editor', methodology: 'Cómo comparamos' },
    aboutEditor:
        'Las guías las escribe y revisa {author}, que pasó más de 20 años en el turismo antes de dedicarse a los seguros. Su papel en Voyelis es editorial. De dónde vienen las ofertas, cómo se ordenan y cómo se revisan las guías se explica en nuestra {method}.',
    methodLink: 'página de metodología',
    author: {
        title: 'Hugo Gonçalves, editor de Voyelis',
        description: 'Hugo Gonçalves escribe y revisa las guías de seguros de viaje de Voyelis: más de 20 años en el turismo, hoy en los seguros. Voyelis es un sitio de marketing, no un mediador de seguros.',
        eyebrow: 'Quién escribe las guías',
        role: 'Editor de Voyelis',
        paragraphs: [
            'Hugo Gonçalves trabajó más de 20 años en turismo y hostelería, entre otros en Hotelbeds (HBX). Conoce lo que les pasa a los viajes después de reservarlos: cancelaciones, retrasos, urgencias médicas lejos de casa y viajeros que descubren demasiado tarde lo que su póliza no cubría.',
            'Hoy trabaja en el sector asegurador. Fundó el grupo Ownizo, que gestiona Voyelis, y la agencia de seguros Adler & Rochefort en Portugal, y mantiene una formación profesional continua con el Chartered Insurance Institute (CII, Londres).',
            'En Voyelis escribe y revisa las guías, las contrasta con fuentes oficiales y con la redacción habitual de las pólizas de viaje, y las actualiza cuando cambian las normas.'
        ],
        roleTitle: 'Su papel en Voyelis',
        roleText:
            'Voyelis es una plataforma de marketing digital e información. Promociona el comparador de seguros de viaje de HelloSafe (HELLO SAFE SAS, corredor de seguros, ORIAS 21008038), que vende las pólizas y paga una comisión a Voyelis. En Voyelis, ni Hugo Gonçalves ni Ownizo actúan como mediadores de seguros: no asesoramos sobre una póliza concreta, no vendemos ni contratamos pólizas, no cobramos primas ni gestionamos siniestros. Su papel aquí es editorial.',
        ctaGuides: 'Leer las guías',
        ctaMethod: 'Cómo comparamos'
    },
    method: {
        title: 'Cómo comparamos y cómo escribimos | Voyelis',
        description: 'De dónde vienen las ofertas de seguros de viaje de Voyelis, cómo se ordenan, qué conviene revisar, cómo se revisan las guías y cómo se paga a Voyelis.',
        eyebrow: 'Metodología',
        h1: 'Cómo comparamos y cómo escribimos',
        reviewed: 'Última revisión:',
        by: 'por',
        sections: [
            ['De dónde vienen las ofertas', 'El comparador de Voyelis es el marketplace de HelloSafe, integrado en nuestras páginas. HELLO SAFE SAS es un corredor de seguros registrado en Francia (ORIAS 21008038). Según HelloSafe, su panel reúne a más de 40 aseguradoras; las que cotizan dependen del país de residencia, el destino, las fechas y las edades. Voyelis no añade, elimina ni modifica ofertas y no fija precios.'],
            ['Cómo se ordenan', 'Por precio, por defecto. Puede ordenarlas por coberturas en cualquier momento. Nadie paga a Voyelis por una mejor posición en la lista y nuestra comisión no cambia el orden.'],
            ['Cómo se escriben las guías', 'Cada guía la escribe y revisa Hugo Gonçalves. Cada guía muestra su fecha de publicación o de revisión y, cuando procede, las fuentes oficiales en las que se basa. Revisamos las guías cuando cambian las normas (requisitos de entrada, visados, exclusiones habituales) y cuando un lector nos avisa de un error.'],
            ['Cómo se paga a Voyelis', 'Voyelis es una plataforma de marketing e información gestionada por Ownizo, Unipessoal Lda. No es una aseguradora y no actúa como mediador de seguros. HelloSafe paga a Voyelis una comisión por cada póliza contratada a través del sitio. Usted paga el mismo precio que comprando directamente en HelloSafe.']
        ],
        checksTitle: 'Qué le recomendamos revisar antes del precio',
        checks: [
            ['Límite de gastos médicos', 'Para Estados Unidos, Canadá o Japón, busque límites de millones.'],
            ['Repatriación y evacuación médica', 'El coste de llevarle a casa o a un hospital adecuado.'],
            ['Franquicia', 'Lo que paga usted antes de que pague la aseguradora.'],
            ['Cancelación', 'Los motivos cubiertos y un límite acorde con lo que ya ha pagado.'],
            ['Enfermedades previas y límites de edad', 'Declare sus enfermedades previas y revise la edad máxima o las condiciones adicionales.']
        ],
        checksNote: 'Es información general, no asesoramiento sobre una póliza concreta. La cobertura es la que indican los documentos de la póliza el día de la compra: lea el documento de información del producto (IPID) y las condiciones antes de pagar.',
        mistakeTitle: '¿Ha encontrado un error?',
        mistakeText: 'Escriba a {email}. Corregimos los datos con rapidez y actualizamos la fecha de revisión. Las dudas sobre una póliza contratada deben dirigirse a HelloSafe o a la aseguradora.'
    }
};

const nl: EeatText = {
    byline: { by: 'Door', howWeWrite: 'Zo werken we' },
    footer: { author: 'Onze redacteur', methodology: 'Zo vergelijken we' },
    aboutEditor:
        'De gidsen worden geschreven en gecontroleerd door {author}, die meer dan 20 jaar in het toerisme werkte voordat hij de verzekeringssector in ging. Zijn rol bij Voyelis is redactioneel. Waar de aanbiedingen vandaan komen, hoe ze worden gesorteerd en hoe gidsen worden gecontroleerd, leest u op onze {method}.',
    methodLink: 'methodologiepagina',
    author: {
        title: 'Hugo Gonçalves, redacteur van Voyelis',
        description: 'Hugo Gonçalves schrijft en controleert de reisverzekeringsgidsen van Voyelis: meer dan 20 jaar in het toerisme, nu in verzekeringen. Voyelis is een marketingsite, geen verzekeringsbemiddelaar.',
        eyebrow: 'Wie de gidsen schrijft',
        role: 'Redacteur van Voyelis',
        paragraphs: [
            'Hugo Gonçalves werkte meer dan 20 jaar in het toerisme en de hotellerie, onder meer bij Hotelbeds (HBX). Hij weet wat er met reizen gebeurt nadat ze geboekt zijn: annuleringen, vertragingen, medische noodgevallen ver van huis en reizigers die te laat ontdekken wat hun polis niet dekte.',
            'Nu werkt hij in de verzekeringssector. Hij richtte de Ownizo-groep op, die Voyelis beheert, en het verzekeringsagentschap Adler & Rochefort in Portugal, en volgt doorlopend beroepsopleidingen bij het Chartered Insurance Institute (CII, Londen).',
            'Bij Voyelis schrijft en controleert hij de gidsen, toetst hij ze aan officiële bronnen en aan de gebruikelijke formuleringen van reisverzekeringen, en werkt hij ze bij wanneer regels veranderen.'
        ],
        roleTitle: 'Zijn rol bij Voyelis',
        roleText:
            'Voyelis is een digitaal marketing- en informatieplatform. Het promoot de reisverzekeringsvergelijker van HelloSafe (HELLO SAFE SAS, verzekeringsmakelaar, ORIAS 21008038), die de polissen verkoopt en Voyelis een commissie betaalt. Op Voyelis treden Hugo Gonçalves en Ownizo niet op als verzekeringsbemiddelaar: we adviseren niet over een specifieke polis, verkopen of sluiten geen polissen af, innen geen premies en behandelen geen schades. Zijn rol hier is redactioneel.',
        ctaGuides: 'Lees de gidsen',
        ctaMethod: 'Zo vergelijken we'
    },
    method: {
        title: 'Zo vergelijken en schrijven we | Voyelis',
        description: 'Waar de reisverzekeringsaanbiedingen op Voyelis vandaan komen, hoe ze worden gesorteerd, wat u moet controleren, hoe gidsen worden gecontroleerd en hoe Voyelis wordt betaald.',
        eyebrow: 'Methodologie',
        h1: 'Zo vergelijken en schrijven we',
        reviewed: 'Laatst gecontroleerd op',
        by: 'door',
        sections: [
            ['Waar de aanbiedingen vandaan komen', 'De vergelijker op Voyelis is de marktplaats van HelloSafe, ingebed in onze pagina’s. HELLO SAFE SAS is een in Frankrijk geregistreerde verzekeringsmakelaar (ORIAS 21008038). Volgens HelloSafe telt het aanbod meer dan 40 verzekeraars; welke een prijs geven, hangt af van uw woonland, bestemming, reisdata en leeftijden. Voyelis voegt geen aanbiedingen toe, verwijdert of wijzigt ze niet en bepaalt geen prijzen.'],
            ['Hoe ze worden gesorteerd', 'Standaard op prijs. U kunt op elk moment op dekking sorteren. Niemand betaalt Voyelis voor een betere plaats in de lijst en onze commissie verandert de volgorde niet.'],
            ['Hoe de gidsen worden geschreven', 'Elke gids wordt geschreven en gecontroleerd door Hugo Gonçalves. Elke gids toont de publicatie- of controledatum en, waar relevant, de officiële bronnen. We herzien gidsen wanneer regels veranderen (inreisregels, visa, gebruikelijke uitsluitingen) en wanneer een lezer een fout meldt.'],
            ['Hoe Voyelis wordt betaald', 'Voyelis is een marketing- en informatieplatform van Ownizo, Unipessoal Lda. Het is geen verzekeraar en treedt niet op als verzekeringsbemiddelaar. HelloSafe betaalt Voyelis een commissie voor elke polis die via de site wordt afgesloten. U betaalt dezelfde prijs als rechtstreeks bij HelloSafe.']
        ],
        checksTitle: 'Wat we u aanraden te controleren vóór de prijs',
        checks: [
            ['Limiet medische kosten', 'Voor de Verenigde Staten, Canada of Japan: kijk naar limieten in miljoenen.'],
            ['Repatriëring en medische evacuatie', 'De kosten om u naar huis of naar een geschikt ziekenhuis te brengen.'],
            ['Eigen risico', 'Wat u zelf betaalt voordat de verzekeraar iets vergoedt.'],
            ['Annulering', 'De gedekte redenen en een limiet die past bij wat u al hebt betaald.'],
            ['Bestaande aandoeningen en leeftijdsgrenzen', 'Meld uw aandoeningen en controleer de maximumleeftijd of extra voorwaarden.']
        ],
        checksNote: 'Dit is algemene informatie, geen advies over een specifieke polis. De dekking is wat de polisdocumenten zeggen op de dag van aankoop: lees het informatiedocument (IPID) en de voorwaarden voordat u betaalt.',
        mistakeTitle: 'Een fout gevonden?',
        mistakeText: 'Schrijf naar {email}. We corrigeren feiten snel en passen dan de controledatum aan. Vragen over een afgesloten polis gaan naar HelloSafe of de verzekeraar.'
    }
};

const pl: EeatText = {
    byline: { by: 'Autor:', howWeWrite: 'Jak pracujemy' },
    footer: { author: 'Nasz redaktor', methodology: 'Jak porównujemy' },
    aboutEditor:
        'Poradniki pisze i sprawdza {author}, który przez ponad 20 lat pracował w turystyce, zanim zajął się ubezpieczeniami. Jego rola w Voyelis jest redakcyjna. Skąd pochodzą oferty, jak są sortowane i jak sprawdzamy poradniki, wyjaśnia nasza {method}.',
    methodLink: 'strona metodologii',
    author: {
        title: 'Hugo Gonçalves, redaktor Voyelis',
        description: 'Hugo Gonçalves pisze i sprawdza poradniki Voyelis o ubezpieczeniach turystycznych: ponad 20 lat w turystyce, dziś w ubezpieczeniach. Voyelis to serwis marketingowy, a nie pośrednik ubezpieczeniowy.',
        eyebrow: 'Kto pisze poradniki',
        role: 'Redaktor Voyelis',
        paragraphs: [
            'Hugo Gonçalves przez ponad 20 lat pracował w turystyce i hotelarstwie, m.in. w Hotelbeds (HBX). Wie, co dzieje się z podróżą po rezerwacji: odwołania, opóźnienia, nagłe przypadki medyczne daleko od domu i podróżni, którzy za późno odkrywają, czego ich polisa nie obejmowała.',
            'Dziś pracuje w branży ubezpieczeniowej. Założył grupę Ownizo, która prowadzi Voyelis, oraz agencję ubezpieczeniową Adler & Rochefort w Portugalii, i stale podnosi kwalifikacje zawodowe w Chartered Insurance Institute (CII, Londyn).',
            'W Voyelis pisze i sprawdza poradniki, weryfikuje je na podstawie oficjalnych źródeł i typowych zapisów polis turystycznych oraz aktualizuje je, gdy zmieniają się przepisy.'
        ],
        roleTitle: 'Jego rola w Voyelis',
        roleText:
            'Voyelis to cyfrowa platforma marketingowa i informacyjna. Promuje porównywarkę ubezpieczeń turystycznych HelloSafe (HELLO SAFE SAS, broker ubezpieczeniowy, ORIAS 21008038), która sprzedaje polisy i wypłaca Voyelis prowizję. W Voyelis ani Hugo Gonçalves, ani Ownizo nie działają jako pośrednik ubezpieczeniowy: nie doradzamy w sprawie konkretnej polisy, nie sprzedajemy ani nie zawieramy polis, nie pobieramy składek i nie obsługujemy szkód. Jego rola jest tu redakcyjna.',
        ctaGuides: 'Czytaj poradniki',
        ctaMethod: 'Jak porównujemy'
    },
    method: {
        title: 'Jak porównujemy i jak piszemy | Voyelis',
        description: 'Skąd pochodzą oferty ubezpieczeń turystycznych w Voyelis, jak są sortowane, co warto sprawdzić, jak weryfikujemy poradniki i skąd Voyelis ma przychody.',
        eyebrow: 'Metodologia',
        h1: 'Jak porównujemy i jak piszemy',
        reviewed: 'Ostatnia weryfikacja:',
        by: 'autor:',
        sections: [
            ['Skąd pochodzą oferty', 'Porównywarka w Voyelis to platforma HelloSafe osadzona na naszych stronach. HELLO SAFE SAS to broker ubezpieczeniowy zarejestrowany we Francji (ORIAS 21008038). Według HelloSafe w jej ofercie jest ponad 40 ubezpieczycieli; to, którzy z nich przedstawią ofertę, zależy od kraju zamieszkania, celu podróży, dat i wieku. Voyelis nie dodaje, nie usuwa ani nie zmienia ofert i nie ustala cen.'],
            ['Jak są sortowane', 'Domyślnie według ceny. W każdej chwili można sortować według zakresu ochrony. Nikt nie płaci Voyelis za wyższe miejsce na liście, a nasza prowizja nie zmienia kolejności.'],
            ['Jak powstają poradniki', 'Każdy poradnik pisze i sprawdza Hugo Gonçalves. Każdy poradnik pokazuje datę publikacji lub weryfikacji oraz, gdy to potrzebne, oficjalne źródła. Aktualizujemy poradniki, gdy zmieniają się przepisy (warunki wjazdu, wizy, typowe wyłączenia) lub gdy czytelnik zgłosi błąd.'],
            ['Skąd Voyelis ma przychody', 'Voyelis to platforma marketingowa i informacyjna prowadzona przez Ownizo, Unipessoal Lda. Nie jest ubezpieczycielem i nie działa jako pośrednik ubezpieczeniowy. HelloSafe wypłaca Voyelis prowizję za każdą polisę kupioną przez serwis. Płacisz tę samą cenę co bezpośrednio w HelloSafe.']
        ],
        checksTitle: 'Co warto sprawdzić przed ceną',
        checks: [
            ['Limit kosztów leczenia', 'Na USA, Kanadę czy Japonię szukaj limitów liczonych w milionach.'],
            ['Transport medyczny i powrót do kraju', 'Koszt przewiezienia do domu lub do odpowiedniego szpitala.'],
            ['Udział własny', 'Kwota, którą płacisz sam, zanim ubezpieczyciel cokolwiek pokryje.'],
            ['Rezygnacja z podróży', 'Objęte przyczyny i limit odpowiadający temu, co już zapłaciłeś.'],
            ['Choroby przewlekłe i limity wieku', 'Zgłoś choroby przewlekłe i sprawdź maksymalny wiek lub dodatkowe warunki.']
        ],
        checksNote: 'To informacje ogólne, a nie porada dotycząca konkretnej polisy. Zakres ochrony określają dokumenty polisy w dniu zakupu: przed zapłatą przeczytaj dokument informacyjny (IPID) i wyświetlone warunki.',
        mistakeTitle: 'Znalazłeś błąd?',
        mistakeText: 'Napisz na {email}. Szybko poprawiamy fakty i aktualizujemy wtedy datę weryfikacji. Pytania o zakupioną polisę kieruj do HelloSafe lub ubezpieczyciela.'
    }
};

const sv: EeatText = {
    byline: { by: 'Av', howWeWrite: 'Så arbetar vi' },
    footer: { author: 'Vår redaktör', methodology: 'Så jämför vi' },
    aboutEditor:
        'Guiderna skrivs och granskas av {author}, som arbetade mer än 20 år inom turism innan han gick över till försäkring. Hans roll på Voyelis är redaktionell. Var erbjudandena kommer ifrån, hur de sorteras och hur guiderna granskas förklaras på vår {method}.',
    methodLink: 'metodsida',
    author: {
        title: 'Hugo Gonçalves, redaktör för Voyelis',
        description: 'Hugo Gonçalves skriver och granskar Voyelis guider om reseförsäkring: över 20 år inom turism, i dag inom försäkring. Voyelis är en marknadsföringssajt, inte en försäkringsförmedlare.',
        eyebrow: 'Vem som skriver guiderna',
        role: 'Redaktör för Voyelis',
        paragraphs: [
            'Hugo Gonçalves arbetade mer än 20 år inom turism och hotell, bland annat på Hotelbeds (HBX). Han vet vad som händer med resor efter bokningen: avbokningar, förseningar, akuta sjukdomsfall långt hemifrån och resenärer som för sent upptäcker vad försäkringen inte täckte.',
            'I dag arbetar han inom försäkring. Han grundade Ownizo-gruppen, som driver Voyelis, och försäkringsagenturen Adler & Rochefort i Portugal, och vidareutbildar sig löpande vid Chartered Insurance Institute (CII, London).',
            'På Voyelis skriver och granskar han guiderna, stämmer av dem mot officiella källor och hur reseförsäkringar brukar vara formulerade, och uppdaterar dem när regler ändras.'
        ],
        roleTitle: 'Hans roll på Voyelis',
        roleText:
            'Voyelis är en digital plattform för marknadsföring och information. Den marknadsför HelloSafes jämförelse av reseförsäkringar (HELLO SAFE SAS, försäkringsmäklare, ORIAS 21008038), som säljer försäkringarna och betalar Voyelis en provision. På Voyelis agerar varken Hugo Gonçalves eller Ownizo som försäkringsförmedlare: vi ger inga råd om en viss försäkring, säljer eller tecknar inga försäkringar, tar inte emot premier och hanterar inga skador. Hans roll här är redaktionell.',
        ctaGuides: 'Läs guiderna',
        ctaMethod: 'Så jämför vi'
    },
    method: {
        title: 'Så jämför och skriver vi | Voyelis',
        description: 'Var reseförsäkringserbjudandena på Voyelis kommer ifrån, hur de sorteras, vad du bör kontrollera, hur guiderna granskas och hur Voyelis får betalt.',
        eyebrow: 'Metod',
        h1: 'Så jämför och skriver vi',
        reviewed: 'Senast granskad',
        by: 'av',
        sections: [
            ['Var erbjudandena kommer ifrån', 'Jämförelsen på Voyelis är HelloSafes marknadsplats, inbäddad på våra sidor. HELLO SAFE SAS är en försäkringsmäklare registrerad i Frankrike (ORIAS 21008038). Enligt HelloSafe omfattar utbudet fler än 40 försäkringsbolag; vilka som lämnar pris beror på bosättningsland, resmål, datum och åldrar. Voyelis lägger inte till, tar bort eller ändrar erbjudanden och sätter inga priser.'],
            ['Hur de sorteras', 'Efter pris som standard. Du kan när som helst sortera efter skydd. Ingen betalar Voyelis för en bättre plats i listan, och vår provision ändrar inte ordningen.'],
            ['Hur guiderna skrivs', 'Varje guide skrivs och granskas av Hugo Gonçalves. Varje guide visar publicerings- eller granskningsdatum och, där det är relevant, de officiella källorna. Vi ser över guiderna när regler ändras (inresevillkor, visum, vanliga undantag) och när en läsare rapporterar ett fel.'],
            ['Hur Voyelis får betalt', 'Voyelis är en plattform för marknadsföring och information som drivs av Ownizo, Unipessoal Lda. Den är inte ett försäkringsbolag och agerar inte som försäkringsförmedlare. HelloSafe betalar Voyelis en provision för varje försäkring som köps via sajten. Du betalar samma pris som direkt hos HelloSafe.']
        ],
        checksTitle: 'Det här bör du kontrollera före priset',
        checks: [
            ['Gräns för sjukvårdskostnader', 'För USA, Kanada eller Japan: sök gränser i miljoner.'],
            ['Hemtransport och medicinsk evakuering', 'Kostnaden för att ta dig hem eller till ett lämpligt sjukhus.'],
            ['Självrisk', 'Det du betalar själv innan försäkringsbolaget betalar något.'],
            ['Avbeställning', 'De skäl som täcks och en gräns som motsvarar det du redan har betalat.'],
            ['Tidigare sjukdomar och åldersgränser', 'Uppge dina sjukdomar och kontrollera maxålder eller extra villkor.']
        ],
        checksNote: 'Detta är allmän information, inte råd om en viss försäkring. Skyddet är det som står i försäkringsvillkoren den dag du köper: läs produktfaktabladet (IPID) och villkoren innan du betalar.',
        mistakeTitle: 'Hittat ett fel?',
        mistakeText: 'Skriv till {email}. Vi rättar fakta snabbt och uppdaterar då granskningsdatumet. Frågor om en köpt försäkring går till HelloSafe eller försäkringsbolaget.'
    }
};

const da: EeatText = {
    byline: { by: 'Af', howWeWrite: 'Sådan arbejder vi' },
    footer: { author: 'Vores redaktør', methodology: 'Sådan sammenligner vi' },
    aboutEditor:
        'Guiderne skrives og gennemgås af {author}, som arbejdede mere end 20 år i turismen, før han gik over til forsikring. Hans rolle på Voyelis er redaktionel. Hvor tilbuddene kommer fra, hvordan de sorteres, og hvordan guiderne gennemgås, forklarer vi på vores {method}.',
    methodLink: 'metodeside',
    author: {
        title: 'Hugo Gonçalves, redaktør på Voyelis',
        description: 'Hugo Gonçalves skriver og gennemgår Voyelis’ guider om rejseforsikring: over 20 år i turismen, i dag i forsikring. Voyelis er en markedsføringsside, ikke en forsikringsformidler.',
        eyebrow: 'Hvem skriver guiderne',
        role: 'Redaktør på Voyelis',
        paragraphs: [
            'Hugo Gonçalves arbejdede mere end 20 år i turisme og hotelbranchen, bl.a. hos Hotelbeds (HBX). Han ved, hvad der sker med rejser, efter de er booket: aflysninger, forsinkelser, akut sygdom langt hjemmefra og rejsende, der for sent opdager, hvad deres forsikring ikke dækkede.',
            'I dag arbejder han med forsikring. Han grundlagde Ownizo-gruppen, som driver Voyelis, og forsikringsagenturet Adler & Rochefort i Portugal, og efteruddanner sig løbende hos Chartered Insurance Institute (CII, London).',
            'På Voyelis skriver og gennemgår han guiderne, tjekker dem mod officielle kilder og den måde, rejseforsikringer typisk er formuleret på, og opdaterer dem, når reglerne ændres.'
        ],
        roleTitle: 'Hans rolle på Voyelis',
        roleText:
            'Voyelis er en digital platform for markedsføring og information. Den markedsfører HelloSafes sammenligning af rejseforsikringer (HELLO SAFE SAS, forsikringsmægler, ORIAS 21008038), som sælger forsikringerne og betaler Voyelis en provision. På Voyelis optræder hverken Hugo Gonçalves eller Ownizo som forsikringsformidler: vi rådgiver ikke om en bestemt forsikring, sælger eller tegner ikke forsikringer, opkræver ikke præmier og behandler ikke skader. Hans rolle her er redaktionel.',
        ctaGuides: 'Læs guiderne',
        ctaMethod: 'Sådan sammenligner vi'
    },
    method: {
        title: 'Sådan sammenligner og skriver vi | Voyelis',
        description: 'Hvor rejseforsikringstilbuddene på Voyelis kommer fra, hvordan de sorteres, hvad du bør tjekke, hvordan guiderne gennemgås, og hvordan Voyelis bliver betalt.',
        eyebrow: 'Metode',
        h1: 'Sådan sammenligner og skriver vi',
        reviewed: 'Senest gennemgået',
        by: 'af',
        sections: [
            ['Hvor tilbuddene kommer fra', 'Sammenligningen på Voyelis er HelloSafes markedsplads, indlejret på vores sider. HELLO SAFE SAS er en forsikringsmægler registreret i Frankrig (ORIAS 21008038). Ifølge HelloSafe omfatter udvalget mere end 40 forsikringsselskaber; hvilke der giver en pris, afhænger af bopælsland, rejsemål, datoer og alder. Voyelis tilføjer, fjerner eller ændrer ikke tilbud og fastsætter ikke priser.'],
            ['Hvordan de sorteres', 'Efter pris som standard. Du kan til enhver tid sortere efter dækning. Ingen betaler Voyelis for en bedre plads på listen, og vores provision ændrer ikke rækkefølgen.'],
            ['Hvordan guiderne skrives', 'Hver guide skrives og gennemgås af Hugo Gonçalves. Hver guide viser udgivelses- eller gennemgangsdato og, hvor det er relevant, de officielle kilder. Vi reviderer guiderne, når reglerne ændres (indrejseregler, visum, almindelige undtagelser), og når en læser melder en fejl.'],
            ['Hvordan Voyelis bliver betalt', 'Voyelis er en platform for markedsføring og information drevet af Ownizo, Unipessoal Lda. Den er ikke et forsikringsselskab og optræder ikke som forsikringsformidler. HelloSafe betaler Voyelis en provision for hver forsikring, der købes via siden. Du betaler samme pris som direkte hos HelloSafe.']
        ],
        checksTitle: 'Det bør du tjekke før prisen',
        checks: [
            ['Grænse for sygeudgifter', 'Til USA, Canada eller Japan: se efter grænser i millioner.'],
            ['Hjemtransport og medicinsk evakuering', 'Udgiften til at bringe dig hjem eller til et egnet hospital.'],
            ['Selvrisiko', 'Det beløb, du selv betaler, før forsikringen betaler noget.'],
            ['Afbestilling', 'De dækkede årsager og en grænse, der passer til det, du allerede har betalt.'],
            ['Eksisterende sygdomme og aldersgrænser', 'Oplys dine sygdomme, og tjek maksimal alder eller ekstra betingelser.']
        ],
        checksNote: 'Dette er generel information, ikke rådgivning om en bestemt forsikring. Dækningen er det, der står i forsikringsbetingelserne den dag, du køber: læs produktinformationen (IPID) og betingelserne, før du betaler.',
        mistakeTitle: 'Har du fundet en fejl?',
        mistakeText: 'Skriv til {email}. Vi retter fakta hurtigt og opdaterer gennemgangsdatoen. Spørgsmål om en købt forsikring går til HelloSafe eller forsikringsselskabet.'
    }
};

export const EEAT: Record<Locale, EeatText> = { en, de, fr, es, nl, pl, sv, da };

export const eeat = (locale: Locale): EeatText => EEAT[locale] ?? en;
