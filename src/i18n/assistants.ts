import type { Locale } from './routes';

// Copy of the "Use Voyelis in your AI assistant" page (src/views/Assistants.astro), per language.
// Written natively for each market, not translated word for word. The connection steps follow the official help pages of
// each assistant (checked 5 December 2026); menu names change often, so every client carries a short "menus may differ" note.

export interface Client {
    id: string;
    name: string;
    intro: string;
    steps: string[];
    /** Extra paragraph under the steps. */
    note?: string;
    /** Optional command or JSON shown in a code block, with a caption. */
    code?: { caption: string; text: string };
    /** Second code block (stdio bridge). */
    code2?: { caption: string; text: string };
    /** One-click install link (deeplink), shown as a button. */
    install?: { label: string; href: string };
}

export interface AssistantsCopy {
    seoTitle: string;
    description: string;
    eyebrow: string;
    h1: string;
    accent: string;
    intro: string;
    can: { title: string; items: [string, string][] };
    connect: { title: string; intro: string; endpoint: string; facts: [string, string][]; listed: string };
    clients: { title: string; intro: string; list: Client[]; menus: string };
    tools: { title: string; intro: string; items: [string, string][] };
    prompts: { title: string; intro: string; items: string[] };
    purchase: { title: string; text: string };
    faq: { title: string; items: { q: string; a: string }[] };
    disclosure: { title: string; text: string; link: string };
    breadcrumb: string;
    footer: string;
}

const ENDPOINT = 'https://voyelis.com/mcp';
const JSON_REMOTE = `{
  "mcpServers": {
    "voyelis": {
      "url": "${ENDPOINT}"
    }
  }
}`;
/** One-click install deeplinks (Cursor: base64 config; VS Code: URL-encoded config through vscode.dev). */
export const CURSOR_INSTALL = `https://cursor.com/install-mcp?name=voyelis&config=eyJ1cmwiOiJodHRwczovL3ZveWVsaXMuY29tL21jcCJ9`;
export const VSCODE_INSTALL = `https://vscode.dev/redirect/mcp/install?name=voyelis&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fvoyelis.com%2Fmcp%22%7D`;
const JSON_VSCODE = `{
  "servers": {
    "voyelis": {
      "type": "http",
      "url": "${ENDPOINT}"
    }
  }
}`;
const JSON_BRIDGE = `{
  "mcpServers": {
    "voyelis": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "${ENDPOINT}"]
    }
  }
}`;

