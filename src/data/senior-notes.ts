import type { Locale } from '../i18n/routes';

// "Travelling over 65" section on guides and commercial pages that have a topic-specific text (senior positioning, December 2026).
// The text is chosen by translationKey first, then by the guide category (or "product:<key>" for commercial pages).
// Pages listed in SKIP already are senior pages, or are about a profile where the note would not make sense.

export const SENIOR_NOTE_SKIP = new Set(['senior', 'over-80', 'annual-over-65', 'pre-existing', 'pregnancy', 'backpackers', 'student', 'digital-nomad']);

type Category = 'essentials' | 'cancellation' | 'destinations' | 'medical' | 'trip-types' | 'claims' | 'buying' | 'visas' | 'markets';

export interface SeniorNotes {
    heading: string;
    /** Labels of the links shown under the note (only those that exist in the language are shown). */
    links: { senior: string; preExisting: string; over80: string; annualOver65: string };
    button: string;
    categories: Record<Category, string>;
    /** By translationKey of a guide, or "product:<key>" for a commercial page. */
    keys: Record<string, string>;
}

const en: SeniorNotes = {
    heading: 'Travelling over 65: what to check',
    links: { senior: 'Senior travel insurance', preExisting: 'Pre-existing medical conditions', over80: 'Travel insurance over 80', annualOver65: 'Annual travel insurance over 65' },
    button: 'Check which policies accept your age',
    categories: {
        essentials:
            'After 65, three points matter more than the price: the **maximum age at departure**, how the policy treats **conditions you already have**, and **repatriation at actual cost**. Enter each traveller’s exact age in the comparison: it only shows the offers that accept it, and the choice narrows at 70 and again after 80.',
        cancellation:
            'Cancellation is often the cover older travellers use most: a fall, a hospital stay or a partner’s illness before departure. Check that the illness of a **spouse, child or grandchild** is a covered reason, and how a **pre-existing condition that worsens** before departure is treated: many policies only cover it if it was declared and stable when you booked.',
        destinations:
            'Over 65, check that the policy **accepts your age** for this destination and that the **medical limit** matches local hospital prices. A long hospital stay and a flight home with a medical escort are the costs that weigh most, so choose **repatriation at actual cost**. Carry your medicines in their original packaging with a copy of your prescriptions.',
        medical:
            'Medical cover matters most after 65: hospital stays tend to be longer, and repatriation may need a **stretcher or a medical escort**. Declare your conditions **exactly as asked** and keep a copy of your answers: an undeclared condition is the most common reason for a refused claim.',
        'trip-types':
            'Over 65, check the **maximum age at departure** and the **maximum days per trip**, which some policies shorten with age. Annual policies stop accepting travellers earlier than single-trip ones: **74 or 79** in our comparison in December 2026.',
        claims:
            'If you are over 65, call the **assistance line** before any non-emergency treatment and keep your prescriptions and medical reports with you. A relative can make the call for you with the policy number, and many policies pay for a **family member to join you** after a few days in hospital.',
        buying:
            'After 65, buy as soon as you book: **cancellation cover** then applies from the start, and the medical questions reflect your health on that date. If your health changes before departure, **tell the insurer**. Enter each traveller’s exact age on the day of departure.',
        visas:
            'Parents and grandparents often travel on a visa to visit family. Consulates require a minimum medical cover but **set no age limit**; each policy has its own **maximum age and medical questions**, so enter the visitor’s exact age in the comparison to see the policies that accept it.',
        markets:
            'Public health cards and the travel cover of home or bank insurance often have limits that matter more with age: **no repatriation**, capped amounts or **short trip lengths**. Check them before relying on them for a long trip or a winter abroad, and compare a travel policy that accepts your age.'
    },
    keys: {
        usa: 'Hospital care in the United States is among the most expensive in the world, and it is where the choice narrows most with age: in our live quotes for a UK resident in December 2026, **only one policy** remained from age 70 for a 14-day trip. Choose a **high medical limit** and check how pre-existing conditions are treated.',
        cruise: 'Cruises are a favourite after retirement, and the ship’s medical centre bills privately. Check that the policy covers **evacuation at sea** and repatriation from any port of call, and that it **accepts your age** for the whole length of the cruise.',
        annual: 'Over 65, annual policies stop accepting travellers earlier than single-trip ones: **74 or 79** in our comparison, with trips of up to **90 days** each. Over 80, compare each trip separately.',
        cost: 'Age is a major price factor, but the bigger change after 65 is **how many policies accept you**. In our live quotes for a UK resident (14 days in Spain, December 2026), the cheapest policy cost **£39.22 at 65** and **£52.94 at 70**, with the same price at 75 and 80.',
        ski: 'Skiing after 65? Some policies set a **lower maximum age for the winter sports option** than for the policy itself, or exclude off-piste. Check the age limit of the option and the cover for **mountain rescue**.',
        'credit-card': 'Card travel cover often sets its own **age limit** or a shorter trip length for older cardholders, and rarely covers **pre-existing conditions**. Read the card’s terms before relying on it after 65.',
        ehic: 'The European health card gives access to public care only: it never pays **repatriation** or private clinics, which matter more with age. Over 65, add a travel policy that accepts your age and your conditions.',
        solo: 'Travelling alone after 65? Keep the **assistance number** in your phone and on paper, share your itinerary with a relative, and check that the policy pays for **someone to join you** if you are hospitalised.',
        'product:family': 'Travelling with your grandchildren? Enter **every traveller’s exact age**, grandparents included: some family policies have a lower maximum age for adults. Check that cancellation covers the illness of any traveller, and that the policy pays for a relative to **look after the children** if the accompanying grandparent is hospitalised.',
        'product:long-stay': 'Spending the winter in the sun after retirement? Check the **maximum length of each trip**, which some policies shorten with age, whether cover can be **extended while abroad**, and how conditions you already have are treated over several months.',
        'product:adventure': 'Active retirees walk, cycle, golf, snorkel or join guided treks. Check the **activities covered as standard**, the altitude and depth limits, and whether the policy sets a **lower maximum age for sports options**.'
    }
};

