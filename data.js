const R = String.raw;

window.CP_DATA = {
  olympiads: ['IOI', 'ICPC', 'Codeforces', 'ВсОШ'],
  topics: ['Графы', 'ДП', 'Структуры данных', 'Теория чисел', 'Геометрия'],
  difficulties: ['Easy', 'Medium', 'Hard'],

  roadmap: [
    {
      level: '00',
      title: 'База C++ и асимптотика',
      goal: 'Научиться уверенно писать на C++20, понимать сложность алгоритмов $O(N)$, $O(N \\log N)$, $O(N^2)$ и работать со стандартной библиотекой STL.',
      topics: ['Быстрый ввод/вывод', 'vector, string, sort', 'set, map, unordered_map', 'Префиксные суммы', 'Два указателя'],
      target: 'Codeforces < 1200'
    },
    {
      level: '01',
      title: 'Фундаментальные алгоритмы',
      goal: 'Освоить базовые методы перебора, бинарный поиск, простые графы и одномерное/двумерное динамическое программирование.',
      topics: ['Бинарный поиск по ответу', 'DFS и BFS', 'Базовое ДП (рюкзак, НВП)', 'Решето Эратосфена', 'Модульная арифметика'],
      target: 'CF Div.3 / Div.2 A–C (~1400)'
    },
    {
      level: '02',
      title: 'Олимпиадный стандарт',
      goal: 'Решать задачи на взвешенные графы, базовые структуры данных и классическую геометрию за линейно-логарифмическое время.',
      topics: ['Алгоритм Дейкстры', 'СНМ (DSU) и Крускал', 'Дерево отрезков и Фенвик', 'ДП по подотрезкам и деревьям', 'Выпуклая оболочка'],
      target: 'Региональный этап ВсОШ / CF 1600–1900'
    },
    {
      level: '03',
      title: 'Продвинутые техники',
      goal: 'Уверенно применять отложенные операции, битовые оптимизации, строковые алгоритмы и комбинаторную математику.',
      topics: ['Дерево отрезков с lazy propagation', 'SOS DP и ДП по профилю', 'LCA и двоичные подъёмы', 'КМП, Z-функция, хеши', 'Потоки (Диниц)'],
      target: 'Заключительный этап ВсОШ / ICPC полуфинал (2000+)'
    },
    {
      level: '04',
      title: 'Топовый уровень',
      goal: 'Разбирать декомпозиции деревьев, оптимизации ДП, сложные задачи на структуры данных и интерактивные/грейдерные задачи.',
      topics: ['Центроидная декомпозиция', 'HLD', 'Convex Hull Trick / Li Chao', 'Персистентные структуры', 'FFT / NTT'],
      target: 'IOI / ICPC World Finals (2400+)'
    }
  ],

  problems: [
    {
      id: 'vsosh-divisors',
      title: 'Количество делителей в потоке запросов',
      olympiad: 'ВсОШ',
      origin: 'ВсОШ · региональный этап (типовая задача)',
      topic: 'Теория чисел',
      difficulty: 'Easy',
      tags: ['решето', 'факторизация', 'делители', 'теория чисел'],
      timeLimit: '1 с',
      memoryLimit: '256 МБ',
      url: null,
      statement: R`<p>Дано $Q$ запросов. В каждом запросе задано натуральное число $x$. Требуется для каждого $x$ найти количество его положительных делителей.</p>
<p>Ограничения: $1 \le Q \le 2 \cdot 10^5$, $1 \le x \le 10^6$.</p>`,
      input: R`<p>Первая строка содержит целое число $Q$ ($1 \le Q \le 2 \cdot 10^5$) — количество запросов.</p>
<p>В следующих $Q$ строках дано по одному целому числу $x_i$ ($1 \le x_i \le 10^6$).</p>`,
      output: R`<p>Выведите $Q$ строк: в $i$-й строке выведите количество положительных делителей числа $x_i$.</p>`,
      examples: [
        {
          input: R`4
1
12
36
97`,
          output: R`1
6
9
2`
        }
      ],
      hint: R`<p>Наивный перебор до $\sqrt{x}$ на каждый запрос работает за $O(Q \sqrt{X})$, что слишком медленно. Предподсчитайте наименьший простой делитель для всех чисел до $10^6$.</p>`,
      solution: R`<p>Пусть разложение числа на простые множители имеет вид $x = p_1^{a_1} p_2^{a_2} \cdots p_k^{a_k}$. Тогда количество положительных делителей равно:</p>
<p>$$\tau(x) = (a_1 + 1)(a_2 + 1)\cdots(a_k + 1)$$</p>
<p>Чтобы факторизовать каждое число за $O(\log x)$, заранее запустим <strong>решето Эратосфена</strong> до $N = 10^6$ и для каждого $i \ge 2$ сохраним <code>spf[i]</code> — наименьший простой делитель $i$.</p>
<p>При ответе на запрос будем делить $x$ на $p = \text{spf}[x]$, подсчитывая показатель степени $a$ текущего простого множителя, пока $x > 1$. Так как на каждом шаге $x$ уменьшается хотя бы в $2$ раза, факторизация занимает не более $\log_2 x \le 20$ операций.</p>`,
      complexity: R`O(N \log \log N + Q \log X)`,
      code: R`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    const int MAXN = 1000000;
    vector<int> spf(MAXN + 1);
    iota(spf.begin(), spf.end(), 0);
    for (int i = 2; 1LL * i * i <= MAXN; ++i) {
        if (spf[i] == i) {
            for (int j = i * i; j <= MAXN; j += i) {
                if (spf[j] == j) spf[j] = i;
            }
        }
    }

    int q;
    if (!(cin >> q)) return 0;
    while (q--) {
        int x;
        cin >> x;
        long long ans = 1;
        while (x > 1) {
            int p = spf[x];
            int cnt = 0;
            while (x % p == 0) {
                x /= p;
                ++cnt;
            }
            ans *= (cnt + 1);
        }
        cout << ans << "\n";
    }
    return 0;
}`
    },
    {
      id: 'ioi1994-triangle',
      title: 'The Triangle (Числовой треугольник)',
      olympiad: 'IOI',
      origin: 'IOI 1994, День 1',
      topic: 'ДП',
      difficulty: 'Easy',
      tags: ['дп', 'классика', 'треугольник'],
      timeLimit: '1 с',
      memoryLimit: '64 МБ',
      url: null,
      statement: R`<p>Дан числовой треугольник высоты $N$. В $i$-й строке ($1 \le i \le N$) записано ровно $i$ целых чисел от $0$ до $99$.</p>
<p>Начиная с вершины треугольника (строка $1$), на каждом шаге можно спуститься либо в число прямо под текущим (левый потомок), либо в соседнее справа от него (правый потомок). Найдите максимальную сумму чисел на пути от вершины до основания треугольника.</p>`,
      input: R`<p>Первая строка содержит число $N$ ($1 \le N \le 100$).</p>
<p>Далее следуют $N$ строк: $i$-я строка содержит $i$ целых чисел от $0$ до $99$.</p>`,
      output: R`<p>Выведите одно число — максимальную возможную сумму на пути.</p>`,
      examples: [
        {
          input: R`5
7
3 8
8 1 0
2 7 4 4
4 5 2 6 5`,
          output: R`30`
        }
      ],
      hint: R`<p>Если двигаться снизу вверх (от строки $N-1$ к строке $1$), вам даже не придётся проверять границы массива.</p>`,
      solution: R`<p>Пусть $a[i][j]$ — число в $i$-й строке на $j$-й позиции ($0 \le j \le i$). Обозначим через $dp[i][j]$ максимальную сумму пути, начинающегося в клетке $(i, j)$ и заканчивающегося в нижней строке.</p>
<p>База для последней строки: $dp[N-1][j] = a[N-1][j]$. Переход для $i$ от $N-2$ до $0$:</p>
<p>$$dp[i][j] = a[i][j] + \max(dp[i+1][j],\; dp[i+1][j+1])$$</p>
<p>Ответом будет значение $dp[0][0]$. Массив можно обновлять прямо на месте, используя $O(N^2)$ памяти (или даже $O(N)$ в одномерном массиве).</p>`,
      complexity: R`O(N^2)`,
      code: R`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    if (!(cin >> n)) return 0;

    vector<vector<int>> dp(n);
    for (int i = 0; i < n; ++i) {
        dp[i].resize(i + 1);
        for (int j = 0; j <= i; ++j) {
            cin >> dp[i][j];
        }
    }

    for (int i = n - 2; i >= 0; --i) {
        for (int j = 0; j <= i; ++j) {
            dp[i][j] += max(dp[i + 1][j], dp[i + 1][j + 1]);
        }
    }

    cout << dp[0][0] << "\n";
    return 0;
}`
    },
    {
      id: 'cf20c-dijkstra',
      title: 'Dijkstra?',
      olympiad: 'Codeforces',
      origin: 'Codeforces Alpha Round #20, задача C',
      topic: 'Графы',
      difficulty: 'Medium',
      tags: ['дейкстра', 'кратчайший путь', 'восстановление пути'],
      timeLimit: '1 с',
      memoryLimit: '64 МБ',
      url: 'https://codeforces.com/problemset/problem/20/C',
      statement: R`<p>Дан неориентированный взвешенный граф с $n$ вершинами и $m$ рёбрами. Веса всех рёбер положительны. В графе могут быть петли и кратные рёбра.</p>
<p>Требуется найти кратчайший путь из вершины $1$ в вершину $n$ и вывести последовательность вершин этого пути. Если пути не существует, выведите <code>-1</code>.</p>`,
      input: R`<p>Первая строка содержит два целых числа $n$ и $m$ ($2 \le n \le 10^5$, $0 \le m \le 10^5$).</p>
<p>Следующие $m$ строк описывают рёбра в формате $u_i, v_i, w_i$ ($1 \le u_i, v_i \le n$, $1 \le w_i \le 10^6$).</p>`,
      output: R`<p>Выведите номера вершин кратчайшего пути от $1$ до $n$ через пробел, либо <code>-1</code>, если вершина $n$ недостижима.</p>`,
      examples: [
        {
          input: R`5 6
1 2 2
2 5 5
2 3 4
1 4 1
4 3 3
3 5 1`,
          output: R`1 4 3 5`
        },
        {
          input: R`3 1
1 2 5`,
          output: R`-1`
        }
      ],
      hint: R`<p>Максимальная длина простого пути может достигать $(n - 1) \cdot w_{\max} \approx 10^{11}$ — используйте 64-битный тип <code>long long</code>. Не забывайте отсеивать устаревшие записи в куче проверкой <code>if (d != dist[v]) continue;</code>.</p>`,
      solution: R`<p>Используем классический <strong>алгоритм Дейкстры</strong> на двоичной куче (<code>std::priority_queue</code>). Для восстановления ответа заведём массив предков <code>parent[v]</code>, который обновляется всякий раз, когда ребро $(v, u)$ успешно релаксирует расстояние до $u$:</p>
<p>$$\text{dist}[v] + w < \text{dist}[u] \implies \text{dist}[u] = \text{dist}[v] + w,\; \text{parent}[u] = v$$</p>
<p>Обратите внимание на ограничение памяти $64\text{ МБ}$: при $n, m \le 10^5$ вектор списков смежности из пар <code>(to, w)</code> занимает около $5$–$8\text{ МБ}$ и легко укладывается в лимит. После завершения алгоритма проверяем $\text{dist}[n] = \infty$: если это так, выводим <code>-1</code>, иначе восстанавливаем путь от $n$ к $1$ по массиву <code>parent</code> и разворачиваем его.</p>`,
      complexity: R`O((N + M) \log N)`,
      code: R`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    if (!(cin >> n >> m)) return 0;

    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < m; ++i) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }

    const long long INF = 4e18;
    vector<long long> dist(n + 1, INF);
    vector<int> parent(n + 1, -1);

    using State = pair<long long, int>;
    priority_queue<State, vector<State>, greater<State>> pq;

    dist[1] = 0;
    pq.push({0, 1});

    while (!pq.empty()) {
        auto [d, v] = pq.top();
        pq.pop();
        if (d != dist[v]) continue;

        for (auto [to, w] : adj[v]) {
            if (dist[v] + w < dist[to]) {
                dist[to] = dist[v] + w;
                parent[to] = v;
                pq.push({dist[to], to});
            }
        }
    }

    if (dist[n] == INF) {
        cout << -1 << "\n";
        return 0;
    }

    vector<int> path;
    for (int cur = n; cur != -1; cur = parent[cur]) {
        path.push_back(cur);
    }
    reverse(path.begin(), path.end());

    for (size_t i = 0; i < path.size(); ++i) {
        if (i) cout << ' ';
        cout << path[i];
    }
    cout << "\n";
    return 0;
}`
    },
    {
      id: 'neerc2001-wall',
      title: 'Wall (Стена вокруг замка)',
      olympiad: 'ICPC',
      origin: 'ICPC NEERC 2001 (POJ 1113)',
      topic: 'Геометрия',
      difficulty: 'Medium',
      tags: ['выпуклая оболочка', 'алгоритм эндрю', 'геометрия'],
      timeLimit: '1 с',
      memoryLimit: '64 МБ',
      url: null,
      statement: R`<p>Король решил окружить свой замок, заданный $N$ угловыми точками на плоскости, каменной стеной так, чтобы ни одна точка стены не находилась ближе $L$ футов к любой точке замка.</p>
<p>Найдите минимальную возможную длину такой стены, округлённую до ближайшего целого числа.</p>`,
      input: R`<p>Первая строка содержит два целых числа $N$ ($3 \le N \le 1000$) и $L$ ($1 \le L \le 1000$).</p>
<p>В следующих $N$ строках заданы координаты точек $(x_i, y_i)$ ($-10000 \le x_i, y_i \le 10000$).</p>`,
      output: R`<p>Выведите одно целое число — минимальную длину стены, округлённую до ближайшего целого.</p>`,
      examples: [
        {
          input: R`5 10
0 0
10 0
10 10
0 10
5 5`,
          output: R`103`
        }
      ],
      hint: R`<p>Оптимальная стена повторяет форму выпуклой оболочки вершин замка, сдвинутой наружу на расстояние $L$. На углах оболочки прямые участки соединяются дугами окружности радиуса $L$.</p>`,
      solution: R`<p>Минимальная замкнутая кривая, отстоящая от многоугольника на расстояние не менее $L$, является границей суммы Минковского выпуклой оболочки точек и круга радиуса $L$.</p>
<p>Она состоит из прямолинейных отрезков, параллельных сторонам выпуклой оболочки (их суммарная длина равна периметру $P$ выпуклой оболочки), и круговых секторов радиуса $L$ в вершинах оболочки.</p>
<p>Поскольку сумма внешних углов любого выпуклого многоугольника равна $2\pi$, дуги на углах в сумме образуют ровно одну полную окружность радиуса $L$. Таким образом, точный ответ равен:</p>
<p>$$\text{Ans} = P_{\text{hull}} + 2\pi L$$</p>
<p>Выпуклую оболочку строим алгоритмом Эндрю (монотонной цепи) за $O(N \log N)$, используя целые числа <code>long long</code> для векторного произведения.</p>`,
      complexity: R`O(N \log N)`,
      code: R`#include <bits/stdc++.h>
using namespace std;

struct Pt {
    long long x, y;
    bool operator<(const Pt& o) const {
        return tie(x, y) < tie(o.x, o.y);
    }
    bool operator==(const Pt& o) const {
        return x == o.x && y == o.y;
    }
};

long long cross(const Pt& a, const Pt& b, const Pt& c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long l;
    if (!(cin >> n >> l)) return 0;

    vector<Pt> pts(n);
    for (int i = 0; i < n; ++i) {
        cin >> pts[i].x >> pts[i].y;
    }

    sort(pts.begin(), pts.end());
    pts.erase(unique(pts.begin(), pts.end()), pts.end());

    vector<Pt> hull;
    if (pts.size() <= 2) {
        hull = pts;
    } else {
        vector<Pt> lower, upper;
        for (const auto& p : pts) {
            while (lower.size() >= 2 &&
                   cross(lower[lower.size() - 2], lower.back(), p) <= 0) {
                lower.pop_back();
            }
            lower.push_back(p);
        }
        for (int i = static_cast<int>(pts.size()) - 1; i >= 0; --i) {
            const auto& p = pts[i];
            while (upper.size() >= 2 &&
                   cross(upper[upper.size() - 2], upper.back(), p) <= 0) {
                upper.pop_back();
            }
            upper.push_back(p);
        }
        hull = move(lower);
        hull.pop_back();
        hull.insert(hull.end(), upper.begin(), upper.end() - 1);
    }

    double perim = 0.0;
    int h = static_cast<int>(hull.size());
    for (int i = 0; i < h; ++i) {
        const auto& a = hull[i];
        const auto& b = hull[(i + 1) % h];
        perim += hypot(static_cast<double>(a.x - b.x), static_cast<double>(a.y - b.y));
    }

    const double PI = acos(-1.0);
    double ans = perim + 2.0 * PI * static_cast<double>(l);
    cout << llround(ans) << "\n";
    return 0;
}`
    },
    {
      id: 'cf380c-brackets',
      title: 'Sereja and Brackets',
      olympiad: 'Codeforces',
      origin: 'Codeforces Round #223 (Div. 1), задача C',
      topic: 'Структуры данных',
      difficulty: 'Hard',
      tags: ['дерево отрезков', 'скобки', 'ассоциативность'],
      timeLimit: '1 с',
      memoryLimit: '256 МБ',
      url: 'https://codeforces.com/problemset/problem/380/C',
      statement: R`<p>Дана скобочная последовательность $s$ длины $n$ ($1 \le n \le 10^6$), состоящая из символов <code>(</code> и <code>)</code>, а также $m$ запросов ($1 \le m \le 10^5$).</p>
<p>Каждый запрос задаётся парой индексов $(l_i, r_i)$ ($1 \le l_i \le r_i \le n$). Необходимо найти максимальную длину <strong>правильной скобочной подпоследовательности</strong> в подстроке $s[l_i \dots r_i]$.</p>`,
      input: R`<p>Первая строка содержит непустую строку $s$ из символов <code>(</code> и <code>)</code> длиной не более $10^6$.</p>
<p>Вторая строка содержит целое число $m$ ($1 \le m \le 10^5$). Далее идут $m$ строк, каждая содержит пару чисел $l_i, r_i$.</p>`,
      output: R`<p>Для каждого запроса выведите одно целое число — длину наибольшей правильной скобочной подпоследовательности на отрезке $[l_i, r_i]$.</p>`,
      examples: [
        {
          input: R`())(())(())(
7
1 1
2 3
1 2
1 12
8 12
5 11
2 10`,
          output: R`0
0
2
10
4
6
6`
        }
      ],
      hint: R`<p>Подумайте, какую информацию достаточно хранить о каждом отрезке строки, чтобы объединять два соседних отрезка $A$ и $B$ за $O(1)$.</p>`,
      solution: R`<p>Если на каждом отрезке жадно сопоставлять все возможные пары скобок <code>()</code>, то после их удаления от отрезка останется только хвост вида <code>)))...(((</code>: несколько неиспользованных закрывающих скобок и несколько неиспользованных открывающих.</p>
<p>Поэтому в каждой вершине дерева отрезков достаточно хранить тройку чисел:</p>
<ul>
<li><code>matched</code> — количество уже сопоставленных пар скобок;</li>
<li><code>open</code> — количество оставшихся непарных <code>(</code>;</li>
<li><code>close</code> — количество оставшихся непарных <code>)</code>.</li>
</ul>
<p>При слиянии левого отрезка $A$ и правого $B$ новые пары образуются из непарных открывающих в $A$ и непарных закрывающих в $B$: $t = \min(A.\text{open},\; B.\text{close})$.</p>
<p>$$\text{res.matched} = A.\text{matched} + B.\text{matched} + t$$</p>
<p>$$\text{res.open} = A.\text{open} + B.\text{open} - t, \quad \text{res.close} = A.\text{close} + B.\text{close} - t$$</p>
<p>Операция слияния ассоциативна, а значит, дерево отрезков (лучше итеративное снизу вверх, чтобы сэкономить память и время при $n = 10^6$) отвечает на запрос за $O(\log n)$. Итоговый ответ для запроса равен $2 \cdot \text{matched}$.</p>`,
      complexity: R`O(N + M \log N)`,
      code: R`#include <bits/stdc++.h>
using namespace std;

struct Node {
    int matched = 0;
    int open = 0;
    int close = 0;
};

Node merge_nodes(const Node& a, const Node& b) {
    int t = min(a.open, b.close);
    return {
        a.matched + b.matched + t,
        a.open + b.open - t,
        a.close + b.close - t
    };
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    string s;
    if (!(cin >> s)) return 0;
    int n = static_cast<int>(s.size());

    vector<Node> tree(2 * n);
    for (int i = 0; i < n; ++i) {
        if (s[i] == '(') tree[n + i] = {0, 1, 0};
        else tree[n + i] = {0, 0, 1};
    }
    for (int i = n - 1; i > 0; --i) {
        tree[i] = merge_nodes(tree[2 * i], tree[2 * i + 1]);
    }

    int m;
    cin >> m;
    while (m--) {
        int l, r;
        cin >> l >> r;
        --l;
        Node res_l, res_r;
        for (l += n, r += n; l < r; l >>= 1, r >>= 1) {
            if (l & 1) res_l = merge_nodes(res_l, tree[l++]);
            if (r & 1) res_r = merge_nodes(tree[--r], res_r);
        }
        Node ans = merge_nodes(res_l, res_r);
        cout << 2 * ans.matched << "\n";
    }
    return 0;
}`
    },
    {
      id: 'ioi2011-race',
      title: 'Race (Гонка по дереву)',
      olympiad: 'IOI',
      origin: 'IOI 2011, День 1',
      topic: 'Графы',
      difficulty: 'Hard',
      tags: ['центроидная декомпозиция', 'деревья', 'разделяй и властвуй'],
      timeLimit: '2 с',
      memoryLimit: '256 МБ',
      url: null,
      statement: R`<p>Дано взвешенное дерево из $N$ вершин (пронумерованных от $0$ до $N-1$) и целое число $K$. Веса рёбер неотрицательны.</p>
<p>Найдите минимальное количество рёбер в простом пути, суммарная длина (сумма весов рёбер) которого равна в точности $K$. Если такого пути не существует, выведите <code>-1</code>.</p>
<p><em>Примечание: на самой олимпиаде IOI задача использовала формат с грейдером (функцию <code>best_path</code>); здесь приведён эквивалентный формат со стандартным вводом/выводом.</em></p>`,
      input: R`<p>Первая строка содержит два целых числа $N$ и $K$ ($1 \le N \le 2 \cdot 10^5$, $1 \le K \le 10^6$).</p>
<p>Следующие $N - 1$ строк содержат описание рёбер: три числа $u_i, v_i, w_i$ ($0 \le u_i, v_i < N$, $0 \le w_i \le 10^6$).</p>`,
      output: R`<p>Выведите минимальное число рёбер на пути длины $K$, либо <code>-1</code>, если такого пути нет.</p>`,
      examples: [
        {
          input: R`4 3
0 1 1
1 2 2
1 3 4`,
          output: R`2`
        },
        {
          input: R`3 3
0 1 1
1 2 1`,
          output: R`-1`
        }
      ],
      hint: R`<p>Используйте центроидную декомпозицию: любой путь либо лежит целиком внутри поддерева одного из сыновей центроида, либо проходит через сам центроид $c$.</p>`,
      solution: R`<p>Применим <strong>центроидную декомпозицию</strong> (разделяй и властвуй на деревьях).</p>
<p>Для текущего компонента находим центроид $c$ — вершину, удаление которой разбивает дерево на компоненты размера не более $\lfloor S / 2 \rfloor$. Нам нужно учесть все простые пути, проходящие через $c$ и имеющие суммарный вес $K$.</p>
<p>Заведём глобальный массив <code>best[0..K]</code>, где <code>best[d]</code> хранит минимальное число рёбер от $c$ до уже обработанных вершин на расстоянии $d$. Изначально <code>best[0] = 0</code>, остальные элементы равны $\infty$.</p>
<p>Последовательно обходим поддеревья всех соседей $c$:</p>
<ol>
<li>Сначала собираем в список пары $(dist, edges)$ для всех вершин текущего поддерева (с $dist \le K$) и обновляем ответ значением $edges + \text{best}[K - dist]$.</li>
<li>Только после обработки всего поддерева вливаем его пары в <code>best</code>, чтобы не склеивать путь из двух вершин одного поддерева.</li>
</ol>
<p>Чтобы не обнулять массив размера $K$ целиком на каждом центроиде, запоминаем изменённые индексы в списке <code>used</code> и сбрасываем только их. Глубина рекурсии не превышает $\log_2 N$, каждая вершина посещается $O(\log N)$ раз.</p>`,
      complexity: R`O(N \log N + K)`,
      code: R`#include <bits/stdc++.h>
using namespace std;

const int INF = 1e9;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    if (!(cin >> n >> k)) return 0;

    vector<vector<pair<int, int>>> adj(n);
    for (int i = 0; i < n - 1; ++i) {
        int u, v, w;
        cin >> u >> v >> w;
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }

    vector<char> removed(n, 0);
    vector<int> sub(n, 0);
    vector<int> best(k + 1, INF);
    best[0] = 0;
    int ans = INF;

    auto calc_sub = [&](auto& self, int v, int p) -> int {
        sub[v] = 1;
        for (auto [to, w] : adj[v]) {
            if (to != p && !removed[to]) {
                sub[v] += self(self, to, v);
            }
        }
        return sub[v];
    };

    auto find_centroid = [&](auto& self, int v, int p, int total) -> int {
        for (auto [to, w] : adj[v]) {
            if (to != p && !removed[to] && sub[to] * 2 > total) {
                return self(self, to, v, total);
            }
        }
        return v;
    };

    vector<pair<int, int>> bucket;
    auto collect = [&](auto& self, int v, int p, int dist, int depth) -> void {
        if (dist > k) return;
        bucket.push_back({dist, depth});
        for (auto [to, w] : adj[v]) {
            if (to != p && !removed[to]) {
                self(self, to, v, dist + w, depth + 1);
            }
        }
    };

    auto decompose = [&](auto& self, int entry) -> void {
        int total = calc_sub(calc_sub, entry, -1);
        int c = find_centroid(find_centroid, entry, -1, total);
        removed[c] = 1;

        vector<int> modified;
        for (auto [to, w] : adj[c]) {
            if (removed[to]) continue;
            bucket.clear();
            collect(collect, to, c, w, 1);

            for (auto [d, dep] : bucket) {
                if (best[k - d] != INF) {
                    ans = min(ans, dep + best[k - d]);
                }
            }
            for (auto [d, dep] : bucket) {
                if (dep < best[d]) {
                    if (best[d] == INF) modified.push_back(d);
                    best[d] = dep;
                }
            }
        }

        for (int d : modified) best[d] = INF;

        for (auto [to, w] : adj[c]) {
            if (!removed[to]) self(self, to);
        }
    };

    decompose(decompose, 0);
    cout << (ans == INF ? -1 : ans) << "\n";
    return 0;
}`
    },
    {
      id: 'cf165e-compatible',
      title: 'Compatible Numbers',
      olympiad: 'Codeforces',
      origin: 'Codeforces Round #112 (Div. 2), задача E',
      topic: 'ДП',
      difficulty: 'Hard',
      tags: ['sos dp', 'битмаски', 'дп по подмножествам'],
      timeLimit: '4 с',
      memoryLimit: '256 МБ',
      url: 'https://codeforces.com/problemset/problem/165/E',
      statement: R`<p>Два целых неотрицательных числа $x$ и $y$ называются <em>совместимыми</em>, если их побитовое «И» равно нулю: $x \mathbin{\&} y = 0$.</p>
<p>Дан массив $a_1, a_2, \dots, a_n$ ($1 \le n \le 10^6$, $1 \le a_i \le 4 \cdot 10^6$). Для каждого $a_i$ найдите любое число $a_j$ из этого массива, совместимое с $a_i$, либо сообщите, что такого числа нет.</p>`,
      input: R`<p>Первая строка содержит целое число $n$ ($1 \le n \le 10^6$).</p>
<p>Вторая строка содержит $n$ целых чисел $a_1, a_2, \dots, a_n$ ($1 \le a_i \le 4 \cdot 10^6$).</p>`,
      output: R`<p>Выведите $n$ целых чисел: для каждого $a_i$ выведите любое совместимое с ним число $a_j$ из массива или <code>-1</code>, если его не существует.</p>`,
      examples: [
        {
          input: R`2
90 36`,
          output: R`36 90`
        },
        {
          input: R`3
3 6 4`,
          output: R`4 -1 3`
        }
      ],
      hint: R`<p>Условие $a_i \mathbin{\&} a_j = 0$ означает, что все единичные биты числа $a_j$ являются подмножеством нулевых битов числа $a_i$ — то есть $a_j$ является подмаской инверсии $\overline{a_i}$.</p>`,
      solution: R`<p>Поскольку $a_i \le 4 \cdot 10^6 < 2^{22}$, достаточно рассматривать только младшие $B = 22$ бита. Обозначим полную маску $M = 2^{22} - 1$.</p>
<p>Число $y$ совместимо с $x$ тогда и только тогда, когда $y$ является подмаской числа $\text{inv}(x) = M \oplus x$ (все биты $y$ входят в маску $\text{inv}(x)$).</p>
<p>Значит, для каждой маски $m \in [0, 2^{22} - 1]$ нам нужно уметь находить произвольный элемент массива $a$, являющийся подмаской $m$. Обозначим это значение через $dp[m]$ (или $-1$, если такого элемента нет).</p>
<p>Заполняем $dp[a_i] = a_i$ для всех элементов массива, а затем запускаем <strong>SOS DP</strong> (Sum over Subsets) по битам $b = 0 \dots B - 1$:</p>
<p>$$dp[m] = dp[m \oplus 2^b] \quad \text{если } (m \mathbin{\&} 2^b) \neq 0 \text{ и } dp[m] = -1$$</p>
<p>После предподсчёта ответ для $a_i$ — это просто $dp[M \oplus a_i]$.</p>`,
      complexity: R`O(N + B \cdot 2^B), \; B = 22`,
      code: R`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    const int B = 22;
    const int MAXM = 1 << B;
    const int FULL = MAXM - 1;

    int n;
    if (!(cin >> n)) return 0;

    vector<int> a(n);
    vector<int> dp(MAXM, -1);
    for (int i = 0; i < n; ++i) {
        cin >> a[i];
        dp[a[i]] = a[i];
    }

    for (int b = 0; b < B; ++b) {
        for (int mask = 0; mask < MAXM; ++mask) {
            if ((mask & (1 << b)) && dp[mask] == -1) {
                dp[mask] = dp[mask ^ (1 << b)];
            }
        }
    }

    for (int i = 0; i < n; ++i) {
        if (i) cout << ' ';
        cout << dp[FULL ^ a[i]];
    }
    cout << "\n";
    return 0;
}`
    }
  ],

  notes: [
    {
      id: 'segment-tree',
      title: 'Дерево отрезков',
      topic: 'Структуры данных',
      level: 'База / Продвинутый',
      readTime: '10 мин',
      summary: 'Универсальная структура для запросов на отрезках и обновлений за логарифм: от точечных изменений до отложенного проталкивания (lazy propagation).',
      sections: [
        {
          heading: 'Идея и устройство дерева',
          html: R`<p><strong>Дерево отрезков (Segment Tree)</strong> — это бинарное дерево над массивом $a[0 \dots n-1]$, где каждая вершина $v$ отвечает за некоторый полуинтервал $[l, r)$ и хранит результат ассоциативной операции $\circ$ на нём (сумму, минимум, максимум, НОД, матрицу или скобочную статистику).</p>
<p>Корень дерева (индекс $1$) отвечает за $[0, n)$. Если $r - l > 1$, отрезок делится пополам в точке $m = \lfloor (l + r) / 2 \rfloor$: левый сын $2v$ отвечает за $[l, m)$, правый $2v + 1$ — за $[m, r)$. Для хранения такого дерева достаточно массива размером $4n$.</p>`
        },
        {
          heading: 'Инварианты и сложность',
          html: R`<p>Глубина дерева отрезков равна $\lceil \log_2 n \rceil + 1$. При запросе на отрезке $[ql, qr)$ алгоритм спускается в обе ветви только тогда, когда отрезок запроса пересекает границу $m$ и не покрывает узел целиком. На каждом уровне дерева таких «частично покрытых» вершин не более двух — слева и справа.</p>
<p>Отсюда вытекают точные оценки: построение дерева работает за $O(n)$, а каждый запрос или обновление элемента — за $O(\log n)$.</p>`
        },
        {
          heading: 'Реализация: массовое прибавление и сумма (Lazy Propagation)',
          html: R`<p>Когда нужно обновлять не один элемент, а целый отрезок $[ql, qr)$ (например, прибавить $x$ ко всем элементам), используют <strong>отложенные операции</strong>. В каждом узле хранится отложенное значение <code>add[v]</code>, которое ещё не передано детям.</p>
<p>Перед любым спуском к детям вызывается функция <code>push(v, l, r)</code>, сбрасывающая накопленную операцию в $2v$ и $2v+1$.</p>`,
          code: R`struct SegTree {
    int n;
    vector<long long> sum, lazy;

    SegTree(const vector<long long>& a) : n((int)a.size()), sum(4 * n), lazy(4 * n) {
        build(1, 0, n, a);
    }

    void build(int v, int l, int r, const vector<long long>& a) {
        if (r - l == 1) {
            sum[v] = a[l];
            return;
        }
        int m = (l + r) / 2;
        build(2 * v, l, m, a);
        build(2 * v + 1, m, r, a);
        sum[v] = sum[2 * v] + sum[2 * v + 1];
    }

    void apply(int v, int l, int r, long long val) {
        sum[v] += val * (r - l);
        lazy[v] += val;
    }

    void push(int v, int l, int r) {
        if (lazy[v] == 0 || r - l == 1) return;
        int m = (l + r) / 2;
        apply(2 * v, l, m, lazy[v]);
        apply(2 * v + 1, m, r, lazy[v]);
        lazy[v] = 0;
    }

    void range_add(int v, int l, int r, int ql, int qr, long long val) {
        if (qr <= l || r <= ql) return;
        if (ql <= l && r <= qr) {
            apply(v, l, r, val);
            return;
        }
        push(v, l, r);
        int m = (l + r) / 2;
        range_add(2 * v, l, m, ql, qr, val);
        range_add(2 * v + 1, m, r, ql, qr, val);
        sum[v] = sum[2 * v] + sum[2 * v + 1];
    }

    long long range_sum(int v, int l, int r, int ql, int qr) {
        if (qr <= l || r <= ql) return 0;
        if (ql <= l && r <= qr) return sum[v];
        push(v, l, r);
        int m = (l + r) / 2;
        return range_sum(2 * v, l, m, ql, qr) +
               range_sum(2 * v + 1, m, r, ql, qr);
    }
};`
        },
        {
          heading: 'Типичные ошибки',
          html: R`<ul>
<li><strong>Маленький массив:</strong> выделение $2n$ для рекурсивного дерева (вместо $4n$) приводит к выходу за пределы массива при $n$, не являющемся степенью двойки.</li>
<li><strong>Забытый <code>push</code>:</strong> при спуске нужно проталкивать ленивый флаг и в запросе чтения, и в запросе обновления.</li>
<li><strong>Неверный нейтральный элемент:</strong> при запросе минимума возвращайте $+\infty$, а не $0$ (если в массиве могут быть отрицательные числа).</li>
</ul>`
        },
        {
          heading: 'Вариации',
          html: R`<p>Для точечных обновлений без lazy propagation удобно использовать <strong>итеративное (восходящее) дерево отрезков</strong> на $2n$ памяти — оно в 2–3 раза быстрее рекурсивного и проще пишется. Если же ограничения на координаты доходят до $10^9$, применяют сжатие координат или динамическое дерево отрезков с созданием вершин по мере необходимости.</p>`
        }
      ],
      related: ['cf380c-brackets']
    },
    {
      id: 'dijkstra',
      title: 'Алгоритм Дейкстры',
      topic: 'Графы',
      level: 'Олимпиадный стандарт',
      readTime: '8 мин',
      summary: 'Поиск кратчайших путей от одной вершины во взвешенном графе с неотрицательными весами рёбер: реализация на priority_queue и восстановление пути.',
      sections: [
        {
          heading: 'Постановка и ключевая идея',
          html: R`<p>Дан ориентированный или неориентированный граф $G = (V, E)$, где каждому ребру $e = (u, v)$ сопоставлен <strong>неотрицательный</strong> вес $w(e) \ge 0$. Требуется найти длины кратчайших путей от стартовой вершины $s$ до всех остальных вершин.</p>
<p>Идея алгоритма — жадное расширение «облака» вершин с уже окончательно известным расстоянием. На каждом шаге мы выбираем необработанную вершину $v$ с минимальной текущей оценкой расстояния $\text{dist}[v]$ и релаксируем все исходящие из неё рёбра.</p>`
        },
        {
          heading: 'Почему веса обязаны быть неотрицательными',
          html: R`<p>Алгоритм опирается на инвариант: в момент извлечения вершины $v$ с минимальным $\text{dist}[v]$ ни один другой путь к ней, проходящий через ещё не извлечённые вершины $u$ ($\text{dist}[u] \ge \text{dist}[v]$), не может быть короче, так как любые добавленные рёбра только увеличат или сохранят сумму.</p>
<p>Если в графе есть отрицательное ребро, путь через вершину $u$ с большим начальным расстоянием позже может стать короче $\text{dist}[v]$, что нарушит жадный выбор. Для графов с отрицательными рёбрами используют алгоритм Беллмана–Форда или SPFA.</p>`
        },
        {
          heading: 'Реализация с кучей и восстановлением пути',
          html: R`<p>В стандартном C++ удобнее всего использовать <code>std::priority_queue</code> с мин-компаратором <code>greater&lt;&gt;</code> и «ленивым удалением» устаревших пар: вместо обновления ключа в куче мы просто кладём новую пару, а старую игнорируем при извлечении проверкой <code>if (d != dist[v]) continue;</code>.</p>`,
          code: R`pair<vector<long long>, vector<int>> dijkstra(
    int start,
    const vector<vector<pair<int, int>>>& adj
) {
    const long long INF = 4e18;
    int n = static_cast<int>(adj.size());
    vector<long long> dist(n, INF);
    vector<int> parent(n, -1);

    using P = pair<long long, int>;
    priority_queue<P, vector<P>, greater<P>> pq;
    dist[start] = 0;
    pq.push({0, start});

    while (!pq.empty()) {
        auto [d, v] = pq.top();
        pq.pop();
        if (d != dist[v]) continue;

        for (auto [to, w] : adj[v]) {
            if (dist[v] + w < dist[to]) {
                dist[to] = dist[v] + w;
                parent[to] = v;
                pq.push({dist[to], to});
            }
        }
    }
    return {dist, parent};
}`
        },
        {
          heading: 'Асимптотика и выбор реализации',
          html: R`<p>С бинарной кучей каждая из $M$ релаксаций может добавить в кучу элемент, а общее число извлечений также $O(M)$. Поэтому сложность по времени равна $O((N + M) \log N)$, а по памяти — $O(N + M)$.</p>
<p>Для плотных графов, где $M \approx N^2$, выгоднее писать версию без кучи с линейным поиском минимума за $O(N^2 + M)$.</p>`
        },
        {
          heading: 'Типичные ошибки и вариации',
          html: R`<ul>
<li><strong>Переполнение <code>int</code>:</strong> при $N \le 10^5$ и $w \le 10^9$ расстояния достигают $10^{14}$. Всегда храните <code>dist</code> в <code>long long</code> и выбирайте $\infty \approx 4 \cdot 10^{18}$.</li>
<li><strong>Пропуск фильтра <code>d != dist[v]</code>:</strong> без этой строчки граф со «звёздообразными» релаксациями может заставить алгоритм перебирать исходящие рёбра одной вершины много раз, что приведёт к $O(NM \log N)$ и TL.</li>
<li><strong>0-1 BFS:</strong> если веса рёбер равны только $0$ или $1$, используйте <code>std::deque</code> (0 — в начало, 1 — в конец), чтобы получить линейную сложность $O(N + M)$.</li>
</ul>`
        }
      ],
      related: ['cf20c-dijkstra']
    },
    {
      id: 'sos-dp',
      title: 'Динамика по подмножествам (SOS DP)',
      topic: 'ДП',
      level: 'Продвинутый',
      readTime: '9 мин',
      summary: 'Как посчитать сумму (или другую операцию) по всем подмаскам каждой маски за O(N · 2^N) вместо наивного O(3^N).',
      sections: [
        {
          heading: 'Проблема наивного перебора подмасок',
          html: R`<p>Часто в задачах задан массив $A[0 \dots 2^N - 1]$, и для каждой маски $m \in [0, 2^N - 1]$ требуется вычислить сумму по всем её подмаскам:</p>
<p>$$F[m] = \sum_{s \subseteq m} A[s]$$</p>
<p>Классический цикл перебора подмасок (<code>for (int s = m; s; s = (s - 1) &amp; m)</code>) перебирает все пары $(s, m)$, где $s \subseteq m$. Таких пар ровно $3^N$ (каждый из $N$ битов либо не входит никуда, либо входит только в $m$, либо в оба). При $N = 20$ значение $3^{20} \approx 3.48 \cdot 10^9$ не уложится в лимит времени.</p>`
        },
        {
          heading: 'Идея SOS DP',
          html: R`<p><strong>Sum over Subsets (SOS DP)</strong> вычисляет ту же сумму по измерениям — бит за битом, словно префиксные суммы в $N$-мерном кубе размера $2 \times 2 \times \dots \times 2$.</p>
<p>Пусть $dp[m][i]$ — сумма $A[s]$ по всем подмаскам $s \subseteq m$, которые совпадают с $m$ во всех старших битах начиная с $i$-го (то есть различаться разрешено только в битах $0, 1, \dots, i-1$).</p>
<p>Тогда при переходе от $i$ к $i+1$:</p>
<ul>
<li>Если $i$-й бит в $m$ равен $0$, то и в $s$ он обязан быть $0$: $dp[m][i+1] = dp[m][i]$.</li>
<li>Если $i$-й бит в $m$ равен $1$, то в $s$ он может быть либо $1$ (вклад $dp[m][i]$), либо $0$ (вклад $dp[m \oplus 2^i][i]$):</li>
</ul>
<p>$$dp[m][i+1] = dp[m][i] + dp[m \oplus 2^i][i]$$</p>`
        },
        {
          heading: 'Реализация для подмасок и надмасок',
          html: R`<p>Замечательно то, что при внешнем цикле по биту $i$ от $0$ до $N-1$ второе измерение таблицы не нужно: значения можно обновлять прямо в одномерном массиве <code>dp</code>. Важно лишь следить, чтобы $m$ с битом $i = 1$ обновлялось с уже актуального слоя $i$ (при обходе по $m$ это выполняется автоматически, так как $m \oplus 2^i < m$).</p>`,
          code: R`// 1. Сумма по подмаскам: F[mask] = sum_{sub <= mask} A[sub]
vector<long long> sos_subsets(vector<long long> dp, int N) {
    int full = 1 << N;
    for (int i = 0; i < N; ++i) {
        for (int mask = 0; mask < full; ++mask) {
            if (mask & (1 << i)) {
                dp[mask] += dp[mask ^ (1 << i)];
            }
        }
    }
    return dp;
}

// 2. Сумма по надмаскам: G[mask] = sum_{mask <= sup} A[sup]
vector<long long> sos_supersets(vector<long long> dp, int N) {
    int full = 1 << N;
    for (int i = 0; i < N; ++i) {
        for (int mask = 0; mask < full; ++mask) {
            if (!(mask & (1 << i))) {
                dp[mask] += dp[mask | (1 << i)];
            }
        }
    }
    return dp;
}`
        },
        {
          heading: 'Асимптотика и память',
          html: R`<p>Два вложенных цикла выполняют ровно $N \cdot 2^N$ итераций. При $N = 20$ это $2 \cdot 10^7$ простых операций сложения, что в C++ занимает около $15$–$30\text{ мс}$. Память составляет $O(2^N)$.</p>`
        },
        {
          heading: 'Типичные ошибки и обобщения',
          html: R`<ul>
<li><strong>Неправильный порядок циклов:</strong> если поставить цикл по <code>mask</code> внешним, а по <code>i</code> внутренним, маска <code>mask ^ (1 &lt;&lt; i)</code> ещё не успеет накопить результаты для предыдущих битов — ответ будет неверным.</li>
<li><strong>Не только сумма:</strong> операция сложения может быть заменена на $\max$, $\min$, или хранение индекса элемента массива (как в задаче Compatible Numbers), если операция идемпотентна или каждый вклад учитывается ровно один раз.</li>
</ul>`
        }
      ],
      related: ['cf165e-compatible']
    }
  ],

  templates: [
    {
      id: 'contest-base',
      title: 'Стартовый шаблон C++20',
      description: 'Базовая заготовка для контестов на Codeforces, ВсОШ и ICPC: прагмы оптимизации, ускоренный ввод-вывод, короткие типы и переключение одиночного/множественного теста.',
      lang: 'cpp',
      code: R`#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;

using ll = long long;
using ld = long double;
using pii = pair<int, int>;
using pll = pair<ll, ll>;

#define all(x) (x).begin(), (x).end()
#define sz(x) static_cast<int>((x).size())

void solve() {
    // Ваш код здесь
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    // cin >> t; // Раскомментируйте для нескольких тестов
    while (t--) {
        solve();
    }
    return 0;
}`
    },
    {
      id: 'debug-macro',
      title: 'Отладочный макрос (#ifdef LOCAL)',
      description: 'Выводит имена переменных и их значения в stderr только при локальной компиляции с флагом -DLOCAL. В тестирующей системе полностью вырезается препроцессором.',
      lang: 'cpp',
      code: R`#ifdef LOCAL
template <typename T>
void _print(const T& x) { cerr << x; }

template <typename A, typename B>
void _print(const pair<A, B>& p) {
    cerr << "("; _print(p.first); cerr << ", "; _print(p.second); cerr << ")";
}

template <typename T>
void _print(const vector<T>& v) {
    cerr << "[";
    for (size_t i = 0; i < v.size(); ++i) {
        if (i) cerr << ", ";
        _print(v[i]);
    }
    cerr << "]";
}

#define dbg(x) do { cerr << #x << " = "; _print(x); cerr << "\n"; } while (0)
#else
#define dbg(x) ((void)0)
#endif`
    },
    {
      id: 'mint-struct',
      title: 'Модульная арифметика (Mint)',
      description: 'Безопасная обёртка над целыми числами по простому модулю 998244353 (или 10^9+7) с операциями +, -, *, / и быстрым возведением в степень.',
      lang: 'cpp',
      code: R`template <int MOD = 998244353>
struct Mint {
    int val;
    Mint(long long v = 0) {
        v %= MOD;
        if (v < 0) v += MOD;
        val = static_cast<int>(v);
    }
    Mint& operator+=(const Mint& o) {
        if ((val += o.val) >= MOD) val -= MOD;
        return *this;
    }
    Mint& operator-=(const Mint& o) {
        if ((val -= o.val) < 0) val += MOD;
        return *this;
    }
    Mint& operator*=(const Mint& o) {
        val = static_cast<int>(1LL * val * o.val % MOD);
        return *this;
    }
    Mint pow(long long e) const {
        Mint res = 1, base = *this;
        while (e > 0) {
            if (e & 1) res *= base;
            base *= base;
            e >>= 1;
        }
        return res;
    }
    Mint inv() const { return pow(MOD - 2); }
    Mint& operator/=(const Mint& o) { return *this *= o.inv(); }

    friend Mint operator+(Mint a, const Mint& b) { return a += b; }
    friend Mint operator-(Mint a, const Mint& b) { return a -= b; }
    friend Mint operator*(Mint a, const Mint& b) { return a *= b; }
    friend Mint operator/(Mint a, const Mint& b) { return a /= b; }
};`
    },
    {
      id: 'dsu-struct',
      title: 'Система непересекающихся множеств (DSU)',
      description: 'Реализация СНМ со сжатием путей и объединением по размеру компоненты. Среднее время операции O(α(N)).',
      lang: 'cpp',
      code: R`struct DSU {
    vector<int> parent, comp_size;

    DSU(int n) : parent(n), comp_size(n, 1) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] == x) return x;
        return parent[x] = find(parent[x]);
    }

    bool unite(int a, int b) {
        a = find(a);
        b = find(b);
        if (a == b) return false;
        if (comp_size[a] < comp_size[b]) swap(a, b);
        parent[b] = a;
        comp_size[a] += comp_size[b];
        return true;
    }

    bool same(int a, int b) {
        return find(a) == find(b);
    }
};`
    },
    {
      id: 'compile-flags',
      title: 'Рекомендуемая команда компиляции',
      description: 'Флаги для локального тестирования C++20 с предупреждениями компилятора и включённым макросом LOCAL.',
      lang: 'bash',
      code: R`g++ -std=c++20 -O2 -Wall -Wextra -Wshadow -DLOCAL main.cpp -o main`
    }
  ]
};