const en: AssistantsCopy = {
    seoTitle: 'Use Voyelis in your AI assistant: Claude, ChatGPT, Grok',
    description: 'Connect Claude, ChatGPT, Grok, Cursor or any MCP client to Voyelis: compare live travel insurance quotes, see the full cover and excesses, and get the purchase link. Free, no account.',
    eyebrow: 'AI assistants',
    h1: 'Use Voyelis in your',
    accent: 'AI assistant',
    intro: 'Add Voyelis to Claude, ChatGPT, Grok or Cursor and ask for travel insurance in plain language. Your assistant compares live offers, explains the cover and excesses, and hands you the link to buy. Free, no account, one address to paste.',
    can: {
        title: 'What your assistant can do with Voyelis',
        items: [
            ['Compare live quotes', 'Prices come in real time from several insurers through HelloSafe, for your residence, destination, dates and the ages of everyone travelling.'],
            ['See the full cover, excesses included', 'For any offer the assistant can list every guarantee with its limit and excess, what is included and excluded, and link the IPID and policy terms.'],
            ['Get the purchase link', 'Once you pick an offer, the assistant gives you the link to that policy on HelloSafe. You enter your details and pay there, never in the chat.'],
            ['Read the Voyelis guides', 'It can search and read our guides, for example Schengen visa insurance, cancellation cover or medical cover for the USA, and use them to answer.']
        ]
    },
    connect: {
        title: 'The server address',
        intro: 'Voyelis runs a public MCP server (Model Context Protocol). Paste this address wherever your assistant asks for a server URL:',
        endpoint: ENDPOINT,
        facts: [
            ['Transport', 'Streamable HTTP'],
            ['Sign-in', 'None: no account, no API key'],
            ['Cost', 'Free for you; Voyelis is paid by HelloSafe when a policy is bought through its links']
        ],
        listed: 'Also listed as'
    },
    clients: {
        title: 'Connect it, step by step',
        intro: 'Pick your assistant. It takes about a minute.',
        menus: 'Menu names change from time to time and some plans or workspaces restrict custom connectors. If your screen looks different, look for “custom connector” or “custom MCP server” in the assistant’s settings or help.',
        list: [
            {
                id: 'claude',
                name: 'Claude',
                intro: 'On claude.ai and in the Claude apps, as a custom connector.',
                steps: [
                    'Open Claude and go to Customize, then Connectors.',
                    'Click Add, hover over Custom and choose Web.',
                    `Enter a name such as “Voyelis” and the address ${ENDPOINT}, then click Continue.`,
                    'If Claude asks about authentication, choose “No sign in”: Voyelis needs no account.',
                    'Click Add, then make sure the connector is switched on in your chat.'
                ],
                note: 'On Team and Enterprise plans an owner has to add the connector for the organisation first. Free accounts can add one custom connector.',
                code: { caption: 'Claude Code (terminal):', text: `claude mcp add --transport http voyelis ${ENDPOINT}` }
            },
            {
                id: 'chatgpt',
                name: 'ChatGPT',
                intro: 'On chatgpt.com (web), as a custom MCP server.',
                steps: [
                    'Open ChatGPT on the web and go to Plugins (on some accounts still called Apps or Connectors, under Settings).',
                    'Click the plus button, then Add custom MCP server.',
                    `Enter the name “Voyelis”, optionally a short description, and the server URL ${ENDPOINT}.`,
                    'Set authentication to “No authentication”.',
                    'Tick the box confirming you trust the server, then click Create.',
                    'Install it if asked. In a chat, type @ and pick Voyelis to use it.'
                ],
                note: 'Adding a custom server is only available on the web and depends on your plan; in Business, Enterprise and Edu workspaces an admin must allow it.'
            },
            {
                id: 'grok',
                name: 'Grok and Grok Bot',
                intro: 'Grok on grok.com has a connectors page; Grok Bot is configured by chat.',
                steps: [
                    `Grok: open grok.com/connectors, click New Connector, choose Custom and enter ${ENDPOINT}. No sign-in is needed.`,
                    `Grok Bot: write in any chat “Add this MCP server: ${ENDPOINT}” and confirm the card the Bot shows. The server is then available to all your Bots.`,
                    'Ask for a quote to check it works, for example with one of the example prompts below.'
                ],
                note: 'On Grok Business and Enterprise plans a team admin may have to add or allow the connector first.'
            },
            {
                id: 'cursor',
                name: 'Cursor',
                intro: 'In the editor or the agent, with an mcp.json file.',
                steps: [
                    'Open (or create) ~/.cursor/mcp.json for every project, or .cursor/mcp.json inside one project.',
                    'Add the Voyelis server as shown below and save.',
                    'Open the MCP settings in Cursor and make sure Voyelis is enabled; its six tools should be listed.'
                ],
                code: { caption: 'mcp.json:', text: JSON_REMOTE },
                install: { label: 'Add to Cursor (one click)', href: CURSOR_INSTALL }
            },
            {
                id: 'vscode',
                name: 'VS Code (GitHub Copilot)',
                intro: 'In Visual Studio Code with GitHub Copilot agent mode.',
                steps: [
                    `Click the button below: VS Code opens and asks you to install the Voyelis server. Confirm.`,
                    `Or run “MCP: Add Server” from the Command Palette, choose HTTP and enter the address ${ENDPOINT}.`,
                    `Open Copilot Chat in agent mode and make sure the Voyelis tools are enabled.`
                ],
                install: { label: 'Install in VS Code (one click)', href: VSCODE_INSTALL },
                code: { caption: 'Or add to .vscode/mcp.json:', text: JSON_VSCODE }
            },
            {
                id: 'other',
                name: 'Other MCP clients',
                intro: 'Any client that supports remote MCP servers over Streamable HTTP.',
                steps: [
                    `Look for “add MCP server”, “custom connector” or the client’s JSON configuration file.`,
                    `Use the URL ${ENDPOINT} and no authentication.`
                ],
                note: 'Most clients accept this JSON (a few call the field serverUrl or add "type": "http").',
                code: { caption: 'Remote server:', text: JSON_REMOTE },
                code2: { caption: 'If your client can only start local programs (stdio), use the mcp-remote bridge (needs Node.js):', text: JSON_BRIDGE }
            }
        ]
    },
    tools: {
        title: 'The six tools',
        intro: 'You do not call them yourself: the assistant picks the right one from your request.',
        items: [
            ['search_travel_insurance', 'Compares live quotes for a trip: residence, destinations, dates, travellers’ ages, trip type and optional cancellation cover.'],
            ['compare_travel_insurance_offers', 'Puts 2 to 5 offers side by side: price, medical limit, repatriation, cancellation, baggage, liability, excesses, with a buy link for each.'],
            ['get_offer_details', 'Full cover of one offer: every guarantee with its limit and excess, inclusions, exclusions and the IPID and policy terms.'],
            ['get_purchase_link', 'The HelloSafe link to buy the offer you chose.'],
            ['search_travel_insurance_guides', 'Searches the Voyelis guides and insurance pages.'],
            ['get_travel_insurance_guide', 'Reads one guide in full.']
        ]
    },
    prompts: {
        title: 'Try these prompts',
        intro: 'Copy one into your assistant once Voyelis is connected.',
        items: [
            'Compare travel insurance for two adults (35 and 33) living in the UK, going to Japan from 1 to 15 February.',
            'I live in Germany and I am going to the USA for three weeks in May with two children aged 6 and 9. Which policies cover medical expenses and what are the excesses?',
            'Find insurance with cancellation cover for a 2,400 EUR trip from France to Thailand in March, then give me the purchase link for the cheapest offer with at least 1 million EUR of medical cover.',
            'What is “cancel for any reason” insurance, and when is it worth paying for?'
        ]
    },
    purchase: {
        title: 'How buying works',
        text: 'The assistant shows the offers it received. When you choose one, it gives you a link to the subscription page of that policy on HelloSafe. You check the details, enter your personal data and pay there. The tools never ask for your name, contact details, health data or card number, and the price is the same as on HelloSafe.'
    },
    faq: {
        title: 'Frequently asked questions',
        items: [
            { q: 'What is MCP?', a: 'The Model Context Protocol is an open standard that lets AI assistants use outside tools and data. Once Voyelis is connected, your assistant can query live insurance offers instead of guessing from memory.' },
            { q: 'Do I need an account or an API key?', a: `No. The server at ${ENDPOINT} is public and needs no sign-in. You only need an assistant that supports custom MCP servers.` },
            { q: 'Does the assistant buy the policy for me?', a: 'No. It gives you a link to the HelloSafe subscription page. You review the offer, enter your details and pay yourself on HelloSafe.' },
            { q: 'What data does Voyelis receive?', a: 'Only the trip details needed for a quote: countries, dates, travellers’ ages, trip type and, for cancellation cover, the trip cost. They are sent to HelloSafe to calculate prices and kept for up to 6 hours so the same search can show offer details and a purchase link. Voyelis does not store the conversation. See the privacy policy for details.' },
            { q: 'Does the assistant show the excesses too?', a: 'Yes. Offer details list every guarantee with its limit and excess. Some descriptions come from the insurer through HelloSafe and can be in the insurer’s language, for example French, even when you ask in English; the assistant can translate them for you. Always check the IPID and the policy terms before buying.' },
            { q: 'Are these all the policies on the market?', a: 'No. You see the offers HelloSafe makes available for your trip, not the whole market. Voyelis does not choose the order and does not give personal advice.' },
            { q: 'The connection fails. What should I check?', a: `Make sure the address is exactly ${ENDPOINT}, including /mcp, that your plan or workspace allows custom connectors, and that you chose “no authentication” if asked. Still stuck? Write to info@voyelis.com.` }
        ]
    },
    disclosure: {
        title: 'Who is behind Voyelis',
        text: '{site} is a travel insurance marketing and comparison platform run by {operator}; it does not sell insurance or give personal advice. Offers, purchase, payment, personal data and after-sales service are handled by {partnerLegal} ({partner}), insurance broker registered with ORIAS under no. {orias}. {site} is paid a commission by {partner} on policies bought through its links; the traveller pays the same price.',
        link: 'More about Voyelis'
    },
    breadcrumb: 'AI assistants',
    footer: 'Voyelis in your AI assistant'
};

