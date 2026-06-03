const list = [
// 1. Скелет с быстрым вводом и вектором
`#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    return 0;
}`,

// 2. Вложенные циклы: Чтение и вывод матрицы (двумерного массива)
`#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> g(n, vector<int>(m));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            cin >> g[i][j];
        }
    }
}`,

// 3. Вложенные циклы: Перебор всех уникальных пар (i, j)
`#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (a[i] + a[j] == target) {
                cout << i << " " << j << "\\n";
            }
        }
    }
}`,

// 4. Сортировка вектора и удаление дубликатов (unique)
`#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    
    sort(a.begin(), a.end());
    a.erase(unique(a.begin(), a.end()), a.end());
    
    for (int x : a) cout << x << " ";
}`,

// 5. Бинарный поиск по ответу (Часто в категории B/C на Codeforces)
`#include <bits/stdc++.h>
using namespace std;

bool check(int x, int n, int k) {
    return x * k <= n;
}

int main() {
    int n, k;
    cin >> n >> k;
    int l = 0, r = 1e9, ans = 0;
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (check(m, n, k)) {
            ans = m;
            l = m + 1;
        } else {
            r = m - 1;
        }
    }
}`,

// 6. Подсчет частоты символов в строке с помощью массива-хэша
`#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    vector<int> f(26, 0);
    for (char c : s) {
        f[c - 'a']++;
    }
    for (int i = 0; i < 26; i++) {
        if (f[i] > 0) {
            cout << (char)('a' + i) << ": " << f[i] << "\\n";
        }
    }
}`,

// 7. Базовое динамическое программирование (DP) — Числа Фибоначчи
`#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> dp(n + 1);
    dp[0] = 0;
    if (n > 0) dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    cout << dp[n] << "\\n";
}`,

// 8. Графы: Чтение списка ребер и создание списка смежности
`#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
}`,

// 9. Поиск в глубину (DFS) для обхода графа
`#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> adj;
vector<bool> vis;

void dfs(int v) {
    vis[v] = true;
    for (int u : adj[v]) {
        if (!vis[u]) {
            dfs(u);
        }
    }
}`,

// 10. Метод двух указателей (Two Pointers) для поиска подмассива
`#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, s;
    cin >> n >> s;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    
    int l = 0, sum = 0, min_len = 1e9;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum >= s) {
            min_len = min(min_len, r - l + 1);
            sum -= a[l];
            l++;
        }
    }
}`
];