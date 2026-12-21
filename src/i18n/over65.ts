// "Travelling over 65" paragraph shown inside each destination guide: one thing that really changes with age there,
// with links to the senior pages. Written per destination on purpose; do not turn it into a shared template.
import type { Locale } from './routes';

export const OVER65_TITLE: Record<Locale, string> = { en: 'Travelling over 65: what to check', fr: 'Après 65 ans : ce qu’il faut vérifier', es: 'Con más de 65 años: qué revisar' };

export const OVER65: Record<string, Record<Locale, string>> = {
    usa: {
        en: 'Age changes more here than anywhere else: in our December 2026 quotes, UK residents went from five offers at 65 to one at 70 and none at 85. See [USA travel insurance quotes for over 65s and over 70s](key:usa-over-65), with medical limits by policy.',
        fr: 'C’est ici que l’âge change le plus de choses : dans nos devis de décembre 2026, un résident français passait de onze offres à 65 ans à deux à 85 ans. Voir [les prix et plafonds pour les États-Unis après 65 ans](key:usa-over-65).',
        es: 'Aquí es donde más cambia la edad: en nuestras cotizaciones de diciembre de 2026, un residente en España pasaba de nueve ofertas a los 65 años a dos a los 85. Mira [precios y límites para Estados Unidos a partir de los 65](key:usa-over-65).'
    },
    canada: {
        en: 'Some insurers put Canada in the same price zone as the United States, and may apply a lower age limit there. Enter your exact age, and compare limits as you would for [the USA after 65](key:usa-over-65). If you take tablets for your heart, check [how known conditions are treated](key:heart-conditions).',
        fr: 'Certains assureurs placent le Canada dans la même zone que les États-Unis et peuvent y appliquer un âge limite plus bas. Comparez les plafonds comme pour [les États-Unis après 65 ans](key:usa-over-65). Si vous prenez un traitement pour le cœur, vérifiez [les exclusions](key:heart-conditions).',
        es: 'Algunas aseguradoras sitúan Canadá en la misma zona que Estados Unidos y pueden aplicar una edad máxima menor. Compara los límites como para [Estados Unidos a partir de los 65](key:usa-over-65). Si tomas medicación para el corazón, revisa [las exclusiones](key:heart-conditions).'
    },
    japan: {
        en: 'Japan restricts some common medicines, so prepare your prescriptions early. If you take several, read [what to have ready before the medical questions](key:heart-conditions). For cover by age, see our page for [travellers over 65](product:senior).',
        fr: 'Le Japon limite certains médicaments courants : préparez vos ordonnances tôt. Si vous en prenez plusieurs, lisez [ce qu’il faut avoir sous la main avant de répondre](key:heart-conditions). Pour les contrats par âge, voir [l’assurance voyage senior](product:senior).',
        es: 'Japón restringe algunos medicamentos habituales, así que prepara tus recetas con tiempo. Si tomas varios, lee [qué tener listo antes de las preguntas médicas](key:heart-conditions). Las pólizas por edad están en [seguro de viaje para mayores](product:senior).'
    },
    thailand: {
        en: 'Many retired travellers stay for weeks or months. Check the maximum days per trip as well as the age limit: our [30, 60 and 90-day comparison](key:long-stay-over-65) shows how the price grows. After 80, start with [policies that still accept you](key:over-80).',
        fr: 'Beaucoup de retraités y restent des semaines ou des mois. Vérifiez la durée maximale par voyage autant que l’âge limite : voir [ce que coûtent 30 et 90 jours](key:long-stay-over-65). Après 80 ans, commencez par [les contrats qui vous acceptent encore](key:over-80).',
        es: 'Muchos jubilados se quedan semanas o meses. Revisa la duración máxima por viaje además de la edad: mira [lo que cuestan 30 y 90 días](key:long-stay-over-65). A partir de los 80, empieza por [las pólizas que todavía te aceptan](key:over-80).'
    },
    'southeast-asia': {
        en: 'A route through several countries can mean long journeys to a suitable hospital. After 65, read the terms for [medical evacuation and repatriation](key:evacuation-repatriation) before the price, and check [the age limits by policy](product:senior).',
        fr: 'Un circuit dans plusieurs pays peut vous éloigner d’un hôpital adapté. Après 65 ans, lisez les conditions [d’évacuation et de rapatriement](key:evacuation-repatriation) avant le prix, puis [l’âge limite de chaque contrat](product:senior).',
        es: 'Una ruta por varios países puede alejarte de un hospital adecuado. A partir de los 65, lee las condiciones de [evacuación y repatriación](key:evacuation-repatriation) antes que el precio, y después [la edad máxima de cada póliza](product:senior).'
    },
    australia: {
        en: 'It is one of the longest journeys home if you fall ill, and family visits often last more than a month. Check repatriation, the days per trip and your age together. If you are booking for your mother or father, follow our [steps for insuring parents](key:parents).',
        fr: 'C’est l’un des retours les plus longs en cas de maladie, et une visite en famille dure souvent plus d’un mois. Vérifiez ensemble le rapatriement, la durée et votre âge. Si vous réservez pour vos parents, suivez [les étapes pour les assurer](key:parents).',
        es: 'Es uno de los regresos más largos si enfermas, y las visitas familiares suelen durar más de un mes. Revisa a la vez la repatriación, la duración y tu edad. Si reservas para tus padres, sigue [los pasos para asegurarlos](key:parents).'
    },
    uae: {
        en: 'The Emirates control some medicines that are ordinary elsewhere, including certain painkillers and sleeping tablets. Check the official list before you pack, and declare your conditions as explained in [heart conditions and blood pressure](key:heart-conditions). Cruising from Dubai? See [cruise cover after 65](key:cruise-over-65).',
        fr: 'Les Émirats contrôlent des médicaments courants ailleurs, dont certains antidouleurs et somnifères. Consultez la liste officielle avant de faire vos bagages et préparez vos réponses avec [hypertension et maladies cardiaques](key:heart-conditions). Croisière au départ de Dubaï ? Voir [l’assurance après 65 ans](key:cruise-over-65).',
        es: 'Emiratos controla medicamentos corrientes en otros países, como algunos calmantes y pastillas para dormir. Consulta la lista oficial antes de hacer la maleta y prepara tus respuestas con [hipertensión y cardiopatías](key:heart-conditions). ¿Crucero desde Dubái? Mira [el seguro a partir de los 65](key:cruise-over-65).'
    },
    turkey: {
        en: 'European health cards do not work in Turkey, and some policies do not count it as Europe. Check the area of cover, above all [on a Mediterranean cruise](key:cruise-over-65) that stops there. Prices by age are on our page for [travellers over 65](product:senior).',
        fr: 'La CEAM ne fonctionne pas en Turquie, et certains contrats ne la comptent pas dans l’Europe. Vérifiez la zone, surtout pour [une croisière en Méditerranée](key:cruise-over-65) qui y fait escale. Les prix par âge sont sur notre page [assurance voyage senior](product:senior).',
        es: 'La Tarjeta Sanitaria Europea no funciona en Turquía, y algunas pólizas no la cuentan como Europa. Revisa la zona de cobertura, sobre todo en [un crucero por el Mediterráneo](key:cruise-over-65) con escala allí. Los precios por edad están en [seguro de viaje para mayores](product:senior).'
    }
};