const de: AssistantsCopy = {
    seoTitle: 'Voyelis im KI-Assistenten nutzen: Claude, ChatGPT, Grok',
    description: 'Verbinden Sie Claude, ChatGPT, Grok, Cursor oder einen anderen MCP-Client mit Voyelis: Reiseversicherungen live vergleichen, Leistungen und Selbstbehalte prüfen, Abschlusslink erhalten. Kostenlos, ohne Konto.',
    eyebrow: 'KI-Assistenten',
    h1: 'Voyelis in Ihrem',
    accent: 'KI-Assistenten nutzen',
    intro: 'Fügen Sie Voyelis zu Claude, ChatGPT, Grok oder Cursor hinzu und fragen Sie einfach nach einer Reiseversicherung. Ihr Assistent vergleicht Angebote in Echtzeit, erklärt Leistungen und Selbstbehalte und gibt Ihnen den Link zum Abschluss. Kostenlos, ohne Konto, mit nur einer Adresse zum Einfügen.',
    can: {
        title: 'Was Ihr Assistent mit Voyelis kann',
        items: [
            ['Angebote live vergleichen', 'Die Preise kommen in Echtzeit von mehreren Versicherern über HelloSafe, passend zu Wohnsitzland, Reiseziel, Reisedaten und dem Alter aller Mitreisenden.'],
            ['Alle Leistungen samt Selbstbehalt sehen', 'Zu jedem Angebot kann der Assistent jede Leistung mit Höchstsumme und Selbstbehalt auflisten, dazu Ein- und Ausschlüsse sowie die Links zum IPID und zu den Bedingungen.'],
            ['Abschlusslink erhalten', 'Haben Sie ein Angebot gewählt, gibt der Assistent Ihnen den Link zu diesem Tarif bei HelloSafe. Ihre Daten geben Sie dort ein und bezahlen dort, nie im Chat.'],
            ['Voyelis-Ratgeber lesen', 'Er kann unsere Ratgeber durchsuchen und lesen, etwa zur Schengen-Visum-Versicherung, zur Reiserücktrittsversicherung oder zum Krankenschutz für die USA, und damit antworten.']
        ]
    },
    connect: {
        title: 'Die Serveradresse',
        intro: 'Voyelis betreibt einen öffentlichen MCP-Server (Model Context Protocol). Fügen Sie diese Adresse überall ein, wo Ihr Assistent nach einer Server-URL fragt:',
        endpoint: ENDPOINT,
        facts: [
            ['Übertragung', 'Streamable HTTP'],
            ['Anmeldung', 'Keine: kein Konto, kein API-Schlüssel'],
            ['Kosten', 'Für Sie kostenlos; Voyelis erhält von HelloSafe eine Provision, wenn über seine Links eine Police abgeschlossen wird']
        ],
        listed: 'Auch gelistet als'
    },
    clients: {
        title: 'So verbinden Sie Voyelis, Schritt für Schritt',
        intro: 'Wählen Sie Ihren Assistenten. Das dauert etwa eine Minute.',
        menus: 'Die Menünamen ändern sich gelegentlich, und manche Tarife oder Workspaces schränken eigene Connectors ein. Sieht Ihr Bildschirm anders aus, suchen Sie in den Einstellungen oder der Hilfe des Assistenten nach „Custom Connector“ oder „eigener MCP-Server“.',
        list: [
            {
                id: 'claude',
                name: 'Claude',
                intro: 'Auf claude.ai und in den Claude-Apps als eigener Connector.',
                steps: [
                    'Öffnen Sie Claude und gehen Sie auf Customize, dann Connectors.',
                    'Klicken Sie auf Add, fahren Sie mit der Maus über Custom und wählen Sie Web.',
                    `Geben Sie einen Namen wie „Voyelis“ und die Adresse ${ENDPOINT} ein und klicken Sie auf Continue.`,
                    'Fragt Claude nach der Authentifizierung, wählen Sie „No sign in“: Voyelis braucht kein Konto.',
                    'Klicken Sie auf Add und prüfen Sie, dass der Connector in Ihrem Chat aktiviert ist.'
                ],
                note: 'In Team- und Enterprise-Tarifen muss zuerst ein Owner den Connector für die Organisation hinzufügen. Kostenlose Konten können einen eigenen Connector anlegen.',
                code: { caption: 'Claude Code (Terminal):', text: `claude mcp add --transport http voyelis ${ENDPOINT}` }
            },
            {
                id: 'chatgpt',
                name: 'ChatGPT',
                intro: 'Auf chatgpt.com (Web) als eigener MCP-Server.',
                steps: [
                    'Öffnen Sie ChatGPT im Web und gehen Sie zu Plugins (bei manchen Konten unter Einstellungen noch „Apps“ oder „Connectors“ genannt).',
                    'Klicken Sie auf das Plus und dann auf „Add custom MCP server“.',
                    `Tragen Sie den Namen „Voyelis“, optional eine kurze Beschreibung und die Server-URL ${ENDPOINT} ein.`,
                    'Stellen Sie die Authentifizierung auf „No authentication“.',
                    'Bestätigen Sie per Häkchen, dass Sie dem Server vertrauen, und klicken Sie auf Create.',
                    'Installieren Sie das Plugin, falls verlangt. Im Chat tippen Sie @ und wählen Voyelis aus.'
                ],
                note: 'Eigene Server lassen sich nur im Web hinzufügen und hängen von Ihrem Tarif ab; in Business-, Enterprise- und Edu-Workspaces muss ein Admin dies freigeben.'
            },
            {
                id: 'grok',
                name: 'Grok und Grok Bot',
                intro: 'Grok auf grok.com hat eine Connector-Seite; Grok Bot richten Sie im Chat ein.',
                steps: [
                    `Grok: Öffnen Sie grok.com/connectors, klicken Sie auf New Connector, wählen Sie Custom und tragen Sie ${ENDPOINT} ein. Eine Anmeldung ist nicht nötig.`,
                    `Grok Bot: Schreiben Sie in einem beliebigen Chat „Add this MCP server: ${ENDPOINT}“ und bestätigen Sie die Karte, die der Bot anzeigt. Danach steht der Server allen Ihren Bots zur Verfügung.`,
                    'Bitten Sie um ein Angebot, um die Verbindung zu testen, zum Beispiel mit einer der Beispielfragen unten.'
                ],
                note: 'In Grok-Business- und Enterprise-Tarifen muss eventuell zuerst ein Team-Admin den Connector hinzufügen oder freigeben.'
            },
            {
                id: 'cursor',
                name: 'Cursor',
                intro: 'Im Editor oder im Agenten, über eine mcp.json-Datei.',
                steps: [
                    'Öffnen oder erstellen Sie ~/.cursor/mcp.json für alle Projekte oder .cursor/mcp.json in einem einzelnen Projekt.',
                    'Tragen Sie den Voyelis-Server wie unten gezeigt ein und speichern Sie.',
                    'Öffnen Sie die MCP-Einstellungen in Cursor und prüfen Sie, dass Voyelis aktiviert ist; die sechs Tools sollten aufgelistet sein.'
                ],
                code: { caption: 'mcp.json:', text: JSON_REMOTE },
                install: { label: 'Zu Cursor hinzufügen (ein Klick)', href: CURSOR_INSTALL }
            },
            {
                id: 'vscode',
                name: 'VS Code (GitHub Copilot)',
                intro: 'In Visual Studio Code mit dem Agent-Modus von GitHub Copilot.',
                steps: [
                    `Klicken Sie auf die Schaltfläche unten: VS Code öffnet sich und fragt, ob der Voyelis-Server installiert werden soll. Bestätigen Sie.`,
                    `Oder führen Sie in der Befehlspalette „MCP: Add Server“ aus, wählen Sie HTTP und geben Sie ${ENDPOINT} ein.`,
                    `Öffnen Sie Copilot Chat im Agent-Modus und prüfen Sie, dass die Voyelis-Tools aktiviert sind.`
                ],
                install: { label: 'In VS Code installieren (ein Klick)', href: VSCODE_INSTALL },
                code: { caption: 'Oder in .vscode/mcp.json eintragen:', text: JSON_VSCODE }
            },
            {
                id: 'other',
                name: 'Andere MCP-Clients',
                intro: 'Jeder Client, der Remote-MCP-Server über Streamable HTTP unterstützt.',
                steps: [
                    'Suchen Sie nach „MCP-Server hinzufügen“, „Custom Connector“ oder der JSON-Konfigurationsdatei des Clients.',
                    `Verwenden Sie die URL ${ENDPOINT} ohne Authentifizierung.`
                ],
                note: 'Die meisten Clients akzeptieren dieses JSON (einige nennen das Feld serverUrl oder verlangen "type": "http").',
                code: { caption: 'Remote-Server:', text: JSON_REMOTE },
                code2: { caption: 'Kann Ihr Client nur lokale Programme (stdio) starten, nutzen Sie die Brücke mcp-remote (setzt Node.js voraus):', text: JSON_BRIDGE }
            }
        ]
    },
    tools: {
        title: 'Die sechs Tools',
        intro: 'Sie rufen sie nicht selbst auf: Der Assistent wählt anhand Ihrer Anfrage das passende.',
        items: [
            ['search_travel_insurance', 'Vergleicht Angebote live für eine Reise: Wohnsitzland, Reiseziele, Reisedaten, Alter der Reisenden, Reiseart und optional Reiserücktritt.'],
            ['compare_travel_insurance_offers', 'Stellt 2 bis 5 Angebote nebeneinander: Preis, Arztkosten-Limit, Rücktransport, Storno, Gepäck, Haftpflicht, Selbstbehalte – mit Kauflink für jedes.'],
            ['get_offer_details', 'Alle Leistungen eines Angebots mit Höchstsumme und Selbstbehalt, Ein- und Ausschlüsse sowie IPID und Bedingungen.'],
            ['get_purchase_link', 'Der HelloSafe-Link zum Abschluss des gewählten Angebots.'],
            ['search_travel_insurance_guides', 'Durchsucht die Voyelis-Ratgeber und Versicherungsseiten.'],
            ['get_travel_insurance_guide', 'Liest einen Ratgeber vollständig.']
        ]
    },
    prompts: {
        title: 'Probieren Sie diese Fragen aus',
        intro: 'Kopieren Sie eine davon in Ihren Assistenten, sobald Voyelis verbunden ist.',
        items: [
            'Vergleiche Reiseversicherungen für zwei Erwachsene (35 und 33), die in Deutschland wohnen und vom 1. bis 15. Februar nach Japan reisen.',
            'Ich wohne in Österreich und reise im Mai drei Wochen mit zwei Kindern (6 und 9) in die USA. Welche Tarife übernehmen Behandlungskosten und wie hoch sind die Selbstbehalte?',
            'Finde eine Versicherung mit Reiserücktritt für eine Reise nach Thailand im März (Reisepreis 2.400 EUR, Wohnsitz Deutschland) und gib mir den Abschlusslink für das günstigste Angebot mit mindestens 1 Mio. EUR Krankenschutz.',
            'Was ist eine Reiserücktrittsversicherung „aus jedem Grund“ und wann lohnt sie sich?'
        ]
    },
    purchase: {
        title: 'So funktioniert der Abschluss',
        text: 'Der Assistent zeigt Ihnen die erhaltenen Angebote. Wählen Sie eines aus, gibt er Ihnen den Link zur Abschlussseite dieses Tarifs bei HelloSafe. Dort prüfen Sie die Details, geben Ihre persönlichen Daten ein und bezahlen. Die Tools fragen nie nach Namen, Kontaktdaten, Gesundheitsdaten oder Kartennummer, und der Preis ist derselbe wie bei HelloSafe.'
    },
    faq: {
        title: 'Häufige Fragen',
        items: [
            { q: 'Was ist MCP?', a: 'Das Model Context Protocol ist ein offener Standard, mit dem KI-Assistenten externe Werkzeuge und Daten nutzen können. Ist Voyelis verbunden, kann Ihr Assistent aktuelle Versicherungsangebote abfragen, statt aus dem Gedächtnis zu raten.' },
            { q: 'Brauche ich ein Konto oder einen API-Schlüssel?', a: `Nein. Der Server unter ${ENDPOINT} ist öffentlich und verlangt keine Anmeldung. Sie brauchen nur einen Assistenten, der eigene MCP-Server unterstützt.` },
            { q: 'Schließt der Assistent die Versicherung für mich ab?', a: 'Nein. Er gibt Ihnen einen Link zur Abschlussseite bei HelloSafe. Das Angebot prüfen, Ihre Daten eingeben und bezahlen Sie selbst bei HelloSafe.' },
            { q: 'Welche Daten erhält Voyelis?', a: 'Nur die Reisedaten, die für ein Angebot nötig sind: Länder, Reisedaten, Alter der Reisenden, Reiseart und bei Reiserücktritt der Reisepreis. Sie gehen an HelloSafe zur Preisberechnung und werden bis zu 6 Stunden gespeichert, damit dieselbe Suche Angebotsdetails und einen Abschlusslink liefern kann. Den Chatverlauf speichert Voyelis nicht. Details stehen in der Datenschutzerklärung.' },
            { q: 'Zeigt der Assistent auch die Selbstbehalte?', a: 'Ja. Die Angebotsdetails nennen jede Leistung mit Höchstsumme und Selbstbehalt. Manche Beschreibungen stammen vom Versicherer über HelloSafe und können in dessen Sprache stehen, etwa auf Französisch, auch wenn Sie auf Deutsch fragen; der Assistent kann sie für Sie übersetzen. Prüfen Sie vor dem Abschluss immer IPID und Versicherungsbedingungen.' },
            { q: 'Sind das alle Tarife am Markt?', a: 'Nein. Sie sehen die Angebote, die HelloSafe für Ihre Reise bereitstellt, nicht den gesamten Markt. Voyelis bestimmt die Reihenfolge nicht und gibt keine persönliche Beratung.' },
            { q: 'Die Verbindung klappt nicht. Was kann ich prüfen?', a: `Prüfen Sie, dass die Adresse genau ${ENDPOINT} lautet, also mit /mcp, dass Ihr Tarif oder Workspace eigene Connectors erlaubt und dass Sie bei Nachfrage „keine Authentifizierung“ gewählt haben. Geht es weiterhin nicht, schreiben Sie an info@voyelis.com.` }
        ]
    },
    disclosure: {
        title: 'Wer hinter Voyelis steht',
        text: '{site} ist eine Marketing- und Vergleichsplattform für Reiseversicherungen, betrieben von {operator}; sie verkauft keine Versicherungen und gibt keine persönliche Beratung. Angebote, Abschluss, Zahlung, personenbezogene Daten und Kundenservice liegen bei {partnerLegal} ({partner}), Versicherungsmakler, bei ORIAS registriert unter Nr. {orias}. {site} erhält von {partner} eine Provision für über seine Links abgeschlossene Policen; für Reisende bleibt der Preis gleich.',
        link: 'Mehr über Voyelis'
    },
    breadcrumb: 'KI-Assistenten',
    footer: 'Voyelis im KI-Assistenten'
};

