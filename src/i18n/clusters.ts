import type { Locale } from './routes';
import type { ClusterKey } from '../data/clusters';

type Text = { name: string; intro: string };
export const CLUSTER_TEXT: Record<Locale, Record<ClusterKey, Text>> = {
    en: {
        choosing: { name: 'Choosing a policy', intro: 'What a policy pays for, what it costs and how to tell two offers apart.' },
        cancellation: { name: 'Cancelling a trip', intro: 'Which reasons are covered, how much to insure and what to keep as proof.' },
        health: { name: 'Health and age', intro: 'Medical history, medication abroad, public healthcare cards and travel after 65 or 80.' },
        problems: { name: 'When something goes wrong', intro: 'What to do first, who pays and which documents your claim needs.' },
        entry: { name: 'Visas and entry rules', intro: 'Where insurance is compulsory and what the certificate must show.' },
        destinations: { name: 'Destinations', intro: 'How much medical cover to look for, and the local risks that change the answer.' },
        trips: { name: 'Types of trip', intro: 'Annual cover, cruises and long winter stays after 65: the clauses that matter for each.' }
    },
    fr: {
        choosing: { name: 'Choisir son contrat', intro: 'Ce que paie un contrat, ce qu’il coûte et comment départager deux offres.' },
        cancellation: { name: 'Annuler un voyage', intro: 'Les motifs couverts, le montant à assurer et les justificatifs à garder.' },
        health: { name: 'Santé et âge', intro: 'Antécédents médicaux, médicaments à l’étranger, CEAM et voyages après 65 ou 80 ans.' },
        problems: { name: 'En cas de problème', intro: 'Les premiers gestes, qui paie et les documents à fournir.' },
        entry: { name: 'Visas et formalités', intro: 'Où l’assurance est obligatoire et ce que l’attestation doit indiquer.' },
        destinations: { name: 'Destinations', intro: 'Le plafond médical à rechercher et les risques locaux qui changent la réponse.' },
        trips: { name: 'Types de voyage', intro: 'Contrat annuel, croisière et longs séjours après 65 ans : les clauses qui comptent dans chaque cas.' }
    },
    es: {
        choosing: { name: 'Elegir la póliza', intro: 'Qué paga una póliza, cuánto cuesta y cómo distinguir dos ofertas.' },
        cancellation: { name: 'Cancelar un viaje', intro: 'Qué motivos están cubiertos, cuánto asegurar y qué justificantes guardar.' },
        health: { name: 'Salud y edad', intro: 'Enfermedades previas, medicamentos en el extranjero, TSE y viajes después de los 65 o los 80.' },
        problems: { name: 'Cuando algo sale mal', intro: 'Qué hacer primero, quién paga y qué documentos necesitas para reclamar.' },
        entry: { name: 'Visados y requisitos', intro: 'Dónde es obligatorio el seguro y qué debe indicar el certificado.' },
        destinations: { name: 'Destinos', intro: 'Qué límite médico buscar y qué riesgos locales cambian la respuesta.' },
        trips: { name: 'Tipos de viaje', intro: 'Póliza anual, crucero y largas estancias a partir de los 65: las cláusulas que importan en cada caso.' }
    }
};

export const CLUSTER_UI: Record<Locale, { inTopic: string; start: string; tools: string; allGuides: string; guides: string }> = {
    en: { inTopic: 'More on this topic', start: 'Start here', tools: 'Tools for this topic', allGuides: 'All topics', guides: 'guides' },
    fr: { inTopic: 'Sur le même thème', start: 'Commencer ici', tools: 'Outils sur ce thème', allGuides: 'Tous les thèmes', guides: 'guides' },
    es: { inTopic: 'Más sobre este tema', start: 'Empieza aquí', tools: 'Herramientas de este tema', allGuides: 'Todos los temas', guides: 'guías' }
};
