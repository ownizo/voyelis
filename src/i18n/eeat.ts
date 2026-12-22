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
export const AUTHOR_REGISTRY_URL = 'https://www.asf.com.pt/documents/42559/3434092/Autoriza%C3%A7%C3%B5es%2Be%2Bregistos%2B05-08-2025%2Binternet.pdf/32d1cf6a-3649-2faa-e7fa-5a8831bdf222?t=1754561829629&version=1.0#page=3';
export const AUTHOR_PROFESSIONAL_URL = 'https://adlerrochefort.com/en/international-health-insurance/allianz-care/';
export const AUTHOR_REGISTRY: Record<Locale, { text: string; link: string; professional: string }> = {
    en: { text: 'Adler & Rochefort is a trading name of Ownizo, Unipessoal Lda., registered as an insurance agent in Portugal by the ASF (no. 425591790). The registration belongs to the company; Hugo’s role at Voyelis is editorial.', link: 'Official ASF registration', professional: 'Professional profile at Adler & Rochefort' },
    fr: { text: 'Adler & Rochefort est une marque d’Ownizo, Unipessoal Lda., immatriculée au Portugal comme agent d’assurance auprès de l’ASF (n° 425591790). L’immatriculation est celle de la société ; le rôle de Hugo chez Voyelis est éditorial.', link: 'Registre officiel de l’ASF', professional: 'Profil professionnel chez Adler & Rochefort' },
    es: { text: 'Adler & Rochefort es una marca de Ownizo, Unipessoal Lda., inscrita en Portugal como agente de seguros ante la ASF (n.º 425591790). La inscripción corresponde a la empresa; el papel de Hugo en Voyelis es editorial.', link: 'Registro oficial de la ASF', professional: 'Perfil profesional en Adler & Rochefort' }
};
/** ISO date of the last change to the methodology page. */
export const METHODOLOGY_REVIEWED = '2026-12-21';

type Pair = [string, string];