const fr: AssistantsCopy = {
    seoTitle: 'Voyelis dans votre assistant IA : Claude, ChatGPT, Grok',
    description: 'Connectez Claude, ChatGPT, Grok, Cursor ou tout client MCP à Voyelis : comparez des assurances voyage en temps réel, consultez garanties et franchises, obtenez le lien de souscription. Gratuit, sans compte.',
    eyebrow: 'Assistants IA',
    h1: 'Utilisez Voyelis dans votre',
    accent: 'assistant IA',
    intro: 'Ajoutez Voyelis à Claude, ChatGPT, Grok ou Cursor et demandez une assurance voyage en langage naturel. Votre assistant compare les offres en temps réel, explique les garanties et les franchises, puis vous donne le lien pour souscrire. Gratuit, sans compte, une seule adresse à coller.',
    can: {
        title: 'Ce que votre assistant peut faire avec Voyelis',
        items: [
            ['Comparer des offres en direct', 'Les prix arrivent en temps réel de plusieurs assureurs via HelloSafe, selon votre pays de résidence, votre destination, vos dates et l’âge de chaque voyageur.'],
            ['Voir toutes les garanties, franchises comprises', 'Pour chaque offre, l’assistant peut lister chaque garantie avec son plafond et sa franchise, ce qui est inclus ou exclu, et renvoyer vers l’IPID et les conditions générales.'],
            ['Obtenir le lien de souscription', 'Une fois l’offre choisie, l’assistant vous donne le lien vers ce contrat sur HelloSafe. Vous saisissez vos informations et payez là-bas, jamais dans la conversation.'],
            ['Lire les guides Voyelis', 'Il peut chercher et lire nos guides, par exemple sur l’assurance visa Schengen, l’annulation ou les frais médicaux aux États-Unis, et s’en servir pour répondre.']
        ]
    },
    connect: {
        title: 'L’adresse du serveur',
        intro: 'Voyelis exploite un serveur MCP public (Model Context Protocol). Collez cette adresse partout où votre assistant demande l’URL d’un serveur :',
        endpoint: ENDPOINT,
        facts: [
            ['Transport', 'Streamable HTTP'],
            ['Connexion', 'Aucune : ni compte, ni clé API'],
            ['Coût', 'Gratuit pour vous ; Voyelis est rémunéré par HelloSafe lorsqu’un contrat est souscrit via ses liens']
        ],
        listed: 'Référencé aussi sous le nom'
    },
    clients: {
        title: 'Le connecter, pas à pas',
        intro: 'Choisissez votre assistant. Comptez environ une minute.',
        menus: 'Les noms de menus changent de temps en temps et certains forfaits ou espaces de travail limitent les connecteurs personnalisés. Si votre écran est différent, cherchez « connecteur personnalisé » ou « serveur MCP personnalisé » dans les réglages ou l’aide de l’assistant.',
        list: [
            {
                id: 'claude',
                name: 'Claude',
                intro: 'Sur claude.ai et dans les applications Claude, comme connecteur personnalisé.',
                steps: [
                    'Ouvrez Claude et allez dans Customize, puis Connectors.',
                    'Cliquez sur Add, survolez Custom et choisissez Web.',
                    `Saisissez un nom comme « Voyelis » et l’adresse ${ENDPOINT}, puis cliquez sur Continue.`,
                    'Si Claude demande le mode d’authentification, choisissez « No sign in » : Voyelis ne demande aucun compte.',
                    'Cliquez sur Add, puis vérifiez que le connecteur est activé dans votre conversation.'
                ],
                note: 'Avec les forfaits Team et Enterprise, un propriétaire doit d’abord ajouter le connecteur pour l’organisation. Les comptes gratuits peuvent ajouter un connecteur personnalisé.',
                code: { caption: 'Claude Code (terminal) :', text: `claude mcp add --transport http voyelis ${ENDPOINT}` }
            },
            {
                id: 'chatgpt',
                name: 'ChatGPT',
                intro: 'Sur chatgpt.com (web), comme serveur MCP personnalisé.',
                steps: [
                    'Ouvrez ChatGPT sur le web et allez dans Plugins (selon les comptes, encore appelé Apps ou Connectors dans les réglages).',
                    'Cliquez sur le bouton plus, puis sur « Add custom MCP server ».',
                    `Saisissez le nom « Voyelis », si vous le souhaitez une courte description, et l’URL du serveur ${ENDPOINT}.`,
                    'Réglez l’authentification sur « No authentication ».',
                    'Cochez la case confirmant que vous faites confiance au serveur, puis cliquez sur Create.',
                    'Installez-le si on vous le demande. Dans une conversation, tapez @ et choisissez Voyelis.'
                ],
                note: 'L’ajout d’un serveur personnalisé n’est possible que sur le web et dépend de votre forfait ; dans les espaces Business, Enterprise et Edu, un administrateur doit l’autoriser.'
            },
            {
                id: 'grok',
                name: 'Grok et Grok Bot',
                intro: 'Grok sur grok.com a une page de connecteurs ; Grok Bot se configure dans la conversation.',
                steps: [
                    `Grok : ouvrez grok.com/connectors, cliquez sur New Connector, choisissez Custom et saisissez ${ENDPOINT}. Aucune connexion n’est nécessaire.`,
                    `Grok Bot : écrivez dans n’importe quelle conversation « Add this MCP server: ${ENDPOINT} » et confirmez la carte affichée par le Bot. Le serveur est ensuite disponible pour tous vos Bots.`,
                    'Demandez un devis pour vérifier que tout fonctionne, par exemple avec l’un des exemples ci-dessous.'
                ],
                note: 'Avec les forfaits Grok Business et Enterprise, un administrateur d’équipe peut devoir ajouter ou autoriser le connecteur au préalable.'
            },
            {
                id: 'cursor',
                name: 'Cursor',
                intro: 'Dans l’éditeur ou l’agent, avec un fichier mcp.json.',
                steps: [
                    'Ouvrez (ou créez) ~/.cursor/mcp.json pour tous vos projets, ou .cursor/mcp.json dans un seul projet.',
                    'Ajoutez le serveur Voyelis comme ci-dessous et enregistrez.',
                    'Ouvrez les réglages MCP de Cursor et vérifiez que Voyelis est activé ; ses six outils doivent apparaître.'
                ],
                code: { caption: 'mcp.json :', text: JSON_REMOTE },
                install: { label: 'Ajouter à Cursor (un clic)', href: CURSOR_INSTALL }
            },
            {
                id: 'vscode',
                name: 'VS Code (GitHub Copilot)',
                intro: 'Dans Visual Studio Code avec le mode agent de GitHub Copilot.',
                steps: [
                    `Cliquez sur le bouton ci-dessous : VS Code s’ouvre et propose d’installer le serveur Voyelis. Confirmez.`,
                    `Ou lancez « MCP: Add Server » depuis la palette de commandes, choisissez HTTP et saisissez ${ENDPOINT}.`,
                    `Ouvrez Copilot Chat en mode agent et vérifiez que les outils Voyelis sont activés.`
                ],
                install: { label: 'Installer dans VS Code (un clic)', href: VSCODE_INSTALL },
                code: { caption: 'Ou ajoutez dans .vscode/mcp.json :', text: JSON_VSCODE }
            },
            {
                id: 'other',
                name: 'Autres clients MCP',
                intro: 'Tout client compatible avec les serveurs MCP distants en Streamable HTTP.',
                steps: [
                    'Cherchez « ajouter un serveur MCP », « connecteur personnalisé » ou le fichier de configuration JSON du client.',
                    `Utilisez l’URL ${ENDPOINT}, sans authentification.`
                ],
                note: 'La plupart des clients acceptent ce JSON (certains appellent le champ serverUrl ou exigent "type": "http").',
                code: { caption: 'Serveur distant :', text: JSON_REMOTE },
                code2: { caption: 'Si votre client ne peut lancer que des programmes locaux (stdio), passez par le pont mcp-remote (nécessite Node.js) :', text: JSON_BRIDGE }
            }
        ]
    },
    tools: {
        title: 'Les six outils',
        intro: 'Vous ne les appelez pas vous-même : l’assistant choisit le bon selon votre demande.',
        items: [
            ['search_travel_insurance', 'Compare les offres en direct pour un voyage : résidence, destinations, dates, âge des voyageurs, type de voyage et, en option, annulation.'],
            ['compare_travel_insurance_offers', 'Compare 2 à 5 offres côte à côte : prix, plafond frais médicaux, rapatriement, annulation, bagages, responsabilité civile, franchises, avec un lien d’achat pour chacune.'],
            ['get_offer_details', 'Toutes les garanties d’une offre avec plafond et franchise, inclusions, exclusions, IPID et conditions.'],
            ['get_purchase_link', 'Le lien HelloSafe pour souscrire l’offre choisie.'],
            ['search_travel_insurance_guides', 'Cherche dans les guides et pages assurance de Voyelis.'],
            ['get_travel_insurance_guide', 'Lit un guide en entier.']
        ]
    },
    prompts: {
        title: 'Quelques demandes à essayer',
        intro: 'Copiez-en une dans votre assistant une fois Voyelis connecté.',
        items: [
            'Compare les assurances voyage pour deux adultes (35 et 33 ans) résidant en France, qui partent au Japon du 1er au 15 février.',
            'J’habite en Belgique et je pars trois semaines aux États-Unis en mai avec deux enfants de 6 et 9 ans. Quels contrats couvrent les frais médicaux, et quelles sont les franchises ?',
            'Trouve une assurance avec annulation pour un voyage en Thaïlande en mars (2 400 EUR, résidence en France), puis donne-moi le lien de souscription de l’offre la moins chère avec au moins 1 million d’euros de frais médicaux.',
            'Qu’est-ce qu’une assurance annulation « toutes causes » et dans quel cas vaut-elle le coup ?'
        ]
    },
    purchase: {
        title: 'Comment se passe la souscription',
        text: 'L’assistant vous présente les offres reçues. Lorsque vous en choisissez une, il vous donne le lien vers la page de souscription de ce contrat sur HelloSafe. Vous y vérifiez les détails, saisissez vos données personnelles et payez. Les outils ne demandent jamais votre nom, vos coordonnées, vos données de santé ni votre carte bancaire, et le prix est le même que sur HelloSafe.'
    },
    faq: {
        title: 'Questions fréquentes',
        items: [
            { q: 'Qu’est-ce que MCP ?', a: 'Le Model Context Protocol est un standard ouvert qui permet aux assistants IA d’utiliser des outils et des données externes. Une fois Voyelis connecté, votre assistant interroge les offres d’assurance en direct au lieu de deviner de mémoire.' },
            { q: 'Faut-il un compte ou une clé API ?', a: `Non. Le serveur ${ENDPOINT} est public et ne demande aucune connexion. Il suffit d’un assistant qui accepte les serveurs MCP personnalisés.` },
            { q: 'L’assistant souscrit-il le contrat à ma place ?', a: 'Non. Il vous donne un lien vers la page de souscription de HelloSafe. Vous vérifiez l’offre, saisissez vos données et payez vous-même sur HelloSafe.' },
            { q: 'Quelles données reçoit Voyelis ?', a: 'Uniquement les informations du voyage nécessaires à un devis : pays, dates, âge des voyageurs, type de voyage et, pour l’annulation, le coût du voyage. Elles sont transmises à HelloSafe pour calculer les prix et conservées 6 heures au plus, afin que la même recherche puisse afficher le détail d’une offre et un lien de souscription. Voyelis ne conserve pas la conversation. Voir la politique de confidentialité.' },
            { q: 'L’assistant montre-t-il aussi les franchises ?', a: 'Oui. Le détail d’une offre indique chaque garantie avec son plafond et sa franchise. Certaines descriptions viennent de l’assureur via HelloSafe et sont rédigées dans sa langue, souvent en français, même si vous posez votre question dans une autre langue ; l’assistant peut vous les traduire. Vérifiez toujours l’IPID et les conditions avant de souscrire.' },
            { q: 'Ces offres couvrent-elles tout le marché ?', a: 'Non. Vous voyez les offres que HelloSafe propose pour votre voyage, pas l’ensemble du marché. Voyelis ne choisit pas l’ordre et ne donne aucun conseil personnalisé.' },
            { q: 'La connexion échoue. Que vérifier ?', a: `Vérifiez que l’adresse est exactement ${ENDPOINT}, avec /mcp, que votre forfait ou votre espace de travail autorise les connecteurs personnalisés et que vous avez choisi « sans authentification » si on vous le demande. Toujours bloqué ? Écrivez à info@voyelis.com.` }
        ]
    },
    disclosure: {
        title: 'Qui est derrière Voyelis',
        text: '{site} est une plateforme de marketing et de comparaison d’assurances voyage exploitée par {operator} ; elle ne vend pas d’assurance et ne donne pas de conseil personnalisé. Les offres, la souscription, le paiement, les données personnelles et le service client relèvent de {partnerLegal} ({partner}), courtier en assurance immatriculé à l’ORIAS sous le n° {orias}. {site} perçoit de {partner} une commission sur les contrats souscrits via ses liens ; le voyageur paie le même prix.',
        link: 'En savoir plus sur Voyelis'
    },
    breadcrumb: 'Assistants IA',
    footer: 'Voyelis dans votre assistant IA'
};