const de: SeniorNotes = {
    heading: 'Ab 65 auf Reisen: worauf Sie achten sollten',
    links: { senior: 'Reiseversicherung für Senioren', preExisting: 'Reiseversicherung mit Vorerkrankungen', over80: 'Reiseversicherung über 80', annualOver65: 'Jahresreiseversicherung ab 65' },
    button: 'Tarife für Ihr Alter prüfen',
    categories: {
        essentials:
            'Ab 65 zählen drei Punkte mehr als der Preis: das **Höchstalter bei Abreise**, der Umgang mit **bestehenden Erkrankungen** und der **Rücktransport zu tatsächlichen Kosten**. Geben Sie im Vergleich das genaue Alter jedes Reisenden ein: Es erscheinen nur Angebote, die dieses Alter annehmen; ab 70 und erneut ab 80 wird die Auswahl kleiner.',
        cancellation:
            'Der Reiserücktritt ist oft die Leistung, die ältere Reisende am meisten nutzen: ein Sturz, ein Klinikaufenthalt oder die Erkrankung des Partners vor der Abreise. Prüfen Sie, ob die Erkrankung von **Ehepartner, Kindern oder Enkeln** versichert ist und wie eine **Verschlechterung einer Vorerkrankung** behandelt wird: Viele Tarife leisten nur, wenn sie bei Buchung angegeben und stabil war.',
        destinations:
            'Ab 65 sollten Sie prüfen, ob der Tarif **Ihr Alter** für dieses Reiseziel annimmt und ob die **Versicherungssumme** zu den Krankenhauspreisen vor Ort passt. Ein langer Klinikaufenthalt und ein Rückflug mit ärztlicher Begleitung wiegen am schwersten – wählen Sie **Rücktransport zu tatsächlichen Kosten**. Nehmen Sie Medikamente in der Originalverpackung mit Rezeptkopien mit.',
        medical:
            'Ab 65 ist der Krankenschutz das Wichtigste: Klinikaufenthalte dauern länger, und der Rücktransport kann **liegend oder mit ärztlicher Begleitung** nötig sein. Geben Sie Ihre Erkrankungen **genau wie gefragt** an und bewahren Sie Ihre Antworten auf: Eine verschwiegene Erkrankung ist der häufigste Grund für eine Ablehnung.',
        'trip-types':
            'Ab 65 sollten Sie das **Höchstalter bei Abreise** und die **maximale Reisedauer** prüfen, die manche Tarife mit dem Alter verkürzen. Jahrespolicen nehmen Reisende früher nicht mehr an als Einzelreisetarife: **74 oder 79 Jahre** in unserem Vergleich im Dezember 2026.',
        claims:
            'Ab 65 gilt: Rufen Sie vor jeder nicht dringenden Behandlung die **Notrufnummer** an und haben Sie Rezepte und Arztberichte dabei. Ein Angehöriger kann mit der Policennummer für Sie anrufen, und viele Tarife zahlen den **Besuch eines Familienmitglieds** nach einigen Tagen im Krankenhaus.',
        buying:
            'Ab 65 sollten Sie gleich bei der Buchung abschließen: Der **Reiserücktrittsschutz** gilt dann von Anfang an, und die Gesundheitsfragen spiegeln Ihren Zustand an diesem Tag. Ändert sich Ihre Gesundheit vor der Abreise, **informieren Sie den Versicherer**. Geben Sie das genaue Alter jedes Reisenden am Abreisetag an.',
        visas:
            'Eltern und Großeltern reisen oft mit Visum zu Familienbesuchen. Konsulate verlangen einen Mindestkrankenschutz, **setzen aber keine Altersgrenze**; jeder Tarif hat sein eigenes **Höchstalter und eigene Gesundheitsfragen**. Geben Sie das genaue Alter des Besuchers im Vergleich ein, um die passenden Tarife zu sehen.',
        markets:
            'Gesundheitskarten und der Reiseschutz von Haus- oder Kartenversicherungen haben oft Grenzen, die mit dem Alter wichtiger werden: **kein Rücktransport**, begrenzte Summen oder **kurze Reisedauer**. Prüfen Sie sie, bevor Sie sich für eine lange Reise oder einen Winter im Süden darauf verlassen, und vergleichen Sie eine Reiseversicherung, die Ihr Alter annimmt.'
    },
    keys: {
        usa: 'Krankenhausbehandlung in den USA gehört zu den teuersten der Welt – und hier wird die Auswahl mit dem Alter am kleinsten: In unseren Echtzeitangeboten für Einwohner des Vereinigten Königreichs im Dezember 2026 blieb ab 70 für 14 Tage **nur ein Tarif** übrig. Wählen Sie eine **hohe Versicherungssumme** und prüfen Sie die Regeln für Vorerkrankungen.',
        cruise: 'Kreuzfahrten sind im Ruhestand beliebt, und das Bordhospital rechnet privat ab. Prüfen Sie, ob **Evakuierung auf See** und Rücktransport aus jedem Hafen versichert sind und ob der Tarif **Ihr Alter** für die gesamte Reisedauer annimmt.',
        annual: 'Ab 65 nehmen Jahrespolicen Reisende früher nicht mehr an als Einzelreisetarife: **74 oder 79 Jahre** in unserem Vergleich, mit Reisen von bis zu **90 Tagen**. Über 80 vergleichen Sie jede Reise einzeln.',
        cost: 'Das Alter ist ein wichtiger Preisfaktor, doch ab 65 ändert sich vor allem, **wie viele Tarife Sie annehmen**. In unseren Angeboten vom 12. Dezember 2026 für eine in Deutschland wohnende Person (14 Tage Spanien) kostete der günstigste Tarif **33,45 € mit 65, 70 und 75** und **48,93 € mit 80** (Mutuaide Go Protect, 300.000 € Krankenschutz).',
        ski: 'Skifahren ab 65? Manche Tarife haben für die **Wintersport-Option ein niedrigeres Höchstalter** als für die Police selbst oder schließen Off-Piste aus. Prüfen Sie die Altersgrenze der Option und den Schutz für **Bergrettung**.',
        'credit-card': 'Der Reiseschutz von Kreditkarten hat oft eine **eigene Altersgrenze** oder kürzere Reisedauer für ältere Karteninhaber und deckt selten **Vorerkrankungen**. Lesen Sie die Kartenbedingungen, bevor Sie sich ab 65 darauf verlassen.',
        ehic: 'Die Europäische Krankenversicherungskarte gibt nur Zugang zur öffentlichen Versorgung: Sie zahlt nie den **Rücktransport** oder Privatkliniken, die mit dem Alter wichtiger werden. Ab 65 lohnt eine Reiseversicherung, die Ihr Alter und Ihre Erkrankungen annimmt.',
        solo: 'Allein unterwegs ab 65? Speichern Sie die **Notrufnummer** im Telefon und auf Papier, teilen Sie Ihre Route mit einem Angehörigen und prüfen Sie, ob der Tarif den **Besuch einer Person** zahlt, wenn Sie ins Krankenhaus müssen.',
        'product:family': 'Mit den Enkeln unterwegs? Geben Sie das **genaue Alter aller Reisenden** ein, auch der Großeltern: Manche Familientarife haben ein niedrigeres Höchstalter für Erwachsene. Prüfen Sie, ob der Reiserücktritt die Erkrankung jedes Reisenden abdeckt und ob der Tarif eine **Betreuung der Kinder** zahlt, wenn der begleitende Großelternteil ins Krankenhaus muss.',
        'product:long-stay': 'Im Ruhestand überwintern? Prüfen Sie die **maximale Dauer jeder Reise**, die manche Tarife mit dem Alter verkürzen, ob sich der Schutz **im Ausland verlängern** lässt und wie bestehende Erkrankungen über mehrere Monate behandelt werden.',
        'product:adventure': 'Aktive Ruheständler wandern, radeln, golfen, schnorcheln oder buchen geführte Trekkingtouren. Prüfen Sie die **standardmäßig versicherten Aktivitäten**, die Höhen- und Tiefengrenzen und ob für Sport-Optionen ein **niedrigeres Höchstalter** gilt.'
    }
};

