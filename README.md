# Jan Barber Club — концепт сайта

Самостоятельный адаптивный HTML/CSS/JS-сайт для бизнеса №2 из таблицы: Jan Barber Club.

## Запуск

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Затем открыть `http://localhost:4173/`.

Сайт не требует сборщика, npm или внешнего CDN: стили, шрифты, GSAP и placeholder-изображения лежат локально в архиве. Достаточно загрузить все файлы на любой static hosting, включая GitHub Pages.

## Структура

```text
index.html          # разметка и данные страницы
styles.css          # токены, responsive layout и motion
script.js           # GSAP motion, scroll progress, меню, фильтры, диалог записи, clipboard и Escape
assets/fonts.css    # локальные @font-face
assets/fonts/       # DM Sans и Space Grotesk
assets/gsap.min.js  # локальный GSAP runtime
assets/ScrollToPlugin.min.js # GSAP-плавный scroll по якорям
assets/*.jpg        # локальные временные изображения-концепты
sources.md          # источники данных и аудит референса
design-qa.md        # результаты responsive и interaction QA
GITHUB_HOSTING_PROMPT.md # готовая инструкция для публикации через другой чат
```

## Реальные данные в демо

- Jan Barber Club
- Москва, Головинское шоссе, 13, стр. 2
- рядом с метро «Водный стадион»
- +7 977 266-69-36
- https://t.me/JANBarberClub_bot
- https://yandex.ru/maps/org/jan_barber_club/209571242297

Цены, имена мастеров, часы работы, отзывы и портфолио в исходных данных не указаны — они не выдуманы и вынесены в прямое уточнение через Telegram-бота.

## Motion pass

- Hero copy appears in a staged sequence, then settles into a restrained floating loop.
- Section headings and service rows reveal independently after their parent block enters the viewport.
- The top progress line communicates reading position across the long-form page.
- Marquees pause when they leave the viewport or the tab becomes hidden.
