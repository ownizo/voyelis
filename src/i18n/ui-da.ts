import type { UI } from './ui';

// Danish interface strings (same shape as the English object in ui.ts).
export const da: UI = {
    meta: {
        homeTitle: 'Sammenlign rejseforsikringer: priser og dækning | Voyelis',
        homeDescription:
            'Sammenlign rejseforsikringer fra flere selskaber i realtid: sygdom, hjemtransport, afbestilling og alarmcentral 24/7. Gratis, uden personoplysninger.',
        skip: 'Gå til indholdet'
    },
    brand: {
        slogan: 'Rejs længere. Fuldt dækket.',
        tagline: 'Sammenligningen af rejseforsikringer, hvor dækning går forud for pris.'
    },
    nav: { compare: 'Sammenlign', guides: 'Guides', about: 'Om os', insurance: 'Rejseforsikring', simulator: 'Beregner for sygedækning', cta: 'Se min pris', menu: 'Åbn menuen', language: 'Sprog' },
    langSuggest: { text: 'Denne side findes også på dansk.', go: 'Skift', dismiss: 'Luk' },
    home: {
        eyebrow: 'Sammenlign rejseforsikringer',
        title: 'Sammenlign rejseforsikringer',
        accent: 'fra flere selskaber på få minutter',
        intro: 'Priser i realtid, grænser for sygedækning og undtagelser side om side. Gratis, uden personoplysninger, og prisen du ser er prisen du betaler.',
        trust: ['Gratis og uden personoplysninger', 'Aktuelle priser fra flere selskaber', 'Vilkår og IPID ved hvert tilbud'],
        formTitle: 'Se min pris',
        broker: 'Forsikringerne sælges af HelloSafe, en reguleret forsikringsformidler (ORIAS nr. 21008038). Vi får en provision, hvis du køber, uden ekstra omkostninger for dig.',
        brokerMore: 'Sådan tjener Voyelis',
        stepsEyebrow: 'Sådan virker det',
        stepsTitle: 'Tre trin,',
        stepsAccent: 'intet papirarbejde',
        steps: [
            ['Beskriv rejsen', 'Rejsemål, datoer, de rejsendes alder og, hvis du vil, rejsens pris til afbestillingsdækning.'],
            ['Sammenlign dækningen', 'Tilbuddene kommer på få sekunder og kan sorteres efter dækning. Hjemtransport, afbestilling, bagage og ansvar side om side.'],
            ['Køb hos HelloSafe', 'Vælg et tilbud og gennemfør købet hos HelloSafe, den autoriserede formidler, der sælger forsikringen.']
        ],
        whyEyebrow: 'Dækning først',
        whyTitle: 'En rejseforsikring er kun så god som',
        whyAccent: 'den dag, du får brug for den',
        why: [
            ['Sygedækning før pris', 'Et hospitalsophold i USA, Canada eller Japan kan koste mere end hele rejsen. Sortér efter dækning og se de højeste summer først.'],
            ['Hjemtransport, der virker', 'Akut hjemtransport er ofte den største enkeltudgift. Vi viser, om den dækkes fuldt ud eller med et loft.'],
            ['Alle undtagelser synlige', 'Hvert tilbud linker til produktarket (IPID) og de generelle vilkår, før du beslutter dig.']
        ],
        coversEyebrow: 'Det skal du se efter',
        coversTitle: 'Den dækning, der',
        coversAccent: 'virkelig tæller',
        covers: [
            ['Sygdom i udlandet', 'Hospital, læger, operationer og medicin. Vælg høje summer uden for Europa.'],
            ['Hjemtransport og evakuering', 'Lægefaglig transport hjem eller til nærmeste egnede hospital.'],
            ['Afbestilling', 'Refusion af udgifter, du ikke får tilbage, hvis sygdom, ulykke eller noget i familien forhindrer rejsen.'],
            ['Bagage og forsinkelser', 'Tabt, stjålet eller forsinket bagage og det, du må købe.'],
            ['Ansvar', 'Skader, du ved et uheld påfører andre eller deres ting.'],
            ['Alarmcentral døgnet rundt', 'En alarmcentral, der organiserer behandling, betaler hospitaler direkte og taler dit sprog.']
        ],
        typesEyebrow: 'Til alle slags rejser',
        typesTitle: 'Den rigtige forsikring til',
        typesAccent: 'din rejse',
        types: [
            ['Ferie', 'Enkeltrejser, storbyferier og lange rejser.', 'leisure'],
            ['Årsrejseforsikring', 'Én forsikring til alle årets rejser.', 'annual'],
            ['Schengenvisum', 'Attester, som Schengen-konsulater godkender.', 'schengen'],
            ['Kun afbestilling', 'Beskyt det, du allerede har betalt.', 'cancellation'],
            ['Studerende og praktikanter', 'Studier i udlandet, Erasmus og praktik.', 'study'],
            ['Digitale nomader', 'Lange ophold og fjernarbejde i udlandet.', 'nomad']
        ],
        guidesEyebrow: 'Guides',
        guidesTitle: 'Før du',
        guidesAccent: 'rejser',
        guidesAll: 'Alle guides',
        faqTitle: 'Ofte stillede spørgsmål',
        faqs: [
            ['Hvem sælger de forsikringer, jeg sammenligner på Voyelis?', 'HelloSafe (HELLO SAFE SAS), en autoriseret forsikringsformidler registreret i Frankrig hos ORIAS med nr. 21008038. Du sammenligner gratis på Voyelis og køber sikkert online hos HelloSafe, som også står for betaling og kundeservice. Voyelis er den digitale markedsførings- og sammenligningsplatform, der samler tilbuddene.'],
            ['Er sammenligningen gratis?', 'Ja. Det er gratis at sammenligne, og vi spørger ikke om navn eller telefon. Når du har set prisen, kan du efterlade en e-mail, hvis du vil mindes. Prisen, du ser, er prisen, du betaler.'],
            ['I hvilken rækkefølge vises tilbuddene?', 'Sammenligningen kommer fra HelloSafe. Tilbuddene vises efter pris, og du kan altid sortere efter dækning. Voyelis påvirker ikke rækkefølgen.'],
            ['Kan jeg købe forsikring, hvis jeg allerede er rejst?', 'Nogle selskaber accepterer rejsende, der allerede er i udlandet, oftest med en karenstid. Angiv dine rigtige datoer, så vises kun tilbud, der accepterer dem.'],
            ['Hvem kontakter jeg ved en skade?', 'Dit forsikringsselskab eller dets alarmcentral, ifølge oplysningerne i dine forsikringspapirer. HelloSafe hjælper med spørgsmål om købet.']
        ]
    },
    cta: {
        title: 'Sammenlign før du rejser',
        text: 'Fortæl, hvor du skal hen, hvornår og med hvem, og sammenlign den dækning, der findes til din rejse.',
        button: 'Se min pris',
        secure: 'Prisen, du ser, er prisen, du betaler.',
        asideTitle: 'Skal du snart rejse?',
        asideText: 'Se forsikringerne til din rejse og sammenlign sygedækningen.'
    },
    lead: {
        title: 'Ikke klar endnu? Få 5 % rabat',
        text: 'Skriv din e-mail, så sender vi dig sammenligningen og en kode til 5 % rabat på HelloSafes servicegebyr. Ingen opkald, intet nyhedsbrev.',
        placeholder: 'E-mailadresse',
        button: 'Send min 5 %-kode',
        thanks: 'Færdig. I din indbakke finder du linket til sammenligningen og din kode.',
        error: 'Skriv en gyldig e-mailadresse.',
        privacy: 'Vi bruger kun adressen til at sende sammenligningen og én påmindelse, og sletter den efter 30 dage.'
    },
    compare: {
        title: 'Sammenlign rejseforsikringer',
        description: 'Sammenlign pris og dækning på rejseforsikringer i realtid: sygdom, hjemtransport, afbestilling og bagage. Gratis, uden personoplysninger.',
        eyebrow: 'Sammenlign',
        h1: 'Sammenlign rejseforsikringer',
        accent: 'i realtid',
        intro: 'Angiv din rejse for at se de forsikringer, der findes, og sammenlign sygedækningen, ikke kun prisen. Tilbud og køb sker her, via HelloSafe.'
    },
    guides: {
        title: 'Guides om rejseforsikring',
        description: 'Praktiske guides om rejseforsikring: det gule og blå sundhedskort, afbestillingsforsikring, årsrejseforsikring, skiferie og populære rejsemål.',
        eyebrow: 'Guides',
        h1: 'Rejseforsikring,',
        accent: 'klart forklaret',
        intro: 'Guides på almindeligt dansk, så du vælger den rigtige dækning, undgår de typiske undtagelser og ved, hvad du gør, hvis noget går galt.',
        all: 'Alle',
        minRead: 'min læsning',
        inThisGuide: 'I denne guide',
        faq: 'Ofte stillede spørgsmål',
        keepReading: 'Læs videre',
        breadcrumbHome: 'Forside',
        read: 'Læs guiden',
        categories: { essentials: 'Grundlæggende', cancellation: 'Afbestilling', destinations: 'Rejsemål', medical: 'Sygdom', 'trip-types': 'Typer af rejser', claims: 'Skader og problemer', buying: 'Før du køber', visas: 'Visum og indrejse', markets: 'Efter bopælsland' }
    },
    about: {
        title: 'Om Voyelis',
        description: 'Voyelis er en digital markedsførings- og sammenligningsplatform for rejseforsikringer. Forsikringerne sælges af HelloSafe. Kontakt: info@voyelis.com.',
        eyebrow: 'Om os',
        h1: 'Rejseforsikringer sammenlignet',
        accent: 'med omtanke',
        intro: 'Voyelis udsprang af en enkel overbevisning: en rejseforsikring er lige så meget værd som den hjælp, du får den dag, du har brug for den. Derfor sætter vi dækning før pris.',
        p1: 'Voyelis er en <strong>digital markedsførings- og informationsplatform</strong> for rejseforsikringer, drevet af {operator}, en del af Ownizo-gruppen. Vi udgiver praktiske guides og lader dig sammenligne dækning og priser fra flere selskaber på én side, på otte sprog.',
        p2: '<strong>Sammenlign gratis her, køb sikkert hos en autoriseret formidler.</strong> De viste forsikringer sælges af {partnerLegal} ("{partner}"), en forsikringsformidler registreret i Frankrig hos ORIAS med nr. {orias}. Når du vælger et tilbud, foregår køb, betaling og kundeservice på {partner}s platform, og aftalen indgås med det forsikringsselskab, der står i tilbuddet.',
        p3: '{partner} betaler os for hver forsikring, der købes via sitet. Det ændrer aldrig rækkefølgen: sammenligningen kommer fra HelloSafe, og du kan sortere efter pris eller dækning.',
        cards: [
            ['Uafhængig information', 'Guides om dækning, rejsemål og afbestilling, skrevet for at hjælpe dig med at sammenligne.'],
            ['Flere selskaber', 'Tilbud fra flere selskaber, stillet til rådighed af HelloSafe.'],
            ['Dækning først', 'Sygedækningen side om side, med IPID og vilkår synlige.'],
            ['Sælges af HelloSafe', 'Køb, betaling og kundeservice på HelloSafes platform.']
        ],
        contactTitle: 'Kontakt',
        contactText: 'Spørgsmål om sitet eller et samarbejde? Skriv til os. Har du spørgsmål om en købt forsikring, kontakter du HelloSafe eller dit forsikringsselskab.',
        companyTitle: 'Virksomhed'
    },
    footer: {
        guides: 'Guides',
        info: 'Information',
        compare: 'Sammenlign forsikringer',
        about: 'Om os',
        terms: 'Vilkår (på engelsk)',
        privacy: 'Privatlivspolitik (på engelsk)',
        cookies: 'Cookiepolitik (på engelsk)',
        notice: 'Juridisk information (på engelsk)',
        cookieSettings: 'Cookieindstillinger',
        disclaimer:
            '{site} er et brand tilhørende {operator} ({address}) og en digital markedsførings- og informationsplatform for rejseforsikringer. {site} er ikke et forsikringsselskab, sælger ikke forsikringer og formidler ikke de viste aftaler. Forsikringerne sælges af {partnerLegal} ({partner}), en forsikringsformidler registreret i Frankrig hos ORIAS med nr. {orias}, hvor køb, betaling og kundeservice foregår. {site} modtager betaling fra {partner} for hver forsikring, der købes via sitet. Dækning, summer og undtagelser for hver forsikring står i IPID og de generelle og særlige vilkår.',
        rights: 'Alle rettigheder forbeholdes.'
    },
    cookie: {
        title: 'Cookies',
        text: 'Vi bruger kun nødvendig lagring og en besøgstæller uden cookies. Med dit samtykke gemmer vi også et sessions-id til statistik og kan bruge marketingcookies til at måle kampagner. Du kan altid ændre dit valg.',
        policy: 'Cookiepolitik',
        customize: 'Tilpas',
        reject: 'Afvis',
        accept: 'Accepter alle',
        prefs: 'Cookieindstillinger',
        necessary: 'Nødvendige',
        necessaryText: 'Gemmer dit valg og holder sitet kørende. Altid slået til.',
        analytics: 'Statistik',
        analyticsText: 'Samlet måling af, hvordan sitet bruges.',
        marketing: 'Marketing',
        marketingText: 'Kampagnemåling og annoncer på andre platforme.',
        rejectAll: 'Afvis alle',
        save: 'Gem valg',
        manage: 'Administrer cookies'
    },
    pwa: {
        install: 'Installer appen',
        installShort: 'Installer',
        iosTitle: 'Føj Voyelis til hjemmeskærmen',
        iosSteps: ['Tryk på Del-knappen i Safari', 'Vælg ”Føj til hjemmeskærm”', 'Tryk på ”Tilføj”'],
        close: 'Luk'
    },
    article: {
        author: 'Voyelis redaktion',
        reviewed: 'Opdateret',
        published: 'Udgivet',
        sources: 'Kilder og mere læsning',
        sourcesNote: 'Regler og priser ændrer sig: tjek altid den officielle kilde og forsikringspapirerne (IPID og vilkår), før du rejser.',
        disclosureTitle: 'Sådan tjener Voyelis penge',
        disclosureText: 'Du sammenligner gratis på Voyelis og køber sikkert hos HelloSafe, den autoriserede formidler, der sælger forsikringerne. Tilbuddene kommer i realtid fra HelloSafe, som betaler os provision for hver forsikring, der købes via sitet. Sammenligningen viser de tilbud, HelloSafe har til din rejse, ikke alle forsikringer på markedet. Du kan sortere efter pris eller dækning; Voyelis påvirker ikke rækkefølgen.',
        disclosureLink: 'Om Voyelis'
    },
    insurance: {
        title: 'Rejseforsikring efter type rejsende',
        description: 'Rejseforsikring til familier, seniorer, studerende, digitale nomader, lange rejser og eventyrsport: hvad du skal tjekke og sammenligning i realtid.',
        eyebrow: 'Rejseforsikring',
        h1: 'Dækning, der passer',
        accent: 'til den måde, du rejser',
        intro: 'Hver profil har sine risici: alder, rejsens længde, aktiviteter, børn. Vælg din for at se, hvad du skal tjekke, og sammenlign tilbuddene.',
        cardCta: 'Se og sammenlign',
        formEyebrow: 'Sammenligning i realtid',
        formTitle: 'Sammenlign tilbud til denne profil',
        formIntro: 'Sammenligningen åbner, når det er muligt, med den rigtige rejsetype for profilen. Angiv rejsemål, datoer og alder for at se tilbuddene og sammenligne sygedækningen.',
        guidesTitle: 'Relaterede guides'
    },
    simulator: {
        title: 'Beregner for sygedækning i rejseforsikringen',
        seoTitle: 'Beregner for sygedækning på rejsen',
        description: 'Anslå hvilken sum for sygdomsudgifter du skal se efter i en rejseforsikring, efter rejsemål, længde, alder og aktiviteter. Vejledende værktøj.',
        eyebrow: 'Beregner',
        h1: 'Hvor meget sygedækning',
        accent: 'har du brug for?',
        intro: 'Svar på fire spørgsmål og få en vejledende sum for sygdomsudgifter og de faktorer, der betyder noget for din rejse. Intet gemmes, og vi spørger ikke om personoplysninger.',
        destination: 'Vigtigste rejsemål',
        destinationPick: 'Vælg et land',
        duration: 'Rejsens længde (dage)',
        age: 'Alder på den ældste rejsende',
        activities: 'Aktiviteter',
        activitiesNone: 'Almindelig turisme',
        activitiesAdventure: 'Eventyrsport (ski, dykning, trekking…)',
        preference: 'Ønsket beskyttelsesniveau',
        prefEssential: 'Basis',
        prefBalanced: 'Balanceret',
        prefMaximum: 'Maksimal',
        submit: 'Beregn',
        resultTitle: 'Vejledende sum for sygdomsudgifter',
        resultIntro: 'Ud fra dine svar: se efter forsikringer med mindst',
        unlimited: 'Ubegrænset eller faktiske udgifter',
        repatriation: 'Plus hjemtransport og lægefaglig evakuering til faktisk pris, og at selskabet betaler hospitalet direkte.',
        factorsTitle: 'Det påvirker vurderingen',
        f_high: 'Meget høje hospitalspriser for besøgende i landet: gode forsikringer har summer i millioner eller faktiske udgifter.',
        f_mid: 'Privat behandling, som besøgende ofte bruger, er dyr og kan kræve betalingsgaranti.',
        f_eu: 'I Europa giver det blå EU-sygesikringskort delvis adgang til offentlig behandling, men det betaler aldrig hjemtransport eller privat behandling.',
        f_remote: 'Fjernt rejsemål eller ø: evakuering med fly til et egnet hospital kan blive den største udgift.',
        f_age: 'Efter 65 stiger risikoen for hospitalsbehandling, og nogle forsikringer begrænser dækningen eller undtager sygdomme: læs aldersgrænserne.',
        f_long: 'Lang rejse: tjek den maksimale længde pr. rejse, og om dækningen kan forlænges i udlandet.',
        f_adventure: 'Eventyrsport er ofte undtaget uden tilvalg; tjek højde, dybde og krav om guide.',
        f_max: 'Du vil have maksimal beskyttelse: vurderingen hæves et niveau.',
        disclaimer: 'Vejledende vurdering ud fra generelle omkostningsfaktorer. Ikke lægefaglig rådgivning, ikke et tilbud og ingen garanti for, at en sum er nok. Dækning, summer og undtagelser står i IPID og vilkårene for hver forsikring.',
        compare: 'Sammenlign forsikringer til denne rejse',
        errDestination: 'Vælg et rejsemål.'
    },
    mobileCta: 'Sammenlign rejseforsikringer',
    legal: { updated: 'Senest opdateret', eyebrow: 'Juridisk' },
    notFound: { title: 'Siden blev ikke fundet', text: 'Siden, du leder efter, findes ikke eller er flyttet.', home: 'Tilbage til forsiden' }
};
