import type { UI } from './ui';

// Swedish interface strings (same shape as the English object in ui.ts).
export const sv: UI = {
    meta: {
        homeTitle: 'Jämför reseförsäkringar: priser och skydd | Voyelis',
        homeDescription:
            'Jämför reseförsäkringar från flera försäkringsbolag i realtid: sjukvård, hemtransport, avbeställning och assistans 24/7. Gratis, utan personuppgifter.',
        skip: 'Till innehållet'
    },
    brand: {
        slogan: 'Res längre. Fullt skyddad.',
        tagline: 'Jämförelsen av reseförsäkringar där skyddet går före priset.'
    },
    nav: { compare: 'Jämför', guides: 'Guider', about: 'Om oss', insurance: 'Reseförsäkring', simulator: 'Kalkylator för sjukvårdsskydd', cta: 'Se mitt pris', menu: 'Öppna menyn', language: 'Språk' },
    langSuggest: { text: 'Den här sidan finns också på svenska.', go: 'Byt', dismiss: 'Stäng' },
    home: {
        eyebrow: 'Jämför reseförsäkringar',
        title: 'Jämför reseförsäkringar',
        accent: 'från flera försäkringsbolag på några minuter',
        intro: 'Priser i realtid, sjukvårdsgränser och undantag sida vid sida. Gratis, utan personuppgifter, och priset du ser är priset du betalar.',
        trust: ['Gratis och utan personuppgifter', 'Aktuella priser från flera bolag', 'Villkor och IPID vid varje erbjudande'],
        formTitle: 'Se mitt pris',
        broker: 'Försäkringarna säljs av HelloSafe, en reglerad försäkringsförmedlare (ORIAS nr 21008038). Vi får en provision om du köper, utan extra kostnad för dig.',
        brokerMore: 'Så tjänar Voyelis pengar',
        stepsEyebrow: 'Så fungerar det',
        stepsTitle: 'Tre steg,',
        stepsAccent: 'inget pappersarbete',
        steps: [
            ['Beskriv resan', 'Resmål, datum, resenärernas ålder och, om du vill, resans kostnad för avbeställningsskydd.'],
            ['Jämför skyddet', 'Erbjudandena kommer på några sekunder och kan sorteras efter skydd. Hemtransport, avbeställning, bagage och ansvar sida vid sida.'],
            ['Köp hos HelloSafe', 'Välj ett erbjudande och slutför köpet hos HelloSafe, den auktoriserade förmedlaren som säljer försäkringen.']
        ],
        whyEyebrow: 'Skyddet först',
        whyTitle: 'En reseförsäkring är lika bra som',
        whyAccent: 'dagen du behöver den',
        why: [
            ['Sjukvård före pris', 'En sjukhusvistelse i USA, Kanada eller Japan kan kosta mer än hela resan. Sortera efter skydd och se de högsta beloppen först.'],
            ['Hemtransport som fungerar', 'Akut hemtransport är ofta den största enskilda kostnaden. Vi visar om den ersätts fullt ut eller med ett tak.'],
            ['Alla undantag synliga', 'Varje erbjudande länkar till produktbladet (IPID) och de allmänna villkoren innan du bestämmer dig.']
        ],
        coversEyebrow: 'Det här ska du titta på',
        coversTitle: 'Skyddet som',
        coversAccent: 'verkligen räknas',
        covers: [
            ['Sjukvårdskostnader utomlands', 'Sjukhus, läkare, operationer och mediciner. Välj höga belopp utanför Europa.'],
            ['Hemtransport och evakuering', 'Medicinsk transport hem eller till närmaste lämpliga sjukhus.'],
            ['Avbeställning', 'Ersättning för kostnader du inte får tillbaka om sjukdom, olycka eller något i familjen hindrar dig från att resa.'],
            ['Bagage och förseningar', 'Förlorat, stulet eller försenat bagage och det du måste köpa.'],
            ['Ansvar', 'Skador du av misstag orsakar andra eller deras egendom.'],
            ['Assistans dygnet runt', 'En larmcentral som ordnar vård, betalar sjukhus direkt och talar ditt språk.']
        ],
        typesEyebrow: 'För alla typer av resor',
        typesTitle: 'Rätt försäkring för',
        typesAccent: 'din resa',
        types: [
            ['Semester', 'Enstaka resor, storstadsresor och långresor.', 'leisure'],
            ['Årsförsäkring', 'En försäkring för alla årets resor.', 'annual'],
            ['Schengenvisum', 'Intyg som Schengenkonsulat godtar.', 'schengen'],
            ['Bara avbeställning', 'Skydda det du redan har betalat.', 'cancellation'],
            ['Studenter och praktikanter', 'Studier utomlands, Erasmus och praktik.', 'study'],
            ['Digitala nomader', 'Långa vistelser och distansarbete utomlands.', 'nomad']
        ],
        guidesEyebrow: 'Guider',
        guidesTitle: 'Innan du',
        guidesAccent: 'reser',
        guidesAll: 'Alla guider',
        faqTitle: 'Vanliga frågor',
        faqs: [
            ['Vem säljer försäkringarna jag jämför på Voyelis?', 'HelloSafe (HELLO SAFE SAS), en auktoriserad försäkringsförmedlare registrerad i Frankrike hos ORIAS med nr 21008038. Du jämför gratis på Voyelis och köper säkert online hos HelloSafe, som också sköter betalning och kundtjänst. Voyelis är den digitala marknadsförings- och jämförelseplattformen som samlar erbjudandena.'],
            ['Är jämförelsen gratis?', 'Ja. Att jämföra är gratis och vi frågar inte efter namn eller telefon. När du sett priset kan du lämna en e-post om du vill ha en påminnelse. Priset du ser är priset du betalar.'],
            ['I vilken ordning visas erbjudandena?', 'Jämförelsen kommer från HelloSafe. Erbjudandena visas efter pris och du kan när som helst sortera efter skydd. Voyelis påverkar inte ordningen.'],
            ['Kan jag köpa försäkring om jag redan har rest?', 'Vissa bolag godtar resenärer som redan är utomlands, oftast med en karenstid. Ange dina verkliga datum så visas bara erbjudanden som godtar dem.'],
            ['Vem kontaktar jag vid en skada?', 'Ditt försäkringsbolag eller dess larmcentral, enligt uppgifterna i dina försäkringshandlingar. HelloSafe hjälper till med frågor om köpet.']
        ]
    },
    cta: {
        title: 'Jämför innan du reser',
        text: 'Berätta vart du ska, när och med vem, och jämför skyddet som finns för din resa.',
        button: 'Se mitt pris',
        secure: 'Priset du ser är priset du betalar.',
        asideTitle: 'Ska du resa snart?',
        asideText: 'Se försäkringarna för din resa och jämför sjukvårdsskyddet.'
    },
    lead: {
        title: 'Inte redo? Få 5 % rabatt',
        text: 'Lämna din e-post så skickar vi jämförelsen och en kod för 5 % rabatt på HelloSafes serviceavgift. Inga samtal, inget nyhetsbrev.',
        placeholder: 'E-postadress',
        button: 'Mejla min 5 %-kod',
        thanks: 'Klart. I din inkorg hittar du länken till jämförelsen och din kod.',
        error: 'Ange en giltig e-postadress.',
        privacy: 'Vi använder adressen bara för att skicka jämförelsen och en påminnelse, och raderar den efter 30 dagar.'
    },
    compare: {
        title: 'Jämför reseförsäkringar',
        description: 'Jämför pris och skydd för reseförsäkringar i realtid: sjukvård, hemtransport, avbeställning och bagage. Gratis, utan personuppgifter.',
        eyebrow: 'Jämför',
        h1: 'Jämför reseförsäkringar',
        accent: 'i realtid',
        intro: 'Ange din resa för att se de försäkringar som finns och jämför sjukvårdsskyddet, inte bara priset. Offert och köp sker här, via HelloSafe.'
    },
    guides: {
        title: 'Guider om reseförsäkring',
        description: 'Praktiska guider om reseförsäkring: hemförsäkringens reseskydd, avbeställningsskydd, årsförsäkring, skidresor och populära resmål.',
        eyebrow: 'Guider',
        h1: 'Reseförsäkring,',
        accent: 'tydligt förklarad',
        intro: 'Guider på vanlig svenska för att välja rätt skydd, undvika de vanliga undantagen och veta vad du gör om något går fel.',
        all: 'Alla',
        minRead: 'min läsning',
        inThisGuide: 'I den här guiden',
        faq: 'Vanliga frågor',
        keepReading: 'Läs vidare',
        breadcrumbHome: 'Start',
        read: 'Läs guiden',
        categories: { essentials: 'Grunder', cancellation: 'Avbeställning', destinations: 'Resmål', medical: 'Sjukvård', 'trip-types': 'Typer av resor', claims: 'Skador och problem', buying: 'Innan du köper', visas: 'Visum och inresa', markets: 'Efter bosättningsland' }
    },
    about: {
        title: 'Om Voyelis',
        description: 'Voyelis är en digital marknadsförings- och jämförelseplattform för reseförsäkringar. Försäkringarna säljs av HelloSafe. Kontakt: info@voyelis.com.',
        eyebrow: 'Om oss',
        h1: 'Reseförsäkringar jämförda',
        accent: 'med omdöme',
        intro: 'Voyelis föddes ur en enkel övertygelse: en reseförsäkring är värd lika mycket som hjälpen du får den dag du behöver den. Därför sätter vi skyddet före priset.',
        p1: 'Voyelis är en <strong>digital marknadsförings- och informationsplattform</strong> för reseförsäkringar, som drivs av {operator}, del av Ownizo-gruppen. Vi publicerar praktiska guider och låter dig jämföra skydd och priser från flera bolag på en sida, på åtta språk.',
        p2: '<strong>Jämför gratis här, köp säkert hos en auktoriserad förmedlare.</strong> Försäkringarna som visas säljs av {partnerLegal} ("{partner}"), en försäkringsförmedlare registrerad i Frankrike hos ORIAS med nr {orias}. När du väljer ett erbjudande sker köp, betalning och kundtjänst på {partner}s plattform, och avtalet tecknas med försäkringsbolaget i erbjudandet.',
        p3: '{partner} betalar oss för varje försäkring som köps via sajten. Det ändrar aldrig ordningen: jämförelsen kommer från HelloSafe och du kan sortera efter pris eller skydd.',
        cards: [
            ['Oberoende information', 'Guider om skydd, resmål och avbeställning, skrivna för att hjälpa dig jämföra.'],
            ['Flera försäkringsbolag', 'Erbjudanden från flera bolag, tillgängliga via HelloSafe.'],
            ['Skyddet först', 'Sjukvårdsskyddet sida vid sida, med IPID och villkor synliga.'],
            ['Säljs av HelloSafe', 'Köp, betalning och kundtjänst på HelloSafes plattform.']
        ],
        contactTitle: 'Kontakt',
        contactText: 'Frågor om sajten eller ett samarbete? Skriv till oss. Har du frågor om en köpt försäkring kontaktar du HelloSafe eller ditt försäkringsbolag.',
        companyTitle: 'Företag'
    },
    footer: {
        guides: 'Guider',
        info: 'Information',
        compare: 'Jämför försäkringar',
        about: 'Om oss',
        terms: 'Användarvillkor (på engelska)',
        privacy: 'Integritetspolicy (på engelska)',
        cookies: 'Cookiepolicy (på engelska)',
        notice: 'Juridisk information (på engelska)',
        cookieSettings: 'Cookieinställningar',
        disclaimer:
            '{site} är ett varumärke som tillhör {operator} ({address}) och en digital marknadsförings- och informationsplattform för reseförsäkringar. {site} är inte ett försäkringsbolag, säljer inte försäkringar och förmedlar inte avtalen som visas. Försäkringarna säljs av {partnerLegal} ({partner}), en försäkringsförmedlare registrerad i Frankrike hos ORIAS med nr {orias}, där köp, betalning och kundtjänst sker. {site} får ersättning av {partner} för varje försäkring som köps via sajten. Skydd, belopp och undantag för varje försäkring framgår av IPID och de allmänna och särskilda villkoren.',
        rights: 'Alla rättigheter förbehållna.'
    },
    cookie: {
        title: 'Cookies',
        text: 'Vi använder bara nödvändig lagring och en besöksräknare utan cookies. Med ditt samtycke sparar vi också ett sessions-id för statistik och kan använda marknadsföringscookies för att mäta kampanjer. Du kan ändra ditt val när som helst.',
        policy: 'Cookiepolicy',
        customize: 'Anpassa',
        reject: 'Avvisa',
        accept: 'Godkänn alla',
        prefs: 'Cookieinställningar',
        necessary: 'Nödvändiga',
        necessaryText: 'Sparar ditt val och håller sajten igång. Alltid på.',
        analytics: 'Statistik',
        analyticsText: 'Samlad mätning av hur sajten används.',
        marketing: 'Marknadsföring',
        marketingText: 'Kampanjmätning och annonser på andra plattformar.',
        rejectAll: 'Avvisa alla',
        save: 'Spara val',
        manage: 'Hantera cookies'
    },
    pwa: {
        install: 'Installera appen',
        installShort: 'Installera',
        iosTitle: 'Lägg till Voyelis på hemskärmen',
        iosSteps: ['Tryck på Dela-knappen i Safari', 'Välj ”Lägg till på hemskärmen”', 'Tryck på ”Lägg till”'],
        close: 'Stäng'
    },
    article: {
        author: 'Voyelis redaktion',
        reviewed: 'Uppdaterad',
        published: 'Publicerad',
        sources: 'Källor och läs mer',
        sourcesNote: 'Regler och priser ändras: kontrollera alltid den officiella källan och försäkringshandlingarna (IPID och villkor) innan du reser.',
        disclosureTitle: 'Så tjänar Voyelis pengar',
        disclosureText: 'Du jämför gratis på Voyelis och köper säkert hos HelloSafe, den auktoriserade förmedlaren som säljer försäkringarna. Erbjudandena kommer i realtid från HelloSafe, som betalar oss provision för varje försäkring som köps via sajten. Jämförelsen visar de erbjudanden HelloSafe har för din resa, inte alla försäkringar på marknaden. Du kan sortera efter pris eller skydd; Voyelis påverkar inte ordningen.',
        disclosureLink: 'Om Voyelis'
    },
    insurance: {
        title: 'Reseförsäkring efter typ av resenär',
        description: 'Reseförsäkring för familjer, seniorer, studenter, digitala nomader, långa resor och äventyrssporter: vad du ska kontrollera och jämförelse i realtid.',
        eyebrow: 'Reseförsäkring',
        h1: 'Skydd som passar',
        accent: 'hur du reser',
        intro: 'Varje profil har sina risker: ålder, resans längd, aktiviteter, barn. Välj din för att se vad du ska kontrollera och jämför erbjudandena.',
        cardCta: 'Se och jämför',
        formEyebrow: 'Jämförelse i realtid',
        formTitle: 'Jämför erbjudanden för den här profilen',
        formIntro: 'Jämförelsen öppnas när det går med rätt typ av resa för profilen. Ange resmål, datum och ålder för att se erbjudandena och jämföra sjukvårdsskyddet.',
        guidesTitle: 'Relaterade guider'
    },
    simulator: {
        title: 'Kalkylator för sjukvårdsskydd i reseförsäkringen',
        seoTitle: 'Kalkylator för sjukvårdsskydd på resan',
        description: 'Uppskatta vilket belopp för sjukvårdskostnader du ska leta efter i en reseförsäkring, efter resmål, längd, ålder och aktiviteter. Informativt verktyg.',
        eyebrow: 'Kalkylator',
        h1: 'Hur mycket sjukvårdsskydd',
        accent: 'behöver du?',
        intro: 'Svara på fyra frågor och få ett ungefärligt belopp för sjukvårdskostnader och de faktorer som spelar roll för din resa. Inget sparas och vi frågar inte efter personuppgifter.',
        destination: 'Huvudsakligt resmål',
        destinationPick: 'Välj ett land',
        duration: 'Resans längd (dagar)',
        age: 'Den äldsta resenärens ålder',
        activities: 'Aktiviteter',
        activitiesNone: 'Vanlig turism',
        activitiesAdventure: 'Äventyrssporter (skidåkning, dykning, trekking…)',
        preference: 'Önskad skyddsnivå',
        prefEssential: 'Grund',
        prefBalanced: 'Balanserad',
        prefMaximum: 'Maximal',
        submit: 'Beräkna',
        resultTitle: 'Ungefärligt belopp för sjukvård att leta efter',
        resultIntro: 'Utifrån dina svar: leta efter försäkringar med minst',
        unlimited: 'Obegränsat eller faktiska kostnader',
        repatriation: 'Plus hemtransport och medicinsk evakuering till faktisk kostnad, och att bolaget betalar sjukhuset direkt.',
        factorsTitle: 'Det här påverkar uppskattningen',
        f_high: 'Mycket höga sjukhuspriser för besökare i landet: bra försäkringar har belopp i miljoner eller faktisk kostnad.',
        f_mid: 'Privat vård, som besökare ofta använder, är dyr och kan kräva betalningsgaranti.',
        f_eu: 'Inom Europa ger EU-kortet delvis tillgång till offentlig vård, men det betalar aldrig hemtransport eller privat vård.',
        f_remote: 'Avlägset resmål eller ö: flygevakuering till ett lämpligt sjukhus kan bli den största kostnaden.',
        f_age: 'Efter 65 ökar risken för sjukhusvård och vissa försäkringar begränsar skyddet eller undantar sjukdomar: läs åldersgränserna.',
        f_long: 'Lång resa: kontrollera maximal längd per resa och om skyddet kan förlängas utomlands.',
        f_adventure: 'Äventyrssporter undantas ofta utan tillval; kontrollera höjd, djup och krav på guide.',
        f_max: 'Du vill ha maximalt skydd: uppskattningen höjs en nivå.',
        disclaimer: 'Ungefärlig uppskattning utifrån allmänna kostnadsfaktorer. Inte medicinsk rådgivning, inte en offert och ingen garanti för att ett belopp räcker. Skydd, belopp och undantag finns i IPID och villkoren för varje försäkring.',
        compare: 'Jämför försäkringar för den här resan',
        errDestination: 'Välj ett resmål.'
    },
    mobileCta: 'Jämför reseförsäkringar',
    legal: { updated: 'Senast uppdaterad', eyebrow: 'Juridik' },
    notFound: { title: 'Sidan hittades inte', text: 'Sidan du söker finns inte eller har flyttats.', home: 'Tillbaka till startsidan' }
};
