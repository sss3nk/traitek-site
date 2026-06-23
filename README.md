# Сайт «Трайтэк» — учебный проект

5 страниц: HTML5 + SCSS (один файл) + БЭМ + Flexbox/Grid. Без Bootstrap и Tailwind.

## Страницы
- `index.html` — Тарифы (главная)
- `business.html` — Готовые предложения для бизнеса
- `info.html` — Полезная информация
- `about.html` — О компании
- `careers.html` — Направления (вакансии)

## Структура
```
site/
├── *.html              ← 5 страниц
├── scss/styles.scss    ← ИСХОДНИК стилей (один файл на весь сайт)
├── css/styles.css      ← скомпилированный CSS (его подключают страницы)
└── images/             ← сюда положить картинки (логотип, иконки, фото)
```

## Как пересобрать CSS из SCSS
Нужен Dart Sass (не node-sass).

Через консоль:
```
sass scss/styles.scss css/styles.css
```
Следить за изменениями автоматически:
```
sass --watch scss/styles.scss css/styles.css
```

В VS Code: расширение **Live Sass Compiler** → кнопка «Watch Sass».

## Картинки
Все `<img>` ссылаются на файлы в `images/` (logo.svg, icon-*.svg, house-*.svg,
map.png, case-*.jpg, art-*.jpg, license-*.jpg, director.jpg и т.д.).
Пока файлов нет — на их месте серые прямоугольники-заглушки, вёрстка не ломается.
Просто положи свои картинки в `images/` с такими же именами.

## Адаптив
- Десктоп — базовые стили.
- Планшет — `@media (max-width: 1024px)`
- Мобильная — `@media (max-width: 767px)`
- Узкий экран — `@media (max-width: 480px)` (в шапке прячутся кнопки)
