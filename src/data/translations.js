// Все тексты сайта на двух языках: русском (ru) и английском (en).
// Компоненты получают объект нужного языка, поэтому вёрстка не зависит от конкретных слов.

export const translations = {
  ru: {
    // Заголовок вкладки браузера
    pageTitle: 'Ислам Жылдызов — Frontend Developer',

    header: {
      logoLabel: 'islam.dev — наверх',
      navLabel: 'Основная навигация',
      nav: {
        about: 'Обо мне',
        education: 'Образование',
        achievements: 'Достижения',
        projects: 'Проекты',
        experience: 'Опыт',
        contacts: 'Контакты',
      },
      themeToDark: 'Включить тёмную тему',
      themeToLight: 'Включить светлую тему',
      langLabel: 'Выбор языка',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },

    hero: {
      badge: 'Frontend Developer • React & Redux • Выпускник Окурмэн',
      title: 'Ислам Жылдызов',
      points: [
        'Победитель хакатона по веб-разработке',
        'Frontend-разработчик (React, Redux, JS)',
        'Создатель 20+ веб-проектов на GitHub',
      ],
      stats: [
        { value: '20+', label: 'проектов на GitHub' },
        { value: '9', label: 'сильных веб-приложений' },
        { value: '100%', label: 'адаптивная вёрстка' },
        { value: '3', label: 'языка интерфейса' },
      ],
      primaryButton: 'Мои проекты',
      secondaryButton: 'Связаться',
    },

    // Тексты для стилизованной карточки-резюме (названия блоков — на английском, как в макете)
    resume: {
      cardLabel: 'Карточка-резюме Ислама Жылдызова',
      school: 'ОКУРМЭН',
      name: 'Islam Zhyldyzov',
      role: 'Frontend Developer',
      contactsTitle: 'Contact Me',
      contacts: ['hello@islam.dev', 'github.com/islamdev'],
      educationTitle: 'Education',
      educationName: 'IT-академия «Окурмэн»',
      educationText: 'Frontend-разработка · React, Redux, JavaScript',
      skillsTitle: 'Skills',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux Toolkit', 'Git'],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Кыргызский', level: 'Родной' },
        { name: 'Русский', level: 'Свободно' },
        { name: 'Английский', level: 'B1/B2' },
      ],
      status: 'Открыт к проектам',
      download: 'Скачать PDF',
      openCvLabel: 'Открыть / Скачать PDF',
    },

    about: {
      eyebrow: 'Обо мне',
      title: 'Немного обо мне',
      subtitle:
        'Учусь и создаю веб-приложения — коротко о главном и только реальные факты.',
      achievementsTitle: 'Ключевые достижения',
      achievements: [
        'Окончил IT-академию «Окурмэн» по направлению «Frontend-разработка»',
        'Создал 20+ учебных и pet-проектов и опубликовал их на GitHub',
        'Разработал и задеплоил на Vercel полноценный дипломный проект «Prime Burger» на React и Redux Toolkit (43 компонента, корзина с LocalStorage, админ-панель CRUD, поиск, фильтры, 3 языка)',
        'Освоил HTML, CSS, JavaScript, React, Redux Toolkit, REST API, Git и AI-инструменты для разработки',
      ],
      promoTitle: 'Публикация о пути в IT',
      promoText: 'Как я пришёл в веб-разработку — личная история',
      promoButton: 'Читать статью',
      skillsTitle: 'Навыки программирования',
      skills: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Redux Toolkit',
        'REST API',
        'Vite',
        'Git',
        'GitHub',
        'AI инструменты',
      ],
      designTitle: 'Дизайн инструменты',
      designTools: ['Figma', 'Photoshop', 'Canva'],
      languagesTitle: 'Языки',
      languages: [
        { name: 'Кыргызский', level: 'Родной' },
        { name: 'Русский', level: 'Свободно' },
      ],
    },

    // Раздел «Образование»: IT-академия и модульное обучение
    education: {
      eyebrow: 'Образование',
      title: 'Образование и курсы',
      subtitle:
        'IT-академия и модульное обучение — то, что сформировало мой стек.',
      items: [
        {
          icon: 'cap',
          period: '2026',
          title: 'Учебный центр ОКУРМЭН IT',
          subtitle: 'Frontend-разработка',
          text: 'Интенсивное обучение по фронтенд-разработке — HTML, CSS, JavaScript, React и Redux Toolkit. За время обучения создал более 20 учебных репозиториев на GitHub и разработал полноценный дипломный SPA-проект «Prime Burger» с деплоем на Vercel.',
          city: 'Online / Bishkek',
        },
        {
          icon: 'layers',
          period: '2026',
          title: 'Модуль React и Redux Toolkit',
          subtitle: 'OKURMEN IT Academy',
          text: 'Практика компонентной архитектуры, хуков (useState, useEffect, useNavigate, useParams), глобального состояния через Redux Toolkit и интеграции с REST API (CRUD).',
          city: 'Online',
        },
        {
          icon: 'code',
          period: '2026',
          title: 'Модуль JavaScript (ES6+)',
          subtitle: 'OKURMEN IT Academy',
          text: 'Освоение логики программирования, работы с DOM, событиями, асинхронными запросами (Fetch, Async/Await), JSON и LocalStorage.',
          city: 'Online',
        },
        {
          icon: 'bolt',
          period: '2026',
          title: 'Курс по вёрстке (HTML5 и CSS3)',
          subtitle: 'OKURMEN IT Academy',
          text: 'Семантическая и адаптивная вёрстка по макетам Figma, Flexbox, CSS Grid, медиазапросы и работа с Git / GitHub.',
          city: 'Online',
        },
      ],
    },

    // Раздел «Достижения»: 6 реальных достижений
    achievements: {
      eyebrow: 'Достижения',
      title: 'Топ достижения',
      subtitle:
        'Сертификат, дипломный проект, практика и реальные навыки — результаты, которыми горжусь.',
      moreButton: 'Посмотреть все',
      moreButtonLabel: 'Прокрутить к началу раздела «Топ достижения»',
      items: [
        {
          icon: 'certificate',
          year: '2026',
          title: 'Сертификат Frontend Developer',
          text: 'Окончил IT-академию «ОКУРМЭН» (OKURMEN IT Academy) по направлению Frontend-разработка: HTML, CSS, JavaScript, React, REST API, Git.',
        },
        {
          icon: 'star',
          year: '2026',
          title: 'Дипломный проект «Prime Burger»',
          text: 'Разработал и задеплоил на Vercel полноценный SPA-сайт доставки еды на React (корзина с LocalStorage, админ-панель CRUD, поиск, фильтры, 3 языка).',
        },
        {
          icon: 'target',
          year: '2026',
          title: '20+ репозиториев на GitHub',
          text: 'Регулярная практика разработки, ведение истории коммитов и публикация более 20 учебных и pet-проектов в профиле GitHub (igralsik40-web).',
        },
        {
          icon: 'layers',
          year: '2026',
          title: 'Практика React и React Router',
          text: 'Освоил компонентную архитектуру, хуки (useState, useEffect), маршрутизацию и интеграцию с REST API.',
        },
        {
          icon: 'code',
          year: '2026',
          title: 'Освоение JavaScript (ES6+)',
          text: 'Уверенная работа с DOM, событиями, асинхронностью (Fetch, Async/Await), JSON, формами и клиентским хранилищем LocalStorage.',
        },
        {
          icon: 'bolt',
          year: '2026',
          title: 'Адаптивная вёрстка по Figma',
          text: 'Создание семантических и адаптивных интерфейсов с использованием HTML5, CSS3, Flexbox, Grid и современных AI-инструментов разработки.',
        },
      ],
    },

    // Раздел «Мои проекты»: 9 карточек в сетке 3×3.
    // У первой карточки есть demo — кнопка ведёт на живой сайт,
    // у остальных кнопка открывает модальное окно с подробностями.
    projects: {
      eyebrow: 'Проекты',
      title: 'Мои проекты',
      subtitle:
        'Учебные и pet-проекты, на которых я учился React, JavaScript и работе с API.',
      openLiveLabel: 'Открыть проект в новой вкладке',
      openDetailsLabel: 'Подробнее о проекте',
      modal: {
        eyebrow: 'Учебный проект',
        stackTitle: 'Стек технологий',
        github: 'Открыть на GitHub',
      },
      items: [
        {
          title: 'Prime Burger',
          badge: 'Главный проект',
          text: 'Полнофункциональный SPA-сайт бургерной и доставки еды на React: корзина с LocalStorage, админ-панель CRUD, поиск, фильтры и три языка (KG / RU / EN).',
          tags: ['React', 'JavaScript', 'REST API', 'CSS'],
          demo: 'https://prime-burger-eight.vercel.app',
          repo: 'https://github.com/igralsik40-web/prime-burger',
          details:
            'Главный дипломный проект — сайт бургерной и доставки еды с полноценной корзиной и админ-панелью. В админке можно добавлять, редактировать и удалять товары, а на сайте работают поиск, фильтры и переключение между кыргызским, русским и английским языками.',
          stack: ['React', 'JavaScript', 'REST API', 'CSS', 'LocalStorage'],
        },
        {
          title: 'Personal Developer Portfolio',
          text: 'Адаптивный сайт-портфолио разработчика со встроенным двухстраничным PDF-резюме и переключателем RU / EN.',
          tags: ['React', 'Vite', 'JavaScript', 'CSS'],
          demo: 'https://islam-portfolio-rho.vercel.app',
          repo: 'https://github.com/igralsik40-web/islam-portfolio',
          details:
            'Личный сайт-портфолио, который вы сейчас открываете: разделы об образовании, достижениях и проектах, встроенное PDF-резюме в оранжевой рамке, переключение языка и плавные анимации при прокрутке.',
          stack: ['React', 'Vite', 'JavaScript', 'CSS'],
        },
        {
          title: 'Todo List на React',
          text: 'Учебное todo-приложение на React: добавление задач, поиск, фильтры «Все / Активные / Выполненные» и отметка важных дел.',
          tags: ['React', 'JavaScript', 'CSS'],
          repo: 'https://github.com/igralsik40-web/frontend-task-12',
          details:
            'Приложение для работы со списком задач: можно добавлять, удалять и искать задачи, отмечать их выполненными и важными. Сделано на функциональных и классовых компонентах, чтобы понять разницу подходов.',
          stack: ['React', 'JavaScript', 'CSS'],
        },
        {
          title: 'Погодное приложение на React',
          text: 'Погодное приложение: поиск города, температура в °C и влажность. Данные приходят с открытого API OpenWeatherMap.',
          tags: ['React', 'JavaScript', 'REST API', 'CSS'],
          repo: 'https://github.com/igralsik40-web/frontend-task-14',
          details:
            'Небольшое приложение про работу с внешним API: вводишь название города — получаешь текущую погоду. Здесь я научился работать с fetch, useEffect и состояниями загрузки.',
          stack: ['React', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Многостраничный сайт на React Router',
          text: 'Учебный многостраничный сайт на React Router: страницы Home, About, News и Contacts с навигацией через Link.',
          tags: ['React', 'React Router', 'Vite', 'JavaScript'],
          repo: 'https://github.com/igralsik40-web/frontend-task-15',
          details:
            'Проект про роутинг в React: несколько страниц, общий Layout с шапкой и подвалом, переходы между страницами без перезагрузки. Разобрался с вложенными маршрутами и Link.',
          stack: ['React', 'React Router', 'Vite', 'JavaScript'],
        },
        {
          title: 'Портфолио-лендинг с тёмной темой',
          text: 'Учебный сайт-портфолио: Hero, обо мне, навыки, проекты и опыт. Есть переключение тёмной и светлой темы через кастомный хук.',
          tags: ['React', 'Vite', 'JavaScript', 'CSS'],
          repo: 'https://github.com/igralsik40-web/frontend-task-5',
          details:
            'Одностраничный сайт-портфолио с секциями Hero, About, Skills, Projects и Experience. Сделал кастомный хук useTheme для переключения темы — так я впервые по-настоящему разобрался с хуками.',
          stack: ['React', 'Vite', 'JavaScript', 'CSS'],
        },
        {
          title: 'Практика JavaScript: DOM и API',
          text: 'Учебные задания на чистом JavaScript: работа с DOM, события, fetch и CRUD-операции с данными через API.',
          tags: ['JavaScript', 'DOM', 'REST API'],
          repo: 'https://github.com/igralsik40-web/frontend-task-9',
          details:
            'Серия заданий по JavaScript: рендер списков, обработка событий, запросы к API и методы CRUD (создание, чтение, обновление, удаление). Основа, на которой я построил все свои React-проекты.',
          stack: ['JavaScript', 'DOM', 'Fetch API', 'REST API'],
        },
        {
          title: 'Верстка сайта Healthy Carely',
          text: 'Адаптивная верстка медицинского лендинга Healthy Carely: карточки врачей, блоки услуг и форм по макету из Figma.',
          tags: ['HTML', 'CSS', 'Flexbox'],
          repo: 'https://github.com/igralsik40-web/papca-4',
          details:
            'Ранний учебный проект по вёрстке: сверстал лендинг медицинской клиники по макету — шапка, герой-блок, карточки врачей и подвал. Здесь я освоил Flexbox и работу с макетами.',
          stack: ['HTML', 'CSS', 'Flexbox'],
        },
      ],
    },

    // Раздел «Опыт работы»: таймлайн с тремя карточками
    experience: {
      eyebrow: 'Опыт',
      title: 'Опыт работы',
      subtitle:
        'Практическая разработка на React и JavaScript — от первых макетов до дипломного проекта на Vercel.',
      items: [
        {
          period: '2026',
          role: 'Junior Frontend-разработчик (Учебные и pet-проекты)',
          company: 'Учебный центр ОКУРМЭН IT (OKURMEN IT Academy) · Практика на GitHub (igralsik40-web)',
          points: [
            'Разработал и задеплоил на Vercel полноценный SPA-сайт «Prime Burger» на React (каталог с поиском и фильтрацией, корзина с сохранением в LocalStorage, админ-панель с полным циклом CRUD, 3 языка).',
            'Интегрировал работу с REST API (GET, POST, PATCH, DELETE) и реализовал многостраничную навигацию через React Router.',
            'Собрал и опубликовал на Vercel собственный сайт-портфолио на React и Vite со встроенным PDF-резюме.',
            'Создал и опубликовал более 20 учебных репозиториев по HTML, CSS, JavaScript и React; работал с Git: ветки, коммиты, публикация кода на GitHub и деплой на Vercel.',
            'Верстал адаптивные сайты и лендинги по макетам из Figma (HTML5, CSS3, Flexbox, CSS Grid, медиазапросы) и реализовывал интерактивность на чистом JavaScript (DOM, события, формы, LocalStorage).',
            'Применял современные AI-инструменты для ускорения вёрстки, отладки и проверки кода.',
          ],
        },
      ],
    },

    // Раздел «Контакты» и футер
    contacts: {
      eyebrow: 'Давайте свяжемся',
      title: 'Связаться',
      subtitle:
        'Открыт к стажировкам, учебным проектам и просто хорошим знакомствам.',
      items: [
        {
          id: 'whatsapp',
          label: 'WhatsApp',
          value: '+7901353-26-23',
          href: 'https://wa.me/79013532623',
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'igralsik40-web',
          href: 'https://github.com/igralsik40-web',
        },
      ],
    },

    footer: {
      copyright: '© 2026 Ислам Жылдызов. Все права защищены.',
      topLabel: 'Вернуться наверх',
    },

    // Статья для модального окна: blocks — это абзацы, подзаголовки и цитата
    article: {
      eyebrow: 'Статья · Личный опыт',
      title: 'Как я вошёл в IT: от первой строчки кода до первых проектов',
      meta: 'Ислам Жылдызов · 4 мин чтения',
      blocks: [
        {
          type: 'paragraph',
          text: 'Ещё несколько лет назад я даже не представлял, чем занимаются программисты. Мне казалось, что это что-то сложное и доступное только избранным. Всё изменилось, когда я впервые открыл редактор кода и написал свою первую строчку на HTML.',
        },
        { type: 'heading', text: 'Первые шаги' },
        {
          type: 'paragraph',
          text: 'Началось всё с простых страниц: заголовки, списки, картинки, кнопки. Потом появился CSS — и я понял, что могу не просто собрать страницу, а сделать её красивой и удобной. Каждая новая тема давалась непросто, но именно ошибки и бесконечные правки научили меня главному: не сдаваться и искать решение шаг за шагом.',
        },
        {
          type: 'paragraph',
          text: 'Дальше был JavaScript. Именно он превратил статичные страницы в живые: появились калькуляторы, списки задач, погодные виджеты и первые мини-игры.',
        },
        { type: 'heading', text: 'Почему фронтенд' },
        {
          type: 'paragraph',
          text: 'Мне нравится видеть результат своей работы сразу. Фронтенд — это про баланс логики и дизайна: нужно, чтобы интерфейс был не только красивым, но и быстрым, понятным и доступным с любого устройства.',
        },
        {
          type: 'paragraph',
          text: 'Сегодня мой основной стек — React, Redux Toolkit, JavaScript и TypeScript. Я работаю с REST API, Fetch и Axios, собираю проекты на Vite и храню код на GitHub. Отдельное место в моём рабочем процессе занимают AI-инструменты: они помогают быстрее разбираться в сложных местах и проверять идеи.',
        },
        { type: 'heading', text: 'Окурмэн, олимпиады и хакатоны' },
        {
          type: 'paragraph',
          text: 'Обучение в IT-академии «Окурмэн» дало мне систему: теория сразу закрепляется практикой, а преподаватели помогают замечать то, что легко упустить в одиночку. Олимпиады и хакатоны добавили азарт и опыт работы в команде, где за короткое время нужно придумать идею, собрать прототип и защитить его.',
        },
        {
          type: 'quote',
          text: 'Победа в хакатоне по веб-разработке стала для меня подтверждением того, что путь выбран правильно.',
        },
        {
          type: 'paragraph',
          text: 'Сейчас в моём GitHub уже больше 20 проектов, среди них 9 полноценных веб-приложений. Я продолжаю учиться, экспериментировать с новыми технологиями и с удовольствием берусь за интересные задачи.',
        },
        { type: 'heading', text: 'Что дальше' },
        {
          type: 'paragraph',
          text: 'Я хочу расти как Frontend-разработчик, работать в сильной команде и создавать продукты, которыми приятно пользоваться каждый день. Эта статья — начало моего публичного пути. Дальше будет больше!',
        },
      ],
    },

    modal: {
      close: 'Закрыть окно',
    },
  },

  en: {
    pageTitle: 'Islam Zhyldyzov — Frontend Developer',

    header: {
      logoLabel: 'islam.dev — back to top',
      navLabel: 'Main navigation',
      nav: {
        about: 'About',
        education: 'Education',
        achievements: 'Achievements',
        projects: 'Projects',
        experience: 'Experience',
        contacts: 'Contacts',
      },
      themeToDark: 'Switch to dark theme',
      themeToLight: 'Switch to light theme',
      langLabel: 'Language selection',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },

    hero: {
      badge: 'Frontend Developer • React & Redux • Okurmen Graduate',
      title: 'Islam Zhyldyzov',
      points: [
        'Web Development Hackathon Winner',
        'Frontend Developer (React, Redux, JS)',
        'Creator of 20+ web projects on GitHub',
      ],
      stats: [
        { value: '20+', label: 'projects on GitHub' },
        { value: '9', label: 'strong web applications' },
        { value: '100%', label: 'responsive layout' },
        { value: '3', label: 'interface languages' },
      ],
      primaryButton: 'My Projects',
      secondaryButton: 'Get in Touch',
    },

    resume: {
      cardLabel: 'Resume card of Islam Zhyldyzov',
      school: 'OKURMEN',
      name: 'Islam Zhyldyzov',
      role: 'Frontend Developer',
      contactsTitle: 'Contact Me',
      contacts: ['hello@islam.dev', 'github.com/islamdev'],
      educationTitle: 'Education',
      educationName: 'Okurmen IT Academy',
      educationText: 'Frontend Development · React, Redux, JavaScript',
      skillsTitle: 'Skills',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux Toolkit', 'Git'],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Kyrgyz', level: 'Native' },
        { name: 'Russian', level: 'Fluent' },
        { name: 'English', level: 'B1/B2' },
      ],
      status: 'Open to projects',
      download: 'Download PDF',
      openCvLabel: 'Open / Download PDF',
    },

    about: {
      eyebrow: 'About me',
      title: 'A Little About Me',
      subtitle:
        'I study and build web applications — here is the short version, real facts only.',
      achievementsTitle: 'Key Achievements',
      achievements: [
        'Graduated from Okurmen IT Academy as a Frontend Developer',
        'Created 20+ learning and pet projects published on GitHub',
        'Developed and deployed on Vercel a full-fledged graduation project "Prime Burger" with React and Redux Toolkit (43 components, LocalStorage cart, CRUD admin panel, search, filters, 3 languages)',
        'Mastered HTML, CSS, JavaScript, React, Redux Toolkit, REST API, Git and AI tools for development',
      ],
      promoTitle: 'Publication about my path in IT',
      promoText: 'How I got into web development — a personal story',
      promoButton: 'Read article',
      skillsTitle: 'Programming Skills',
      skills: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Redux Toolkit',
        'REST API',
        'Vite',
        'Git',
        'GitHub',
        'AI tools',
      ],
      designTitle: 'Design Tools',
      designTools: ['Figma', 'Photoshop', 'Canva'],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Kyrgyz', level: 'Native' },
        { name: 'Russian', level: 'Fluent' },
      ],
    },

    // Section "Education": IT academy and modular learning
    education: {
      eyebrow: 'Education',
      title: 'Education & Courses',
      subtitle:
        'IT academy and modular training — everything that shaped my stack.',
      items: [
        {
          icon: 'cap',
          period: '2026',
          title: 'OKURMEN IT Training Center',
          subtitle: 'Frontend Development',
          text: 'Intensive frontend development training — HTML, CSS, JavaScript, React and Redux Toolkit. During the course I created 20+ learning repositories on GitHub and built a full-fledged graduation SPA project "Prime Burger" deployed on Vercel.',
          city: 'Online / Bishkek',
        },
        {
          icon: 'layers',
          period: '2026',
          title: 'React & Redux Toolkit Module',
          subtitle: 'OKURMEN IT Academy',
          text: 'Practice in component architecture, hooks (useState, useEffect, useNavigate, useParams), global state with Redux Toolkit and REST API integration (CRUD).',
          city: 'Online',
        },
        {
          icon: 'code',
          period: '2026',
          title: 'JavaScript (ES6+) Module',
          subtitle: 'OKURMEN IT Academy',
          text: 'Programming logic, DOM manipulation, events, asynchronous requests (Fetch, Async/Await), JSON and LocalStorage.',
          city: 'Online',
        },
        {
          icon: 'bolt',
          period: '2026',
          title: 'Layout Course (HTML5 and CSS3)',
          subtitle: 'OKURMEN IT Academy',
          text: 'Semantic and responsive layout from Figma mockups, Flexbox, CSS Grid, media queries and working with Git / GitHub.',
          city: 'Online',
        },
      ],
    },

    // Section "Achievements": 6 real achievements
    achievements: {
      eyebrow: 'Achievements',
      title: 'Top Achievements',
      subtitle:
        'Certificate, graduation project, practice and real skills — results I am proud of.',
      moreButton: 'View all',
      moreButtonLabel: 'Scroll back to the top of the Top Achievements section',
      items: [
        {
          icon: 'certificate',
          year: '2026',
          title: 'Frontend Developer Certificate',
          text: 'Graduated from OKURMEN IT Academy as a Frontend Developer: HTML, CSS, JavaScript, React, REST API, Git.',
        },
        {
          icon: 'star',
          year: '2026',
          title: '"Prime Burger" Graduation Project',
          text: 'Developed and deployed on Vercel a full-fledged food delivery SPA with React (LocalStorage cart, CRUD admin panel, search, filters, 3 languages).',
        },
        {
          icon: 'target',
          year: '2026',
          title: '20+ Repositories on GitHub',
          text: 'Regular development practice, commit history and 20+ learning and pet projects published on GitHub profile (igralsik40-web).',
        },
        {
          icon: 'layers',
          year: '2026',
          title: 'React & React Router Practice',
          text: 'Mastered component architecture, hooks (useState, useEffect), routing and REST API integration.',
        },
        {
          icon: 'code',
          year: '2026',
          title: 'JavaScript (ES6+) Mastery',
          text: 'Confident work with DOM, events, asynchrony (Fetch, Async/Await), JSON, forms and client-side LocalStorage.',
        },
        {
          icon: 'bolt',
          year: '2026',
          title: 'Responsive Layout from Figma',
          text: 'Building semantic and responsive interfaces with HTML5, CSS3, Flexbox, Grid and modern AI development tools.',
        },
      ],
    },

    // Section "My Projects": 9 cards in a 3×3 grid.
    // The first card has a demo link, the others open a details modal.
    projects: {
      eyebrow: 'Projects',
      title: 'My Projects',
      subtitle:
        'Learning and pet projects where I picked up React, JavaScript and working with APIs.',
      openLiveLabel: 'Open the project in a new tab',
      openDetailsLabel: 'More about the project',
      modal: {
        eyebrow: 'Learning project',
        stackTitle: 'Tech stack',
        github: 'Open on GitHub',
      },
      items: [
        {
          title: 'Prime Burger',
          badge: 'Featured project',
          text: 'A full-fledged SPA website for a burger joint and food delivery built with React: LocalStorage cart, CRUD admin panel, search, filters and three languages (KG / RU / EN).',
          tags: ['React', 'JavaScript', 'REST API', 'CSS'],
          demo: 'https://prime-burger-eight.vercel.app',
          repo: 'https://github.com/igralsik40-web/prime-burger',
          details:
            'My main graduation project — a burger joint and food delivery website with a full cart and an admin panel. The admin panel lets you add, edit and delete products, while the site has search, filters and switching between Kyrgyz, Russian and English.',
          stack: ['React', 'JavaScript', 'REST API', 'CSS', 'LocalStorage'],
        },
        {
          title: 'Personal Developer Portfolio',
          text: 'A responsive developer portfolio website with an embedded two-page PDF resume and an RU / EN switcher.',
          tags: ['React', 'Vite', 'JavaScript', 'CSS'],
          demo: 'https://islam-portfolio-rho.vercel.app',
          repo: 'https://github.com/igralsik40-web/islam-portfolio',
          details:
            'My personal portfolio website you are looking at right now: sections on education, achievements and projects, an embedded PDF resume in an orange frame, language switching and smooth scroll animations.',
          stack: ['React', 'Vite', 'JavaScript', 'CSS'],
        },
        {
          title: 'Todo List in React',
          text: 'A learning todo app in React: adding tasks, search, "All / Active / Done" filters and marking important items.',
          tags: ['React', 'JavaScript', 'CSS'],
          repo: 'https://github.com/igralsik40-web/frontend-task-12',
          details:
            'An app for managing a task list: you can add, delete and search tasks, and mark them as done or important. Built with both functional and class components to understand the difference between the approaches.',
          stack: ['React', 'JavaScript', 'CSS'],
        },
        {
          title: 'Weather App in React',
          text: 'A weather app: city search, temperature in °C and humidity. Data comes from the open OpenWeatherMap API.',
          tags: ['React', 'JavaScript', 'REST API', 'CSS'],
          repo: 'https://github.com/igralsik40-web/frontend-task-14',
          details:
            'A small app about working with an external API: type a city name and get the current weather. It taught me to work with fetch, useEffect and loading states.',
          stack: ['React', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Multi-page Site in React Router',
          text: 'A learning multi-page website in React Router: Home, About, News and Contacts pages with Link navigation.',
          tags: ['React', 'React Router', 'Vite', 'JavaScript'],
          repo: 'https://github.com/igralsik40-web/frontend-task-15',
          details:
            'A project about routing in React: several pages, a shared Layout with header and footer, and page transitions without a reload. I figured out nested routes and Link.',
          stack: ['React', 'React Router', 'Vite', 'JavaScript'],
        },
        {
          title: 'Portfolio Landing with Dark Theme',
          text: 'A learning portfolio website: Hero, about me, skills, projects and experience. It has a dark / light theme switcher via a custom hook.',
          tags: ['React', 'Vite', 'JavaScript', 'CSS'],
          repo: 'https://github.com/igralsik40-web/frontend-task-5',
          details:
            'A one-page portfolio website with Hero, About, Skills, Projects and Experience sections. I built a custom useTheme hook for the theme switcher — that is where I truly got hooks.',
          stack: ['React', 'Vite', 'JavaScript', 'CSS'],
        },
        {
          title: 'JavaScript Practice: DOM and API',
          text: 'Learning exercises in plain JavaScript: DOM manipulation, events, fetch and CRUD operations with data via API.',
          tags: ['JavaScript', 'DOM', 'REST API'],
          repo: 'https://github.com/igralsik40-web/frontend-task-9',
          details:
            'A series of JavaScript exercises: rendering lists, handling events, API requests and CRUD methods (create, read, update, delete). The foundation on which I built all my React projects.',
          stack: ['JavaScript', 'DOM', 'Fetch API', 'REST API'],
        },
        {
          title: 'Healthy Carely Website Layout',
          text: 'A responsive layout of the Healthy Carely medical landing page: doctor cards, service blocks and forms from a Figma mockup.',
          tags: ['HTML', 'CSS', 'Flexbox'],
          repo: 'https://github.com/igralsik40-web/papca-4',
          details:
            'An early learning layout project: I coded a medical clinic landing page from a mockup — header, hero block, doctor cards and footer. That is where I mastered Flexbox and working with mockups.',
          stack: ['HTML', 'CSS', 'Flexbox'],
        },
      ],
    },

    // Section "Work Experience": timeline with three cards
    experience: {
      eyebrow: 'Experience',
      title: 'Work Experience',
      subtitle:
        'Hands-on development in React and JavaScript — from first layouts to a graduation project on Vercel.',
      items: [
        {
          period: '2026',
          role: 'Junior Frontend Developer (Learning and Pet Projects)',
          company: 'OKURMEN IT Training Center (OKURMEN IT Academy) · Practice on GitHub (igralsik40-web)',
          points: [
            'Developed and deployed on Vercel a full-fledged SPA website "Prime Burger" built with React (catalog with search and filtering, LocalStorage cart, full CRUD admin panel, 3 languages).',
            'Integrated REST API requests (GET, POST, PATCH, DELETE) and implemented multi-page navigation with React Router.',
            'Built and published on Vercel my own portfolio website in React and Vite with an embedded PDF resume.',
            'Created and published 20+ learning repositories on HTML, CSS, JavaScript and React; worked with Git: branches, commits, publishing code on GitHub and deploying to Vercel.',
            'Coded responsive websites and landing pages from Figma mockups (HTML5, CSS3, Flexbox, CSS Grid, media queries) and implemented interactivity in plain JavaScript (DOM, events, forms, LocalStorage).',
            'Used modern AI tools to speed up layout, debugging and code review.',
          ],
        },
      ],
    },

    // Section "Contacts" and the footer
    contacts: {
      eyebrow: "Let's connect",
      title: 'Get in Touch',
      subtitle:
        'Open to internships, learning projects and just good conversations.',
      items: [
        {
          id: 'whatsapp',
          label: 'WhatsApp',
          value: '+7901353-26-23',
          href: 'https://wa.me/79013532623',
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'igralsik40-web',
          href: 'https://github.com/igralsik40-web',
        },
      ],
    },

    footer: {
      copyright: '© 2026 Islam Zhyldyzov. All rights reserved.',
      topLabel: 'Back to top',
    },

    article: {
      eyebrow: 'Article · Personal story',
      title: 'How I Got Into IT: From My First Line of Code to My First Projects',
      meta: 'Islam Zhyldyzov · 4 min read',
      blocks: [
        {
          type: 'paragraph',
          text: 'A few years ago, I had no idea what programmers actually did. It seemed complicated and reserved for a chosen few. Everything changed when I opened a code editor for the first time and wrote my first line of HTML.',
        },
        { type: 'heading', text: 'First Steps' },
        {
          type: 'paragraph',
          text: 'It all started with simple pages: headings, lists, images and buttons. Then CSS came along, and I realised I could do more than just assemble a page — I could make it beautiful and comfortable to use. Every new topic was a challenge, but mistakes and endless fixes taught me the most important lesson: do not give up and solve problems step by step.',
        },
        {
          type: 'paragraph',
          text: 'Then came JavaScript. It turned static pages into living ones: calculators, to-do lists, weather widgets and my first mini-games.',
        },
        { type: 'heading', text: 'Why Frontend' },
        {
          type: 'paragraph',
          text: 'I love seeing the result of my work right away. Frontend is a balance of logic and design: an interface has to be not only beautiful, but also fast, clear and accessible on any device.',
        },
        {
          type: 'paragraph',
          text: 'Today my main stack is React, Redux Toolkit, JavaScript and TypeScript. I work with REST API, Fetch and Axios, build projects with Vite and keep my code on GitHub. AI tools hold a special place in my workflow: they help me understand tricky concepts faster and test ideas.',
        },
        { type: 'heading', text: 'Okurmen, Olympiads and Hackathons' },
        {
          type: 'paragraph',
          text: 'Studying at Okurmen IT Academy gave me a system: theory is immediately backed by practice, and mentors help me notice things that are easy to miss when learning alone. Olympiads and hackathons added excitement and teamwork experience, when you have to come up with an idea, build a prototype and present it in a very short time.',
        },
        {
          type: 'quote',
          text: 'Winning the web development hackathon confirmed that I had chosen the right path.',
        },
        {
          type: 'paragraph',
          text: 'Today my GitHub has more than 20 projects, including 9 full-fledged web applications. I keep learning, experimenting with new technologies and gladly take on interesting challenges.',
        },
        { type: 'heading', text: 'What Is Next' },
        {
          type: 'paragraph',
          text: 'I want to grow as a Frontend Developer, work in a strong team and build products people enjoy using every day. This article is the beginning of my public journey. There is more to come!',
        },
      ],
    },

    modal: {
      close: 'Close window',
    },
  },
}
