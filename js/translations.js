/* =====================================================================
   TRANSLATIONS.JS  —  ITALIAN & RUSSIAN TEXTS (+ assistant answers)
   ---------------------------------------------------------------------
   How it works:
   - Every text on the page has a label in index.html, for example
       <h1 data-i18n="hero_title">Be happy...</h1>
   - Below, the same label "hero_title" has the Italian and the Russian
     version. To change a translation, change the text between quotes.
   - Keep the quotes "..." and the comma at the end of each line.
   - If a label is missing here, the English text is shown instead.

   Parts of this file:
     A. ENGLISH  — only the assistant answers (the page English is in index.html)
     B. ITALIAN  — everything
     C. RUSSIAN  — everything
   ===================================================================== */

window.TRANSLATIONS = {

  /* =====================================================================
     A. ENGLISH — ASSISTANT ANSWERS
     {single} {couples} {programme} {sessions} = prices from config.js
     {book} = your booking link   {email} = your email
     ===================================================================== */
  en: {
    chip_price: "Prices",
    chip_book: "Book a call",
    chip_online: "Online or London?",
    chip_lang: "Languages",
    bot_welcome: "Hello! I'm Gala's assistant. I can answer quick questions about coaching, prices and booking. What would you like to know?",
    bot_fallback: "Thank you for your question. Gala will be happy to answer personally: <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">book a free 20-minute call</a> or write to <a href=\"mailto:{email}\">{email}</a>.",
    bot_crisis: "I'm really sorry you are feeling this way. Please reach out for immediate support: in the UK call <strong>999</strong> or Samaritans on <strong>116 123</strong> (free, 24/7). Elsewhere, please call your local emergency number. Coaching is not a crisis service, but you do not have to face this alone.",
    bot_price: "Single session (60 min): from {single}. Couples session (75 min): from {couples}. Transformation programme ({sessions} sessions): from {programme}. The first 20-minute discovery call is always free.",
    bot_book: "You can choose a date and time directly in Gala's calendar: <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">open the booking calendar</a>. You'll get an email confirmation straight away.",
    bot_free: "Yes — the 20-minute discovery call is free and without obligation. <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">Book it here</a>.",
    bot_online: "Sessions take place by video call worldwide, or in person in London.",
    bot_lang: "Gala coaches in English, Italian and Russian.",
    bot_couple: "Gala works with couples at every stage: before or after children, through difficulties, and across different cultures. A couples session is 75 minutes, from {couples}.",
    bot_rel: "Relationship coaching helps you understand whether a relationship is right for you, how to repair it, or how to find the right partner. <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">Start with a free call</a>.",
    bot_motiv: "Together you identify what really distracts you, remove it and build habits that move you towards your goals — with structure and accountability.",
    bot_self: "If you feel unhappy or lost, the first step is understanding why. Gala's science-based approach helps you reconnect with yourself and find inner peace — on the inside, not just the outside.",
    bot_therapy: "Coaching is not therapy and does not replace medical or psychological treatment. If you are struggling with your mental health, please speak to your doctor. Coaching works best when you want to understand yourself and create change.",
    bot_confid: "Everything you share is completely confidential.",
    bot_cancel: "You can reschedule or cancel free of charge up to 24 hours before, using the link in your confirmation email.",
    bot_about: "Gala is a London-based life coach and transformation mentor with an international life (Milan, Madrid, Switzerland, London), a First-Class MSc in Finance and Accounting and a passion for the science of human behaviour.",
    bot_contact: "Write to <a href=\"mailto:{email}\">{email}</a> or use the contact form at the bottom of the page. Gala replies within 24 hours on working days.",
    bot_hello: "Hello! How can I help you today? You can ask about prices, booking, languages or the coaching areas."
  },

  /* =====================================================================
     B. ITALIAN  (italiano)
     ===================================================================== */
  it: {
    meta_title: "Gala Antonini | Life Coach e Mentore di Trasformazione · Londra e online",
    meta_desc: "Life coaching scientifico con Gala Antonini, a Londra e online. Relazioni, motivazione, pace interiore. In italiano, inglese e russo.",
    skip: "Vai al contenuto",

    /* --- 1. Menu --- */
    nav_approach: "Approccio",
    nav_services: "Servizi",
    nav_investment: "Prezzi",
    nav_about: "Chi sono",
    nav_faq: "FAQ",
    nav_contact: "Contatti",
    nav_book: "Chiamata gratuita",

    /* --- 2. Hero --- */
    hero_eyebrow: "Life coach · Mentore di trasformazione · Londra e online",
    hero_title: "Sii felice.<br><em>Non solo in apparenza.</em>",
    hero_lead: "Un coaching basato sulla scienza per chi è pronto a capire sé stesso, trasformarsi dall'interno e costruire una vita — e delle relazioni — davvero sue.",
    hero_cta: "Prenota una chiamata conoscitiva gratuita",
    hero_cta2: "Scopri i servizi",
    hero_langs: "Sessioni in English, Italiano e Русский",

    /* --- 3. Approach --- */
    approach_eyebrow: "L'approccio",
    approach_title: "Il vero cambiamento nasce dalla comprensione",
    approach_p1: "Molte persone sembrano serene all'esterno, ma dentro si sentono perse, inquiete o insoddisfatte. Il mio lavoro inizia proprio lì: dal perché. Attingendo alla ricerca in psicologia, scienze comportamentali e neuroscienze, scopriamo gli schemi che ti bloccano — e li sostituiamo con altri che ti fanno avanzare.",
    approach_p2: "Niente cliché, niente soluzioni rapide. Solo chiarezza, strumenti basati su evidenze scientifiche e uno spazio riservato e stabile per diventare la persona che vuoi davvero essere.",
    pillar1_t: "Basato sulla scienza",
    pillar1_p: "Metodi fondati su studi scientifici su comportamento, abitudini e benessere.",
    pillar2_t: "Profondamente personale",
    pillar2_p: "I tuoi valori, la tua storia, i tuoi obiettivi — non la versione di qualcun altro di una bella vita.",
    pillar3_t: "Davvero internazionale",
    pillar3_p: "Una vita tra Milano, Madrid, la Svizzera e Londra. Tre lingue, una sola comprensione.",

    /* --- 4. Services --- */
    services_eyebrow: "Come posso aiutarti",
    services_title: "Aree di coaching",
    s1_t: "Trasformazione personale",
    s1_p: "Se la vita ti sembra piatta o \"non del tutto giusta\", scopriamo il perché — e progettiamo il cambiamento. Una trasformazione guidata verso una versione di te più serena, lucida e autentica.",
    s2_t: "Relazioni e amore",
    s2_p: "Questa relazione è giusta per te? Vale la pena salvarla — e come? Oppure come trovare finalmente il partner giusto? Acquisisci la chiarezza per scegliere con sicurezza.",
    s3_t: "Coppia e genitorialità",
    s3_p: "Il matrimonio cambia dopo un figlio — e cambia anche senza. Ritrovatevi come partner, affrontate insieme le difficoltà e costruite una famiglia che funzioni per entrambi.",
    s4_t: "Coppie interculturali e vita all'estero",
    s4_p: "Culture, lingue e famiglie diverse sotto lo stesso tetto; seguire il partner in un nuovo paese. Trasforma l'attrito della differenza in una forza condivisa.",
    s5_t: "Motivazione e concentrazione",
    s5_p: "Individua ciò che ti distrae davvero, eliminalo e costruisci le abitudini che ti portano verso i tuoi obiettivi — con struttura, responsabilità e slancio.",
    s6_t: "Ritrovare sé stessi e la pace interiore",
    s6_p: "Smetti di vivere secondo le aspettative degli altri. Riconnettiti con chi sei, con ciò che conta per te e con ciò che ti rende felice davvero — non solo in apparenza.",

    /* --- 5. How it works --- */
    process_eyebrow: "Il percorso",
    process_title: "Come funziona",
    step1_t: "Chiamata conoscitiva gratuita",
    step1_p: "20 minuti per parlare di dove sei e di dove vuoi arrivare. Senza impegno.",
    step2_t: "Comprensione",
    step2_p: "Esploriamo le ragioni di come ti senti e agisci — gli schemi sotto la superficie.",
    step3_t: "Trasformazione",
    step3_p: "Passi pratici, ispirati alla scienza, tra una sessione e l'altra, su misura per la tua vita.",
    step4_t: "Una vita davvero tua",
    step4_p: "Un cambiamento duraturo che senti — non solo che mostri.",

    /* --- 6. Investment / prices --- */
    inv_eyebrow: "Investimento",
    inv_title: "Come lavorare insieme",
    inv_sub: "In videochiamata ovunque nel mondo, oppure di persona a Londra.",
    price_from: "da",
    p1_t: "Sessione singola",
    p1_note: "60 minuti · online o a Londra",
    p1_l1: "Coaching individuale mirato",
    p1_l2: "Azioni concrete da portare con te",
    p1_l3: "Ideale per una sfida specifica",
    book_now: "Prenota ora",
    p2_badge: "Il più trasformativo",
    p2_t: "Percorso di trasformazione",
    p2_note: "sessioni · in circa 3 mesi",
    p2_l1: "Un piano personale costruito sui tuoi obiettivi",
    p2_l2: "Strumenti ed esercizi basati sulla scienza",
    p2_l3: "Supporto via email tra le sessioni",
    p2_cta: "Inizia con una chiamata gratuita",
    p3_t: "Sessione di coppia",
    p3_note: "75 minuti · entrambi i partner",
    p3_l1: "Comunicazione e riconnessione",
    p3_l2: "Genitorialità e cambiamenti familiari",
    p3_l3: "Coppie interculturali",
    inv_foot: "Non sai quale scegliere? La chiamata conoscitiva di 20 minuti è sempre gratuita.",

    /* --- 7. About --- */
    about_eyebrow: "Chi sono",
    about_title: "Ciao, sono Gala",
    about_p1: "La vita mi ha portata attraverso molti paesi e culture, da Milano e Madrid alla Svizzera e a Londra, dove vivo oggi. Lungo il cammino ho imparato nuove lingue, conosciuto mentalità e stili di vita diversi e imparato a sentirmi a casa ovunque fossi. Ogni trasferimento mi ha insegnato ciò che nessun libro può insegnare: la felicità non è un luogo né un'apparenza. È uno stato interiore che si può imparare a costruire.",
    about_p2: "Il mio percorso professionale abbraccia settori molto diversi, dagli eventi internazionali agli investimenti e allo sviluppo immobiliare, dalla contabilità e la finanza ai settori tecnologico e marittimo. Ho una laurea in Economia Aziendale e un Master of Science in Finanza e Contabilità con il massimo dei voti (First Class) presso una delle principali università di Londra.",
    about_p3: "Sono anche artista e scrittrice. La crescita personale è da sempre la mia passione e dedico parte del mio tempo ad accompagnare e sostenere le persone nelle sfide della vita. Oggi unisco una mente analitica, una vita internazionale e una profonda passione per la scienza del comportamento umano. Il mio lavoro è aiutarti a ritrovare chi sei davvero, costruire una sicurezza duratura e creare una vita che stia bene dentro quanto sembra bella fuori.",
    about_cta: "Parliamone",

    /* --- 9. Booking --- */
    book_eyebrow: "Prenotazioni",
    book_title: "Scegli l'orario che preferisci",
    book_p: "Scegli data e ora nel mio calendario online. Riceverai subito una conferma via email con il link della videochiamata e un promemoria prima dell'incontro. Gli orari sono mostrati nel tuo fuso orario.",
    book_b1: "Chiamata conoscitiva gratuita · 20 min",
    book_b2: "Sessione di coaching · 60 min",
    book_b3: "Sessione di coppia · 75 min",
    book_note: "Preferisci scrivere prima? Usa il modulo di contatto qui sotto.",

    /* --- 10. FAQ --- */
    faq_eyebrow: "Domande",
    faq_title: "Domande frequenti",
    q1: "Qual è la differenza tra coaching e terapia?",
    a1: "Il coaching si concentra sul presente e sul futuro: comprendere i tuoi schemi e creare il cambiamento. Non sostituisce trattamenti medici o psicologici. Se sei in crisi, contatta il tuo medico o un servizio di emergenza locale.",
    q2: "Lavori online?",
    a2: "Sì. La maggior parte delle sessioni si svolge in videochiamata, quindi lavoro con clienti in tutto il mondo. Le sessioni di persona sono disponibili a Londra.",
    q3: "In quali lingue fai coaching?",
    a3: "Inglese, italiano e russo.",
    q4: "È tutto riservato?",
    a4: "Assolutamente. Ciò di cui parliamo resta tra noi.",
    q5: "Come si paga?",
    a5: "Dopo la chiamata conoscitiva gratuita riceverai un link di pagamento sicuro. Le sessioni si pagano in anticipo.",
    q6: "Posso spostare o annullare?",
    a6: "Sì — gratuitamente fino a 24 ore prima della sessione, tramite il link nella email di conferma.",

    /* --- 11. Contact --- */
    contact_eyebrow: "Contatti",
    contact_title: "Iniziamo a parlarne",
    contact_p: "Scrivimi in italiano, inglese o russo. Rispondo personalmente entro 24 ore nei giorni lavorativi.",
    f_name: "Il tuo nome",
    f_email: "Email",
    f_topic: "Mi interessa",
    f_other: "Altro",
    f_msg: "Messaggio",
    f_consent: "Acconsento all'uso dei miei dati per rispondere alla mia richiesta (vedi l'informativa sulla privacy).",
    f_send: "Invia messaggio",

    /* --- 12. Footer --- */
    footer_tag: "Life coaching e trasformazione · Londra e online",
    footer_privacy: "Informativa sulla privacy",

    /* --- 13. Assistant --- */
    as_open: "Domande? Chiedi a me",
    as_title: "L'assistente di Gala",
    as_ph: "Scrivi la tua domanda…",
    as_send: "Chiedi",
    chip_price: "Prezzi",
    chip_book: "Prenota",
    chip_online: "Online o Londra?",
    chip_lang: "Lingue",
    bot_welcome: "Ciao! Sono l'assistente di Gala. Posso rispondere a domande veloci su coaching, prezzi e prenotazioni. Cosa vorresti sapere?",
    bot_fallback: "Grazie per la domanda. Gala sarà felice di risponderti personalmente: <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">prenota una chiamata gratuita di 20 minuti</a> oppure scrivi a <a href=\"mailto:{email}\">{email}</a>.",
    bot_crisis: "Mi dispiace molto che tu stia così. Chiedi subito aiuto: in Italia chiama il <strong>112</strong> o Telefono Amico <strong>02 2327 2327</strong>; nel Regno Unito il <strong>999</strong> o Samaritans <strong>116 123</strong>. Il coaching non è un servizio di emergenza, ma non devi affrontare tutto da solo/a.",
    bot_price: "Sessione singola (60 min): da {single}. Sessione di coppia (75 min): da {couples}. Percorso di trasformazione ({sessions} sessioni): da {programme}. La prima chiamata conoscitiva di 20 minuti è sempre gratuita.",
    bot_book: "Puoi scegliere data e ora direttamente nel calendario di Gala: <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">apri il calendario</a>. Riceverai subito una conferma via email.",
    bot_free: "Sì — la chiamata conoscitiva di 20 minuti è gratuita e senza impegno. <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">Prenotala qui</a>.",
    bot_online: "Le sessioni si svolgono in videochiamata in tutto il mondo, oppure di persona a Londra.",
    bot_lang: "Gala fa coaching in inglese, italiano e russo.",
    bot_couple: "Gala lavora con le coppie in ogni fase: prima o dopo i figli, nei momenti difficili e tra culture diverse. La sessione di coppia dura 75 minuti, da {couples}.",
    bot_rel: "Il coaching relazionale ti aiuta a capire se una relazione è giusta per te, come ripararla o come trovare il partner giusto. <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">Inizia con una chiamata gratuita</a>.",
    bot_motiv: "Insieme individuate ciò che ti distrae davvero, lo eliminate e costruite abitudini che ti avvicinano ai tuoi obiettivi — con struttura e responsabilità.",
    bot_self: "Se ti senti infelice o perso/a, il primo passo è capire perché. L'approccio scientifico di Gala ti aiuta a ritrovare te stesso/a e la pace interiore — dentro, non solo fuori.",
    bot_therapy: "Il coaching non è terapia e non sostituisce trattamenti medici o psicologici. Se stai attraversando difficoltà di salute mentale, parlane con il tuo medico. Il coaching funziona meglio quando vuoi capirti e creare un cambiamento.",
    bot_confid: "Tutto ciò che condividi è completamente riservato.",
    bot_cancel: "Puoi spostare o annullare gratuitamente fino a 24 ore prima, tramite il link nella email di conferma.",
    bot_about: "Gala è una life coach e mentore di trasformazione con base a Londra, con una vita internazionale (Milano, Madrid, Svizzera, Londra), un Master in Finanza e Contabilità con il massimo dei voti e una passione per la scienza del comportamento umano.",
    bot_contact: "Scrivi a <a href=\"mailto:{email}\">{email}</a> oppure usa il modulo in fondo alla pagina. Gala risponde entro 24 ore nei giorni lavorativi.",
    bot_hello: "Ciao! Come posso aiutarti? Puoi chiedere di prezzi, prenotazioni, lingue o aree di coaching."
  },

  /* =====================================================================
     C. RUSSIAN  (русский)
     ===================================================================== */
  ru: {
    meta_title: "Гала Антонини | Лайф-коуч и наставник трансформации · Лондон и онлайн",
    meta_desc: "Научно обоснованный лайф-коучинг с Галой Антонини в Лондоне и онлайн. Отношения, мотивация, внутренний покой. На русском, английском и итальянском.",
    skip: "Перейти к содержанию",

    /* --- 1. Menu --- */
    nav_approach: "Подход",
    nav_services: "Услуги",
    nav_investment: "Цены",
    nav_about: "Обо мне",
    nav_faq: "Вопросы",
    nav_contact: "Контакты",
    nav_book: "Бесплатный звонок",

    /* --- 2. Hero --- */
    hero_eyebrow: "Лайф-коуч · Наставник трансформации · Лондон и онлайн",
    hero_title: "Будьте счастливы.<br><em>А не просто выглядите счастливыми.</em>",
    hero_lead: "Научно обоснованный коучинг для тех, кто готов понять себя, измениться изнутри и построить жизнь — и отношения — которые действительно ощущаются своими.",
    hero_cta: "Записаться на бесплатную консультацию",
    hero_cta2: "Посмотреть услуги",
    hero_langs: "Сессии на English, Italiano и русском",

    /* --- 3. Approach --- */
    approach_eyebrow: "Подход",
    approach_title: "Настоящие перемены начинаются с понимания",
    approach_p1: "Многие люди снаружи выглядят довольными, а внутри чувствуют растерянность, тревогу или неудовлетворённость. Моя работа начинается именно там — с вопроса «почему». Опираясь на исследования в психологии, поведенческих науках и нейронауке, мы находим шаблоны, которые держат вас на месте, — и заменяем их теми, что ведут вперёд.",
    approach_p2: "Без клише и быстрых решений. Только ясность, научно обоснованные инструменты и надёжное конфиденциальное пространство, чтобы стать тем человеком, которым вы действительно хотите быть.",
    pillar1_t: "На основе науки",
    pillar1_p: "Методы, основанные на научных исследованиях поведения, привычек и благополучия.",
    pillar2_t: "Глубоко индивидуально",
    pillar2_p: "Ваши ценности, ваша история, ваши цели — а не чужое представление о хорошей жизни.",
    pillar3_t: "По-настоящему международно",
    pillar3_p: "Жизнь между Миланом, Мадридом, Швейцарией и Лондоном. Три языка — одно понимание.",

    /* --- 4. Services --- */
    services_eyebrow: "Чем я могу помочь",
    services_title: "Направления коучинга",
    s1_t: "Личная трансформация",
    s1_p: "Если жизнь кажется пресной или «не совсем той», мы выясним почему — и спроектируем перемены. Сопровождаемая трансформация к более спокойной, ясной и настоящей версии себя.",
    s2_t: "Отношения и любовь",
    s2_p: "Подходят ли вам эти отношения? Стоит ли их сохранять — и как? Или как наконец встретить своего человека? Обретите ясность, чтобы выбирать уверенно.",
    s3_t: "Пара и родительство",
    s3_p: "Брак меняется после рождения ребёнка — и меняется без детей тоже. Вновь найдите друг друга как партнёры, вместе пройдите через трудности и создайте семью, в которой хорошо обоим.",
    s4_t: "Межкультурные пары и жизнь за границей",
    s4_p: "Разные культуры, языки и семьи под одной крышей; переезд в новую страну вслед за партнёром. Превратите трение различий в общую силу.",
    s5_t: "Мотивация и фокус",
    s5_p: "Определите, что на самом деле вас отвлекает, уберите это и выстройте привычки, которые ведут к вашим целям, — со структурой, ответственностью и импульсом.",
    s6_t: "Найти себя и внутренний покой",
    s6_p: "Перестаньте жить по чужим ожиданиям. Восстановите связь с тем, кто вы есть, что для вас ценно и что делает вас по-настоящему — а не внешне — счастливыми.",

    /* --- 5. How it works --- */
    process_eyebrow: "Путь",
    process_title: "Как это работает",
    step1_t: "Бесплатная консультация",
    step1_p: "20 минут, чтобы поговорить о том, где вы сейчас и куда хотите прийти. Без обязательств.",
    step2_t: "Понимание",
    step2_p: "Мы исследуем причины того, что вы чувствуете и как поступаете, — шаблоны под поверхностью.",
    step3_t: "Трансформация",
    step3_p: "Практические шаги на основе науки между сессиями, адаптированные под вашу жизнь.",
    step4_t: "Своя жизнь",
    step4_p: "Устойчивые перемены, которые вы чувствуете, — а не только показываете.",

    /* --- 6. Investment / prices --- */
    inv_eyebrow: "Инвестиции",
    inv_title: "Форматы работы",
    inv_sub: "Видеозвонок из любой точки мира или лично в Лондоне.",
    price_from: "от",
    p1_t: "Разовая сессия",
    p1_note: "60 минут · онлайн или в Лондоне",
    p1_l1: "Индивидуальный сфокусированный коучинг",
    p1_l2: "Чёткие шаги после сессии",
    p1_l3: "Идеально для конкретного запроса",
    book_now: "Записаться",
    p2_badge: "Максимальная трансформация",
    p2_t: "Программа трансформации",
    p2_note: "сессий · примерно за 3 месяца",
    p2_l1: "Личный план, построенный вокруг ваших целей",
    p2_l2: "Научно обоснованные инструменты и упражнения",
    p2_l3: "Поддержка по email между сессиями",
    p2_cta: "Начать с бесплатного звонка",
    p3_t: "Сессия для пары",
    p3_note: "75 минут · оба партнёра",
    p3_l1: "Общение и восстановление близости",
    p3_l2: "Родительство и перемены в семье",
    p3_l3: "Межкультурные пары",
    inv_foot: "Не уверены, что выбрать? 20-минутная консультация всегда бесплатна.",

    /* --- 7. About --- */
    about_eyebrow: "Обо мне",
    about_title: "Здравствуйте, я Гала",
    about_p1: "Жизнь провела меня через многие страны и культуры — от Милана и Мадрида до Швейцарии и Лондона, где я живу сегодня. На этом пути я выучила новые языки, познакомилась с разными менталитетами и образами жизни и научилась чувствовать себя дома, где бы я ни была. Каждый переезд научил меня тому, чему не научит ни одна книга: счастье — это не место и не внешний образ. Это внутреннее состояние, которое можно научиться создавать.",
    about_p2: "Мой профессиональный опыт охватывает самые разные отрасли: от международных мероприятий до инвестиций в недвижимость и девелопмента, от бухгалтерии и финансов до технологического и морского секторов. У меня степень бакалавра делового администрирования и магистр наук в области финансов и бухгалтерского учёта с отличием (First Class) одного из ведущих университетов Лондона.",
    about_p3: "Я также художница и писательница. Личностный рост всегда был моей страстью, и часть своего времени я посвящаю наставничеству и поддержке людей в жизненных трудностях. Сегодня я объединяю аналитический ум, международный жизненный опыт и глубокий интерес к науке о человеческом поведении. Моя работа — помочь вам вновь обрести себя, выстроить устойчивую уверенность и создать жизнь, которая ощущается так же хорошо внутри, как выглядит снаружи.",
    about_cta: "Давайте поговорим",

    /* --- 9. Booking --- */
    book_eyebrow: "Запись",
    book_title: "Выберите удобное время",
    book_p: "Выберите дату и время в моём онлайн-календаре. Вы сразу получите подтверждение по email со ссылкой на видеозвонок и напоминание перед встречей. Время показывается в вашем часовом поясе.",
    book_b1: "Бесплатная консультация · 20 мин",
    book_b2: "Коучинг-сессия · 60 мин",
    book_b3: "Сессия для пары · 75 мин",
    book_note: "Хотите сначала написать? Воспользуйтесь формой ниже.",

    /* --- 10. FAQ --- */
    faq_eyebrow: "Вопросы",
    faq_title: "Частые вопросы",
    q1: "Чем коучинг отличается от терапии?",
    a1: "Коучинг сосредоточен на настоящем и будущем: понимании ваших шаблонов и создании перемен. Он не заменяет медицинское или психологическое лечение. Если вы в кризисе, обратитесь к врачу или в местную экстренную службу.",
    q2: "Вы работаете онлайн?",
    a2: "Да. Большинство сессий проходит по видеосвязи, поэтому я работаю с клиентами по всему миру. Личные встречи возможны в Лондоне.",
    q3: "На каких языках проходит коучинг?",
    a3: "На английском, итальянском и русском.",
    q4: "Всё конфиденциально?",
    a4: "Полностью. Всё, что мы обсуждаем, остаётся между нами.",
    q5: "Как оплатить?",
    a5: "После бесплатной консультации вы получите безопасную ссылку на оплату. Сессии оплачиваются заранее.",
    q6: "Можно перенести или отменить?",
    a6: "Да — бесплатно не позднее чем за 24 часа до сессии, по ссылке в письме-подтверждении.",

    /* --- 11. Contact --- */
    contact_eyebrow: "Контакты",
    contact_title: "Давайте начнём разговор",
    contact_p: "Пишите мне на русском, английском или итальянском. Я лично отвечаю в течение 24 часов в рабочие дни.",
    f_name: "Ваше имя",
    f_email: "Email",
    f_topic: "Меня интересует",
    f_other: "Другое",
    f_msg: "Сообщение",
    f_consent: "Я согласен(на) на использование моих данных для ответа на запрос (см. политику конфиденциальности).",
    f_send: "Отправить",

    /* --- 12. Footer --- */
    footer_tag: "Лайф-коучинг и трансформация · Лондон и онлайн",
    footer_privacy: "Политика конфиденциальности",

    /* --- 13. Assistant --- */
    as_open: "Есть вопросы? Спросите",
    as_title: "Помощник Галы",
    as_ph: "Напишите ваш вопрос…",
    as_send: "Спросить",
    chip_price: "Цены",
    chip_book: "Записаться",
    chip_online: "Онлайн или Лондон?",
    chip_lang: "Языки",
    bot_welcome: "Здравствуйте! Я помощник Галы. Могу ответить на короткие вопросы о коучинге, ценах и записи. Что вас интересует?",
    bot_fallback: "Спасибо за вопрос. Гала с радостью ответит лично: <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">запишитесь на бесплатный 20-минутный звонок</a> или напишите на <a href=\"mailto:{email}\">{email}</a>.",
    bot_crisis: "Мне очень жаль, что вам так тяжело. Пожалуйста, обратитесь за помощью прямо сейчас: в Великобритании — <strong>999</strong> или Samaritans <strong>116 123</strong> (бесплатно, круглосуточно); в других странах — местный номер экстренной помощи. Коучинг не является экстренной службой, но вы не одни.",
    bot_price: "Разовая сессия (60 мин): от {single}. Сессия для пары (75 мин): от {couples}. Программа трансформации ({sessions} сессий): от {programme}. Первая 20-минутная консультация всегда бесплатна.",
    bot_book: "Вы можете выбрать дату и время прямо в календаре Галы: <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">открыть календарь</a>. Подтверждение придёт на email сразу.",
    bot_free: "Да — 20-минутная консультация бесплатна и ни к чему не обязывает. <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">Записаться здесь</a>.",
    bot_online: "Сессии проходят по видеосвязи по всему миру или лично в Лондоне.",
    bot_lang: "Гала проводит коучинг на английском, итальянском и русском.",
    bot_couple: "Гала работает с парами на любом этапе: до и после рождения детей, в трудные периоды и в межкультурных союзах. Сессия для пары — 75 минут, от {couples}.",
    bot_rel: "Коучинг отношений помогает понять, подходят ли вам эти отношения, как их восстановить или как найти своего человека. <a href=\"{book}\" target=\"_blank\" rel=\"noopener\">Начните с бесплатного звонка</a>.",
    bot_motiv: "Вместе вы определите, что на самом деле отвлекает, уберёте это и выстроите привычки, которые ведут к целям, — со структурой и ответственностью.",
    bot_self: "Если вы чувствуете себя несчастными или потерянными, первый шаг — понять почему. Научный подход Галы помогает вновь найти себя и внутренний покой — внутри, а не только снаружи.",
    bot_therapy: "Коучинг — это не терапия и не заменяет медицинское или психологическое лечение. Если вам трудно с психическим здоровьем, обратитесь к врачу. Коучинг лучше всего работает, когда вы хотите понять себя и изменить жизнь.",
    bot_confid: "Всё, чем вы делитесь, полностью конфиденциально.",
    bot_cancel: "Перенести или отменить можно бесплатно не позднее чем за 24 часа, по ссылке в письме-подтверждении.",
    bot_about: "Гала — лайф-коуч и наставник трансформации в Лондоне, с международным опытом жизни (Милан, Мадрид, Швейцария, Лондон), магистерской степенью по финансам с отличием и страстью к науке о человеческом поведении.",
    bot_contact: "Напишите на <a href=\"mailto:{email}\">{email}</a> или воспользуйтесь формой внизу страницы. Гала отвечает в течение 24 часов в рабочие дни.",
    bot_hello: "Здравствуйте! Чем могу помочь? Спросите о ценах, записи, языках или направлениях коучинга."
  }
};
