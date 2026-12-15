import type { Locale } from '../i18n/routes';
import { SITE } from '../site';

/**
 * Quote follow-up emails: exactly two, never more.
 * 1. Straight after the visitor leaves an email: link back to the comparison + promo code.
 * 2. One reminder 24 hours later, unless a purchase was seen or the visitor unsubscribed.
 * The code is HelloSafe's partner promo code: 5% off HelloSafe's service fee (the insurer's premium is not discounted).
 */
export const LEAD_CODE = 'VOYELIS5';
export const LEAD_REMINDER_HOURS = 24;
export const LEAD_RETENTION_DAYS = 30;

interface LeadCopy {
    subject1: string;
    intro1: string;
    back1: string;
    codeLabel: string;
    codeHow: string;
    subject2: string;
    intro2: string;
    back2: string;
    last2: string;
    footer: string;
    unsubscribe: string;
}

const COPY: Record<Locale, LeadCopy> = {
    en: {
        subject1: 'Your Voyelis comparison and 5% code',
        intro1: 'Here is the travel insurance comparison you were looking at.',
        back1: 'Back to your comparison',
        codeLabel: 'Your promo code',
        codeHow: "Enter it at checkout on HelloSafe for 5% off HelloSafe's service fee. The insurer's premium is not discounted.",
        subject2: 'Still need travel insurance?',
        intro2: 'Your comparison is still here, and so is your code {code} for 5% off HelloSafe\'s service fee.',
        back2: 'Pick up where you left off',
        last2: "This is the only reminder we'll send. Prices can change, so check the price on the page before you pay.",
        footer: 'Voyelis does not sell insurance. Policies, payment and claims are handled by HelloSafe (ORIAS 21008038).',
        unsubscribe: 'Unsubscribe'
    },
    de: {
        subject1: 'Ihr Voyelis-Vergleich und 5 % Rabattcode',
        intro1: 'Hier ist der Reiseversicherungsvergleich, den Sie sich angesehen haben.',
        back1: 'Zurück zu Ihrem Vergleich',
        codeLabel: 'Ihr Rabattcode',
        codeHow: 'Geben Sie ihn beim Bezahlen auf HelloSafe ein: 5 % Rabatt auf die Servicegebühr von HelloSafe. Die Prämie des Versicherers wird nicht reduziert.',
        subject2: 'Brauchen Sie noch eine Reiseversicherung?',
        intro2: 'Ihr Vergleich ist noch da, und Ihr Code {code} für 5 % Rabatt auf die Servicegebühr von HelloSafe auch.',
        back2: 'Dort weitermachen, wo Sie aufgehört haben',
        last2: 'Das ist die einzige Erinnerung, die wir senden. Preise können sich ändern: Prüfen Sie den Preis auf der Seite, bevor Sie bezahlen.',
        footer: 'Voyelis verkauft keine Versicherungen. Police, Zahlung und Schadenfälle laufen über HelloSafe (ORIAS 21008038).',
        unsubscribe: 'Abmelden'
    },
    fr: {
        subject1: 'Votre comparaison Voyelis et votre code de 5 %',
        intro1: 'Voici la comparaison d’assurance voyage que vous regardiez.',
        back1: 'Revenir à votre comparaison',
        codeLabel: 'Votre code promo',
        codeHow: 'Saisissez-le au paiement sur HelloSafe : 5 % de réduction sur les frais de service de HelloSafe. La prime de l’assureur n’est pas réduite.',
        subject2: 'Toujours besoin d’une assurance voyage ?',
        intro2: 'Votre comparaison est toujours là, et votre code {code} pour 5 % de réduction sur les frais de service de HelloSafe aussi.',
        back2: 'Reprendre là où vous en étiez',
        last2: 'C’est le seul rappel que nous envoyons. Les prix peuvent changer : vérifiez le prix sur la page avant de payer.',
        footer: 'Voyelis ne vend pas d’assurance. Contrat, paiement et sinistres sont gérés par HelloSafe (ORIAS 21008038).',
        unsubscribe: 'Se désinscrire'
    },
    es: {
        subject1: 'Tu comparación de Voyelis y tu código del 5 %',
        intro1: 'Aquí tienes la comparación de seguros de viaje que estabas mirando.',
        back1: 'Volver a tu comparación',
        codeLabel: 'Tu código promocional',
        codeHow: 'Introdúcelo al pagar en HelloSafe: 5 % de descuento en la tarifa de servicio de HelloSafe. La prima de la aseguradora no se rebaja.',
        subject2: '¿Todavía necesitas un seguro de viaje?',
        intro2: 'Tu comparación sigue aquí, y también tu código {code} con un 5 % de descuento en la tarifa de servicio de HelloSafe.',
        back2: 'Seguir donde lo dejaste',
        last2: 'Es el único recordatorio que enviamos. Los precios pueden cambiar: comprueba el precio en la página antes de pagar.',
        footer: 'Voyelis no vende seguros. La póliza, el pago y los siniestros los gestiona HelloSafe (ORIAS 21008038).',
        unsubscribe: 'Darse de baja'
    },
    nl: {
        subject1: 'Je Voyelis-vergelijking en 5% kortingscode',
        intro1: 'Hier is de reisverzekeringsvergelijking die je bekeek.',
        back1: 'Terug naar je vergelijking',
        codeLabel: 'Je kortingscode',
        codeHow: 'Vul hem in bij het afrekenen op HelloSafe: 5% korting op de servicekosten van HelloSafe. De premie van de verzekeraar wordt niet verlaagd.',
        subject2: 'Heb je nog een reisverzekering nodig?',
        intro2: 'Je vergelijking staat nog klaar, en je code {code} voor 5% korting op de servicekosten van HelloSafe ook.',
        back2: 'Verder waar je gebleven was',
        last2: 'Dit is de enige herinnering die we sturen. Prijzen kunnen veranderen: controleer de prijs op de pagina voordat je betaalt.',
        footer: 'Voyelis verkoopt geen verzekeringen. Polis, betaling en schade lopen via HelloSafe (ORIAS 21008038).',
        unsubscribe: 'Afmelden'
    },
    pl: {
        subject1: 'Twoje porównanie Voyelis i kod rabatowy 5%',
        intro1: 'Oto porównanie ubezpieczeń turystycznych, które oglądałeś.',
        back1: 'Wróć do porównania',
        codeLabel: 'Twój kod rabatowy',
        codeHow: 'Wpisz go przy płatności w HelloSafe: 5% zniżki na opłatę serwisową HelloSafe. Składka ubezpieczyciela nie jest obniżana.',
        subject2: 'Nadal potrzebujesz ubezpieczenia turystycznego?',
        intro2: 'Twoje porównanie wciąż na Ciebie czeka, podobnie jak kod {code} na 5% zniżki na opłatę serwisową HelloSafe.',
        back2: 'Wróć tam, gdzie skończyłeś',
        last2: 'To jedyne przypomnienie, jakie wysyłamy. Ceny mogą się zmienić: sprawdź cenę na stronie przed zapłatą.',
        footer: 'Voyelis nie sprzedaje ubezpieczeń. Polisą, płatnością i szkodami zajmuje się HelloSafe (ORIAS 21008038).',
        unsubscribe: 'Wypisz się'
    },
    sv: {
        subject1: 'Din Voyelis-jämförelse och rabattkod på 5 %',
        intro1: 'Här är reseförsäkringsjämförelsen du tittade på.',
        back1: 'Tillbaka till din jämförelse',
        codeLabel: 'Din rabattkod',
        codeHow: 'Ange den i kassan hos HelloSafe: 5 % rabatt på HelloSafes serviceavgift. Försäkringsbolagets premie sänks inte.',
        subject2: 'Behöver du fortfarande en reseförsäkring?',
        intro2: 'Din jämförelse finns kvar, och din kod {code} för 5 % rabatt på HelloSafes serviceavgift också.',
        back2: 'Fortsätt där du slutade',
        last2: 'Det här är den enda påminnelsen vi skickar. Priser kan ändras: kontrollera priset på sidan innan du betalar.',
        footer: 'Voyelis säljer inte försäkringar. Försäkring, betalning och skador hanteras av HelloSafe (ORIAS 21008038).',
        unsubscribe: 'Avregistrera'
    },
    da: {
        subject1: 'Din Voyelis-sammenligning og rabatkode på 5 %',
        intro1: 'Her er den rejseforsikringssammenligning, du kiggede på.',
        back1: 'Tilbage til din sammenligning',
        codeLabel: 'Din rabatkode',
        codeHow: 'Indtast den ved betaling hos HelloSafe: 5 % rabat på HelloSafes servicegebyr. Forsikringsselskabets præmie nedsættes ikke.',
        subject2: 'Har du stadig brug for en rejseforsikring?',
        intro2: 'Din sammenligning er her stadig, og det samme er din kode {code} til 5 % rabat på HelloSafes servicegebyr.',
        back2: 'Fortsæt hvor du slap',
        last2: 'Dette er den eneste påmindelse, vi sender. Priser kan ændre sig: tjek prisen på siden, før du betaler.',
        footer: 'Voyelis sælger ikke forsikringer. Police, betaling og skader håndteres af HelloSafe (ORIAS 21008038).',
        unsubscribe: 'Afmeld'
    }
};