const fr: SeniorNotes = {
    heading: 'Voyager après 65 ans : les points à vérifier',
    links: { senior: 'Assurance voyage senior', preExisting: 'Maladies préexistantes', over80: 'Assurance voyage après 80 ans', annualOver65: 'Assurance voyage annuelle senior' },
    button: 'Voir les contrats qui acceptent votre âge',
    categories: {
        essentials:
            'Après 65 ans, trois points comptent plus que le prix : l’**âge maximal au départ**, le traitement des **maladies que vous avez déjà** et le **rapatriement aux frais réels**. Saisissez l’âge exact de chaque voyageur dans le comparateur : il n’affiche que les offres qui l’acceptent, et le choix se réduit à 70 ans, puis après 80 ans.',
        cancellation:
            'L’annulation est souvent la garantie la plus utilisée par les voyageurs seniors : une chute, une hospitalisation ou la maladie du conjoint avant le départ. Vérifiez que la maladie d’un **conjoint, d’un enfant ou d’un petit-enfant** est un motif couvert, et comment est traitée une **maladie préexistante qui s’aggrave** avant le départ : beaucoup de contrats ne la couvrent que si elle était déclarée et stable à la réservation.',
        destinations:
            'Après 65 ans, vérifiez que le contrat **accepte votre âge** pour cette destination et que le **plafond de frais médicaux** correspond aux prix des hôpitaux sur place. Une longue hospitalisation et un retour avec escorte médicale sont les coûts les plus lourds : choisissez un **rapatriement aux frais réels**. Emportez vos médicaments dans leur emballage d’origine avec une copie de vos ordonnances.',
        medical:
            'La couverture médicale compte le plus après 65 ans : les hospitalisations sont plus longues et le rapatriement peut exiger une **civière ou une escorte médicale**. Déclarez vos maladies **exactement comme demandé** et gardez une copie de vos réponses : une maladie non déclarée est la première cause de refus.',
        'trip-types':
            'Après 65 ans, vérifiez l’**âge maximal au départ** et la **durée maximale par voyage**, que certains contrats réduisent avec l’âge. Les contrats annuels cessent d’accepter les voyageurs plus tôt que les contrats au voyage : **74 ou 79 ans** dans notre comparateur en décembre 2026.',
        claims:
            'Après 65 ans, appelez l’**assistance** avant tout soin non urgent et gardez sur vous ordonnances et comptes rendus médicaux. Un proche peut appeler à votre place avec le numéro de contrat, et beaucoup de contrats paient la **venue d’un membre de la famille** après quelques jours d’hospitalisation.',
        buying:
            'Après 65 ans, souscrivez dès la réservation : la **garantie annulation** s’applique alors dès le début, et le questionnaire médical reflète votre état de santé à cette date. Si votre santé change avant le départ, **prévenez l’assureur**. Indiquez l’âge exact de chaque voyageur au jour du départ.',
        visas:
            'Parents et grands-parents voyagent souvent avec un visa pour rendre visite à la famille. Les consulats exigent une couverture médicale minimale mais **ne fixent pas d’âge limite** ; chaque contrat a son propre **âge maximal et son questionnaire médical**. Saisissez l’âge exact du visiteur dans le comparateur pour voir les contrats qui l’acceptent.',
        markets:
            'Les cartes d’assurance maladie et les garanties voyage des assurances habitation ou bancaires ont souvent des limites qui comptent davantage avec l’âge : **pas de rapatriement**, plafonds réduits ou **durée de voyage courte**. Vérifiez-les avant de compter dessus pour un long voyage ou un hiver au soleil, et comparez un contrat qui accepte votre âge.'
    },
    keys: {
        usa: 'Les soins hospitaliers aux États-Unis comptent parmi les plus chers du monde, et c’est là que le choix se réduit le plus avec l’âge : dans nos devis en temps réel pour un résident britannique en décembre 2026, **un seul contrat** restait disponible dès 70 ans pour 14 jours. Choisissez un **plafond médical élevé** et vérifiez le traitement des maladies préexistantes.',
        cruise: 'La croisière est un grand classique de la retraite, et l’infirmerie de bord facture au prix du privé. Vérifiez que le contrat couvre l’**évacuation en mer** et le rapatriement depuis chaque escale, et qu’il **accepte votre âge** pour toute la durée de la croisière.',
        annual: 'Après 65 ans, les contrats annuels cessent d’accepter les voyageurs plus tôt que les contrats au voyage : **74 ou 79 ans** dans notre comparateur, avec des voyages de **90 jours** maximum. Après 80 ans, comparez voyage par voyage.',
        cost: 'L’âge pèse sur le prix, mais le vrai changement après 65 ans est **le nombre de contrats qui vous acceptent**. Dans nos devis du 12 décembre 2026 pour un résident en France (14 jours en Espagne), le contrat le moins cher coûtait **33,45 € à 65, 70 et 75 ans**, et **48,93 € à 80 ans** (Mutuaide Go Protect, 300 000 € de frais médicaux).',
        ski: 'Le ski après 65 ans ? Certains contrats fixent un **âge maximal plus bas pour l’option sports d’hiver** que pour le contrat lui-même, ou excluent le hors-piste. Vérifiez l’âge limite de l’option et la prise en charge des **secours en montagne**.',
        'credit-card': 'Les garanties voyage des cartes bancaires ont souvent leur **propre âge limite** ou une durée de voyage plus courte pour les titulaires âgés, et couvrent rarement les **maladies préexistantes**. Lisez la notice de la carte avant de compter dessus après 65 ans.',
        ehic: 'La carte européenne d’assurance maladie ne donne accès qu’aux soins publics : elle ne paie jamais le **rapatriement** ni les cliniques privées, qui comptent davantage avec l’âge. Après 65 ans, ajoutez un contrat qui accepte votre âge et vos maladies.',
        solo: 'Vous voyagez seul après 65 ans ? Gardez le **numéro d’assistance** dans votre téléphone et sur papier, partagez votre itinéraire avec un proche et vérifiez que le contrat paie la **venue d’une personne** si vous êtes hospitalisé.',
        'product:family': 'Vous partez avec vos petits-enfants ? Indiquez l’**âge exact de chaque voyageur**, grands-parents compris : certains contrats famille ont un âge maximal plus bas pour les adultes. Vérifiez que l’annulation couvre la maladie de chaque voyageur et que le contrat organise la **prise en charge des enfants** si le grand-parent accompagnant est hospitalisé.',
        'product:long-stay': 'Vous passez l’hiver au soleil à la retraite ? Vérifiez la **durée maximale de chaque voyage**, que certains contrats réduisent avec l’âge, la possibilité de **prolonger depuis l’étranger** et le traitement des maladies existantes sur plusieurs mois.',
        'product:adventure': 'Les retraités actifs randonnent, pédalent, jouent au golf, font du snorkeling ou des treks guidés. Vérifiez les **activités couvertes d’office**, les limites d’altitude et de profondeur, et si le contrat fixe un **âge maximal plus bas pour les options sport**.'
    }
};