export interface EeatText {
    byline: { by: string; howWeWrite: string };
    /** Author box under every guide. {email} is replaced by a link. */
    box: { bio: string; process: string; mistake: string };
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
    box: {
        bio: 'Hugo spent more than 20 years in tourism, including at Hotelbeds (HBX), and now works in insurance. He founded the group that runs Voyelis and the insurance agency Adler & Rochefort in Portugal.',
        process: 'We use AI tools to help draft and translate our guides. Hugo is responsible for what they say, and each guide lists the official sources it relies on.',
        mistake: 'Found a mistake? Write to {email} and we will correct it.'
    },
    footer: { author: 'Our editor', methodology: 'How we compare' },
    aboutEditor:
        '{author} is the editor responsible for our guides. He spent more than 20 years in tourism before moving into insurance. His role on Voyelis is editorial. How offers are sourced and sorted, and how guides are reviewed, is explained on our {method}.',
    methodLink: 'methodology page',
    author: {
        title: 'Hugo Gonçalves, editor of Voyelis',
        description: 'Hugo Gonçalves is responsible for the Voyelis travel insurance guides: 20+ years in tourism, now in insurance. Voyelis is a marketing site, not an insurance intermediary.',
        eyebrow: 'Who is responsible for the guides',
        role: 'Insurance intermediary in the European Union · Editorial lead at Voyelis',
        paragraphs: [
            'Hugo Gonçalves spent more than 20 years in tourism and hospitality, including at Hotelbeds (HBX). He has seen what happens to trips after they are booked: cancellations, delays, medical emergencies far from home, and travellers who find out too late what their policy did not cover.',
            'He now works in insurance. He founded the Ownizo group, which runs Voyelis, and the insurance agency Adler & Rochefort in Portugal, and keeps up ongoing professional qualifications with the Chartered Insurance Institute (CII, London).',
            'At Voyelis he is responsible for what the guides say. They are prepared with the help of AI tools, rely on official sources and are updated when rules change.'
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
        reviewed: 'Last updated',
        by: '· Editor:',
        sections: [
            ['Where the offers come from', 'The offers come in real time from the HelloSafe marketplace and are shown in our own comparison form. HELLO SAFE SAS is an insurance broker registered in France (ORIAS 21008038). HelloSafe states that its panel includes more than 40 insurers; which of them quote depends on your country of residence, destination, dates and ages. Voyelis does not add, remove or edit offers and does not set prices.'],
            ['How they are sorted', 'The list opens under “Recommended”, which is the order HelloSafe returns. You can switch to lowest price or highest medical cover at any time. Voyelis does not change HelloSafe’s order, and nobody pays Voyelis for a higher place in the list.'],
            ['How the guides are written', 'Hugo Gonçalves is the editor and is responsible for every guide. We use AI tools to help with research, first drafts and translation. Each guide shows its publication or update date and the official sources it relies on. In December 2026 we cut the site back. It now focuses on 41 topics, each with one main guide, so that we can keep them accurate. We update guides when rules change (entry requirements, visas, common exclusions) and when a reader reports a mistake.'],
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

const fr: EeatText = {
    byline: { by: 'Par', howWeWrite: 'Notre méthode' },
    box: {
        bio: 'Hugo a travaillé plus de 20 ans dans le tourisme, notamment chez Hotelbeds (HBX), et travaille aujourd’hui dans l’assurance. Il a fondé le groupe qui exploite Voyelis et l’agence d’assurance Adler & Rochefort au Portugal.',
        process: 'Nous utilisons des outils d’IA pour aider à rédiger et à traduire nos guides. Hugo est responsable de leur contenu, et chaque guide indique les sources officielles utilisées.',
        mistake: 'Vous avez repéré une erreur ? Écrivez à {email} et nous la corrigerons.'
    },
    footer: { author: 'Notre rédacteur', methodology: 'Notre méthodologie' },
    aboutEditor:
        '{author} est le rédacteur responsable de nos guides. Il a passé plus de 20 ans dans le tourisme avant de rejoindre le secteur de l’assurance. Son rôle sur Voyelis est éditorial. L’origine des offres, leur classement et la relecture des guides sont expliqués sur notre {method}.',
    methodLink: 'page méthodologie',
    author: {
        title: 'Hugo Gonçalves, rédacteur de Voyelis',
        description: 'Hugo Gonçalves est responsable des guides d’assurance voyage de Voyelis : plus de 20 ans dans le tourisme, aujourd’hui dans l’assurance. Voyelis est un site de marketing, pas un intermédiaire d’assurance.',
        eyebrow: 'Le responsable des guides',
        role: 'Intermédiaire d’assurance dans l’Union européenne · Responsable éditorial de Voyelis',
        paragraphs: [
            'Hugo Gonçalves a passé plus de 20 ans dans le tourisme et l’hôtellerie, notamment chez Hotelbeds (HBX). Il sait ce qui arrive aux voyages une fois réservés : annulations, retards, urgences médicales loin de chez soi, et voyageurs qui découvrent trop tard ce que leur contrat ne couvrait pas.',
            'Il travaille aujourd’hui dans l’assurance. Il a fondé le groupe Ownizo, qui exploite Voyelis, ainsi que l’agence d’assurance Adler & Rochefort au Portugal, et suit une formation professionnelle continue auprès du Chartered Insurance Institute (CII, Londres).',
            'Sur Voyelis, il est responsable du contenu des guides. Ils sont préparés avec l’aide d’outils d’IA, s’appuient sur des sources officielles et sont mis à jour lorsque les règles changent.'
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
        reviewed: 'Mise à jour le',
        by: '· Rédacteur :',
        sections: [
            ['D’où viennent les offres', 'Les offres proviennent en temps réel de la place de marché HelloSafe et s’affichent dans notre propre comparateur. HELLO SAFE SAS est un courtier en assurance immatriculé en France (ORIAS 21008038). Selon HelloSafe, son panel compte plus de 40 assureurs ; ceux qui proposent un tarif dépendent de votre pays de résidence, de la destination, des dates et des âges. Voyelis n’ajoute, ne retire ni ne modifie aucune offre et ne fixe pas les prix.'],
            ['Comment elles sont classées', 'La liste s’ouvre sur « Recommandées », c’est-à-dire l’ordre transmis par HelloSafe. Vous pouvez à tout moment choisir le prix le plus bas ou la meilleure couverture médicale. Voyelis ne modifie pas l’ordre de HelloSafe, et personne ne paie Voyelis pour une meilleure place dans la liste.'],
            ['Comment les guides sont rédigés', 'Hugo Gonçalves est le rédacteur responsable de chaque guide. Nous utilisons des outils d’IA pour aider à la recherche, aux premières versions et à la traduction. Chaque guide indique sa date de publication ou de mise à jour et les sources officielles utilisées. En décembre 2026, nous avons resserré le site. Il se concentre désormais sur 41 sujets, avec un guide principal pour chacun, afin de pouvoir les tenir à jour. Nous révisons les guides lorsque les règles changent (conditions d’entrée, visas, exclusions courantes) et lorsqu’un lecteur signale une erreur.'],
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
    box: {
        bio: 'Hugo trabajó más de 20 años en el turismo, entre otros en Hotelbeds (HBX), y hoy trabaja en el sector asegurador. Fundó el grupo que gestiona Voyelis y la agencia de seguros Adler & Rochefort en Portugal.',
        process: 'Usamos herramientas de IA como ayuda para redactar y traducir las guías. Hugo es responsable de su contenido y cada guía indica las fuentes oficiales en las que se basa.',
        mistake: '¿Has encontrado un error? Escribe a {email} y lo corregiremos.'
    },
    footer: { author: 'Nuestro editor', methodology: 'Cómo comparamos' },
    aboutEditor:
        '{author} es el editor responsable de nuestras guías. Pasó más de 20 años en el turismo antes de dedicarse a los seguros. Su papel en Voyelis es editorial. De dónde vienen las ofertas, cómo se ordenan y cómo se revisan las guías se explica en nuestra {method}.',
    methodLink: 'página de metodología',
    author: {
        title: 'Hugo Gonçalves, editor de Voyelis',
        description: 'Hugo Gonçalves es responsable de las guías de seguros de viaje de Voyelis: más de 20 años en el turismo, hoy en los seguros. Voyelis es un sitio de marketing, no un mediador de seguros.',
        eyebrow: 'Quién responde de las guías',
        role: 'Mediador de seguros en la Unión Europea · Responsable editorial de Voyelis',
        paragraphs: [
            'Hugo Gonçalves trabajó más de 20 años en turismo y hostelería, entre otros en Hotelbeds (HBX). Conoce lo que les pasa a los viajes después de reservarlos: cancelaciones, retrasos, urgencias médicas lejos de casa y viajeros que descubren demasiado tarde lo que su póliza no cubría.',
            'Hoy trabaja en el sector asegurador. Fundó el grupo Ownizo, que gestiona Voyelis, y la agencia de seguros Adler & Rochefort en Portugal, y mantiene una formación profesional continua con el Chartered Insurance Institute (CII, Londres).',
            'En Voyelis es responsable del contenido de las guías. Se preparan con ayuda de herramientas de IA, se apoyan en fuentes oficiales y se actualizan cuando cambian las normas.'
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
        reviewed: 'Actualizado el',
        by: '· Editor:',
        sections: [
            ['De dónde vienen las ofertas', 'Las ofertas llegan en tiempo real del marketplace de HelloSafe y se muestran en nuestro propio comparador. HELLO SAFE SAS es un corredor de seguros registrado en Francia (ORIAS 21008038). Según HelloSafe, su panel reúne a más de 40 aseguradoras; las que cotizan dependen del país de residencia, el destino, las fechas y las edades. Voyelis no añade, elimina ni modifica ofertas y no fija precios.'],
            ['Cómo se ordenan', 'La lista se abre en «Recomendadas», que es el orden que envía HelloSafe. Puede cambiar en cualquier momento al precio más bajo o a la mayor cobertura médica. Voyelis no modifica el orden de HelloSafe y nadie paga a Voyelis por una mejor posición en la lista.'],
            ['Cómo se escriben las guías', 'Hugo Gonçalves es el editor responsable de todas las guías. Usamos herramientas de IA como ayuda en la investigación, los primeros borradores y la traducción. Cada guía muestra su fecha de publicación o actualización y las fuentes oficiales en las que se basa. En diciembre de 2026 redujimos el sitio. Ahora se centra en 41 temas, con una guía principal para cada uno, para poder mantenerlos al día. Actualizamos las guías cuando cambian las normas (requisitos de entrada, visados, exclusiones habituales) y cuando un lector nos avisa de un error.'],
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

export const EEAT: Record<Locale, EeatText> = { en, fr, es, };

export const eeat = (locale: Locale): EeatText => EEAT[locale] ?? en;

