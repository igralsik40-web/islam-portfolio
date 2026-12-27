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
        books: 'Книги',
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
        'Учусь, создаю веб-приложения и участвую в соревнованиях — коротко о главном.',
      achievementsTitle: 'Ключевые достижения',
      achievements: [
        'Окончил IT-академию «Окурмэн» по направлению «Frontend-разработка»',
        'Призёр и победитель олимпиад по веб-разработке',
        'Победитель хакатона по веб-разработке в составе команды',
        'Создал 20+ учебных и pet-проектов и опубликовал их на GitHub',
        'Разработал 9 полноценных веб-приложений на React и Redux Toolkit',
        'Освоил JavaScript, TypeScript, REST API, Git и AI-инструменты',
      ],
      promoTitle: 'Публикация о пути в IT',
      promoText: 'Как я пришёл в веб-разработку — личная история',
      promoButton: 'Читать статью',
      skillsTitle: 'Навыки программирования',
      skills: [
        'HTML',
        'CSS',
        'JavaScript',
        'TypeScript',
        'React',
        'Redux Toolkit',
        'REST API',
        'Fetch / Axios',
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
        { name: 'Английский', level: 'B1/B2' },
      ],
    },

    // Раздел «Образование»: вуз, IT-академия, курсы и интенсивы
    education: {
      eyebrow: 'Образование',
      title: 'Образование и курсы',
      subtitle:
        'Учёба в вузе, IT-академия и интенсивы — то, что сформировало мой стек.',
      items: [
        {
          icon: 'cap',
          period: '2025 — 2026',
          title: 'Учебный центр ОКУРМЭН IT',
          subtitle: 'Frontend Bootcamp',
          text: 'Очный интенсив по фронтенд-разработке: вёрстка, JavaScript, React и Redux Toolkit. За полгода собрал 9 учебных проектов и защитил дипломное SPA перед жюри.',
          city: 'Bishkek, Kyrgyzstan',
        },
        {
          icon: 'cap',
          period: '2023 — 2027',
          title: 'КГТУ им. И. Раззакова',
          subtitle: 'Информационные технологии',
          text: 'Бакалавриат по направлению «Информационные технологии». Параллельно с учёбой развиваюсь во фронтенде: алгоритмы, структуры данных и основы компьютерных сетей.',
          city: 'Bishkek, Kyrgyzstan',
        },
        {
          icon: 'layers',
          period: '2025',
          title: 'Интенсив по React и Redux',
          subtitle: 'Онлайн-курс',
          text: 'Три месяца практики: хуки, управление состоянием, Redux Toolkit и работа с REST API. Итог курса — четыре pet-проекта с реальными данными.',
          city: 'Online',
        },
        {
          icon: 'code',
          period: '2024',
          title: 'Интенсив по JavaScript',
          subtitle: 'Продвинутый уровень',
          text: 'Замыкания, прототипы, асинхронность, возможности ES6+ и работа с DOM. Материал закрепил десятками задач и собственными мини-играми.',
          city: 'Online',
        },
        {
          icon: 'bolt',
          period: '2024',
          title: 'Курс по вёрстке',
          subtitle: 'HTML, CSS, адаптив',
          text: 'Семантическая и адаптивная вёрстка: Flexbox, CSS Grid, media-запросы и доступность. Свёрстано более 15 макетов из Figma близко к pixel-perfect.',
          city: 'Bishkek, Kyrgyzstan',
        },
        {
          icon: 'terminal',
          period: '2023',
          title: 'Git и GitHub',
          subtitle: 'Системы контроля версий',
          text: 'Ветки, pull request, merge и совместная работа над проектом в команде. Все мои учебные и pet-проекты ведутся в репозиториях GitHub.',
          city: 'Bishkek, Kyrgyzstan',
        },
      ],
    },

    // Раздел «Топ достижения»: ровно 9 карточек в сетке 3×3
    achievements: {
      eyebrow: 'Достижения',
      title: 'Топ достижения',
      subtitle:
        'Хакатоны, олимпиады, сертификаты и спорт — результаты, которыми горжусь.',
      moreButton: 'Посмотреть все',
      moreButtonLabel: 'Прокрутить к началу раздела «Топ достижения»',
      items: [
        {
          icon: 'trophy',
          year: '2026',
          title: 'Победа в хакатоне Web Cup',
          text: 'Первое место среди 24 команд: веб-сервис для учёта заявок собран за 48 часов.',
        },
        {
          icon: 'medal',
          year: '2026',
          title: 'I место в олимпиаде по информатике',
          text: 'Городской этап: 16 решённых задач из 18 за три часа работы.',
        },
        {
          icon: 'medal',
          year: '2025',
          title: 'II место в олимпиаде по математике',
          text: 'Высший балл среди участников своей возрастной группы.',
        },
        {
          icon: 'certificate',
          year: '2025',
          title: 'Лучший дипломный проект',
          text: 'SPA на React и Redux Toolkit, оценка жюри — 9.4 из 10.',
        },
        {
          icon: 'star',
          year: '2025',
          title: 'Сертификат Frontend Developer',
          text: 'ОКУРМЭН IT Academy: HTML, CSS, JavaScript, React, Redux Toolkit.',
        },
        {
          icon: 'target',
          year: '2025',
          title: 'Топ-3 городского рейтинга',
          text: 'Место среди junior-разработчиков по итогам портфолио и соревнований.',
        },
        {
          icon: 'certificate',
          year: '2024',
          title: 'Сертификат JavaScript Essentials',
          text: 'Подтверждённые знания языка: типы, функции, асинхронный код.',
        },
        {
          icon: 'medal',
          year: '2024',
          title: 'III место в веб-олимпиаде',
          text: 'Сборка и защита лендинга за четыре часа по выданному макету.',
        },
        {
          icon: 'trophy',
          year: '2024',
          title: 'Серебро чемпионата по волейболу',
          text: 'Второе место в составе команды и приз «Самый результативный».',
        },
      ],
    },

    // Раздел «Мои книги»: три широкие карточки с 3D-обложками
    books: {
      eyebrow: 'Книги',
      title: 'Мои книги',
      subtitle:
        'Личные гайды и конспекты, которые я пишу, чтобы лучше понимать Frontend.',
      items: [
        {
          date: 'Март 2025',
          title: 'JavaScript. От основ к ES2024',
          coverTitle: 'JavaScript',
          coverLabel: 'Guide · 2025',
          text: 'Личный конспект по языку: типы данных, функции, замыкания, асинхронность и работа с DOM. Собрал всё в один файл, чтобы быстро вспоминать нужное.',
          tags: ['JavaScript', 'ES6+', 'Асинхронность', 'DOM'],
        },
        {
          date: 'Сентябрь 2025',
          title: 'React без боли: хуки, состояние и архитектура',
          coverTitle: 'React',
          coverLabel: 'Handbook · 2025',
          text: 'Гайд по компонентам и хукам: как я храню состояние, работаю с Redux Toolkit и собираю переиспользуемые части интерфейса.',
          tags: ['React', 'Hooks', 'Redux Toolkit', 'Архитектура'],
        },
        {
          date: 'Февраль 2026',
          title: 'Вёрстка и адаптивный дизайн: гайд по Frontend',
          coverTitle: 'Frontend',
          coverLabel: 'Guide · 2026',
          text: 'Шпаргалка по Flexbox, CSS Grid и media-запросам: как верстаю макеты, чтобы они одинаково выглядели на телефоне и на большом экране.',
          tags: ['HTML', 'CSS Grid', 'Flexbox', 'Адаптив'],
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
          text: 'Полнофункциональный сайт бургерной и гриль-бара на React и Redux Toolkit: корзина, админ-панель с CRUD, поиск, пагинация и три языка (KG / RU / EN).',
          tags: ['React', 'Redux Toolkit', 'REST API'],
          demo: 'https://prime-burger-eight.vercel.app',
          repo: 'https://github.com/igralsik40-web',
          details:
            'Мой главный на сегодня проект — сайт бургерной с полноценной корзиной и админ-панелью. В админке можно добавлять, редактировать и удалять товары, а на сайте работают поиск, пагинация и переключение между кыргызским, русским и английским языками.',
          stack: ['React', 'Redux Toolkit', 'REST API', 'React Router', 'Vite'],
        },
        {
          title: 'Okurmen LMS',
          text: 'Учебная платформа для студентов IT-академии: курсы, уроки, домашние задания и прогресс в личном кабинете.',
          tags: ['React', 'JavaScript', 'CSS', 'API'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'Учебный проект, собранный на курсе: студент видит список курсов, открывает уроки и отмечает выполненные задания. Прогресс приходит с учебного API и сохраняется между сессиями.',
          stack: ['React', 'React Router', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Task Manager Pro',
          text: 'Менеджер задач с проектами, приоритетами и дедлайнами: задачи можно создавать, редактировать, фильтровать и отмечать выполненными.',
          tags: ['React', 'JavaScript', 'CSS', 'API'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'Учебный таск-менеджер: задачи разбиты по проектам, есть фильтры по статусу и поиск. Состояние храню в Redux Toolkit, чтобы интерфейс обновлялся сразу после любого действия.',
          stack: ['React', 'Redux Toolkit', 'JavaScript', 'CSS'],
        },
        {
          title: 'Weather Live App',
          text: 'Погодное приложение: текущая погода и прогноз на несколько дней по любому городу. Данные подтягиваются с открытого погодного API.',
          tags: ['JavaScript', 'API', 'CSS'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'Небольшое приложение, в котором я учился работать с fetch и асинхронным кодом. Город ищется по названию, погода обновляется по кнопке, а ошибки сети показываются понятным сообщением.',
          stack: ['JavaScript', 'Fetch API', 'OpenWeather API', 'CSS'],
        },
        {
          title: 'Crypto Tracker',
          text: 'Трекер криптовалют: актуальные курсы, изменение цены за сутки и поиск по монетам. Данные приходят с публичного API.',
          tags: ['React', 'API', 'CSS', 'JavaScript'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'Учебный проект про работу с внешним API: таблица монет с ценами и капитализацией, сортировка и поиск. Здесь я научился обрабатывать загрузку, ошибки и пустые ответы сервера.',
          stack: ['React', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Movie Search Hub',
          text: 'Поиск фильмов по названию с постерами, годом выпуска и рейтингом. Есть страница с подробной информацией о выбранном фильме.',
          tags: ['React', 'API', 'JavaScript', 'CSS'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'Кино-поиск на основе открытого API: запрос по названию, карточки с постерами и переход на страницу фильма с описанием. В проекте разобрался с роутингом и динамическими параметрами.',
          stack: ['React', 'React Router', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Quiz Master JS',
          text: 'Викторина на JavaScript: вопросы по программированию, таймер на ответ, подсчёт очков и экран с результатом в конце.',
          tags: ['JavaScript', 'CSS', 'HTML'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'Мини-игра, которую я собрал на чистом JavaScript без фреймворков. Вопросы идут по очереди, за правильный ответ начисляются очки, а в конце показывается результат и лучший счёт.',
          stack: ['JavaScript', 'HTML', 'CSS'],
        },
        {
          title: 'Currency Converter',
          text: 'Конвертер валют с актуальными курсами: вводишь сумму, выбираешь валюты — и сразу видишь результат.',
          tags: ['JavaScript', 'API', 'CSS'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'Удобный конвертер валют: курсы подгружаются с открытого API, результат пересчитывается сразу при вводе. Проект научил меня аккуратно проверять ввод и форматировать числа.',
          stack: ['JavaScript', 'Fetch API', 'CSS'],
        },
        {
          title: 'Personal Portfolio',
          text: 'Мой личный сайт-портфолио, который вы сейчас открываете: светлая и тёмная тема, переключение языка EN / RU и плавные анимации.',
          tags: ['React', 'JavaScript', 'CSS', 'Vite'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'Портфолио собрано на React и Vite: разделы с образованием, достижениями, книгами и проектами, переключение темы и языка, модальные окна и появление блоков при прокрутке.',
          stack: ['React', 'Vite', 'JavaScript', 'CSS'],
        },
      ],
    },

    // Раздел «Опыт работы»: таймлайн с тремя карточками
    experience: {
      eyebrow: 'Опыт',
      title: 'Опыт работы',
      subtitle:
        'Стажировка, фриланс и хакатоны — мой путь от первых макетов до командных проектов.',
      items: [
        {
          period: '2025 – Настоящее время',
          role: 'Frontend-разработчик (Стажёр / Ментор проектов)',
          company: 'Учебный центр ОКУРМЭН IT, Бишкек',
          points: [
            'Помогаю студентам с вёрсткой и JavaScript: разбираю ошибки и объясняю непонятные темы.',
            'Разрабатываю учебные проекты на React и Redux Toolkit — от идеи до деплоя.',
            'Провожу код-ревью домашних заданий и подсказываю, как писать чище.',
            'Вместе с командой готовлю новые задания и материалы для курса Frontend.',
          ],
        },
        {
          period: '2024 – 2025',
          role: 'Junior Web-разработчик (Фриланс / Учебные проекты)',
          company: 'Фриланс · учебные и pet-проекты',
          points: [
            'Верстал адаптивные лендинги по макетам из Figma для знакомых и небольших заказчиков.',
            'Собрал несколько проектов на React и JavaScript: таск-менеджер, погодное приложение, конвертер валют.',
            'Подключал REST API, обрабатывал загрузку и ошибки, публиковал проекты на Vercel и GitHub Pages.',
            'Учился работать с Git: ветки, коммиты, pull request и совместная работа над кодом.',
          ],
        },
        {
          period: '2023 – 2024',
          role: 'Участник IT-хакатонов и командной разработки',
          company: 'Бишкек · хакатоны и олимпиады',
          points: [
            'Участвовал в городских и республиканских хакатонах по веб-разработке.',
            'В составе команды собирал прототипы за 24–48 часов и защищал их перед жюри.',
            'Отвечал за фронтенд: вёрстка, логика интерфейса и связь с API.',
            'Получил опыт планирования задач и работы в команде на общий результат.',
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
          id: 'instagram',
          label: 'Instagram',
          value: '@islam.zhyldyzov',
          href: 'https://instagram.com/islam.zhyldyzov',
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'igralsik40-web',
          href: 'https://github.com/igralsik40-web',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          value: '@islam_dev',
          href: 'https://t.me/islam_dev',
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
        books: 'Books',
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
        'I study, build web applications and take part in competitions — here is the short version.',
      achievementsTitle: 'Key Achievements',
      achievements: [
        'Graduated from Okurmen IT Academy as a Frontend Developer',
        'Prize-winner and winner of web development olympiads',
        'Web development hackathon winner as part of a team',
        'Created 20+ learning and pet projects published on GitHub',
        'Built 9 full-fledged web applications with React and Redux Toolkit',
        'Confident with JavaScript, TypeScript, REST API, Git and AI tools',
      ],
      promoTitle: 'Publication about my path in IT',
      promoText: 'How I got into web development — a personal story',
      promoButton: 'Read article',
      skillsTitle: 'Programming Skills',
      skills: [
        'HTML',
        'CSS',
        'JavaScript',
        'TypeScript',
        'React',
        'Redux Toolkit',
        'REST API',
        'Fetch / Axios',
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
        { name: 'English', level: 'B1/B2' },
      ],
    },

    // Section "Education": university, IT academy, courses and bootcamps
    education: {
      eyebrow: 'Education',
      title: 'Education & Courses',
      subtitle:
        'University, IT academy and bootcamps — everything that shaped my stack.',
      items: [
        {
          icon: 'cap',
          period: '2025 — 2026',
          title: 'OKURMEN IT Training Center',
          subtitle: 'Frontend Bootcamp',
          text: 'Full-time frontend bootcamp: layout, JavaScript, React and Redux Toolkit. In six months I built 9 learning projects and defended my graduation SPA before a jury.',
          city: 'Bishkek, Kyrgyzstan',
        },
        {
          icon: 'cap',
          period: '2023 — 2027',
          title: 'KSTU named after I. Razzakov',
          subtitle: 'Information Technology',
          text: 'Bachelor degree in Information Technology. Alongside my studies I grow as a frontend developer: algorithms, data structures and computer networks basics.',
          city: 'Bishkek, Kyrgyzstan',
        },
        {
          icon: 'layers',
          period: '2025',
          title: 'React & Redux Intensive',
          subtitle: 'Online course',
          text: 'Three months of practice: hooks, state management, Redux Toolkit and working with REST API. The result is four pet projects with real data.',
          city: 'Online',
        },
        {
          icon: 'code',
          period: '2024',
          title: 'JavaScript Intensive',
          subtitle: 'Advanced level',
          text: 'Closures, prototypes, asynchrony, ES6+ features and DOM manipulation. I reinforced the material with dozens of tasks and my own mini-games.',
          city: 'Online',
        },
        {
          icon: 'bolt',
          period: '2024',
          title: 'Layout & CSS Course',
          subtitle: 'HTML, CSS, responsive',
          text: 'Semantic and responsive layout: Flexbox, CSS Grid, media queries and accessibility. Over 15 Figma layouts coded close to pixel-perfect.',
          city: 'Bishkek, Kyrgyzstan',
        },
        {
          icon: 'terminal',
          period: '2023',
          title: 'Git & GitHub',
          subtitle: 'Version control',
          text: 'Branches, pull requests, merges and teamwork on a shared project. All of my learning and pet projects live in GitHub repositories.',
          city: 'Bishkek, Kyrgyzstan',
        },
      ],
    },

    // Section "Top Achievements": exactly 9 cards in a 3×3 grid
    achievements: {
      eyebrow: 'Achievements',
      title: 'Top Achievements',
      subtitle:
        'Hackathons, olympiads, certificates and sports — results I am proud of.',
      moreButton: 'View all',
      moreButtonLabel: 'Scroll back to the top of the Top Achievements section',
      items: [
        {
          icon: 'trophy',
          year: '2026',
          title: 'Web Cup Hackathon Winner',
          text: 'First place among 24 teams: a request tracking web service built in 48 hours.',
        },
        {
          icon: 'medal',
          year: '2026',
          title: '1st Place in Informatics Olympiad',
          text: 'City stage: 16 solved tasks out of 18 in three hours.',
        },
        {
          icon: 'medal',
          year: '2025',
          title: '2nd Place in Math Olympiad',
          text: 'Highest score among participants in my age group.',
        },
        {
          icon: 'certificate',
          year: '2025',
          title: 'Best Graduation Project',
          text: 'A React and Redux Toolkit SPA, jury score — 9.4 out of 10.',
        },
        {
          icon: 'star',
          year: '2025',
          title: 'Frontend Developer Certificate',
          text: 'OKURMEN IT Academy: HTML, CSS, JavaScript, React, Redux Toolkit.',
        },
        {
          icon: 'target',
          year: '2025',
          title: 'Top 3 City Ranking',
          text: 'Placed among junior developers based on portfolio and contests.',
        },
        {
          icon: 'certificate',
          year: '2024',
          title: 'JavaScript Essentials Certificate',
          text: 'Verified language skills: types, functions, asynchronous code.',
        },
        {
          icon: 'medal',
          year: '2024',
          title: '3rd Place in Web Olympiad',
          text: 'Built and defended a landing page in four hours from a given design.',
        },
        {
          icon: 'trophy',
          year: '2024',
          title: 'Volleyball Championship Silver',
          text: 'Second place with the team and the «Most Valuable Player» award.',
        },
      ],
    },

    // Section "My Books": three wide cards with 3D covers
    books: {
      eyebrow: 'Books',
      title: 'My Books',
      subtitle:
        'Personal guides and notes I write to understand Frontend better.',
      items: [
        {
          date: 'March 2025',
          title: 'JavaScript: From Basics to ES2024',
          coverTitle: 'JavaScript',
          coverLabel: 'Guide · 2025',
          text: 'My personal notes on the language: data types, functions, closures, asynchrony and DOM. I put everything in one file to look things up quickly.',
          tags: ['JavaScript', 'ES6+', 'Async', 'DOM'],
        },
        {
          date: 'September 2025',
          title: 'React Made Clear: Hooks, State and Architecture',
          coverTitle: 'React',
          coverLabel: 'Handbook · 2025',
          text: 'A guide to components and hooks: how I manage state, work with Redux Toolkit and build reusable interface parts.',
          tags: ['React', 'Hooks', 'Redux Toolkit', 'Architecture'],
        },
        {
          date: 'February 2026',
          title: 'Layout & Responsive Design: A Frontend Guide',
          coverTitle: 'Frontend',
          coverLabel: 'Guide · 2026',
          text: 'A cheat sheet on Flexbox, CSS Grid and media queries: how I code layouts so they look equally good on a phone and on a big screen.',
          tags: ['HTML', 'CSS Grid', 'Flexbox', 'Responsive'],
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
          text: 'A full-featured website for a burger and grill bar built with React and Redux Toolkit: cart, CRUD admin panel, search, pagination and three languages (KG / RU / EN).',
          tags: ['React', 'Redux Toolkit', 'REST API'],
          demo: 'https://prime-burger-eight.vercel.app',
          repo: 'https://github.com/igralsik40-web',
          details:
            'My main project so far — a burger bar website with a full cart and an admin panel. The admin panel lets you add, edit and delete products, while the site has search, pagination and switching between Kyrgyz, Russian and English.',
          stack: ['React', 'Redux Toolkit', 'REST API', 'React Router', 'Vite'],
        },
        {
          title: 'Okurmen LMS',
          text: 'A learning platform for IT academy students: courses, lessons, homework and progress in the personal account.',
          tags: ['React', 'JavaScript', 'CSS', 'API'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'A learning project built during my course: a student sees a list of courses, opens lessons and marks homework as done. Progress comes from the learning API and is saved between sessions.',
          stack: ['React', 'React Router', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Task Manager Pro',
          text: 'A task manager with projects, priorities and deadlines: tasks can be created, edited, filtered and marked as done.',
          tags: ['React', 'JavaScript', 'CSS', 'API'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'A learning task manager: tasks are split by projects, with status filters and search. I keep the state in Redux Toolkit so the interface updates right after any action.',
          stack: ['React', 'Redux Toolkit', 'JavaScript', 'CSS'],
        },
        {
          title: 'Weather Live App',
          text: 'A weather app: current conditions and a few-day forecast for any city. Data comes from an open weather API.',
          tags: ['JavaScript', 'API', 'CSS'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'A small app where I learned to work with fetch and asynchronous code. A city is searched by name, weather refreshes on button click, and network errors show a clear message.',
          stack: ['JavaScript', 'Fetch API', 'OpenWeather API', 'CSS'],
        },
        {
          title: 'Crypto Tracker',
          text: 'A crypto tracker: live rates, 24h price change and coin search. Data comes from a public API.',
          tags: ['React', 'API', 'CSS', 'JavaScript'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'A learning project about external APIs: a table of coins with prices and market cap, sorting and search. It taught me to handle loading, errors and empty server responses.',
          stack: ['React', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Movie Search Hub',
          text: 'Movie search by title with posters, release year and rating, plus a page with details about the chosen movie.',
          tags: ['React', 'API', 'JavaScript', 'CSS'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'A movie search built on an open API: a query by title, poster cards and a movie page with a description. I figured out routing and dynamic parameters here.',
          stack: ['React', 'React Router', 'JavaScript', 'REST API', 'CSS'],
        },
        {
          title: 'Quiz Master JS',
          text: 'A JavaScript quiz: programming questions, a timer per answer, score counting and a result screen at the end.',
          tags: ['JavaScript', 'CSS', 'HTML'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'A mini-game I built with plain JavaScript and no framework. Questions come one by one, correct answers add points, and the end screen shows the result and the best score.',
          stack: ['JavaScript', 'HTML', 'CSS'],
        },
        {
          title: 'Currency Converter',
          text: 'A currency converter with live rates: enter an amount, pick currencies and see the result right away.',
          tags: ['JavaScript', 'API', 'CSS'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'A handy currency converter: rates are loaded from an open API and the result recalculates as you type. The project taught me to validate input and format numbers carefully.',
          stack: ['JavaScript', 'Fetch API', 'CSS'],
        },
        {
          title: 'Personal Portfolio',
          text: 'My personal portfolio site you are looking at right now: light and dark theme, EN / RU switching and smooth animations.',
          tags: ['React', 'JavaScript', 'CSS', 'Vite'],
          repo: 'https://github.com/igralsik40-web',
          details:
            'The portfolio is built with React and Vite: sections on education, achievements, books and projects, theme and language switching, modals and blocks that appear on scroll.',
          stack: ['React', 'Vite', 'JavaScript', 'CSS'],
        },
      ],
    },

    // Section "Work Experience": timeline with three cards
    experience: {
      eyebrow: 'Experience',
      title: 'Work Experience',
      subtitle:
        'Internship, freelance and hackathons — my path from first layouts to team projects.',
      items: [
        {
          period: '2025 – Present',
          role: 'Frontend Developer (Intern / Project Mentor)',
          company: 'OKURMEN IT Training Center, Bishkek',
          points: [
            'Help students with layout and JavaScript: debug their code and explain tricky topics.',
            'Build learning projects with React and Redux Toolkit — from idea to deployment.',
            'Review homework code and suggest how to write it cleaner.',
            'Prepare new tasks and course materials for the Frontend program together with the team.',
          ],
        },
        {
          period: '2024 – 2025',
          role: 'Junior Web Developer (Freelance / Learning Projects)',
          company: 'Freelance · learning and pet projects',
          points: [
            'Coded responsive landing pages from Figma designs for friends and small clients.',
            'Built several React and JavaScript projects: a task manager, a weather app, a currency converter.',
            'Connected REST APIs, handled loading and errors, published projects on Vercel and GitHub Pages.',
            'Learned to work with Git: branches, commits, pull requests and teamwork on code.',
          ],
        },
        {
          period: '2023 – 2024',
          role: 'Participant of IT Hackathons and Team Development',
          company: 'Bishkek · hackathons and olympiads',
          points: [
            'Took part in city and national web development hackathons.',
            'Built prototypes in 24–48 hours as part of a team and presented them to the jury.',
            'Was responsible for the frontend: layout, interface logic and API connection.',
            'Gained experience in task planning and working in a team toward a shared result.',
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
          id: 'instagram',
          label: 'Instagram',
          value: '@islam.zhyldyzov',
          href: 'https://instagram.com/islam.zhyldyzov',
        },
        {
          id: 'github',
          label: 'GitHub',
          value: 'igralsik40-web',
          href: 'https://github.com/igralsik40-web',
        },
        {
          id: 'telegram',
          label: 'Telegram',
          value: '@islam_dev',
          href: 'https://t.me/islam_dev',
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