const es: SeniorNotes = {
    heading: 'Viajar con más de 65 años: qué revisar',
    links: { senior: 'Seguro de viaje para mayores', preExisting: 'Enfermedades preexistentes', over80: 'Seguro de viaje para mayores de 80', annualOver65: 'Seguro de viaje anual para mayores de 65' },
    button: 'Ver qué pólizas aceptan tu edad',
    categories: {
        essentials:
            'Después de los 65, tres puntos pesan más que el precio: la **edad máxima al salir**, cómo trata la póliza las **enfermedades que ya tienes** y la **repatriación a coste real**. Indica la edad exacta de cada viajero en el comparador: solo muestra las ofertas que la aceptan, y la elección se reduce a los 70 y de nuevo después de los 80.',
        cancellation:
            'La cancelación suele ser la cobertura que más usan los viajeros mayores: una caída, un ingreso o la enfermedad de la pareja antes de salir. Comprueba que la enfermedad del **cónyuge, un hijo o un nieto** es un motivo cubierto, y cómo se trata una **enfermedad preexistente que empeora** antes del viaje: muchas pólizas solo la cubren si estaba declarada y estable al reservar.',
        destinations:
            'Con más de 65 años, comprueba que la póliza **acepta tu edad** para este destino y que el **límite de gastos médicos** se ajusta a los precios de los hospitales locales. Una hospitalización larga y un regreso con escolta médica son los costes que más pesan: elige **repatriación a coste real**. Lleva tus medicamentos en su envase original con copia de las recetas.',
        medical:
            'La cobertura médica es lo que más importa después de los 65: las hospitalizaciones duran más y la repatriación puede requerir **camilla o escolta médica**. Declara tus enfermedades **exactamente como se pregunta** y guarda copia de tus respuestas: una enfermedad no declarada es el motivo más común de rechazo.',
        'trip-types':
            'Con más de 65 años, revisa la **edad máxima al salir** y los **días máximos por viaje**, que algunas pólizas reducen con la edad. Las pólizas anuales dejan de aceptar viajeros antes que las de un solo viaje: **74 o 79 años** en nuestro comparador en diciembre de 2026.',
        claims:
            'Si tienes más de 65 años, llama a la **asistencia** antes de cualquier tratamiento no urgente y lleva tus recetas e informes médicos. Un familiar puede llamar por ti con el número de póliza, y muchas pólizas pagan el **desplazamiento de un familiar** tras unos días de hospitalización.',
        buying:
            'Después de los 65, contrata al reservar: la **cobertura de cancelación** se aplica desde el principio y el cuestionario médico refleja tu salud en esa fecha. Si tu salud cambia antes de salir, **avisa a la aseguradora**. Indica la edad exacta de cada viajero el día de salida.',
        visas:
            'Padres y abuelos viajan a menudo con visado para visitar a la familia. Los consulados exigen una cobertura médica mínima pero **no fijan una edad máxima**; cada póliza tiene su propia **edad máxima y su cuestionario médico**. Indica la edad exacta del visitante en el comparador para ver las pólizas que la aceptan.',
        markets:
            'Las tarjetas sanitarias y las coberturas de viaje del seguro de hogar o de la tarjeta suelen tener límites que pesan más con la edad: **sin repatriación**, importes limitados o **viajes cortos**. Revísalos antes de confiar en ellos para un viaje largo o un invierno fuera, y compara una póliza que acepte tu edad.'
    },
    keys: {
        usa: 'La atención hospitalaria en Estados Unidos es de las más caras del mundo, y es donde más se reduce la elección con la edad: en nuestros presupuestos en tiempo real para un residente en el Reino Unido en diciembre de 2026, desde los 70 años solo quedaba **una póliza** para 14 días. Elige un **límite médico alto** y revisa cómo se tratan las preexistentes.',
        cruise: 'Los cruceros son un clásico de la jubilación, y la enfermería del barco factura como sanidad privada. Comprueba que la póliza cubre la **evacuación en el mar** y la repatriación desde cualquier escala, y que **acepta tu edad** durante todo el crucero.',
        annual: 'Con más de 65 años, las pólizas anuales dejan de aceptar viajeros antes que las de un solo viaje: **74 o 79 años** en nuestro comparador, con viajes de hasta **90 días**. Después de los 80, compara viaje por viaje.',
        cost: 'La edad pesa en el precio, pero el gran cambio después de los 65 es **cuántas pólizas te aceptan**. En nuestros presupuestos del 12 de diciembre de 2026 para un residente en España (14 días en Italia, al menos 300.000 € de gastos médicos) la póliza más barata costaba **33,45 € a los 65, 70 y 75**, y **48,93 € a los 80**. Hay pólizas más baratas, pero solo con 30.000 € de gastos médicos.',
        ski: '¿Esquiar con más de 65? Algunas pólizas fijan una **edad máxima más baja para la opción de deportes de invierno** que para la propia póliza, o excluyen el fuera de pista. Revisa la edad límite de la opción y la cobertura de **rescate en montaña**.',
        'credit-card': 'El seguro de viaje de las tarjetas suele tener su **propia edad máxima** o viajes más cortos para titulares mayores, y rara vez cubre **enfermedades preexistentes**. Lee las condiciones de la tarjeta antes de confiar en ella después de los 65.',
        ehic: 'La Tarjeta Sanitaria Europea solo da acceso a la sanidad pública: nunca paga la **repatriación** ni las clínicas privadas, que pesan más con la edad. Después de los 65, añade una póliza que acepte tu edad y tus enfermedades.',
        solo: '¿Viajas solo con más de 65 años? Guarda el **número de asistencia** en el móvil y en papel, comparte tu itinerario con un familiar y comprueba que la póliza paga el **desplazamiento de una persona** si te hospitalizan.',
        'product:family': '¿Viajas con tus nietos? Indica la **edad exacta de cada viajero**, abuelos incluidos: algunas pólizas familiares tienen una edad máxima más baja para los adultos. Comprueba que la cancelación cubre la enfermedad de cualquier viajero y que la póliza organiza el **cuidado de los niños** si el abuelo que los acompaña es hospitalizado.',
        'product:long-stay': '¿Pasas el invierno al sol tras jubilarte? Revisa la **duración máxima de cada viaje**, que algunas pólizas reducen con la edad, si la cobertura se puede **ampliar desde el extranjero** y cómo se tratan tus enfermedades durante varios meses.',
        'product:adventure': 'Los jubilados activos caminan, pedalean, juegan al golf, hacen snorkel o treks guiados. Revisa las **actividades cubiertas de serie**, los límites de altitud y profundidad, y si la póliza fija una **edad máxima más baja para las opciones deportivas**.'
    }
};

