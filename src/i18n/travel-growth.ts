import type { Locale } from './routes';

export const GROWTH_LOCALES = ['fr', 'es'] as const;
export type GrowthLocale = (typeof GROWTH_LOCALES)[number];
export const isGrowthLocale = (l: Locale): l is GrowthLocale => l === 'fr' || l === 'es';

export const TOOL_KEYS = ['age', 'cards', 'entry', 'budget', 'calendar', 'checklist', 'cancellation', 'destinations'] as const;
export type ToolKey = (typeof TOOL_KEYS)[number];
type ToolText = { slug: string; title: string; description: string };
export const GROWTH: Record<GrowthLocale, { hub: string; tools: string; hubTitle: string; hubDescription: string; toolsTitle: string; senior: string; allGuides: string; entries: Record<ToolKey, ToolText> }> = {
    fr: {
        hub: '/fr/voyages', tools: '/fr/outils-voyage', hubTitle: 'Préparer un voyage après 50 ans', hubDescription: 'Itinéraires, destinations, croisières et conseils pour voyager à votre rythme, comparer votre protection et réserver vos activités.',
        toolsTitle: 'Outils pour préparer et protéger votre voyage', senior: 'Assurances pour seniors', allGuides: 'Tous les guides d’assurance',
        entries: {
            age: { slug: 'assurance-voyage-par-age', title: 'Quelles assurances voyage acceptent votre âge ?', description: 'Saisissez votre âge, votre résidence et votre destination pour ouvrir le comparateur HelloSafe et vérifier les offres réelles.' },
            cards: { slug: 'comparateur-cartes-bancaires', title: 'Comparer les assurances de cartes bancaires', description: 'Consultez les guides par carte et comparez les plafonds et franchises de vos deux notices, sans supposer de garanties universelles.' },
            entry: { slug: 'assurance-voyage-obligatoire-par-pays', title: 'Assurance voyage obligatoire : vérifier votre destination', description: 'Vérifiez les formalités d’assurance connues, puis consultez les autorités selon votre passeport et votre type de séjour.' },
            budget: { slug: 'calculateur-budget-voyage', title: 'Calculateur de budget voyage', description: 'Additionnez transport, hébergement, repas, activités, assurance et marge à partir de vos propres montants.' },
            calendar: { slug: 'calendrier-vacances-ponts-2027', title: 'Calendrier des vacances scolaires et ponts 2027', description: 'Préparez vos départs en France selon votre zone scolaire et les principaux ponts de 2027, avec les sources officielles.' },
            checklist: { slug: 'checklist-voyage', title: 'Checklist personnalisée avant le départ', description: 'Préparez documents, réservations, médicaments, assistance et activités selon votre voyage.' },
            cancellation: { slug: 'calculateur-annulation-voyage', title: 'Calculateur du montant à assurer en annulation', description: 'Calculez les dépenses non remboursables à déclarer, à partir de vos réservations et des remboursements prévus.' },
            destinations: { slug: 'destinations-seniors', title: 'Choisir une destination de voyage après 50 ans', description: 'Comparez des idées de départ selon vos préférences de durée, de rythme et de type de séjour.' }
        }
    },
    es: {
        hub: '/es/viajes', tools: '/es/herramientas-viaje', hubTitle: 'Preparar un viaje después de los 50', hubDescription: 'Rutas, destinos, cruceros y consejos para viajar a tu ritmo, comparar seguros y reservar actividades.',
        toolsTitle: 'Herramientas para preparar y proteger tu viaje', senior: 'Seguros para mayores', allGuides: 'Todas las guías de seguros',
        entries: {
            age: { slug: 'seguro-de-viaje-por-edad', title: '¿Qué seguros de viaje aceptan tu edad?', description: 'Introduce edad, residencia y destino para abrir el comparador HelloSafe y consultar ofertas reales.' },
            cards: { slug: 'comparador-seguros-tarjetas', title: 'Comparar seguros de viaje de tarjetas bancarias', description: 'Compara límites y franquicias de tus documentos, revisa las condiciones de la tarjeta y detecta diferencias.' },
            entry: { slug: 'seguro-obligatorio-por-pais', title: 'Seguro de viaje obligatorio: comprueba tu destino', description: 'Consulta las formalidades conocidas y verifica la información oficial según pasaporte y tipo de viaje.' },
            budget: { slug: 'calculadora-presupuesto-viaje', title: 'Calculadora de presupuesto de viaje', description: 'Suma transporte, alojamiento, comidas, actividades, seguro y margen con tus propios importes.' },
            calendar: { slug: 'calendario-vacaciones-puentes-2027', title: 'Calendario de vacaciones, festivos y puentes 2027', description: 'Planifica Semana Santa y los festivos de 2027 en España y consulta el calendario oficial por comunidad.' },
            checklist: { slug: 'lista-preparativos-viaje', title: 'Lista personalizada de preparativos de viaje', description: 'Prepara documentos, reservas, medicación, asistencia y actividades según tu viaje.' },
            cancellation: { slug: 'calculadora-cancelacion-viaje', title: 'Calculadora del importe para seguro de cancelación', description: 'Calcula el importe no reembolsable de tus reservas antes de comparar seguros de cancelación.' },
            destinations: { slug: 'selector-destinos-mayores', title: 'Elegir destino de viaje después de los 50', description: 'Explora ideas de viaje en función de tus preferencias de duración, ritmo y tipo de estancia.' }
        }
    }
};
export const toolPath = (locale: GrowthLocale, key: ToolKey) => GROWTH[locale].tools + '/' + GROWTH[locale].entries[key].slug;
export const growthAlternates = (page: 'hub' | 'tools' | ToolKey) => Object.fromEntries(GROWTH_LOCALES.map(l => [l, page === 'hub' || page === 'tools' ? GROWTH[l][page] : toolPath(l, page)]));
