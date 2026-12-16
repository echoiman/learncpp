# CP//TERMINAL

Статический сайт для бесплатного обучения спортивному программированию (C++20, подготовка к IOI, ICPC, ВсОШ и Codeforces).

## Структура проекта

```text
cp-terminal/
├── index.html   # Каркас SPA, подключение шрифтов, KaTeX и Highlight.js
├── styles.css   # Черно-белый бруталистский дизайн и монохромная тема кода
├── data.js      # База задач, конспектов, шаблонов и дорожной карты
├── app.js       # Роутер, фильтрация, localStorage, рендер формул и кода
├── .nojekyll    # Отключает обработку Jekyll на GitHub Pages
└── README.md    # Документация и инструкция по деплою
```

## Как добавить задачу, конспект или шаблон

Весь контент хранится в одном файле `data.js` внутри объекта `window.CP_DATA`. Для строк с LaTeX-формулами и C++-кодом используйте хелпер `` R`...` `` (`String.raw`), чтобы символы вроде `\n`, `\log`, `\le` не экранировались.

1. **Новая задача**: скопируйте любой объект в массиве `problems` в `data.js`, задайте уникальный `id`, выберите допустимые `olympiad`, `topic`, `difficulty` и заполните поля `statement`, `input`, `output`, `examples`, `hint`, `solution`, `complexity`, `code`.
2. **Новый конспект**: добавьте объект в массив `notes` в `data.js`. В поле `related` укажите `id` задач из массива `problems`.
3. **Новый шаблон**: добавьте объект в массив `templates` в `data.js`.

## Локальный запуск

Сайт полностью статический — достаточно запустить любой HTTP-сервер из папки проекта:

```bash
python -m http.server 8000
```

После этого откройте в браузере `http://localhost:8000`.

## Деплой на GitHub Pages

1. Создайте новый публичный репозиторий на GitHub (например, `cp-terminal`).
2. Загрузите файлы проекта через веб-интерфейс GitHub или через Git в терминале:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: CP//TERMINAL"
   git branch -M main
   git remote add origin https://github.com/<ваш-логин>/cp-terminal.git
   git push -u origin main
   ```
3. Откройте репозиторий на GitHub и перейдите в **Settings → Pages**.
4. В разделе **Build and deployment** выберите:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` и папку `/ (root)`
5. Нажмите **Save** и подождите 1–2 минуты. Сайт станет доступен по адресу `https://<ваш-логин>.github.io/cp-terminal/`.