const nl: SeniorNotes = {
    heading: 'Op reis na je 65e: waar let je op',
    links: { senior: 'Reisverzekering voor senioren', preExisting: 'Bestaande aandoeningen', over80: 'Reisverzekering 80-plus', annualOver65: 'Doorlopende reisverzekering 65-plus' },
    button: 'Zie welke polissen jouw leeftijd accepteren',
    categories: {
        essentials:
            'Na je 65e tellen drie punten zwaarder dan de prijs: de **maximumleeftijd bij vertrek**, hoe de polis omgaat met **aandoeningen die je al hebt** en **repatriëring tegen werkelijke kosten**. Vul de exacte leeftijd van elke reiziger in: de vergelijker toont alleen aanbiedingen die die leeftijd accepteren, en de keuze wordt kleiner vanaf 70 en opnieuw na 80.',
        cancellation:
            'Annulering is vaak de dekking die oudere reizigers het meest gebruiken: een val, een opname of ziekte van je partner vóór vertrek. Controleer of ziekte van je **partner, kind of kleinkind** een gedekte reden is, en hoe een **bestaande aandoening die verslechtert** wordt behandeld: veel polissen dekken die alleen als ze bij boeking gemeld en stabiel was.',
        destinations:
            'Na je 65e controleer je of de polis **jouw leeftijd accepteert** voor deze bestemming en of de **medische limiet** past bij de ziekenhuisprijzen ter plaatse. Een lange opname en een terugvlucht met medische begeleiding wegen het zwaarst: kies **repatriëring tegen werkelijke kosten**. Neem medicijnen mee in de originele verpakking met een kopie van je recepten.',
        medical:
            'Na je 65e is de medische dekking het belangrijkst: opnames duren langer en repatriëring kan **liggend of met medische begeleiding** nodig zijn. Meld je aandoeningen **precies zoals gevraagd** en bewaar een kopie van je antwoorden: een niet-gemelde aandoening is de meest voorkomende reden voor afwijzing.',
        'trip-types':
            'Na je 65e controleer je de **maximumleeftijd bij vertrek** en het **maximale aantal dagen per reis**, dat sommige polissen met de leeftijd inkorten. Doorlopende polissen stoppen eerder met accepteren dan reispolissen: **74 of 79 jaar** in onze vergelijker in december 2026.',
        claims:
            'Ben je ouder dan 65? Bel de **alarmcentrale** vóór elke niet-spoedeisende behandeling en houd je recepten en medische verslagen bij je. Een familielid kan voor je bellen met het polisnummer, en veel polissen betalen de **overkomst van een familielid** na enkele dagen in het ziekenhuis.',
        buying:
            'Na je 65e sluit je het best af bij de boeking: de **annuleringsdekking** geldt dan vanaf het begin, en de medische vragen gaan uit van je gezondheid op dat moment. Verandert je gezondheid vóór vertrek, **meld het de verzekeraar**. Vul de exacte leeftijd van elke reiziger op de vertrekdag in.',
        visas:
            'Ouders en grootouders reizen vaak met een visum om familie te bezoeken. Consulaten eisen een minimale medische dekking maar **stellen geen leeftijdsgrens**; elke polis heeft een eigen **maximumleeftijd en medische vragen**. Vul de exacte leeftijd van de bezoeker in om de polissen te zien die die accepteren.',
        markets:
            'De zorgverzekering en de reisdekking van woon- of bankverzekeringen hebben vaak grenzen die zwaarder wegen met de leeftijd: **geen repatriëring**, beperkte bedragen of **korte reisduur**. Controleer ze voordat je erop vertrouwt voor een lange reis of een winter in de zon, en vergelijk een reisverzekering die jouw leeftijd accepteert.'
    },
    keys: {
        cost: 'Leeftijd telt mee in de prijs, maar na je 65e verandert vooral **hoeveel polissen je accepteren**. In onze offertes van 12 december 2026 voor een inwoner van Nederland (14 dagen Spanje) kostte de goedkoopste polis **€ 33,45 op 65, 70 en 75** en **€ 48,93 op 80** (Mutuaide Go Protect, € 300.000 medische kosten).',
        usa: 'Ziekenhuiszorg in de Verenigde Staten is een van de duurste ter wereld, en daar wordt de keuze met de leeftijd het kleinst: in onze actuele offertes voor een inwoner van het VK in december 2026 bleef vanaf 70 jaar voor 14 dagen **maar één polis** over. Kies een **hoge medische limiet** en controleer de regels voor bestaande aandoeningen.',
        cruise: 'Cruises zijn populair na het pensioen, en de scheepsarts rekent particuliere tarieven. Controleer of de polis **evacuatie op zee** en repatriëring vanuit elke haven dekt, en of hij **jouw leeftijd accepteert** voor de hele cruise.',
        annual: 'Na je 65e stoppen doorlopende polissen eerder met accepteren dan reispolissen: **74 of 79 jaar** in onze vergelijker, met reizen van maximaal **90 dagen**. Boven de 80 vergelijk je per reis.',
        ski: 'Skiën na je 65e? Sommige polissen hebben voor de **wintersportdekking een lagere maximumleeftijd** dan voor de polis zelf, of sluiten off-piste uit. Controleer de leeftijdsgrens van de dekking en de vergoeding van **bergredding**.',
        'product:family': 'Op reis met je kleinkinderen? Vul de **exacte leeftijd van elke reiziger** in, grootouders inbegrepen: sommige gezinspolissen hebben een lagere maximumleeftijd voor volwassenen. Controleer of de annulering de ziekte van elke reiziger dekt en of de polis **opvang voor de kinderen** regelt als de grootouder die meereist wordt opgenomen.'
    }
};