const es: AssistantsCopy = {
    seoTitle: 'Usa Voyelis en tu asistente de IA: Claude, ChatGPT, Grok',
    description: 'Conecta Claude, ChatGPT, Grok, Cursor o cualquier cliente MCP a Voyelis: compara seguros de viaje en tiempo real, consulta coberturas y franquicias y obtén el enlace de contratación. Gratis y sin cuenta.',
    eyebrow: 'Asistentes de IA',
    h1: 'Usa Voyelis en tu',
    accent: 'asistente de IA',
    intro: 'Añade Voyelis a Claude, ChatGPT, Grok o Cursor y pide tu seguro de viaje con tus propias palabras. Tu asistente compara ofertas en tiempo real, te explica las coberturas y las franquicias y te da el enlace para contratar. Gratis, sin cuenta y con una sola dirección que pegar.',
    can: {
        title: 'Qué puede hacer tu asistente con Voyelis',
        items: [
            ['Comparar ofertas en directo', 'Los precios llegan en tiempo real de varias aseguradoras a través de HelloSafe, según tu país de residencia, el destino, las fechas y la edad de cada viajero.'],
            ['Ver toda la cobertura, franquicias incluidas', 'De cada oferta, el asistente puede listar todas las garantías con su límite y su franquicia, lo incluido y lo excluido, y enlazar el IPID y las condiciones de la póliza.'],
            ['Obtener el enlace de contratación', 'Cuando eliges una oferta, el asistente te da el enlace a esa póliza en HelloSafe. Allí introduces tus datos y pagas, nunca en el chat.'],
            ['Leer las guías de Voyelis', 'Puede buscar y leer nuestras guías, por ejemplo sobre el seguro para el visado Schengen, la cancelación o la cobertura médica en Estados Unidos, y usarlas para responderte.']
        ]
    },
    connect: {
        title: 'La dirección del servidor',
        intro: 'Voyelis tiene un servidor MCP público (Model Context Protocol). Pega esta dirección donde tu asistente te pida la URL de un servidor:',
        endpoint: ENDPOINT,
        facts: [
            ['Transporte', 'Streamable HTTP'],
            ['Acceso', 'Sin inicio de sesión: ni cuenta ni clave de API'],
            ['Coste', 'Gratis para ti; HelloSafe paga una comisión a Voyelis cuando se contrata una póliza a través de sus enlaces']
        ],
        listed: 'También figura como'
    },
    clients: {
        title: 'Conéctalo paso a paso',
        intro: 'Elige tu asistente. Lleva alrededor de un minuto.',
        menus: 'Los nombres de los menús cambian de vez en cuando y algunos planes o espacios de trabajo limitan los conectores personalizados. Si tu pantalla es distinta, busca «conector personalizado» o «servidor MCP personalizado» en los ajustes o la ayuda del asistente.',
        list: [
            {
                id: 'claude',
                name: 'Claude',
                intro: 'En claude.ai y en las apps de Claude, como conector personalizado.',
                steps: [
                    'Abre Claude y ve a Customize y después a Connectors.',
                    'Pulsa Add, pasa el cursor por Custom y elige Web.',
                    `Escribe un nombre como «Voyelis» y la dirección ${ENDPOINT} y pulsa Continue.`,
                    'Si Claude pregunta por la autenticación, elige «No sign in»: Voyelis no necesita cuenta.',
                    'Pulsa Add y comprueba que el conector está activado en tu chat.'
                ],
                note: 'En los planes Team y Enterprise, primero tiene que añadirlo un propietario para la organización. Las cuentas gratuitas pueden añadir un conector personalizado.',
                code: { caption: 'Claude Code (terminal):', text: `claude mcp add --transport http voyelis ${ENDPOINT}` }
            },
            {
                id: 'chatgpt',
                name: 'ChatGPT',
                intro: 'En chatgpt.com (web), como servidor MCP personalizado.',
                steps: [
                    'Abre ChatGPT en la web y ve a Plugins (en algunas cuentas se sigue llamando Apps o Connectors, dentro de Ajustes).',
                    'Pulsa el botón más y después «Add custom MCP server».',
                    `Escribe el nombre «Voyelis», si quieres una breve descripción, y la URL del servidor ${ENDPOINT}.`,
                    'Pon la autenticación en «No authentication».',
                    'Marca la casilla que confirma que confías en el servidor y pulsa Create.',
                    'Instálalo si te lo piden. En un chat, escribe @ y elige Voyelis.'
                ],
                note: 'Añadir un servidor personalizado solo es posible en la web y depende de tu plan; en los espacios Business, Enterprise y Edu tiene que permitirlo un administrador.'
            },
            {
                id: 'grok',
                name: 'Grok y Grok Bot',
                intro: 'Grok en grok.com tiene una página de conectores; Grok Bot se configura desde el chat.',
                steps: [
                    `Grok: abre grok.com/connectors, pulsa New Connector, elige Custom e introduce ${ENDPOINT}. No hace falta iniciar sesión.`,
                    `Grok Bot: escribe en cualquier chat «Add this MCP server: ${ENDPOINT}» y confirma la tarjeta que te muestra el Bot. Después el servidor queda disponible para todos tus Bots.`,
                    'Pide un presupuesto para comprobar que funciona, por ejemplo con uno de los ejemplos de abajo.'
                ],
                note: 'En los planes Grok Business y Enterprise puede que un administrador del equipo tenga que añadir o permitir antes el conector.'
            },
            {
                id: 'cursor',
                name: 'Cursor',
                intro: 'En el editor o en el agente, con un archivo mcp.json.',
                steps: [
                    'Abre (o crea) ~/.cursor/mcp.json para todos los proyectos, o .cursor/mcp.json dentro de uno solo.',
                    'Añade el servidor de Voyelis como se ve abajo y guarda.',
                    'Abre los ajustes de MCP de Cursor y comprueba que Voyelis está activado; deberían aparecer sus seis herramientas.'
                ],
                code: { caption: 'mcp.json:', text: JSON_REMOTE },
                install: { label: 'Añadir a Cursor (un clic)', href: CURSOR_INSTALL }
            },
            {
                id: 'vscode',
                name: 'VS Code (GitHub Copilot)',
                intro: 'En Visual Studio Code con el modo agente de GitHub Copilot.',
                steps: [
                    `Pulsa el botón de abajo: VS Code se abre y te propone instalar el servidor Voyelis. Confirma.`,
                    `O ejecuta «MCP: Add Server» en la paleta de comandos, elige HTTP e introduce ${ENDPOINT}.`,
                    `Abre Copilot Chat en modo agente y comprueba que las herramientas de Voyelis están activadas.`
                ],
                install: { label: 'Instalar en VS Code (un clic)', href: VSCODE_INSTALL },
                code: { caption: 'O añádelo a .vscode/mcp.json:', text: JSON_VSCODE }
            },
            {
                id: 'other',
                name: 'Otros clientes MCP',
                intro: 'Cualquier cliente que admita servidores MCP remotos con Streamable HTTP.',
                steps: [
                    'Busca «añadir servidor MCP», «conector personalizado» o el archivo de configuración JSON del cliente.',
                    `Usa la URL ${ENDPOINT} y sin autenticación.`
                ],
                note: 'La mayoría de los clientes aceptan este JSON (algunos llaman al campo serverUrl o piden "type": "http").',
                code: { caption: 'Servidor remoto:', text: JSON_REMOTE },
                code2: { caption: 'Si tu cliente solo puede lanzar programas locales (stdio), usa el puente mcp-remote (requiere Node.js):', text: JSON_BRIDGE }
            }
        ]
    },
    tools: {
        title: 'Las seis herramientas',
        intro: 'No las llamas tú: el asistente elige la adecuada según lo que pidas.',
        items: [
            ['search_travel_insurance', 'Compara ofertas en directo para un viaje: residencia, destinos, fechas, edad de los viajeros, tipo de viaje y, si quieres, cancelación.'],
            ['compare_travel_insurance_offers', 'Pone de 2 a 5 ofertas lado a lado: precio, límite de gastos médicos, repatriación, cancelación, equipaje, responsabilidad civil, franquicias, con un enlace de compra para cada una.'],
            ['get_offer_details', 'Todas las garantías de una oferta con límite y franquicia, inclusiones, exclusiones, IPID y condiciones.'],
            ['get_purchase_link', 'El enlace de HelloSafe para contratar la oferta elegida.'],
            ['search_travel_insurance_guides', 'Busca en las guías y páginas de seguros de Voyelis.'],
            ['get_travel_insurance_guide', 'Lee una guía completa.']
        ]
    },
    prompts: {
        title: 'Prueba con estas peticiones',
        intro: 'Copia una en tu asistente cuando Voyelis esté conectado.',
        items: [
            'Compara seguros de viaje para dos adultos (35 y 33 años) que viven en España y viajan a Japón del 1 al 15 de febrero.',
            'Vivo en México y voy tres semanas a Estados Unidos en mayo con dos niños de 6 y 9 años. ¿Qué pólizas cubren los gastos médicos y qué franquicias tienen?',
            'Busca un seguro con cancelación para un viaje a Tailandia en marzo (2.400 EUR, residencia en España) y dame el enlace de contratación de la oferta más barata con al menos 1 millón de euros de cobertura médica.',
            '¿Qué es un seguro de cancelación «por cualquier causa» y cuándo merece la pena?'
        ]
    },
    purchase: {
        title: 'Cómo se contrata',
        text: 'El asistente te muestra las ofertas recibidas. Cuando eliges una, te da el enlace a la página de contratación de esa póliza en HelloSafe. Allí revisas los detalles, introduces tus datos personales y pagas. Las herramientas nunca piden tu nombre, tus datos de contacto, tus datos de salud ni el número de tu tarjeta, y el precio es el mismo que en HelloSafe.'
    },
    faq: {
        title: 'Preguntas frecuentes',
        items: [
            { q: '¿Qué es MCP?', a: 'El Model Context Protocol es un estándar abierto que permite a los asistentes de IA usar herramientas y datos externos. Con Voyelis conectado, tu asistente consulta ofertas de seguros en directo en lugar de adivinar de memoria.' },
            { q: '¿Necesito una cuenta o una clave de API?', a: `No. El servidor ${ENDPOINT} es público y no pide inicio de sesión. Solo necesitas un asistente que admita servidores MCP personalizados.` },
            { q: '¿El asistente contrata la póliza por mí?', a: 'No. Te da un enlace a la página de contratación de HelloSafe. Revisas la oferta, introduces tus datos y pagas tú mismo en HelloSafe.' },
            { q: '¿Qué datos recibe Voyelis?', a: 'Solo los datos del viaje necesarios para un presupuesto: países, fechas, edad de los viajeros, tipo de viaje y, para la cancelación, el coste del viaje. Se envían a HelloSafe para calcular los precios y se conservan hasta 6 horas para que la misma búsqueda pueda mostrar el detalle de una oferta y un enlace de contratación. Voyelis no guarda la conversación. Consulta la política de privacidad.' },
            { q: '¿El asistente muestra también las franquicias?', a: 'Sí. El detalle de cada oferta indica todas las garantías con su límite y su franquicia. Algunas descripciones vienen de la aseguradora a través de HelloSafe y pueden estar en su idioma, por ejemplo en francés, aunque preguntes en español; el asistente puede traducírtelas. Revisa siempre el IPID y las condiciones antes de contratar.' },
            { q: '¿Son todas las pólizas del mercado?', a: 'No. Ves las ofertas que HelloSafe pone a disposición para tu viaje, no todo el mercado. Voyelis no decide el orden ni da asesoramiento personalizado.' },
            { q: 'La conexión falla. ¿Qué compruebo?', a: `Comprueba que la dirección es exactamente ${ENDPOINT}, con /mcp, que tu plan o espacio de trabajo permite conectores personalizados y que elegiste «sin autenticación» si te lo preguntaron. ¿Sigue sin ir? Escribe a info@voyelis.com.` }
        ]
    },
    disclosure: {
        title: 'Quién está detrás de Voyelis',
        text: '{site} es una plataforma de marketing y comparación de seguros de viaje gestionada por {operator}; no vende seguros ni da asesoramiento personalizado. Las ofertas, la contratación, el pago, los datos personales y la atención posventa corren a cargo de {partnerLegal} ({partner}), corredor de seguros registrado en ORIAS con el n.º {orias}. {site} recibe de {partner} una comisión por las pólizas contratadas a través de sus enlaces; el viajero paga el mismo precio.',
        link: 'Más sobre Voyelis'
    },
    breadcrumb: 'Asistentes de IA',
    footer: 'Voyelis en tu asistente de IA'
};

export const ASSISTANTS: Record<Locale, AssistantsCopy> = { en, de, fr, es };
export const ASSISTANTS_ENDPOINT = ENDPOINT;
export const GLAMA_URL = 'https://glama.ai/mcp/connectors/io.github.ownizo/voyelis';
export const REGISTRY_NAME = 'io.github.ownizo/voyelis';