export const leadLocale = (v: unknown): Locale => (typeof v === 'string' && v in COPY ? (v as Locale) : 'en');

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const unsubscribeUrl = (email: string, token: string) => `${SITE.url}/api/lead-unsubscribe?e=${encodeURIComponent(email)}&t=${encodeURIComponent(token)}`;

function layout(body: string, c: LeadCopy, unsub: string): string {
    return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#1b2a3a;max-width:560px">${body}<p style="font-size:12px;color:#5b6b7a;margin-top:24px">${esc(c.footer)} <a href="${esc(unsub)}" style="color:#5b6b7a">${esc(c.unsubscribe)}</a></p></div>`;
}

const button = (href: string, label: string) =>
    `<p><a href="${esc(href)}" style="display:inline-block;background:#ef9f27;color:#1b2a3a;font-weight:bold;text-decoration:none;padding:12px 22px;border-radius:999px">${esc(label)}</a></p>`;

const codeBox = (c: LeadCopy) =>
    `<div style="background:#f4f1ea;border-radius:10px;padding:12px 16px;margin:16px 0"><div style="font-size:12px;color:#5b6b7a">${esc(c.codeLabel)}</div><div style="font-family:monospace;font-size:22px;font-weight:bold;letter-spacing:1px">${LEAD_CODE}</div><div style="font-size:13px;color:#5b6b7a">${esc(c.codeHow)}</div></div>`;

export function firstEmail(locale: Locale, back: string, unsub: string): { subject: string; html: string } {
    const c = COPY[locale];
    return { subject: c.subject1, html: layout(`<p>${esc(c.intro1)}</p>${button(back, c.back1)}${codeBox(c)}`, c, unsub) };
}

export function reminderEmail(locale: Locale, back: string, unsub: string): { subject: string; html: string } {
    const c = COPY[locale];
    return {
        subject: c.subject2,
        html: layout(`<p>${esc(c.intro2.replace('{code}', LEAD_CODE))}</p>${button(back, c.back2)}<p style="font-size:13px;color:#5b6b7a">${esc(c.last2)}</p>`, c, unsub)
    };
}