const pl: SeniorNotes = {
    heading: 'Podróż po 65. roku życia: co sprawdzić',
    links: { senior: 'Ubezpieczenie turystyczne dla seniora', preExisting: 'Choroby przewlekłe', over80: 'Ubezpieczenie turystyczne po 80. roku życia', annualOver65: 'Roczne ubezpieczenie dla seniora' },
    button: 'Sprawdź polisy dla Twojego wieku',
    categories: {
        essentials:
            'Po 65. roku życia trzy rzeczy są ważniejsze niż cena: **maksymalny wiek w dniu wyjazdu**, sposób traktowania **chorób, które już masz**, oraz **transport do kraju według rzeczywistych kosztów**. Podaj dokładny wiek każdego podróżnego: porównywarka pokazuje tylko oferty, które go akceptują, a wybór maleje po 70. i ponownie po 80. roku życia.',
        cancellation:
            'Rezygnacja z podróży to często ochrona, z której seniorzy korzystają najczęściej: upadek, pobyt w szpitalu lub choroba partnera przed wyjazdem. Sprawdź, czy choroba **małżonka, dziecka lub wnuka** jest objęta ochroną i jak traktowane jest **zaostrzenie choroby przewlekłej** przed wyjazdem: wiele polis obejmuje je tylko wtedy, gdy przy rezerwacji była zgłoszona i stabilna.',
        destinations:
            'Po 65. roku życia sprawdź, czy polisa **akceptuje Twój wiek** w tym kierunku i czy **suma kosztów leczenia** odpowiada cenom miejscowych szpitali. Najwięcej kosztuje długi pobyt w szpitalu i powrót z opieką medyczną, dlatego wybierz **transport według rzeczywistych kosztów**. Zabierz leki w oryginalnych opakowaniach z kopią recept.',
        medical:
            'Po 65. roku życia ochrona medyczna jest najważniejsza: pobyty w szpitalu są dłuższe, a transport może wymagać **noszy lub opieki medycznej**. Zgłaszaj choroby **dokładnie tak, jak pyta ubezpieczyciel**, i zachowaj kopię odpowiedzi: niezgłoszona choroba to najczęstszy powód odmowy.',
        'trip-types':
            'Po 65. roku życia sprawdź **maksymalny wiek w dniu wyjazdu** i **maksymalną liczbę dni na podróż**, którą niektóre polisy skracają z wiekiem. Polisy roczne przestają przyjmować podróżnych wcześniej niż polisy na pojedynczy wyjazd: **74 lub 79 lat** w naszej porównywarce w grudniu 2026 r.',
        claims:
            'Jeśli masz ponad 65 lat, dzwoń do **centrum assistance** przed każdym leczeniem, które nie jest nagłe, i miej przy sobie recepty oraz dokumentację medyczną. Bliska osoba może zadzwonić za Ciebie z numerem polisy, a wiele polis pokrywa **przyjazd członka rodziny** po kilku dniach w szpitalu.',
        buying:
            'Po 65. roku życia kupuj polisę od razu przy rezerwacji: **ochrona od rezygnacji** działa wtedy od początku, a pytania o zdrowie dotyczą Twojego stanu z tego dnia. Jeśli stan zdrowia zmieni się przed wyjazdem, **poinformuj ubezpieczyciela**. Podaj dokładny wiek każdego podróżnego w dniu wyjazdu.',
        visas:
            'Rodzice i dziadkowie często podróżują z wizą, by odwiedzić rodzinę. Konsulaty wymagają minimalnej sumy leczenia, ale **nie ustalają limitu wieku**; każda polisa ma własny **maksymalny wiek i pytania o zdrowie**. Podaj dokładny wiek odwiedzającego, aby zobaczyć polisy, które go akceptują.',
        markets:
            'EKUZ i ochrona podróżna z polis mieszkaniowych czy bankowych mają często ograniczenia ważniejsze z wiekiem: **brak transportu do kraju**, niskie sumy lub **krótki czas podróży**. Sprawdź je, zanim zaufasz im przy długim wyjeździe lub zimowaniu, i porównaj polisę, która akceptuje Twój wiek.'
    },
    keys: {
        cost: 'Wiek wpływa na cenę, ale po 65. roku życia bardziej zmienia się **to, ile polis Cię przyjmie**. W naszych wycenach z 12 grudnia 2026 r. dla osoby mieszkającej w Polsce (14 dni w Hiszpanii, co najmniej 300 000 € kosztów leczenia) najtańsza polisa kosztowała **155,43 zł w wieku 65, 70 i 75 lat** oraz **227,36 zł w wieku 80 lat**. Tańsze polisy mają tylko 30 000 € kosztów leczenia.',
        cancellation: 'Rezygnacja z podróży to często ochrona, z której seniorzy korzystają najczęściej: upadek, pobyt w szpitalu lub choroba partnera przed wyjazdem. Sprawdź, czy choroba **małżonka, dziecka lub wnuka** jest objęta ochroną i jak traktowane jest **zaostrzenie choroby przewlekłej**: wiele polis obejmuje je tylko wtedy, gdy przy zakupie była zgłoszona i stabilna.',
        annual: 'Po 65. roku życia polisy roczne przestają przyjmować podróżnych wcześniej niż polisy na pojedynczy wyjazd: **74 lub 79 lat** w naszej porównywarce, z wyjazdami do **90 dni**. Po 80. roku życia porównuj każdą podróż osobno.',
        ski: 'Narty po 65. roku życia? Niektóre polisy mają dla **opcji narciarskiej niższy maksymalny wiek** niż dla samej polisy albo wyłączają jazdę poza trasą. Sprawdź limit wieku opcji i pokrycie kosztów **ratownictwa górskiego**.',
        'product:family': 'Podróżujesz z wnukami? Podaj **dokładny wiek każdego podróżnego**, także dziadków: niektóre polisy rodzinne mają niższy maksymalny wiek dla dorosłych. Sprawdź, czy rezygnacja obejmuje chorobę każdego podróżnego i czy polisa zapewnia **opiekę nad dziećmi**, gdy towarzyszący im dziadek trafi do szpitala.'
    }
};

