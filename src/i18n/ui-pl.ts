import type { UI } from './ui';

// Polish interface strings (same shape as the English object in ui.ts).
export const pl: UI = {
    meta: {
        homeTitle: 'Porównywarka ubezpieczeń turystycznych | Voyelis',
        homeDescription:
            'Porównaj ubezpieczenia turystyczne kilku ubezpieczycieli: koszty leczenia, transport medyczny, rezygnacja z podróży i assistance 24/7. Bezpłatnie, bez danych osobowych.',
        skip: 'Przejdź do treści'
    },
    brand: {
        slogan: 'Podróżuj dalej. W pełni chroniony.',
        tagline: 'Porównywarka ubezpieczeń turystycznych, w której ochrona jest ważniejsza niż cena.'
    },
    nav: { compare: 'Porównaj', guides: 'Poradniki', about: 'O nas', insurance: 'Ubezpieczenie turystyczne', simulator: 'Kalkulator kosztów leczenia', cta: 'Zobacz moją cenę', menu: 'Otwórz menu', language: 'Język' },
    langSuggest: { text: 'Ta strona jest też dostępna po polsku.', go: 'Przejdź', dismiss: 'Zamknij' },
    home: {
        eyebrow: 'Porównywarka ubezpieczeń turystycznych',
        title: 'Porównaj ubezpieczenia turystyczne',
        accent: 'od kilku ubezpieczycieli w kilka minut',
        intro: 'Ceny na żywo, limity kosztów leczenia i wyłączenia obok siebie. Bezpłatnie, bez danych osobowych, a cena, którą widzisz, to cena, którą płacisz.',
        trust: ['Bezpłatnie i bez danych osobowych', 'Aktualne ceny kilku ubezpieczycieli', 'Dokumenty polisy przy każdej ofercie'],
        formTitle: 'Zobacz moją cenę',
        broker: 'Polisy sprzedaje HelloSafe, regulowany pośrednik ubezpieczeniowy (ORIAS nr 21008038). Jeśli wykupisz polisę, otrzymujemy prowizję – bez dodatkowych kosztów dla Ciebie.',
        brokerMore: 'Jak zarabia Voyelis',
        stepsEyebrow: 'Jak to działa',
        stepsTitle: 'Trzy kroki,',
        stepsAccent: 'bez papierów',
        steps: [
            ['Opisz podróż', 'Kierunek, daty, wiek podróżnych i, jeśli chcesz, koszt wyjazdu do ochrony od rezygnacji.'],
            ['Porównaj zakres', 'Oferty pojawiają się w kilka sekund i możesz je sortować według zakresu. Transport medyczny, rezygnacja, bagaż i OC obok siebie.'],
            ['Kup w HelloSafe', 'Wybierz ofertę i dokończ zakup w HelloSafe, licencjonowanym pośredniku, który sprzedaje polisę.']
        ],
        whyEyebrow: 'Ochrona przede wszystkim',
        whyTitle: 'Polisa turystyczna jest tyle warta,',
        whyAccent: 'ile w dniu, gdy jej potrzebujesz',
        why: [
            ['Koszty leczenia przed ceną', 'Pobyt w szpitalu w USA, Kanadzie czy Japonii może kosztować więcej niż cała podróż. Sortuj według zakresu, aby najpierw zobaczyć najwyższe sumy.'],
            ['Transport medyczny, który działa', 'Transport do kraju jest często największym pojedynczym kosztem. Pokazujemy, czy jest pokryty według rzeczywistych kosztów, czy do limitu.'],
            ['Wszystkie wyłączenia na wierzchu', 'Każda oferta prowadzi do dokumentu IPID i ogólnych warunków, zanim podejmiesz decyzję.']
        ],
        coversEyebrow: 'Na co patrzeć',
        coversTitle: 'Zakres, który',
        coversAccent: 'naprawdę się liczy',
        covers: [
            ['Koszty leczenia za granicą', 'Szpital, lekarze, operacje i leki. Poza Europą wybieraj wysokie sumy.'],
            ['Transport medyczny i ewakuacja', 'Przewóz do Polski albo do najbliższego odpowiedniego szpitala.'],
            ['Rezygnacja z podróży', 'Zwrot kosztów, których nie odzyskasz, gdy choroba, wypadek lub sytuacja rodzinna uniemożliwi wyjazd.'],
            ['Bagaż i opóźnienia', 'Zgubiony, skradziony lub opóźniony bagaż i rzeczy, które musisz dokupić.'],
            ['OC w życiu prywatnym', 'Szkody, które przypadkiem wyrządzisz innym osobom lub ich mieniu.'],
            ['Assistance 24/7', 'Centrum pomocy, które organizuje leczenie, płaci bezpośrednio szpitalom i mówi w Twoim języku.']
        ],
        typesEyebrow: 'Na każdy wyjazd',
        typesTitle: 'Dobierz polisę do',
        typesAccent: 'swojej podróży',
        types: [
            ['Wakacje', 'Pojedyncze wyjazdy, city breaki i dalekie podróże.', 'leisure'],
            ['Polisa roczna', 'Jedna polisa na wszystkie wyjazdy w roku.', 'annual'],
            ['Wiza Schengen', 'Certyfikaty akceptowane przez konsulaty Schengen.', 'schengen'],
            ['Tylko rezygnacja', 'Chroń to, co już zapłaciłeś.', 'cancellation'],
            ['Studenci i stażyści', 'Studia za granicą, Erasmus i staże.', 'study'],
            ['Cyfrowi nomadzi', 'Długie pobyty i praca zdalna za granicą.', 'nomad']
        ],
        guidesEyebrow: 'Poradniki',
        guidesTitle: 'Zanim',
        guidesAccent: 'wyjedziesz',
        guidesAll: 'Wszystkie poradniki',
        faqTitle: 'Najczęstsze pytania',
        faqs: [
            ['Kto sprzedaje polisy porównywane w Voyelis?', 'HelloSafe (HELLO SAFE SAS), licencjonowany pośrednik ubezpieczeniowy zarejestrowany we Francji w ORIAS pod nr 21008038. Porównujesz bezpłatnie w Voyelis i bezpiecznie kupujesz online w HelloSafe, które obsługuje też płatność i reklamacje. Voyelis to cyfrowa platforma marketingowa i porównawcza, która zbiera oferty.'],
            ['Czy porównanie jest bezpłatne?', 'Tak. Porównanie jest bezpłatne i nie prosimy o imię ani telefon. Po cenie możesz zostawić e-mail, jeśli chcesz przypomnienie. Cena, którą widzisz, to cena, którą płacisz.'],
            ['W jakiej kolejności są oferty?', 'Porównanie zapewnia HelloSafe. Domyślnie oferty są ułożone według ceny, a w każdej chwili możesz sortować według zakresu. Voyelis nie wpływa na kolejność.'],
            ['Czy mogę kupić ubezpieczenie, gdy jestem już za granicą?', 'Niektórzy ubezpieczyciele przyjmują osoby, które już wyjechały, zwykle z okresem karencji. Podaj prawdziwe daty, a porównanie pokaże tylko oferty, które je akceptują.'],
            ['Z kim się kontaktować w razie szkody?', 'Z ubezpieczycielem lub jego centrum assistance, według danych w dokumentach polisy. W sprawach zakupu pomoże HelloSafe.']
        ]
    },
    cta: {
        title: 'Porównaj przed wyjazdem',
        text: 'Powiedz, dokąd jedziesz, kiedy i z kim, i porównaj ochronę dostępną dla Twojej podróży.',
        button: 'Zobacz moją cenę',
        secure: 'Cena, którą widzisz, to cena, którą płacisz.',
        asideTitle: 'Niedługo wyjeżdżasz?',
        asideText: 'Zobacz polisy dostępne na Twój wyjazd i porównaj sumy kosztów leczenia.'
    },
    lead: {
        title: 'Jeszcze nie kupujesz? Odbierz 5%',
        text: 'Zostaw e-mail, a wyślemy Ci to porównanie i kod na 5% zniżki na opłatę serwisową HelloSafe. Bez telefonów, bez newslettera.',
        placeholder: 'Adres e-mail',
        button: 'Wyślij mi kod 5%',
        thanks: 'Gotowe. W skrzynce znajdziesz link do porównania i swój kod.',
        error: 'Podaj prawidłowy adres e-mail.',
        privacy: 'Używamy adresu tylko do wysłania tego porównania i jednego przypomnienia, a po 30 dniach go usuwamy.'
    },
    compare: {
        title: 'Porównaj ubezpieczenia turystyczne',
        description: 'Porównaj ceny i zakres ubezpieczeń turystycznych na żywo: koszty leczenia, transport medyczny, rezygnacja i bagaż. Bezpłatnie, bez danych osobowych.',
        eyebrow: 'Porównaj',
        h1: 'Porównaj ubezpieczenia turystyczne',
        accent: 'na żywo',
        intro: 'Podaj dane podróży, aby zobaczyć dostępne polisy i porównać koszty leczenia, a nie tylko cenę. Wycena i zakup odbywają się tutaj, przez HelloSafe.'
    },
    guides: {
        title: 'Poradniki o ubezpieczeniach turystycznych',
        description: 'Praktyczne poradniki: co obejmuje ubezpieczenie turystyczne, EKUZ, rezygnacja z podróży, polisa roczna, narty i popularne kierunki.',
        eyebrow: 'Poradniki',
        h1: 'Ubezpieczenie turystyczne',
        accent: 'jasno wyjaśnione',
        intro: 'Poradniki prostym językiem: jak wybrać zakres, uniknąć typowych wyłączeń i wiedzieć, co zrobić, gdy coś pójdzie nie tak.',
        all: 'Wszystkie',
        minRead: 'min czytania',
        inThisGuide: 'W tym poradniku',
        faq: 'Najczęstsze pytania',
        keepReading: 'Czytaj dalej',
        breadcrumbHome: 'Strona główna',
        read: 'Przeczytaj poradnik',
        categories: { essentials: 'Podstawy', cancellation: 'Rezygnacja', destinations: 'Kierunki', medical: 'Leczenie', 'trip-types': 'Rodzaje wyjazdów', claims: 'Szkody i problemy', buying: 'Przed zakupem', visas: 'Wizy i wjazd', markets: 'Według kraju zamieszkania' }
    },
    about: {
        title: 'O Voyelis',
        description: 'Voyelis to cyfrowa platforma marketingowa i porównawcza ubezpieczeń turystycznych. Polisy sprzedaje HelloSafe. Kontakt: info@voyelis.com.',
        eyebrow: 'O nas',
        h1: 'Ubezpieczenia turystyczne porównane',
        accent: 'z rozwagą',
        intro: 'Voyelis powstał z prostego przekonania: polisa turystyczna jest warta tyle, ile pomoc, którą dostajesz w dniu, gdy jej potrzebujesz. Dlatego ochrona jest u nas ważniejsza niż cena.',
        p1: 'Voyelis to <strong>cyfrowa platforma marketingowa i informacyjna</strong> o ubezpieczeniach turystycznych, prowadzona przez {operator}, spółkę z grupy Ownizo. Publikujemy praktyczne poradniki i pozwalamy porównać zakres i ceny kilku ubezpieczycieli na jednej stronie, w ośmiu językach.',
        p2: '<strong>Porównujesz tu bezpłatnie, kupujesz bezpiecznie u licencjonowanego pośrednika.</strong> Pokazywane polisy sprzedaje {partnerLegal} („{partner}”), pośrednik ubezpieczeniowy zarejestrowany we Francji w ORIAS pod nr {orias}. Gdy wybierzesz ofertę, zakup, płatność i obsługa odbywają się na platformie {partner}, a umowę zawierasz z ubezpieczycielem wskazanym w ofercie.',
        p3: '{partner} płaci nam za każdą polisę kupioną przez stronę. Nie zmienia to kolejności: porównanie zapewnia HelloSafe, a oferty możesz sortować według ceny lub zakresu.',
        cards: [
            ['Niezależne informacje', 'Poradniki o zakresie, kierunkach i rezygnacji, które pomagają porównywać.'],
            ['Kilku ubezpieczycieli', 'Oferty kilku ubezpieczycieli udostępnione przez HelloSafe.'],
            ['Ochrona przede wszystkim', 'Koszty leczenia porównane obok siebie, z dokumentem IPID i warunkami na wierzchu.'],
            ['Sprzedaje HelloSafe', 'Zakup, płatność i obsługa posprzedażowa na platformie HelloSafe.']
        ],
        contactTitle: 'Kontakt',
        contactText: 'Pytania o stronę lub współpracę? Napisz do nas. W sprawie kupionej polisy skontaktuj się z HelloSafe lub ubezpieczycielem.',
        companyTitle: 'Firma'
    },
    footer: {
        guides: 'Poradniki',
        info: 'Informacje',
        compare: 'Porównaj ubezpieczenia',
        about: 'O nas',
        terms: 'Regulamin (po angielsku)',
        privacy: 'Polityka prywatności (po angielsku)',
        cookies: 'Polityka cookies (po angielsku)',
        notice: 'Nota prawna (po angielsku)',
        cookieSettings: 'Ustawienia cookies',
        disclaimer:
            '{site} jest marką {operator} ({address}) oraz cyfrową platformą marketingową i informacyjną o ubezpieczeniach turystycznych. {site} nie jest ubezpieczycielem, nie sprzedaje ubezpieczeń i nie pośredniczy w pokazywanych umowach. Polisy sprzedaje {partnerLegal} ({partner}), pośrednik ubezpieczeniowy zarejestrowany we Francji w ORIAS pod nr {orias}, u którego odbywa się zakup, płatność i obsługa klienta. {site} otrzymuje od {partner} wynagrodzenie za każdą polisę kupioną przez stronę. Zakres, sumy i wyłączenia każdej polisy są opisane w dokumencie IPID oraz w ogólnych i szczególnych warunkach.',
        rights: 'Wszelkie prawa zastrzeżone.'
    },
    cookie: {
        title: 'Pliki cookies',
        text: 'Używamy tylko niezbędnego przechowywania danych i licznika odwiedzin bez cookies. Za Twoją zgodą zapisujemy też identyfikator sesji do statystyk i możemy używać cookies marketingowych do pomiaru kampanii. Wybór możesz zmienić w każdej chwili.',
        policy: 'Polityka cookies',
        customize: 'Dostosuj',
        reject: 'Odrzuć',
        accept: 'Akceptuj wszystkie',
        prefs: 'Ustawienia cookies',
        necessary: 'Niezbędne',
        necessaryText: 'Zapisują Twój wybór i utrzymują działanie strony. Zawsze włączone.',
        analytics: 'Statystyki',
        analyticsText: 'Zbiorczy pomiar korzystania ze strony.',
        marketing: 'Marketing',
        marketingText: 'Pomiar kampanii i reklamy na innych platformach.',
        rejectAll: 'Odrzuć wszystkie',
        save: 'Zapisz wybór',
        manage: 'Zarządzaj cookies'
    },
    pwa: {
        install: 'Zainstaluj aplikację',
        installShort: 'Zainstaluj',
        iosTitle: 'Dodaj Voyelis do ekranu początkowego',
        iosSteps: ['Stuknij przycisk Udostępnij w Safari', 'Wybierz „Do ekranu początkowego”', 'Stuknij „Dodaj”'],
        close: 'Zamknij'
    },
    article: {
        author: 'Redakcja Voyelis',
        reviewed: 'Zaktualizowano',
        published: 'Opublikowano',
        sources: 'Źródła i dalsza lektura',
        sourcesNote: 'Przepisy i ceny się zmieniają: przed wyjazdem zawsze sprawdź oficjalne źródło i dokumenty polisy (IPID i warunki).',
        disclosureTitle: 'Jak zarabia Voyelis',
        disclosureText: 'Porównujesz bezpłatnie w Voyelis i kupujesz bezpiecznie w HelloSafe, licencjonowanym pośredniku, który sprzedaje polisy. Oferty przychodzą na żywo z HelloSafe, które płaci nam prowizję za każdą polisę kupioną przez stronę. Porównanie pokazuje oferty, które HelloSafe udostępnia na Twój wyjazd, a nie wszystkie polisy na rynku. Możesz sortować według ceny lub zakresu; Voyelis nie wpływa na kolejność.',
        disclosureLink: 'O Voyelis'
    },
    insurance: {
        title: 'Ubezpieczenie turystyczne według profilu podróżnego',
        description: 'Ubezpieczenie turystyczne dla rodzin, seniorów, studentów, cyfrowych nomadów, długich wyjazdów i sportów ekstremalnych: na co uważać i porównanie na żywo.',
        eyebrow: 'Ubezpieczenie turystyczne',
        h1: 'Ochrona dopasowana',
        accent: 'do tego, jak podróżujesz',
        intro: 'Każdy profil ma swoje ryzyka: wiek, długość pobytu, aktywności, dzieci. Wybierz swój, aby zobaczyć, na co uważać, i porównać dostępne oferty.',
        cardCta: 'Zobacz i porównaj',
        formEyebrow: 'Porównanie na żywo',
        formTitle: 'Porównaj oferty dla tego profilu',
        formIntro: 'Porównywarka otwiera się, gdy to możliwe, na rodzaju podróży właściwym dla tego profilu. Podaj kierunek, daty i wiek, aby zobaczyć oferty i porównać koszty leczenia.',
        guidesTitle: 'Powiązane poradniki'
    },
    simulator: {
        title: 'Kalkulator sumy kosztów leczenia w ubezpieczeniu turystycznym',
        seoTitle: 'Kalkulator kosztów leczenia za granicą',
        description: 'Oszacuj, jakiej sumy kosztów leczenia szukać w ubezpieczeniu turystycznym, według kierunku, długości wyjazdu, wieku i aktywności. Narzędzie informacyjne.',
        eyebrow: 'Kalkulator',
        h1: 'Jakiej sumy kosztów leczenia',
        accent: 'szukać?',
        intro: 'Odpowiedz na cztery pytania, aby poznać orientacyjną sumę kosztów leczenia i czynniki ważne dla Twojej podróży. Nic nie zapisujemy i nie prosimy o dane osobowe.',
        destination: 'Główny kierunek',
        destinationPick: 'Wybierz kraj',
        duration: 'Długość wyjazdu (dni)',
        age: 'Wiek najstarszego podróżnego',
        activities: 'Aktywności',
        activitiesNone: 'Zwykła turystyka',
        activitiesAdventure: 'Sporty wysokiego ryzyka (narty, nurkowanie, trekking…)',
        preference: 'Preferowany poziom ochrony',
        prefEssential: 'Podstawowy',
        prefBalanced: 'Zrównoważony',
        prefMaximum: 'Maksymalny',
        submit: 'Oblicz',
        resultTitle: 'Orientacyjna suma kosztów leczenia',
        resultIntro: 'Na podstawie odpowiedzi szukaj polis z co najmniej:',
        unlimited: 'Bez limitu lub według rzeczywistych kosztów',
        repatriation: 'Do tego transport medyczny i ewakuacja według rzeczywistych kosztów oraz bezpośrednia płatność za szpital przez ubezpieczyciela.',
        factorsTitle: 'Co wpływa na tę ocenę',
        f_high: 'Bardzo wysokie ceny szpitali dla turystów w tym kraju: dobre polisy mają sumy w milionach lub według rzeczywistych kosztów.',
        f_mid: 'Prywatna opieka, z której często korzystają turyści, jest droga i może wymagać gwarancji płatności.',
        f_eu: 'W Europie publiczna opieka jest częściowo dostępna z kartą EKUZ, ale karta nigdy nie pokrywa transportu do kraju ani prywatnego leczenia.',
        f_remote: 'Odległy kierunek lub wyspa: ewakuacja lotnicza do odpowiedniego szpitala może być największym kosztem.',
        f_age: 'Po 65. roku życia rośnie ryzyko hospitalizacji, a niektóre polisy obniżają sumy lub wyłączają choroby: sprawdź limity wieku.',
        f_long: 'Długi wyjazd: sprawdź maksymalną długość podróży i czy ochronę można przedłużyć za granicą.',
        f_adventure: 'Sporty wysokiego ryzyka są często wyłączone bez dodatkowej opcji; sprawdź wysokość, głębokość i wymóg instruktora.',
        f_max: 'Wybierasz maksymalną ochronę: ocena rośnie o jeden poziom.',
        disclaimer: 'Orientacyjna ocena oparta na ogólnych czynnikach kosztowych. To nie porada medyczna ani oferta i nie gwarantuje, że dana suma wystarczy. Zakres, sumy i wyłączenia każdej polisy są w dokumencie IPID i warunkach.',
        compare: 'Porównaj polisy na ten wyjazd',
        errDestination: 'Wybierz kraj docelowy.'
    },
    mobileCta: 'Porównaj ubezpieczenia',
    legal: { updated: 'Ostatnia aktualizacja', eyebrow: 'Informacje prawne' },
    notFound: { title: 'Nie znaleziono strony', text: 'Strona, której szukasz, nie istnieje lub została przeniesiona.', home: 'Wróć na stronę główną' }
};
