(function () {
  'use strict';
  const R = String.raw;
  const D = window.CP_DATA;
  if (!D) return;

  D.archiveCategories.push('Книги и справочники', 'Инструменты и трекеры');

  D.archives.push(
    // Онлайн-судьи
    {
      id: 'arch-cf-gym',
      name: 'Codeforces Gym',
      category: 'Онлайн-судьи',
      lang: 'RU / EN',
      url: 'https://codeforces.com/gyms',
      description: 'Тысячи полных 5-часовых тренировок ICPC (NEERC, SWERC, NWERC, CERC, Open Cup) с виртуальным участием и таблицей результатов.'
    },
    {
      id: 'arch-timus',
      name: 'Timus Online Judge (УрФУ)',
      category: 'Онлайн-судьи',
      lang: 'RU / EN',
      url: 'https://acm.timus.ru/',
      description: 'Один из старейших русскоязычных архивов (2100+ задач Уральских чемпионатов и ICPC) с отличной подборкой классики по графам, ДП и геометрии.'
    },
    {
      id: 'arch-yosupo',
      name: 'Library Checker (Yosupo Judge)',
      category: 'Онлайн-судьи',
      lang: 'EN',
      url: 'https://judge.yosupo.jp/',
      description: 'Идеальный полигон для проверки своих шаблонов и библиотек: от LCA, HLD и суффиксных автоматов до NTT, потоков и геометрии.'
    },
    {
      id: 'arch-vjudge',
      name: 'Virtual Judge (VJudge)',
      category: 'Онлайн-судьи',
      lang: 'EN',
      url: 'https://vjudge.net/',
      description: 'Мета-судья, позволяющий сдавать задачи из десятков разных систем (Codeforces, AtCoder, SPOJ, HDU, POJ, UVa) и собирать собственные контесты.'
    },
    {
      id: 'arch-dmoj',
      name: 'DMOJ (Modern Online Judge)',
      category: 'Онлайн-судьи',
      lang: 'EN',
      url: 'https://dmoj.ca/',
      description: 'Канадская платформа с огромным архивом CCC, CCO, IOI, COCI и сильной системой оценивания подзадач.'
    },
    {
      id: 'arch-spoj',
      name: 'SPOJ (Sphere Online Judge)',
      category: 'Онлайн-судьи',
      lang: 'EN',
      url: 'https://www.spoj.com/',
      description: 'Классический архив на тысячи задач: отличный источник упражнений на структуры данных, строковые алгоритмы и теорию чисел.'
    },
    {
      id: 'arch-codechef',
      name: 'CodeChef',
      category: 'Онлайн-судьи',
      lang: 'EN',
      url: 'https://www.codechef.com/',
      description: 'Еженедельные раунды Starters и большая библиотека задач по уровням сложности с подробными разборами.'
    },
    {
      id: 'arch-eolymp',
      name: 'Eolymp',
      category: 'Онлайн-судьи',
      lang: 'RU / EN / UK',
      url: 'https://www.eolymp.com/',
      description: 'Современный онлайн-судья с большой базой школьных и студенческих олимпиадных задач и тематическими курсами.'
    },
    {
      id: 'arch-lightoj',
      name: 'LightOJ',
      category: 'Онлайн-судьи',
      lang: 'EN',
      url: 'https://lightoj.com/',
      description: 'Тщательно отобранная коллекция классических задач по ДП (включая ДП по цифрам и битмаскам), теории игр и потокам.'
    },
    {
      id: 'arch-boj',
      name: 'Baekjoon Online Judge (BOJ)',
      category: 'Онлайн-судьи',
      lang: 'KO / EN',
      url: 'https://www.acmicpc.net/',
      description: 'Крупнейший корейский архив (30 000+ задач), включающий ICPC Korea, KOI, JOI и международные олимпиады.'
    },
    {
      id: 'arch-szkopul',
      name: 'Szkopuł (Polish OI Archive)',
      category: 'Онлайн-судьи',
      lang: 'PL / EN',
      url: 'https://szkopul.edu.pl/',
      description: 'Архив Польской олимпиады по информатике (POI) — задачи считаются одними из самых качественных и идейных для подготовки к IOI.'
    },
    {
      id: 'arch-qoj',
      name: 'QOJ (Universal Cup & ICPC)',
      category: 'Онлайн-судьи',
      lang: 'EN / ZH',
      url: 'https://qoj.ac/',
      description: 'Главная площадка для сдачи задач Universal Cup, Петрозаводских сборов и топовых мировых регионалов ICPC.'
    },
    {
      id: 'arch-kilonova',
      name: 'Kilonova',
      category: 'Онлайн-судьи',
      lang: 'RO / EN',
      url: 'https://kilonova.ro/',
      description: 'Румынская олимпиадная платформа с архивом Romanian Master of Informatics (RMI), ONI, BOI и олимпиад высокого уровня.'
    },
    {
      id: 'arch-luogu',
      name: 'Luogu',
      category: 'Онлайн-судьи',
      lang: 'ZH',
      url: 'https://www.luogu.com.cn/',
      description: 'Крупнейшая китайская платформа с архивом NOI, CSP, CTSC и шаблонами продвинутых алгоритмов.'
    },
    {
      id: 'arch-yandex',
      name: 'Яндекс Контест',
      category: 'Онлайн-судьи',
      lang: 'RU / EN',
      url: 'https://contest.yandex.ru/',
      description: 'Платформа для проведения тренировок по алгоритмам, Yandex Cup, олимпиад ВсОШ и отборов в ШАД.'
    },

    // Официальные архивы
    {
      id: 'arch-vkoshp',
      name: 'Архив ВКОШП (ИТМО)',
      category: 'Официальные архивы',
      lang: 'RU',
      url: 'https://neerc.ifmo.ru/school/archive/index.html',
      description: 'Всероссийская командная олимпиада школьников по программированию: условия, тесты и разборы командных туров.'
    },
    {
      id: 'arch-usaco-contests',
      name: 'USACO Contests Archive',
      category: 'Официальные архивы',
      lang: 'EN',
      url: 'https://usaco.org/',
      description: 'Официальный архив всех дивизионов USACO (Bronze, Silver, Gold, Platinum) с полными тестами и авторскими разборами.'
    },
    {
      id: 'arch-ceoi',
      name: 'CEOI (Central European OI)',
      category: 'Официальные архивы',
      lang: 'EN',
      url: 'https://ceoi.inf.elte.hu/',
      description: 'Архив Центрально-Европейской олимпиады по информатике — один из лучших источников задач уровня IOI.'
    },
    {
      id: 'arch-apio',
      name: 'APIO (Asia-Pacific Informatics Olympiad)',
      category: 'Официальные архивы',
      lang: 'EN',
      url: 'https://apio-olympiad.org/',
      description: 'Официальная страница Азиатско-Тихоокеанской олимпиады по информатике с архивом задач и результатов.'
    },

    // Учебники и курсы
    {
      id: 'arch-cf-catalog',
      name: 'Codeforces Catalog',
      category: 'Учебники и курсы',
      lang: 'RU / EN',
      url: 'https://codeforces.com/catalog',
      description: 'Курируемый каталог лучших обучающих блогов Codeforces: от базового ДП до продвинутых оптимизаций, HLD, FFT и потоков.'
    },
    {
      id: 'arch-itmo-wiki',
      name: 'Викиконспекты ИТМО',
      category: 'Учебники и курсы',
      lang: 'RU',
      url: 'https://neerc.ifmo.ru/wiki/index.php',
      description: 'Фундаментальная русскоязычная база университетских конспектов по алгоритмам, структурам данных и дискретной математике.'
    },
    {
      id: 'arch-sirius',
      name: 'Сириус.Курсы',
      category: 'Учебники и курсы',
      lang: 'RU',
      url: 'https://sirius.online/',
      description: 'Бесплатные структурированные курсы по C++, графам, комбинаторике и алгоритмам для школьников от образовательного центра «Сириус».'
    },
    {
      id: 'arch-oi-wiki',
      name: 'OI Wiki',
      category: 'Учебники и курсы',
      lang: 'ZH',
      url: 'https://oi-wiki.org/',
      description: 'Самая полная в мире открытая энциклопедия олимпиадного программирования (легко читается с автопереводом браузера).'
    },
    {
      id: 'arch-usaco-train',
      name: 'USACO Training Program Gateway',
      category: 'Учебники и курсы',
      lang: 'EN',
      url: 'https://train.usaco.org/',
      description: 'Легендарный последовательный тренажёр USACO: задачи открываются глава за главой по мере прохождения тем.'
    },

    // Книги и справочники
    {
      id: 'arch-cph-book',
      name: "Competitive Programmer's Handbook (PDF)",
      category: 'Книги и справочники',
      lang: 'EN',
      url: 'https://cses.fi/book/book.pdf',
      description: 'Бесплатная книга Антти Лааксонена (автора CSES) — 300 страниц максимально ясных объяснений всех ключевых алгоритмов на C++.'
    },
    {
      id: 'arch-erickson',
      name: 'Algorithms — Jeff Erickson',
      category: 'Книги и справочники',
      lang: 'EN',
      url: 'https://jeffe.cs.illinois.edu/teaching/algorithms/',
      description: 'Бесплатный культовый учебник по проектированию алгоритмов: рекурсия, ДП, жадность, графы, потоки и NP-полнота.'
    },
    {
      id: 'arch-kactl',
      name: 'KACTL (KTH Algorithm Library)',
      category: 'Книги и справочники',
      lang: 'EN',
      url: 'https://github.com/kth-competitive-programming/kactl',
      description: 'Эталонный 25-страничный командный справочник ICPC на C++ с предельно сжатыми, быстрыми и проверенными реализациями алгоритмов.'
    },
    {
      id: 'arch-cppref',
      name: 'cppreference.com',
      category: 'Книги и справочники',
      lang: 'EN',
      url: 'https://en.cppreference.com/w/',
      description: 'Главный технический справочник по C++20/23 и STL: точные гарантии сложности контейнеров, итераторов и алгоритмов.'
    },

    // Инструменты и трекеры
    {
      id: 'arch-clist',
      name: 'CLIST.by',
      category: 'Инструменты и трекеры',
      lang: 'EN',
      url: 'https://clist.by/',
      description: 'Единый календарь всех олимпиад и раундов (Codeforces, AtCoder, CodeChef, ICPC, LeetCode) и сводный рейтинг участников.'
    },
    {
      id: 'arch-godbolt',
      name: 'Compiler Explorer (Godbolt)',
      category: 'Инструменты и трекеры',
      lang: 'EN',
      url: 'https://godbolt.org/',
      description: 'Интерактивный онлайн-компилятор C++: позволяет тестировать код на GCC/Clang с флагами -O2/-O3 и изучать ассемблер и автовекторизацию.'
    },
    {
      id: 'arch-polygon',
      name: 'Polygon (Codeforces)',
      category: 'Инструменты и трекеры',
      lang: 'EN / RU',
      url: 'https://polygon.codeforces.com/',
      description: 'Профессиональная система подготовки олимпиадных задач: генераторы тестов, валидаторы, чекеры (testlib.h) и стресс-тесты.'
    },
    {
      id: 'arch-graph-editor',
      name: 'CS Academy Graph Editor',
      category: 'Инструменты и трекеры',
      lang: 'EN',
      url: 'https://csacademy.com/app/graph_editor/',
      description: 'Мгновенная визуализация графов и деревьев из текстового списка рёбер прямо в браузере — незаменимо при отладке графовых задач.'
    },
    {
      id: 'arch-oeis',
      name: 'OEIS (Онлайн-энциклопедия последовательностей)',
      category: 'Инструменты и трекеры',
      lang: 'EN',
      url: 'https://oeis.org/',
      description: 'Находит формулы и рекуррентные соотношения по первым членам числовой последовательности — мощнейший инструмент для комбинаторики.'
    },
    {
      id: 'arch-desmos',
      name: 'Desmos Graphing Calculator',
      category: 'Инструменты и трекеры',
      lang: 'EN / RU',
      url: 'https://www.desmos.com/calculator',
      description: 'Интерактивный построитель графиков, точек, прямых и многоугольников для быстрой проверки идей в вычислительной геометрии.'
    },
    {
      id: 'arch-comp-companion',
      name: 'Competitive Companion',
      category: 'Инструменты и трекеры',
      lang: 'EN',
      url: 'https://github.com/jmerle/competitive-companion',
      description: 'Расширение для браузера, которое в один клик парсит примеры тестов с Codeforces/AtCoder/CSES прямо в VS Code или CLion.'
    }
  );

  // 30 дополнительных терминов (итого 66)
  D.terms.push(
    {
      id: 'dag',
      term: 'DAG (Ориентированный ациклический граф)',
      category: 'Графы',
      short: 'Орграф без ориентированных циклов.',
      details: R`На любом DAG существует топологическая сортировка, а значит, на нём можно запускать линейное ДП за $O(N + M)$ (кратчайший/длиннейший путь, число путей).`
    },
    {
      id: 'bipartite',
      term: 'Двудольный граф (Bipartite Graph)',
      category: 'Графы',
      short: 'Граф, вершины которого красятся в 2 цвета без конфликтов.',
      details: R`Граф двудолен тогда и только тогда, когда в нём нет циклов нечётной длины. Проверяется за $O(N + M)$ обычным BFS/DFS.`
    },
    {
      id: 'mst',
      term: 'MST (Минимальное остовное дерево)',
      category: 'Графы',
      short: 'Связный ациклический подграф минимального суммарного веса.',
      details: R`Содержит ровно $N - 1$ ребро. Строится алгоритмом Крускала (сортировка рёбер + DSU за $O(M \log M)$) или Прима.`
    },
    {
      id: 'euler-path',
      term: 'Эйлеров путь и цикл',
      category: 'Графы',
      short: 'Путь, проходящий по каждому ребру графа ровно один раз.',
      details: R`В связном неориентированном графе эйлеров цикл существует тогда и только тогда, когда степени всех вершин чётны. Строится алгоритмом Хирхольцера за $O(N + M)$.`
    },
    {
      id: 'hamiltonian',
      term: 'Гамильтонов путь / цикл',
      category: 'Графы',
      short: 'Путь, посещающий каждую вершину ровно один раз.',
      details: R`В общем виде NP-трудная задача; для $N \le 20$ решается ДП по подмаскам $dp[\text{mask}][v]$ за $O(N^2 \cdot 2^N)$.`
    },
    {
      id: 'matching-kuhn',
      term: 'Паросочетание и алгоритм Куна',
      category: 'Графы',
      short: 'Набор несмежных рёбер максимального размера.',
      details: R`В двудольном графе максимальное паросочетание ищется алгоритмом Куна за $O(NM)$ или Хопкрофта–Карпа / Диница за $O(M\sqrt{N})$.`
    },
    {
      id: 'maxflow-mincut',
      term: 'Максимальный поток и минимальный разрез',
      category: 'Графы',
      short: 'Теорема Форда–Фалкерсона: $\text{MaxFlow} = \text{MinCut}$.',
      details: R`Величина максимального потока из истока $S$ в сток $T$ всегда равна минимальной суммарной пропускной способности рёбер, удаление которых отделяет $S$ от $T$.`
    },
    {
      id: 'hld',
      term: 'HLD (Heavy-Light Decomposition)',
      category: 'Структуры данных',
      short: 'Разбиение дерева на тяжёлые пути для запросов на пути за $O(\log^2 N)$.',
      details: R`Любой путь между вершинами $u$ и $v$ пересекает не более $O(\log N)$ тяжёлых цепочек, каждая из которых является непрерывным отрезком в дереве отрезков.`
    },
    {
      id: 'treap',
      term: 'Декартово дерево (Treap)',
      category: 'Структуры данных',
      short: 'Дерево поиска по ключу и куча по случайному приоритету.',
      details: R`Через две операции <code>split</code> и <code>merge</code> за $O(\log N)$ поддерживает вставку/удаление, а с неявным ключом — вырезание и разворот подотрезков массива.`
    },
    {
      id: 'persistent',
      term: 'Персистентная структура данных',
      category: 'Структуры данных',
      short: 'Сохраняет все предыдущие версии после каждого обновления.',
      details: R`В персистентном дереве отрезков при изменении одного элемента создаётся только $O(\log N)$ новых узлов на пути от корня к листу, что позволяет находить $k$-ю порядковую статистику на отрезке.`
    },
    {
      id: 'lichao',
      term: 'Дерево Ли Чао (Li Chao Tree)',
      category: 'Структуры данных',
      short: 'Дерево отрезков для добавления прямых $kx + b$ и поиска $\min/\max$ в точке $x$.',
      details: R`Удобная альтернатива Convex Hull Trick, не требующая монотонности наклонов $k$ и запросов $x$. Работает за $O(\log C)$ на операцию.`
    },
    {
      id: 'mo-algo',
      term: 'Алгоритм Мо (Mo’s Algorithm)',
      category: 'Структуры данных',
      short: 'Офлайн-сортировка запросов $[l, r]$ по блокам длины $\sqrt{N}$.',
      details: R`Позволяет отвечать на $Q$ статических запросов (например, число различных элементов на отрезке) за $O((N + Q)\sqrt{N})$, если умеем сдвигать границы на $\pm 1$ за $O(1)$.`
    },
    {
      id: 'sqrt-decomp',
      term: 'Корневая декомпозиция (Sqrt-decomposition)',
      category: 'Структуры данных',
      short: 'Разбиение массива или запросов на блоки размера $B \approx \sqrt{N}$.',
      details: R`Универсальный приём: тяжёлые и лёгкие объекты обрабатываются по-разному (например, вершины степени $> \sqrt{M}$ и $\le \sqrt{M}$), давая $O(N\sqrt{N})$.`
    },
    {
      id: 'small-to-large',
      term: 'Small-to-Large (Эвристика переливания)',
      category: 'Структуры данных',
      short: 'При слиянии двух множеств перекладываем меньшее в большее.',
      details: R`Каждый элемент при переливании попадает в множество вдвое большего размера, значит перемещается не более $\log_2 N$ раз. Суммарно $O(N \log N)$ или $O(N \log^2 N)$ с <code>std::set</code>.`
    },
    {
      id: 'cht',
      term: 'Convex Hull Trick (CHT)',
      category: 'ДП и алгоритмы',
      short: 'Оптимизация ДП вида $dp[i] = \min_j(dp[j] + b_j \cdot a_i)$ до $O(N \log N)$ или $O(N)$.',
      details: R`Сводит пересчёт динамики к поддержанию нижней огибающей семейства прямых $y = k_j x + c_j$.`
    },
    {
      id: 'rerooting',
      term: 'Переподвешивание дерева (Rerooting DP)',
      category: 'ДП и алгоритмы',
      short: 'Вычисление ДП для всех возможных корней дерева за $O(N)$.',
      details: R`Первый DFS считает ответы внутри поддеревьев для корня $1$, второй DFS за $O(1)$ или через префиксы/суффиксы переносит корень из $v$ в каждого сына $u$.`
    },
    {
      id: 'digit-dp',
      term: 'ДП по цифрам (Digit DP)',
      category: 'ДП и алгоритмы',
      short: 'Подсчёт чисел в $[L, R]$ со специальным свойством цифр.',
      details: R`Строит число поразрядно слева направо с флагом <code>tight</code> (совпадаем ли мы с префиксом верхней границы $R$).`
    },
    {
      id: 'mitm',
      term: 'Meet-in-the-Middle',
      category: 'ДП и алгоритмы',
      short: 'Разбиение перебора размера $N \approx 40$ на две половины по $N/2$.',
      details: R`Вместо $O(2^N)$ генерируем $2^{N/2}$ состояний для левой и правой половин и склеиваем их сортировкой/бинпоиском за $O(N \cdot 2^{N/2})$.`
    },
    {
      id: 'ternary-search',
      term: 'Тернарный поиск (Ternary Search)',
      category: 'ДП и алгоритмы',
      short: 'Поиск минимума/максимума унимодальной функции за $O(\log N)$.',
      details: R`Делит отрезок $[l, r]$ на три части точками $m_1, m_2$ и отбрасывает треть, где экстремум точно не лежит.`
    },
    {
      id: 'nim-grundy',
      term: 'Ним и функция Шпрага–Гранди',
      category: 'ДП и алгоритмы',
      short: 'Теория беспристрастных игр: проигрыш $\iff \text{XOR} = 0$.',
      details: R`Каждой позиции игры сопоставляется $\text{mex}$ значений Гранди достижимых позиций; сумма независимых игр вычисляется через побитовый <code>XOR</code>.`
    },
    {
      id: 'sieve',
      term: 'Решето Эратосфена (и линейное решето)',
      category: 'Математика и строки',
      short: 'Поиск всех простых чисел до $N$ за $O(N \log \log N)$ или $O(N)$.',
      details: R`Запоминая наименьший простой делитель <code>spf[x]</code>, позволяет факторизовать любое $x \le N$ за $O(\log x)$.`
    },
    {
      id: 'ext-gcd',
      term: 'Расширенный алгоритм Евклида',
      category: 'Математика и строки',
      short: 'Находит $x, y$ для уравнения $ax + by = \gcd(a, b)$ за $O(\log \min(a, b))$.',
      details: R`Используется для решения линейных диофантовых уравнений и поиска обратного элемента по непростому модулю (при $\gcd(a, m) = 1$).`
    },
    {
      id: 'crt',
      term: 'Китайская теорема об остатках (КТО / CRT)',
      category: 'Математика и строки',
      short: 'Восстановление числа по системе сравнений по взаимно простым модулям.',
      details: R`Если $m_1, \dots, m_k$ попарно взаимно просты, система $x \equiv r_i \pmod{m_i}$ имеет единственное решение по модулю $M = \prod m_i$.`
    },
    {
      id: 'phi-euler',
      term: 'Функция Эйлера $\varphi(n)$',
      category: 'Математика и строки',
      short: 'Количество чисел от $1$ до $n$, взаимно простых с $n$.',
      details: R`Вычисляется по формуле $\varphi(n) = n \prod_{p \mid n}(1 - 1/p)$. По теореме Эйлера $a^{\varphi(m)} \equiv 1 \pmod m$ при $\gcd(a, m) = 1$.`
    },
    {
      id: 'miller-rabin',
      term: 'Тест Миллера–Рабина и Поллард-ро',
      category: 'Математика и строки',
      short: 'Проверка простоты и факторизация 64-битных чисел ($N \le 10^{18}$).',
      details: R`Детерминированный тест Миллера–Рабина на 7–12 базах проверяет 64-битное число на простоту за $O(\log^2 N)$, а алгоритм Полларда раскладывает на множители за $O(N^{1/4})$.`
    },
    {
      id: 'fft-ntt',
      term: 'FFT / NTT (Быстрое преобразование Фурье)',
      category: 'Математика и строки',
      short: 'Умножение двух многочленов степени $N$ за $O(N \log N)$.',
      details: R`NTT выполняет то же самое в точной модульной арифметике (например, по модулю $998244353 = 119 \cdot 2^{23} + 1$) без погрешностей <code>double</code>.`
    },
    {
      id: 'trie',
      term: 'Бор (Префиксное дерево / Trie)',
      category: 'Математика и строки',
      short: 'Дерево для хранения словаря строк по общим префиксам.',
      details: R`Добавление и поиск строки длины $L$ работают за $O(L)$. Бинарный бор над битами чисел позволяет находить максимальный <code>XOR</code> за $O(\log C)$.`
    },
    {
      id: 'aho-corasick',
      term: 'Алгоритм Ахо–Корасик',
      category: 'Математика и строки',
      short: 'Одновременный поиск множества образцов в тексте за $O(|T| + \sum |P_i|)$.',
      details: R`Строит конечный автомат на базе бора с суффиксными ссылками, позволяющий вести ДП по строкам без запрещённых подстрок.`
    },
    {
      id: 'suffix-array',
      term: 'Суффиксный массив и LCP',
      category: 'Математика и строки',
      short: 'Отсортированный массив всех суффиксов строки за $O(N \log N)$.',
      details: R`Вместе с массивом наибольших общих префиксов соседних суффиксов (LCP, алгоритм Касаи за $O(N)$) решает почти все задачи на подсчёт различных подстрок и поиск.`
    },
    {
      id: 'interactive',
      term: 'Интерактивная задача и интерактор',
      category: 'Контесты и вердикты',
      short: 'Диалог программы с жюри в реальном времени через stdin/stdout.',
      details: R`После каждого запроса обязательно сбрасывайте буфер вывода (<code>cout &lt;&lt; flush</code> или <code>endl</code>), иначе тестирующая система выдаст <code>ILE</code>.`
    }
  );

  // 13 новых глубоких конспектов (итого 20)
  D.notes.push(
    {
      id: 'dfs-bfs-graphs',
      title: 'Обходы графов: DFS, BFS и 0-1 BFS',
      topic: 'Графы',
      level: 'База',
      readTime: '9 мин',
      summary: 'Фундамент всех графовых алгоритмов: поиск в глубину, кратчайшие пути в невзвешенном графе, проверка двудольности и 0-1 BFS на деке.',
      sections: [
        {
          heading: 'DFS (Поиск в глубину)',
          html: R`<p><strong>DFS</strong> рекурсивно (или через стек) идёт вглубь графа, пока есть непосещённые соседи. Он находит компоненты связности, проверяет наличие циклов, строит топологическую сортировку и считает размеры поддеревьев за $O(N + M)$.</p>`
        },
        {
          heading: 'BFS (Поиск в ширину) и кратчайшие пути',
          html: R`<p><strong>BFS</strong> обходит вершины слоями по возрастанию расстояния от старта, используя очередь <code>std::queue</code>. Первое посещение любой вершины $v$ гарантированно даёт минимальное число рёбер от старта за $O(N + M)$.</p>`
        },
        {
          heading: '0-1 BFS для графов с весами 0 и 1',
          html: R`<p>Если веса рёбер равны только $0$ или $1$, вместо Дейкстры за $O((N+M)\log N)$ достаточно использовать <code>std::deque</code>: при релаксации ребром веса $0$ кладём вершину в <strong>начало</strong> дека, а веса $1$ — в <strong>конец</strong>. Очередь остаётся отсортированной, время работы — строго линейное $O(N + M)$.</p>`,
          code: R`vector<int> zero_one_bfs(int start, const vector<vector<pair<int, int>>>& adj) {
    const int INF = 1e9;
    int n = static_cast<int>(adj.size());
    vector<int> dist(n, INF);
    deque<int> dq;
    dist[start] = 0;
    dq.push_front(start);

    while (!dq.empty()) {
        int v = dq.front();
        dq.pop_front();
        for (auto [to, w] : adj[v]) {
            if (dist[v] + w < dist[to]) {
                dist[to] = dist[v] + w;
                if (w == 0) dq.push_front(to);
                else dq.push_back(to);
            }
        }
    }
    return dist;
}`
        },
        {
          heading: 'Проверка двудольности и типичные ошибки',
          html: R`<ul>
<li><strong>Двудольность:</strong> красим стартовую вершину в цвет $0$, всех соседей — в $1 - \text{color}[v]$. Если встретилось ребро между вершинами одного цвета — граф не двудольный.</li>
<li><strong>Несвязный граф:</strong> всегда запускайте цикл <code>for (int i = 1; i &lt;= n; ++i)</code> для обхода всех компонент, а не только от вершины $1$.</li>
</ul>`
        }
      ],
      related: ['cf580c-kefa-park', 'cf510c-fox-and-names']
    },
    {
      id: 'mst-kruskal-prim',
      title: 'Минимальное остовное дерево (Крускал и Прим)',
      topic: 'Графы',
      level: 'Олимпиадный стандарт',
      readTime: '7 мин',
      summary: 'Построение связного остова минимального веса: лемма о безопасном ребре, алгоритм Крускала на DSU и алгоритм Прима для плотных графов.',
      sections: [
        {
          heading: 'Лемма о безопасном ребре (Cut Property)',
          html: R`<p>Для любого разбиения вершин графа на два непустых множества $(S, V \setminus S)$ ребро минимального веса, пересекающее этот разрез, обязательно входит в некоторое <strong>минимальное остовное дерево (MST)</strong>.</p>`
        },
        {
          heading: 'Алгоритм Крускала',
          html: R`<p>Сортируем все $M$ рёбер по неубыванию веса и последовательно пытаемся добавить каждое ребро $(u, v)$ в остов. Если $u$ и $v$ ещё в разных компонентах DSU — добавляем ребро и объединяем компоненты. Сложность: $O(M \log M)$.</p>`,
          code: R`struct Edge { int u, v; long long w; };

long long kruskal_mst(int n, vector<Edge> edges) {
    sort(edges.begin(), edges.end(), [](const Edge& a, const Edge& b) {
        return a.w < b.w;
    });
    vector<int> p(n);
    iota(p.begin(), p.end(), 0);
    auto find = [&](auto& self, int x) -> int {
        return p[x] == x ? x : p[x] = self(self, p[x]);
    };
    long long total = 0;
    for (const auto& e : edges) {
        int a = find(find, e.u), b = find(find, e.v);
        if (a != b) {
            p[b] = a;
            total += e.w;
        }
    }
    return total;
}`
        },
        {
          heading: 'Когда выбирать Прима вместо Крускала',
          html: R`<p>Если граф плотный ($M \approx N^2$, например, $N \le 5000$ точек на плоскости с евклидовыми расстояниями), сортировать $N^2$ рёбер долго и не влезет в память. Алгоритм Прима без кучи строит MST за $O(N^2)$ времени и $O(N)$ памяти.</p>`
        },
        {
          heading: 'Полезные свойства MST',
          html: R`<p>Минимальное остовное дерево одновременно минимизирует <strong>максимальное ребро на пути</strong> между любой парой вершин (Minimax Path). Именно поэтому задачи вида «максимальный вес ребра на пути $\le q$» сводятся к Крускалу и DSU.</p>`
        }
      ],
      related: ['cf1213g-path-queries']
    },
    {
      id: 'bridges-scc',
      title: 'Мосты, точки сочленения и КСС (Тарьян / Косарайю)',
      topic: 'Графы',
      level: 'Продвинутый',
      readTime: '10 мин',
      summary: 'Анализ связности графов за O(N + M): поиск мостов через tin/low и разбиение орграфа на компоненты сильной связности.',
      sections: [
        {
          heading: 'Дерево DFS и массив low[v]',
          html: R`<p>В неориентированном графе при обходе DFS каждое ребро бывает либо <strong>ребром дерева</strong>, либо <strong>обратным ребром</strong> (к предку). Для каждой вершины $v$ считаем <code>tin[v]</code> (время входа) и <code>low[v]</code> — минимальный <code>tin</code>, достижимый из поддерева $v$ по рёбрам дерева и не более чем одному обратному ребру.</p>`
        },
        {
          heading: 'Критерий моста и точки сочленения',
          html: R`<ul>
<li>Ребро дерева $(v, to)$ — <strong>мост</strong> тогда и только тогда, когда $\text{low}[to] > \text{tin}[v]$ (при условии отсутствия кратных рёбер между $v$ и $to$).</li>
<li>Некорневая вершина $v$ — <strong>точка сочленения</strong>, если существует сын $to$ с $\text{low}[to] \ge \text{tin}[v]$. Корень — точка сочленения, если у него $\ge 2$ детей в дереве DFS.</li>
</ul>`,
          code: R`void find_bridges(int n, const vector<vector<pair<int, int>>>& adj, vector<int>& is_bridge) {
    vector<int> tin(n, -1), low(n, 0);
    int timer = 0;

    auto dfs = [&](auto& self, int v, int peid) -> void {
        tin[v] = low[v] = timer++;
        for (auto [to, eid] : adj[v]) {
            if (eid == peid) continue; // корректно обрабатывает кратные рёбра
            if (tin[to] != -1) {
                low[v] = min(low[v], tin[to]);
            } else {
                self(self, to, eid);
                low[v] = min(low[v], low[to]);
                if (low[to] > tin[v]) is_bridge[eid] = 1;
            }
        }
    };

    for (int i = 0; i < n; ++i) {
        if (tin[i] == -1) dfs(dfs, i, -1);
    }
}`
        },
        {
          heading: 'Компоненты сильной связности (Косарайю)',
          html: R`<p>В ориентированном графе алгоритм Косарайю находит все КСС за два прохода DFS (сначала по $G$ с записью порядка выхода, затем по транспонированному $G^T$ с конца порядка). Сжатие каждой КСС в одну вершину даёт ациклический граф конденсации (DAG).</p>`
        },
        {
          heading: 'Типичные ошибки',
          html: R`<p>Передавайте в DFS <strong>индекс родительского ребра</strong> <code>peid</code>, а не номер родительской вершины <code>p</code> — иначе кратное ребро ошибочно посчитается мостом.</p>`
        }
      ],
      related: ['icpc-scc-condensation']
    },
    {
      id: 'floyd-bellman',
      title: 'Алгоритмы Флойда–Уоршелла и Беллмана–Форда',
      topic: 'Графы',
      level: 'Олимпиадный стандарт',
      readTime: '8 мин',
      summary: 'Кратчайшие пути между всеми парами вершин за O(N^3) и поиск отрицательных циклов за O(NM).',
      sections: [
        {
          heading: 'Алгоритм Флойда–Уоршелла',
          html: R`<p>Находит кратчайшие пути между <strong>всеми парами вершин</strong> в графе с $N \le 500$ вершинами (допускаются отрицательные рёбра без отрицательных циклов). Внешний цикл <strong>обязан</strong> идти по промежуточной вершине $k$:</p>
<p>$$d[i][j] = \min\bigl(d[i][j],\; d[i][k] + d[k][j]\bigr)$$</p>`,
          code: R`void floyd_warshall(vector<vector<long long>>& d) {
    const long long INF = 4e18;
    int n = static_cast<int>(d.size());
    for (int k = 0; k < n; ++k) {
        for (int i = 0; i < n; ++i) {
            if (d[i][k] == INF) continue;
            for (int j = 0; j < n; ++j) {
                if (d[k][j] == INF) continue;
                d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
            }
        }
    }
}`
        },
        {
          heading: 'Алгоритм Беллмана–Форда',
          html: R`<p>Делает $N - 1$ фаз релаксации по всем $M$ рёбрам графа. После $N - 1$ итераций все кратчайшие пути без отрицательных циклов найдены за $O(NM)$.</p>`
        },
        {
          heading: 'Обнаружение отрицательных циклов',
          html: R`<p>Если на $N$-й итерации Беллмана–Форда хотя бы одно ребро всё ещё релаксируется, значит в графе существует достижимый цикл отрицательного веса. В Флойде признак отрицательного цикла — появление $d[i][i] < 0$.</p>`
        },
        {
          heading: 'Осторожно с бесконечностью',
          html: R`<p>При наличии отрицательных рёбер всегда проверяйте <code>d[u] != INF</code> перед релаксацией, чтобы не получить «полубесконечности» вида <code>INF - 5</code>.</p>`
        }
      ],
      related: ['cf20c-dijkstra']
    },
    {
      id: 'knapsack-lis',
      title: 'Классическое ДП: Рюкзак и НВП за O(N log N)',
      topic: 'ДП',
      level: 'База / Олимпиадный стандарт',
      readTime: '9 мин',
      summary: '0-1 рюкзак, оптимизация памяти в 1D, ускорение через std::bitset и поиск наибольшей возрастающей подпоследовательности за N log N.',
      sections: [
        {
          heading: '0-1 Рюкзак и порядок обхода веса',
          html: R`<p>Дано $N$ предметов с весами $w_i$ и стоимостями $c_i$, вместимость $W$. Чтобы сжать память с $O(NW)$ до $O(W)$, при добавлении предмета $i$ обходим вес $s$ <strong>справа налево</strong> (от $W$ до $w_i$), чтобы каждый предмет взялся не более одного раза:</p>
<p>$$dp[s] = \max\bigl(dp[s],\; dp[s - w_i] + c_i\bigr)$$</p>
<p>Если предмет можно брать неограниченное число раз (неограниченный рюкзак), цикл идёт <strong>слева направо</strong>.</p>`
        },
        {
          heading: 'Ускорение Subset Sum в 64 раза через bitset',
          html: R`<p>Когда нужно лишь узнать, какие суммы весов достижимы, массив <code>bool</code> заменяется на <code>std::bitset&lt;MAXW&gt; dp</code>: добавление предмета веса $w$ превращается в одну строчку <code>dp |= (dp &lt;&lt; w);</code> за $O(NW / 64)$!</p>`
        },
        {
          heading: 'НВП (LIS) за O(N log N)',
          html: R`<p>Храним массив <code>tail</code>, где <code>tail[len - 1]</code> — минимально возможный последний элемент возрастающей подпоследовательности длины <code>len</code>. Массив <code>tail</code> всегда отсортирован, поэтому для каждого $x$ находим позицию через <code>lower_bound</code> (для строго возрастающей) или <code>upper_bound</code> (для неубывающей).</p>`,
          code: R`int lis_length(const vector<int>& a) {
    vector<int> tail;
    for (int x : a) {
        auto it = lower_bound(tail.begin(), tail.end(), x);
        if (it == tail.end()) tail.push_back(x);
        else *it = x;
    }
    return static_cast<int>(tail.size());
}`
        },
        {
          heading: 'Сложность и типичные ошибки',
          html: R`<p>Рюкзак: $O(NW)$ времени и $O(W)$ памяти. НВП: $O(N \log N)$. Важно помнить: сам массив <code>tail</code> в конце НЕ является валидной подпоследовательностью — для восстановления ответа нужно сохранять индексы и массив предков <code>prev[i]</code>.</p>`
        }
      ],
      related: ['ioi1994-triangle', 'cf455a-boredom']
    },
    {
      id: 'tree-dp-rerooting',
      title: 'ДП на деревьях и переподвешивание (Rerooting DP)',
      topic: 'ДП',
      level: 'Продвинутый',
      readTime: '9 мин',
      summary: 'Как считать динамику по поддеревьям и за второй обход DFS получать ответ для каждой вершины в роли корня за линейное время O(N).',
      sections: [
        {
          heading: 'Базовое ДП на дереве',
          html: R`<p>Подвесим дерево за корень $1$. Состояние $dp[v]$ зависит только от поддерева $v$ и пересчитывается после рекурсивных вызовов во всех сыновьях $u$ вершины $v$ (снизу вверх). Классические примеры: максимальное независимое множество, диаметр, сумма расстояний до всех вершин поддерева.</p>`
        },
        {
          heading: 'Идея переподвешивания (Rerooting)',
          html: R`<p>Пусть требуется найти сумму расстояний от <strong>каждой</strong> вершины $v$ до всех остальных вершин дерева. Сначала за один DFS считаем размеры поддеревьев <code>sub[v]</code> и сумму расстояний вниз <code>down[v]</code> (получим точный ответ <code>ans[1] = down[1]</code>).</p>
<p>Затем при переходе от корня $v$ к его сыну $u$ все <code>sub[u]</code> вершин поддерева $u$ становятся ближе на $1$, а остальные $N - \text{sub}[u]$ вершин — дальше на $1$:</p>
<p>$$\text{ans}[u] = \text{ans}[v] - \text{sub}[u] + (N - \text{sub}[u])$$</p>`,
          code: R`vector<long long> sum_of_distances(int n, const vector<vector<int>>& adj) {
    vector<int> sub(n, 1);
    vector<long long> ans(n, 0);

    auto dfs1 = [&](auto& self, int v, int p, int dep) -> void {
        ans[0] += dep;
        for (int to : adj[v]) {
            if (to == p) continue;
            self(self, to, v, dep + 1);
            sub[v] += sub[to];
        }
    };

    auto dfs2 = [&](auto& self, int v, int p) -> void {
        for (int to : adj[v]) {
            if (to == p) continue;
            ans[to] = ans[v] - sub[to] + (n - sub[to]);
            self(self, to, v);
        }
    };

    dfs1(dfs1, 0, -1, 0);
    dfs2(dfs2, 0, -1);
    return ans;
}`
        },
        {
          heading: 'Случай необратимой операции (max / mod)',
          html: R`<p>Если операция объединения детей необратима (например, $\max$ или произведение по модулю, где множитель может быть $0$), в каждой вершине $v$ считайте <strong>префиксные и суффиксные</strong> агрегаты по списку сыновей $v$ — тогда вклад всех «братьев» сына $u$ вычисляется за $O(1)$ без вычитания и деления.</p>`
        },
        {
          heading: 'Сложность',
          html: R`<p>Два прохода DFS работают за $O(N)$ времени и $O(N)$ памяти.</p>`
        }
      ],
      related: ['cf580c-kefa-park', 'ioi2011-race']
    },
    {
      id: 'fenwick-sparse',
      title: 'Дерево Фенвика (BIT) и Разреженная таблица',
      topic: 'Структуры данных',
      level: 'Олимпиадный стандарт',
      readTime: '8 мин',
      summary: 'Две самые быстрые и короткие структуры для запросов на отрезках: BIT за O(log N) с динамическими суммами и Sparse Table за O(1) для статических RMQ.',
      sections: [
        {
          heading: 'Дерево Фенвика (Binary Indexed Tree)',
          html: R`<p>В 1-индексации ячейка <code>bit[i]</code> хранит сумму на отрезке длины <code>i &amp; -i</code> (младший единичный бит числа $i$), заканчивающемся в $i$. Префиксная сумма собирается вычитанием <code>i -= i &amp; -i</code>, а обновление точки — прибавлением <code>i += i &amp; -i</code>.</p>
<p>Сложность: $O(\log N)$ на запрос, $O(N)$ памяти, константа в 3–5 раз меньше дерева отрезков. Незаменимо для подсчёта инверсий и двумерных сумм.</p>`
        },
        {
          heading: 'Разреженная таблица (Sparse Table)',
          html: R`<p>Для <strong>неизменяемого</strong> массива и идемпотентной операции ($\min, \max, \gcd$, побитовые AND/OR) таблица <code>st[k][i]</code> хранит ответ на отрезке $[i, i + 2^k - 1]$. Ответ на любой запрос $[l, r]$ покрывается двумя перекрывающимися блоками длины $2^k$, где $k = \lfloor \log_2(r - l + 1) \rfloor$, за строгое $O(1)$.</p>`,
          code: R`struct SparseTableGCD {
    vector<vector<int>> st;
    SparseTableGCD(const vector<int>& a) {
        int n = static_cast<int>(a.size());
        int LOG = bit_width(static_cast<unsigned>(n));
        st.assign(LOG, vector<int>(n));
        st[0] = a;
        for (int k = 1; k < LOG; ++k) {
            for (int i = 0; i + (1 << k) <= n; ++i) {
                st[k][i] = gcd(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
            }
        }
    }
    int query(int l, int r) const {
        int k = bit_width(static_cast<unsigned>(r - l + 1)) - 1;
        return gcd(st[k][l], st[k][r - (1 << k) + 1]);
    }
};`
        },
        {
          heading: 'Сравнение: что выбрать на контесте?',
          html: R`<ul>
<li>Нужны только суммы/XOR + точечные обновления → <strong>Фенвик</strong> (10 строк кода).</li>
<li>Массив не меняется + нужен min/max/gcd → <strong>Sparse Table</strong> ($O(1)$ на запрос).</li>
<li>Нужны обновления + min/max/сложная структура или lazy → <strong>Дерево отрезков</strong>.</li>
</ul>`
        },
        {
          heading: 'Спуск по дереву Фенвика за O(log N)',
          html: R`<p>На массиве неотрицательных чисел можно находить первую позицию с префиксной суммой $\ge S$ (k-я порядковая статистика) не за $O(\log^2 N)$ бинпоиском, а двоичным спуском по степеням двойки за $O(\log N)$.</p>`
        }
      ],
      related: ['cf474f-ant-colony', 'cf380c-brackets']
    },
    {
      id: 'number-theory',
      title: 'Теория чисел: решето, Евклид, модули и КТО',
      topic: 'Теория чисел',
      level: 'База / Олимпиадный стандарт',
      readTime: '10 мин',
      summary: 'Быстрое возведение в степень, расширенный алгоритм Евклида, линейное решето, обратный элемент по модулю и диофантовы уравнения.',
      sections: [
        {
          heading: 'Быстрое возведение в степень (Binary Exponentiation)',
          html: R`<p>Вычисляет $a^e \bmod M$ за $O(\log e)$ умножений, раскладывая показатель $e$ в двоичную систему. По малой теореме Ферма при простом $M$ обратный элемент равен $a^{-1} \equiv a^{M-2} \pmod M$.</p>`
        },
        {
          heading: 'Расширенный алгоритм Евклида и обратный по непростому модулю',
          html: R`<p>Находит целые $x, y$ такие, что $ax + by = \gcd(a, b)$. Если $\gcd(a, m) = 1$, то $x \bmod m$ — обратный элемент к $a$ по модулю $m$ даже для составного $m$.</p>`,
          code: R`long long ext_gcd(long long a, long long b, long long& x, long long& y) {
    if (b == 0) {
        x = 1; y = 0;
        return a;
    }
    long long x1, y1;
    long long g = ext_gcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - y1 * (a / b);
    return g;
}

long long mod_inv(long long a, long long m) {
    long long x, y;
    long long g = ext_gcd(a, m, x, y);
    if (g != 1) return -1;
    return (x % m + m) % m;
}`
        },
        {
          heading: 'Решето наименьших простых делителей (SPF)',
          html: R`<p>Позволяет за $O(N \log \log N)$ предподсчитать <code>spf[x]</code> до $10^7$, после чего любое число факторизуется за $O(\log x)$ делений — основа задач с $10^5$ запросами на делители и НОД.</p>`
        },
        {
          heading: 'Типичные ошибки в модульной арифметике',
          html: R`<ul>
<li><strong>Отрицательный остаток в C++:</strong> <code>(-3) % 5 == -3</code>. Всегда нормализуйте вычитание: <code>(a - b % M + M) % M</code>.</li>
<li><strong>Переполнение перед взятием модуля:</strong> при $M \approx 10^9$ произведение $a \cdot b$ достигает $10^{18}$ — приводите к <code>1LL * a * b % M</code>.</li>
</ul>`
        }
      ],
      related: ['vsosh-divisors', 'cf1360d-buying-shovels']
    },
    {
      id: 'combinatorics',
      title: 'Комбинаторика: биномиальные коэффициенты и включения-исключения',
      topic: 'Теория чисел',
      level: 'Олимпиадный стандарт',
      readTime: '9 мин',
      summary: 'Предподсчёт факториалов за O(N) для C(n, k) за O(1), шары и перегородки, принцип включений-исключений и числа Каталана.',
      sections: [
        {
          heading: 'Предподсчёт факториалов и обратных факториалов за O(N)',
          html: R`<p>Чтобы не вызывать <code>pow</code> на каждый элемент, считаем <code>fact[0..N]</code> вперёд, находим один раз <code>inv_fact[N] = inv(fact[N])</code>, а затем идём назад: $\text{inv\_fact}[i - 1] = \text{inv\_fact}[i] \cdot i \pmod M$. Итого весь предподсчёт работает за строгое $O(N)$, а любой $C_n^k$ — за $O(1)$.</p>`,
          code: R`struct Comb {
    static constexpr long long MOD = 1000000007;
    vector<long long> fact, inv_fact;

    static long long power(long long a, long long e) {
        long long r = 1;
        for (; e > 0; e >>= 1, a = a * a % MOD)
            if (e & 1) r = r * a % MOD;
        return r;
    }

    Comb(int n) : fact(n + 1, 1), inv_fact(n + 1, 1) {
        for (int i = 1; i <= n; ++i) fact[i] = fact[i - 1] * i % MOD;
        inv_fact[n] = power(fact[n], MOD - 2);
        for (int i = n; i >= 1; --i) inv_fact[i - 1] = inv_fact[i] * i % MOD;
    }

    long long C(int n, int k) const {
        if (k < 0 || k > n) return 0;
        return fact[n] * inv_fact[k] % MOD * inv_fact[n - k] % MOD;
    }
};`
        },
        {
          heading: 'Метод шаров и перегородок (Stars and Bars)',
          html: R`<p>Количество решений уравнения $x_1 + x_2 + \dots + x_k = n$ в целых неотрицательных числах $x_i \ge 0$ равно $C_{n + k - 1}^{k - 1}$, а в натуральных $x_i \ge 1$ — равно $C_{n - 1}^{k - 1}$.</p>`
        },
        {
          heading: 'Принцип включений-исключений',
          html: R`<p>Для объединения множеств $A_1, \dots, A_k$:</p>
<p>$$\left|\bigcup_{i=1}^k A_i\right| = \sum_{\emptyset \neq S \subseteq \{1 \dots k\}} (-1)^{|S|-1} \left|\bigcap_{i \in S} A_i\right|$$</p>
<p>Незаменим в задачах на подсчёт объектов, не нарушающих ни одно из $k$ ограничений.</p>`
        },
        {
          heading: 'Числа Каталана',
          html: R`<p>Количество правильных скобочных последовательностей длины $2n$, бинарных деревьев из $n$ вершин и триангуляций $(n+2)$-угольника равно:</p>
<p>$$C_n = \frac{1}{n + 1} \binom{2n}{n}$$</p>`
        }
      ],
      related: ['cf166e-tetrahedron']
    },
    {
      id: 'string-hashing-trie',
      title: 'Полиномиальное хеширование строк и Бор (Trie)',
      topic: 'Строки',
      level: 'Олимпиадный стандарт',
      readTime: '8 мин',
      summary: 'Сравнение любых подстрок за O(1), защита от антихеш-тестов двойным модулем и префиксное дерево (Trie).',
      sections: [
        {
          heading: 'Полиномиальный хеш на префиксах',
          html: R`<p>Сопоставим строке $s$ число $H(s) = \sum_{i=0}^{n-1} s[i] \cdot P^{n-1-i} \pmod M$. Предподсчитав префиксные хеши $h[0 \dots n]$ и степени $P^k \bmod M$, хеш любой подстроки $s[l \dots r)$ вычисляется за $O(1)$:</p>
<p>$$H(s[l \dots r)) = \bigl(h[r] - h[l] \cdot P^{r - l}\bigr) \bmod M$$</p>`
        },
        {
          heading: 'Защита от взломов (Double Hashing)',
          html: R`<p>По парадоксу дней рождения при одном 32-битном модуле $M \approx 10^9$ коллизия наступает уже на $\approx \sqrt{M} \approx 3 \cdot 10^4$ строках (а на Codeforces существуют готовые антихеш-взломы!). Всегда используйте <strong>два независимых модуля</strong> (например, $10^9 + 7$ и $10^9 + 9$) и случайное основание $P$.</p>`,
          code: R`struct DoubleHash {
    static constexpr long long M1 = 1000000007, M2 = 1000000009;
    static constexpr long long P1 = 911382323,  P2 = 972663749;
    vector<long long> h1, h2, p1, p2;

    DoubleHash(const string& s) {
        int n = static_cast<int>(s.size());
        h1.assign(n + 1, 0); h2.assign(n + 1, 0);
        p1.assign(n + 1, 1); p2.assign(n + 1, 1);
        for (int i = 0; i < n; ++i) {
            h1[i + 1] = (h1[i] * P1 + s[i]) % M1;
            h2[i + 1] = (h2[i] * P2 + s[i]) % M2;
            p1[i + 1] = (p1[i] * P1) % M1;
            p2[i + 1] = (p2[i] * P2) % M2;
        }
    }

    pair<long long, long long> get(int l, int r) const { // полуинтервал [l, r)
        long long x1 = (h1[r] - h1[l] * p1[r - l] % M1 + M1) % M1;
        long long x2 = (h2[r] - h2[l] * p2[r - l] % M2 + M2) % M2;
        return {x1, x2};
    }
};`
        },
        {
          heading: 'Бор (Trie) и бинарный бор для XOR',
          html: R`<p>Бор хранит словарь строк в виде дерева переходов по символам (<code>int nxt[MAXNODES][26]</code>). Частный случай — <strong>бинарный бор</strong> для 30-битных чисел: спускаясь от старшего бита к младшему и выбирая противоположный бит, мы находим элемент с максимальным <code>x ^ y</code> за $O(30)$.</p>`
        },
        {
          heading: 'Применения хешей',
          html: R`<p>Лексикографическое сравнение подстрок за $O(\log N)$ (бинпоиск по длине LCP), поиск палиндромов, подсчёт различных подстрок.</p>`
        }
      ],
      related: ['cf126b-password']
    },
    {
      id: 'flows-dinic',
      title: 'Максимальный поток: алгоритм Диница и минимальный разрез',
      topic: 'Графы',
      level: 'Продвинутый / IOI & ICPC',
      readTime: '11 мин',
      summary: 'Слоистая сеть, блокирующий поток, указатель ptr[v] и оценки сложности Диница на общих и единичных сетях.',
      sections: [
        {
          heading: 'Остаточная сеть и теорема Форда–Фалкерсона',
          html: R`<p>Для каждого направленного ребра $(u, v)$ с пропускной способностью $c$ заводим обратное ребро $(v, u)$ с пропускной способностью $0$ (отмена потока). Поток максимален тогда и только тогда, когда в остаточной сети нет пути из $S$ в $T$.</p>`
        },
        {
          heading: 'Идея алгоритма Диница',
          html: R`<p>На каждой фазе:</p>
<ol>
<li>Запускаем <strong>BFS</strong> из $S$ в остаточной сети, вычисляя расстояния <code>level[v]</code> (слоистую сеть). Если $T$ недостижима — алгоритм завершён.</li>
<li>Ищем <strong>блокирующий поток</strong> серией DFS по рёбрам, ведущим строго на следующий слой (<code>level[to] == level[v] + 1</code>), поддерживая указатель <code>ptr[v]</code> на первое ненулевое ребро вершины $v$.</li>
</ol>`
        },
        {
          heading: 'Реализация алгоритма Диница',
          html: R`<p>Стандартный боевой шаблон, работающий на любых графах:</p>`,
          code: R`struct Dinic {
    struct Edge { int to, rev; long long cap; };
    int n;
    vector<vector<Edge>> g;
    vector<int> level, ptr;

    Dinic(int n) : n(n), g(n), level(n), ptr(n) {}

    void add_edge(int u, int v, long long cap) {
        g[u].push_back({v, static_cast<int>(g[v].size()), cap});
        g[v].push_back({u, static_cast<int>(g[u].size()) - 1, 0});
    }

    bool bfs(int s, int t) {
        fill(level.begin(), level.end(), -1);
        queue<int> q;
        level[s] = 0;
        q.push(s);
        while (!q.empty()) {
            int v = q.front(); q.pop();
            for (const auto& e : g[v]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[v] + 1;
                    q.push(e.to);
                }
            }
        }
        return level[t] != -1;
    }

    long long dfs(int v, int t, long long pushed) {
        if (pushed == 0 || v == t) return pushed;
        for (int& cid = ptr[v]; cid < static_cast<int>(g[v].size()); ++cid) {
            auto& e = g[v][cid];
            if (e.cap == 0 || level[e.to] != level[v] + 1) continue;
            long long tr = dfs(e.to, t, min(pushed, e.cap));
            if (tr == 0) continue;
            e.cap -= tr;
            g[e.to][e.rev].cap += tr;
            return tr;
        }
        return 0;
    }

    long long max_flow(int s, int t) {
        long long flow = 0;
        while (bfs(s, t)) {
            fill(ptr.begin(), ptr.end(), 0);
            while (long long pushed = dfs(s, t, 4e18)) {
                flow += pushed;
            }
        }
        return flow;
    }
};`
        },
        {
          heading: 'Сложность и восстановление минимального разреза',
          html: R`<ul>
<li>Общие сети: $O(V^2 E)$ в худшем случае (на практике почти мгновенно при $V \le 5000$).</li>
<li>Двудольные паросочетания / единичные сети: строго $O(E\sqrt{V})$.</li>
<li><strong>Минимальный разрез:</strong> после завершения алгоритма множество $S$-стороны разреза — это все вершины с <code>level[v] != -1</code> в последнем BFS.</li>
</ul>`
        }
      ],
      related: ['cf20c-dijkstra']
    },
    {
      id: 'centroid-hld',
      title: 'Декомпозиции деревьев: Центроиды и HLD',
      topic: 'Графы',
      level: 'IOI / ICPC Finals',
      readTime: '11 мин',
      summary: 'Два главных инструмента для сложных задач на деревьях: центроидная декомпозиция для подсчёта путей и Heavy-Light Decomposition для запросов и обновлений на пути.',
      sections: [
        {
          heading: 'Центроидная декомпозиция',
          html: R`<p><strong>Центроид</strong> — вершина, удаление которой делит дерево размера $S$ на компоненты размера не более $\lfloor S / 2 \rfloor$. Рекурсивно удаляя центроид и запускаясь в получившихся компонентах, мы строим дерево центроидов высоты $\le \log_2 N$.</p>
<p>Каждый простой путь $(u, v)$ в исходном дереве проходит через уникального общего предка $c = \text{LCA}_{\text{cent}}(u, v)$ в дереве центроидов.</p>`
        },
        {
          heading: 'Heavy-Light Decomposition (HLD)',
          html: R`<p>Для каждой вершины $v$ выбираем <strong>тяжёлого сына</strong> (с максимальным размером поддерева) и ставим его первым в списке смежности. При втором DFS (эйлеровом обходе) тяжёлые цепочки ложатся в массив <code>pos[v]</code> <strong>непрерывными отрезками</strong>.</p>
<p>При подъёме от $u$ к $v$ мы переходим на новую тяжёлую цепочку только по лёгкому ребру, а значит размер поддерева удваивается — таких переходов не более $\log_2 N$.</p>`,
          code: R`struct HLD {
    int n, timer = 0;
    vector<vector<int>> adj;
    vector<int> parent, depth, heavy, head, pos;

    HLD(int n) : n(n), adj(n), parent(n, -1), depth(n, 0),
                 heavy(n, -1), head(n, 0), pos(n, 0) {}

    void add_edge(int u, int v) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }

    int dfs_sz(int v, int p) {
        parent[v] = p;
        int sz = 1, max_sub = 0;
        for (int to : adj[v]) {
            if (to == p) continue;
            depth[to] = depth[v] + 1;
            int sub = dfs_sz(to, v);
            sz += sub;
            if (sub > max_sub) { max_sub = sub; heavy[v] = to; }
        }
        return sz;
    }

    void dfs_hld(int v, int h) {
        head[v] = h;
        pos[v] = timer++;
        if (heavy[v] != -1) dfs_hld(heavy[v], h);
        for (int to : adj[v]) {
            if (to != parent[v] && to != heavy[v]) dfs_hld(to, to);
        }
    }

    void build(int root = 0) {
        dfs_sz(root, -1);
        dfs_hld(root, root);
    }
};`
        },
        {
          heading: 'Сложность',
          html: R`<p>Центроидная декомпозиция: $O(N \log N)$ суммарный обход всех уровней. HLD + дерево отрезков: $O(\log^2 N)$ на запрос/обновление пути и $O(\log N)$ на поддерево.</p>`
        },
        {
          heading: 'Когда что применять?',
          html: R`<p>Если нужно <strong>обновлять веса</strong> вершин/рёбер и отвечать на запросы суммы/максимума на пути $(u, v)$ — берите <strong>HLD</strong>. Если нужно <strong>посчитать все пути</strong> заданной длины/свойства или отвечать на запросы ближайшей покрашенной вершины — берите <strong>центроиды</strong>.</p>`
        }
      ],
      related: ['ioi2011-race', 'vsosh-lca-distance']
    },
    {
      id: 'convex-hull-geometry',
      title: 'Вычислительная геометрия: векторы, оболочка и многоугольники',
      topic: 'Геометрия',
      level: 'Олимпиадный стандарт',
      readTime: '10 мин',
      summary: 'Почему геометрию нужно писать в целых числах: векторное и скалярное произведения, алгоритм Эндрю, площадь и проверка принадлежности точке.',
      sections: [
        {
          heading: 'Золотое правило олимпиадной геометрии',
          html: R`<p>Избегайте <code>double</code>, <code>atan2</code> и деления везде, где возможно! Почти все базовые предикаты (ориентация тройки точек, пересечение отрезков, выпуклая оболочка, удвоенная площадь) выражаются точно через <strong>векторное произведение</strong> в <code>long long</code>:</p>
<p>$$\vec{a} \times \vec{b} = a_x b_y - a_y b_x$$</p>
<p>Если $\text{cross}(A, B, C) > 0$, поворот $A \to B \to C$ направлен против часовой стрелки (влево); если $< 0$ — по часовой (вправо); если $= 0$ — точки коллинеарны.</p>`
        },
        {
          heading: 'Выпуклая оболочка (Алгоритм Эндрю / Монотонная цепь)',
          html: R`<p>Сортируем точки по $(x, y)$, затем строим отдельно нижнюю и верхнюю огибающие, удаляя из стека последнюю точку, пока новый поворот не строго левый (<code>&lt;= 0</code>). Работает за $O(N \log N)$ без единой тригонометрической функции.</p>`,
          code: R`struct Pt {
    long long x, y;
    bool operator<(const Pt& o) const { return tie(x, y) < tie(o.x, o.y); }
    bool operator==(const Pt& o) const { return x == o.x && y == o.y; }
};

long long cross(const Pt& a, const Pt& b, const Pt& c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

vector<Pt> convex_hull(vector<Pt> pts) {
    sort(pts.begin(), pts.end());
    pts.erase(unique(pts.begin(), pts.end()), pts.end());
    if (pts.size() <= 2) return pts;
    vector<Pt> lo, hi;
    for (const auto& p : pts) {
        while (lo.size() >= 2 && cross(lo[lo.size() - 2], lo.back(), p) <= 0) lo.pop_back();
        lo.push_back(p);
    }
    for (int i = static_cast<int>(pts.size()) - 1; i >= 0; --i) {
        const auto& p = pts[i];
        while (hi.size() >= 2 && cross(hi[hi.size() - 2], hi.back(), p) <= 0) hi.pop_back();
        hi.push_back(p);
    }
    lo.pop_back();
    lo.insert(lo.end(), hi.begin(), hi.end() - 1);
    return lo;
}`
        },
        {
          heading: 'Площадь и точка в выпуклом многоугольнике',
          html: R`<p>Удвоенная площадь любого простого многоугольника равна $|\sum (x_i y_{i+1} - y_i x_{i+1})|$. Принадлежность точки выпуклому $N$-угольнику проверяется за $O(\log N)$ бинарным поиском по треугольному вееру из вершины $A_0$.</p>`
        },
        {
          heading: 'Осторожно с переполнением',
          html: R`<p>Если координаты до $10^9$, разности достигают $2 \cdot 10^9$, а векторное произведение — $8 \cdot 10^{18}$, что близко к границе <code>long long</code> ($9.22 \cdot 10^{18}$). При координатах $> 10^9$ используйте <code>__int128</code>.</p>`
        }
      ],
      related: ['neerc2001-wall', 'vsosh-polygon-area', 'cf166b-polygons']
    }
  );

  // 4 новых боевых шаблона C++20 (итого 12)
  D.templates.push(
    {
      id: 'dinic-flow',
      title: 'Максимальный поток (Алгоритм Диница)',
      description: 'Готовый быстрый шаблон Диница для поиска максимального потока и минимального разреза за O(V^2 E) / O(E sqrt(V)).',
      lang: 'cpp',
      code: R`struct Dinic {
    struct Edge { int to, rev; long long cap; };
    int n;
    vector<vector<Edge>> g;
    vector<int> level, ptr;

    Dinic(int n) : n(n), g(n), level(n), ptr(n) {}

    void add_edge(int u, int v, long long cap) {
        g[u].push_back({v, static_cast<int>(g[v].size()), cap});
        g[v].push_back({u, static_cast<int>(g[u].size()) - 1, 0});
    }

    bool bfs(int s, int t) {
        fill(level.begin(), level.end(), -1);
        queue<int> q;
        level[s] = 0; q.push(s);
        while (!q.empty()) {
            int v = q.front(); q.pop();
            for (const auto& e : g[v]) {
                if (e.cap > 0 && level[e.to] == -1) {
                    level[e.to] = level[v] + 1;
                    q.push(e.to);
                }
            }
        }
        return level[t] != -1;
    }

    long long dfs(int v, int t, long long pushed) {
        if (pushed == 0 || v == t) return pushed;
        for (int& cid = ptr[v]; cid < static_cast<int>(g[v].size()); ++cid) {
            auto& e = g[v][cid];
            if (e.cap == 0 || level[e.to] != level[v] + 1) continue;
            long long tr = dfs(e.to, t, min(pushed, e.cap));
            if (tr == 0) continue;
            e.cap -= tr;
            g[e.to][e.rev].cap += tr;
            return tr;
        }
        return 0;
    }

    long long max_flow(int s, int t) {
        long long flow = 0;
        while (bfs(s, t)) {
            fill(ptr.begin(), ptr.end(), 0);
            while (long long pushed = dfs(s, t, 4e18)) flow += pushed;
        }
        return flow;
    }
};`
    },
    {
      id: 'double-hash-tpl',
      title: 'Двойной полиномиальный хеш строк',
      description: 'Хеширование подстрок за O(1) по двум независимым модулям с защитой от антихеш-тестов.',
      lang: 'cpp',
      code: R`struct DoubleHash {
    static constexpr long long M1 = 1000000007, M2 = 1000000009;
    static constexpr long long P1 = 911382323,  P2 = 972663749;
    vector<long long> h1, h2, p1, p2;

    DoubleHash(const string& s) {
        int n = static_cast<int>(s.size());
        h1.assign(n + 1, 0); h2.assign(n + 1, 0);
        p1.assign(n + 1, 1); p2.assign(n + 1, 1);
        for (int i = 0; i < n; ++i) {
            h1[i + 1] = (h1[i] * P1 + s[i]) % M1;
            h2[i + 1] = (h2[i] * P2 + s[i]) % M2;
            p1[i + 1] = (p1[i] * P1) % M1;
            p2[i + 1] = (p2[i] * P2) % M2;
        }
    }

    pair<long long, long long> get(int l, int r) const {
        long long x1 = (h1[r] - h1[l] * p1[r - l] % M1 + M1) % M1;
        long long x2 = (h2[r] - h2[l] * p2[r - l] % M2 + M2) % M2;
        return {x1, x2};
    }
};`
    },
    {
      id: 'comb-mod-tpl',
      title: 'Комбинаторика по модулю (факториалы и C(n, k))',
      description: 'Предподсчёт факториалов и обратных факториалов за O(N) и биномиальные коэффициенты за O(1).',
      lang: 'cpp',
      code: R`template <long long MOD = 1000000007>
struct Comb {
    vector<long long> fact, inv_fact;

    static long long power(long long a, long long e) {
        long long r = 1;
        for (; e > 0; e >>= 1, a = a * a % MOD)
            if (e & 1) r = r * a % MOD;
        return r;
    }

    Comb(int n) : fact(n + 1, 1), inv_fact(n + 1, 1) {
        for (int i = 1; i <= n; ++i) fact[i] = fact[i - 1] * i % MOD;
        inv_fact[n] = power(fact[n], MOD - 2);
        for (int i = n; i >= 1; --i) inv_fact[i - 1] = inv_fact[i] * i % MOD;
    }

    long long C(int n, int k) const {
        if (k < 0 || k > n) return 0;
        return fact[n] * inv_fact[k] % MOD * inv_fact[n - k] % MOD;
    }
};`
    },
    {
      id: 'matrix-pow-tpl',
      title: 'Быстрое возведение матрицы в степень',
      description: 'Вычисляет A^k mod M за O(D^3 log k) — для линейных рекуррент (Фибоначчи, число путей длины 10^18).',
      lang: 'cpp',
      code: R`struct Matrix {
    static constexpr long long MOD = 1000000007;
    int n;
    vector<vector<long long>> a;

    Matrix(int n, bool ident = false) : n(n), a(n, vector<long long>(n, 0)) {
        if (ident) for (int i = 0; i < n; ++i) a[i][i] = 1;
    }

    Matrix operator*(const Matrix& o) const {
        Matrix res(n);
        for (int i = 0; i < n; ++i)
            for (int k = 0; k < n; ++k) if (a[i][k])
                for (int j = 0; j < n; ++j)
                    res.a[i][j] = (res.a[i][j] + a[i][k] * o.a[k][j]) % MOD;
        return res;
    }

    Matrix pow(long long e) const {
        Matrix res(n, true), base = *this;
        for (; e > 0; e >>= 1, base = base * base)
            if (e & 1) res = res * base;
        return res;
    }
};`
    }
  );
})();