const sv: SeniorNotes = {
    heading: 'Resa efter 65: det här ska du kontrollera',
    links: { senior: 'Reseförsäkring för seniorer', preExisting: 'Befintliga sjukdomar', over80: 'Reseförsäkring över 80', annualOver65: 'Årsreseförsäkring över 65' },
    button: 'Se vilka försäkringar som godtar din ålder',
    categories: {
        essentials:
            'Efter 65 väger tre saker tyngre än priset: **högsta ålder vid avresa**, hur försäkringen hanterar **sjukdomar du redan har** och **hemtransport till faktisk kostnad**. Ange varje resenärs exakta ålder i jämförelsen: den visar bara erbjudanden som godtar den, och utbudet minskar vid 70 och igen efter 80.',
        cancellation:
            'Avbeställningsskyddet är ofta det äldre resenärer använder mest: ett fall, en sjukhusvistelse eller en partners sjukdom före avresan. Kontrollera att sjukdom hos **make, maka, barn eller barnbarn** är ett giltigt skäl och hur en **befintlig sjukdom som försämras** hanteras: många försäkringar täcker den bara om den var uppgiven och stabil vid bokningen.',
        destinations:
            'Efter 65 bör du kontrollera att försäkringen **godtar din ålder** för resmålet och att **sjukvårdsbeloppet** räcker för sjukhuspriserna på plats. En lång sjukhusvistelse och en hemresa med medicinsk eskort är de tyngsta kostnaderna, så välj **hemtransport till faktisk kostnad**. Ta med läkemedel i originalförpackning och en kopia av recepten.',
        medical:
            'Efter 65 är sjukvårdsskyddet viktigast: sjukhusvistelser blir längre och hemtransporten kan kräva **bår eller medicinsk eskort**. Uppge dina sjukdomar **exakt som det frågas** och spara en kopia av svaren: en sjukdom du inte uppgett är den vanligaste orsaken till avslag.',
        'trip-types':
            'Efter 65 bör du kontrollera **högsta ålder vid avresa** och **högsta antal dagar per resa**, som vissa försäkringar kortar med åldern. Årsförsäkringar slutar godta resenärer tidigare än enkelresförsäkringar: **74 eller 79 år** i vår jämförelse i december 2026.',
        claims:
            'Är du över 65? Ring **larmcentralen** före all vård som inte är akut och ha recept och journalanteckningar med dig. En anhörig kan ringa åt dig med försäkringsnumret, och många försäkringar betalar för att **en anhörig reser till dig** efter några dagar på sjukhus.',
        buying:
            'Efter 65 bör du köpa direkt vid bokningen: **avbeställningsskyddet** gäller då från början och hälsofrågorna utgår från din hälsa den dagen. Ändras din hälsa före avresan, **meddela försäkringsbolaget**. Ange varje resenärs exakta ålder på avresedagen.',
        visas:
            'Föräldrar och mor- och farföräldrar reser ofta på visum för att hälsa på familjen. Konsulaten kräver ett minsta sjukvårdsskydd men **sätter ingen åldersgräns**; varje försäkring har sin egen **högsta ålder och sina hälsofrågor**. Ange besökarens exakta ålder i jämförelsen för att se försäkringarna som godtar den.',
        markets:
            'Hemförsäkringens reseskydd och EU-kortet har ofta gränser som betyder mer med åldern: **ingen hemtransport**, begränsade belopp eller **kort reslängd**. Kontrollera dem innan du förlitar dig på dem för en lång resa eller en vinter i solen, och jämför en reseförsäkring som godtar din ålder.'
    },
    keys: {
        cost: 'Åldern påverkar priset, men efter 65 ändras framför allt **hur många försäkringar som godtar dig**. I våra offerter den 12 december 2026 för en person bosatt i Sverige (14 dagar i Spanien) kostade den billigaste försäkringen **391,91 kr vid 65, 70 och 75** och **573,28 kr vid 80** (Mutuaide Go Protect, 300 000 € i sjukvård).',
        usa: 'Sjukhusvård i USA hör till världens dyraste, och där krymper utbudet mest med åldern: i våra aktuella offerter för en person bosatt i Storbritannien i december 2026 fanns från 70 år **bara en försäkring** kvar för 14 dagar. Välj ett **högt sjukvårdsbelopp** och kontrollera reglerna för befintliga sjukdomar.',
        ski: 'Skidåkning efter 65? Vissa försäkringar har en **lägre högsta ålder för skidtillägget** än för själva försäkringen, eller undantar offpist. Kontrollera tilläggets åldersgräns och skyddet för **fjällräddning**.',
        thailand: 'Thailand är ett populärt vintermål för pensionärer. Kontrollera att försäkringen **godtar din ålder** för hela vistelsen, hur många dagar per resa som täcks, och att den betalar **privatsjukhus och hemtransport till faktisk kostnad**.',
        'product:family': 'Reser du med barnbarnen? Ange **varje resenärs exakta ålder**, även mor- och farföräldrarnas: vissa familjeförsäkringar har en lägre högsta ålder för vuxna. Kontrollera att avbeställningen täcker sjukdom hos alla resenärer och att försäkringen ordnar **tillsyn av barnen** om den medföljande mor- eller farföräldern läggs in på sjukhus.'
    }
};

