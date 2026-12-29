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
      badge: 'Frontend Developer • React & JavaScript • Выпускник Окурмэн',
      title: 'Ислам Жылдызов',
      points: [
        'Победитель хакатона по веб-разработке',
        'Frontend-разработчик (React, JavaScript)',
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
      educationText: 'Frontend-разработка · React, JavaScript',
      skillsTitle: 'Skills',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Кыргызский', level: 'Родной' },
        { name: 'Русский', level: 'Свободно' },
        { name: 'Английский', level: 'B1/B2' },
      ],
      status: 'Открыт к проектам',
      download: 'Скачать PDF',
      openCvLabel: 'Открыть / Скачать PDF',
      pagesLabel: '2 страницы PDF',
      openPdfLabel: 'Открыть PDF на весь экран',
      downloadResumeLabel: 'Скачать резюме (PDF)',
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
        'Разработал и задеплоил на Vercel полноценный дипломный проект «Prime Burger» на React (43 компонента, корзина с LocalStorage, админ-панель CRUD, поиск, фильтры, 3 языка)',
        'Освоил HTML, CSS, JavaScript, React, REST API, Git и AI-инструменты для разработки',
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
          text: 'Интенсивное обучение по фронтенд-разработке — HTML, CSS, JavaScript и React. За время обучения создал более 20 учебных репозиториев на GitHub и разработал полноценный дипломный SPA-проект «Prime Burger» с деплоем на Vercel.',
          city: 'Online / Bishkek',
        },
        {
          icon: 'layers',
          period: '2026',
          title: 'Модуль React',
          subtitle: 'OKURMEN IT Academy',
          text: 'Практика компонентной архитектуры, хуков (useState, useEffect, useNavigate, useParams) и интеграции с REST API (CRUD).',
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

    // Раздел «Мои проекты»: 5 проверенных проектов с рабочими ссылками на Vercel и GitHub.
    // Кнопка-стрелка ↗ на каждой карточке открывает модальное окно с подробностями,
    // в котором есть кнопки «Открыть на GitHub» и «Открыть сайт».
    projects: {
      eyebrow: 'Проекты',
      title: 'Мои проекты',
      subtitle:
        'Реальные приложения, задеплоенные на Vercel и опубликованные на GitHub.',
      openDetailsLabel: 'Подробнее о проекте',
      modal: {
        eyebrow: 'Проект',
        stackTitle: 'Стек технологий',
        github: 'Открыть на GitHub',
        demo: 'Открыть сайт',
      },
      items: [
        {
          title: 'Prime Burger',
          badge: 'Дипломный проект',
          image: '/projects/prime-burger.svg',
          text: 'SPA-платформа доставки бургеров и бронирования с админ-панелью: корзина, поиск, фильтры и три языка (KG / RU / EN).',
          tags: ['React', 'JavaScript', 'REST API', 'LocalStorage', 'CSS'],
          demoUrl: 'https://prime-burger-eight.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/prime-burger',
          details:
            'Дипломный проект — SPA-платформа доставки бургеров и бронирования с полноценной админ-панелью. В админке можно добавлять, редактировать и удалять позиции меню, а на сайте работают корзина с LocalStorage, поиск, фильтры и переключение между кыргызским, русским и английским языками.',
          stack: ['React', 'JavaScript', 'REST API', 'LocalStorage', 'CSS'],
        },
        {
          title: 'Personal Developer Portfolio',
          image: '/projects/portfolio.svg',
          text: 'Адаптивный сайт-портфолио со встроенным PDF-резюме и переключателем RU / EN.',
          tags: ['React', 'Vite', 'JavaScript', 'CSS'],
          demoUrl: 'https://islam-portfolio-rho.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/islam-portfolio',
          details:
            'Личный сайт-портфолио, который вы сейчас открываете: разделы об образовании, достижениях и проектах, встроенное PDF-резюме в оранжевой рамке, переключение языка и плавные анимации при прокрутке.',
          stack: ['React', 'Vite', 'JavaScript', 'CSS'],
        },
        {
          title: 'Погодное приложение на React',
          image: '/projects/weather-app.svg',
          text: 'Прогноз погоды по городам и странам с подключением внешнего Weather API.',
          tags: ['React', 'JavaScript', 'REST API', 'CSS'],
          demoUrl: 'https://frontend-task-14.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/frontend-task-14',
          details:
            'Приложение для работы с внешним Weather API: вводишь название города — получаешь текущий прогноз, температуру, влажность и состояние погоды. Здесь я научился работать с fetch, useEffect и состояниями загрузки.',
          stack: ['React', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Витрина гаджетов',
          image: '/projects/gadgets-showcase.svg',
          text: 'Интерактивный каталог товаров с динамической загрузкой карточек и характеристиками.',
          tags: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
          demoUrl: 'https://frontend-task-7.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/frontend-task-7',
          details:
            'Интерактивный каталог гаджетов: карточки товаров динамически генерируются из данных через DOM API, с характеристиками, ценами и фильтрацией. Сделано на чистом JavaScript без фреймворков.',
          stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
        },
        {
          title: 'Todo List — трекер задач',
          image: '/projects/todo-list.svg',
          text: 'Интерактивный планировщик задач с добавлением и удалением записей.',
          tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
          demoUrl: 'https://frontend-task-2-opal.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/frontend-task-2',
          details:
            'Интерактивный планировщик задач: добавление новых записей, отметка выполненных и удаление. Интерфейс собран на Bootstrap, логика написана на чистом JavaScript с работой через DOM.',
          stack: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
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
          text: 'Сегодня мой основной стек — React, JavaScript и TypeScript. Я работаю с REST API, Fetch и Axios, собираю проекты на Vite и храню код на GitHub. Отдельное место в моём рабочем процессе занимают AI-инструменты: они помогают быстрее разбираться в сложных местах и проверять идеи.',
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
      badge: 'Frontend Developer • React & JavaScript • Okurmen Graduate',
      title: 'Islam Zhyldyzov',
      points: [
        'Web Development Hackathon Winner',
        'Frontend Developer (React, JavaScript)',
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
      educationText: 'Frontend Development · React, JavaScript',
      skillsTitle: 'Skills',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Kyrgyz', level: 'Native' },
        { name: 'Russian', level: 'Fluent' },
        { name: 'English', level: 'B1/B2' },
      ],
      status: 'Open to projects',
      download: 'Download PDF',
      openCvLabel: 'Open / Download PDF',
      pagesLabel: '2-page PDF',
      openPdfLabel: 'Open PDF full screen',
      downloadResumeLabel: 'Download resume (PDF)',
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
        'Developed and deployed on Vercel a full-fledged graduation project "Prime Burger" with React (43 components, LocalStorage cart, CRUD admin panel, search, filters, 3 languages)',
        'Mastered HTML, CSS, JavaScript, React, REST API, Git and AI tools for development',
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
          text: 'Intensive frontend development training — HTML, CSS, JavaScript and React. During the course I created 20+ learning repositories on GitHub and built a full-fledged graduation SPA project "Prime Burger" deployed on Vercel.',
          city: 'Online / Bishkek',
        },
        {
          icon: 'layers',
          period: '2026',
          title: 'React Module',
          subtitle: 'OKURMEN IT Academy',
          text: 'Practice in component architecture, hooks (useState, useEffect, useNavigate, useParams) and REST API integration (CRUD).',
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

    // Section "My Projects": 5 verified projects with working Vercel and GitHub links.
    // The ↗ button on each card opens a details modal with "Open on GitHub" and "Live Demo" buttons.
    projects: {
      eyebrow: 'Projects',
      title: 'My Projects',
      subtitle:
        'Real applications deployed on Vercel and published on GitHub.',
      openDetailsLabel: 'More about the project',
      modal: {
        eyebrow: 'Project',
        stackTitle: 'Tech stack',
        github: 'Open on GitHub',
        demo: 'Live Demo',
      },
      items: [
        {
          title: 'Prime Burger',
          badge: 'Graduation project',
          image: '/projects/prime-burger.svg',
          text: 'A burger delivery and booking SPA platform with an admin panel: cart, search, filters and three languages (KG / RU / EN).',
          tags: ['React', 'JavaScript', 'REST API', 'LocalStorage', 'CSS'],
          demoUrl: 'https://prime-burger-eight.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/prime-burger',
          details:
            'My graduation project — a burger delivery and booking SPA platform with a full-fledged admin panel. The admin panel lets you add, edit and delete menu items, while the site has a LocalStorage cart, search, filters and switching between Kyrgyz, Russian and English.',
          stack: ['React', 'JavaScript', 'REST API', 'LocalStorage', 'CSS'],
        },
        {
          title: 'Personal Developer Portfolio',
          image: '/projects/portfolio.svg',
          text: 'A responsive portfolio website with an embedded PDF resume and an RU / EN switcher.',
          tags: ['React', 'Vite', 'JavaScript', 'CSS'],
          demoUrl: 'https://islam-portfolio-rho.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/islam-portfolio',
          details:
            'My personal portfolio website you are looking at right now: sections on education, achievements and projects, an embedded PDF resume in an orange frame, language switching and smooth scroll animations.',
          stack: ['React', 'Vite', 'JavaScript', 'CSS'],
        },
        {
          title: 'Weather App in React',
          image: '/projects/weather-app.svg',
          text: 'Weather forecast for cities and countries powered by an external Weather API.',
          tags: ['React', 'JavaScript', 'REST API', 'CSS'],
          demoUrl: 'https://frontend-task-14.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/frontend-task-14',
          details:
            'An app for working with an external Weather API: type a city name and get the current forecast, temperature, humidity and weather conditions. It taught me to work with fetch, useEffect and loading states.',
          stack: ['React', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Gadgets Showcase',
          image: '/projects/gadgets-showcase.svg',
          text: 'An interactive product catalog with dynamically loaded cards and specifications.',
          tags: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
          demoUrl: 'https://frontend-task-7.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/frontend-task-7',
          details:
            'An interactive gadgets catalog: product cards are dynamically generated from data via the DOM API, with specifications, prices and filtering. Built in plain JavaScript without any frameworks.',
          stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM API'],
        },
        {
          title: 'Todo List — Task Tracker',
          image: '/projects/todo-list.svg',
          text: 'An interactive task planner with adding and deleting entries.',
          tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
          demoUrl: 'https://frontend-task-2-opal.vercel.app',
          githubUrl: 'https://github.com/igralsik40-web/frontend-task-2',
          details:
            'An interactive task planner: adding new entries, marking them as done and deleting them. The interface is built with Bootstrap and the logic is written in plain JavaScript working through the DOM.',
          stack: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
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
          text: 'Today my main stack is React, JavaScript and TypeScript. I work with REST API, Fetch and Axios, build projects with Vite and keep my code on GitHub. AI tools hold a special place in my workflow: they help me understand tricky concepts faster and test ideas.',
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