const da: SeniorNotes = {
    heading: 'Rejse efter 65: det skal du tjekke',
    links: { senior: 'Rejseforsikring til seniorer', preExisting: 'Eksisterende sygdomme', over80: 'Rejseforsikring over 80', annualOver65: 'Årsrejseforsikring over 65' },
    button: 'Se hvilke forsikringer der accepterer din alder',
    categories: {
        essentials:
            'Efter 65 vejer tre ting tungere end prisen: **højeste alder ved afrejse**, hvordan forsikringen håndterer **sygdomme, du allerede har**, og **hjemtransport til faktiske omkostninger**. Angiv hver rejsendes præcise alder i sammenligningen: den viser kun tilbud, der accepterer den, og udvalget bliver mindre ved 70 og igen efter 80.',
        cancellation:
            'Afbestillingsdækningen er ofte den, ældre rejsende bruger mest: et fald, en indlæggelse eller en partners sygdom før afrejsen. Tjek at sygdom hos **ægtefælle, barn eller barnebarn** er en dækket årsag, og hvordan en **eksisterende sygdom, der forværres**, behandles: mange forsikringer dækker den kun, hvis den var oplyst og stabil ved bestillingen.',
        destinations:
            'Efter 65 bør du tjekke, at forsikringen **accepterer din alder** for rejsemålet, og at **summen for sygdomsudgifter** passer til hospitalspriserne på stedet. En lang indlæggelse og en hjemrejse med lægeledsagelse er de tungeste udgifter, så vælg **hjemtransport til faktiske omkostninger**. Tag medicin med i originalemballage og en kopi af recepterne.',
        medical:
            'Efter 65 er sygdomsdækningen vigtigst: indlæggelser varer længere, og hjemtransporten kan kræve **båre eller lægeledsagelse**. Oplys dine sygdomme **præcis som der spørges** og gem en kopi af svarene: en sygdom, du ikke har oplyst, er den hyppigste årsag til afslag.',
        'trip-types':
            'Efter 65 bør du tjekke **højeste alder ved afrejse** og **højeste antal dage pr. rejse**, som nogle forsikringer forkorter med alderen. Årsforsikringer stopper med at acceptere rejsende tidligere end enkeltrejseforsikringer: **74 eller 79 år** i vores sammenligning i december 2026.',
        claims:
            'Er du over 65, så ring til **alarmcentralen** før al behandling, der ikke er akut, og hav recepter og lægepapirer med. En pårørende kan ringe for dig med policenummeret, og mange forsikringer betaler for, at **et familiemedlem rejser ud** efter nogle dage på hospitalet.',
        buying:
            'Efter 65 bør du købe med det samme ved bestillingen: **afbestillingsdækningen** gælder så fra start, og helbredsspørgsmålene tager udgangspunkt i dit helbred den dag. Ændrer dit helbred sig før afrejsen, så **giv forsikringsselskabet besked**. Angiv hver rejsendes præcise alder på afrejsedagen.',
        visas:
            'Forældre og bedsteforældre rejser ofte på visum for at besøge familien. Konsulaterne kræver en minimumsdækning, men **fastsætter ingen aldersgrænse**; hver forsikring har sin egen **højeste alder og sine helbredsspørgsmål**. Angiv den besøgendes præcise alder i sammenligningen for at se forsikringerne, der accepterer den.',
        markets:
            'Det blå sygesikringskort og rejsedækningen i indbo- eller kortforsikringer har ofte grænser, der betyder mere med alderen: **ingen hjemtransport**, begrænsede summer eller **kort rejselængde**. Tjek dem, før du stoler på dem til en lang rejse eller en vinter i solen, og sammenlign en rejseforsikring, der accepterer din alder.'
    },
    keys: {
        cost: 'Alderen betyder noget for prisen, men efter 65 ændrer det sig især, **hvor mange forsikringer der accepterer dig**. I vores tilbud den 12. december 2026 for en person bosat i Danmark (14 dage i Spanien) kostede den billigste forsikring **260,08 kr. som 65-, 70- og 75-årig** og **380,45 kr. som 80-årig** (Mutuaide Go Protect, 300.000 € i sygdomsudgifter).',
        usa: 'Hospitalsbehandling i USA er blandt verdens dyreste, og her bliver udvalget mindst med alderen: i vores aktuelle tilbud for en person bosat i Storbritannien i december 2026 var der fra 70 år **kun én forsikring** tilbage til 14 dage. Vælg en **høj sum for sygdomsudgifter** og tjek reglerne for eksisterende sygdomme.',
        annual: 'Efter 65 stopper årsforsikringer med at acceptere rejsende tidligere end enkeltrejseforsikringer: **74 eller 79 år** i vores sammenligning, med rejser på højst **90 dage**. Over 80 sammenligner du hver rejse for sig.',
        ski: 'Skiferie efter 65? Nogle forsikringer har en **lavere højeste alder for skidækningen** end for selve forsikringen, eller undtager off-piste. Tjek dækningens aldersgrænse og dækningen af **bjergredning**.',
        spain: 'Spanien er danske pensionisters foretrukne vinterland. Tjek at forsikringen **accepterer din alder** for hele opholdet, hvor mange dage pr. rejse der er dækket, og at den betaler **privathospital og hjemtransport til faktiske omkostninger**.',
        'product:family': 'Rejser du med børnebørnene? Angiv **hver rejsendes præcise alder**, også bedsteforældrenes: nogle familieforsikringer har en lavere højeste alder for voksne. Tjek at afbestillingen dækker sygdom hos alle rejsende, og at forsikringen sørger for **pasning af børnene**, hvis den medrejsende bedsteforælder bliver indlagt.'
    }
};

export const SENIOR_NOTES: Record<Locale, SeniorNotes> = { en, de, fr, es, nl, pl, sv, da };

/** Note text for a page, or undefined when the page gets no senior note. */
export function seniorNoteText(locale: Locale, kind: 'guide' | 'product', translationKey: string, category?: string): string | undefined {
    if (SENIOR_NOTE_SKIP.has(translationKey)) return undefined;
    const notes = SENIOR_NOTES[locale];
    if (kind === 'product') return notes.keys[`product:${translationKey}`];
    // December 2026: only pages with their own, topic-specific text get the note. The generic per-category
    // fallback repeated the same paragraph across most guides in every language (near-duplicate boilerplate),
    // so it is no longer used. `category` is kept in the signature for callers.
    void category;
    return notes.keys[translationKey];
}
