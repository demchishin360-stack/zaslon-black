# 04. Технологии и архитектура

## Стек (по умолчанию)

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS** с токенами из 03-design.md
- **MDX** для статей, контент в `/content/ru/...`
- SSG: все страницы генерируются на билде (`generateStaticParams`).
  **Не** использовать `output: 'export'` — проект деплоится на Vercel
  штатным `next build`, без серверных функций
- Без базы данных, без API-роутов, без серверной логики
- Шрифты самохостятся (`next/font/local`), без Google Fonts CDN

Если агент считает Astro лучше для контентного сайта — пусть обоснует в
3 строках и порекомендует, но по умолчанию берёт Next.js.

## Структура

```text
/
├─ app/
│  ├─ layout.tsx            # шрифты, тема, метаданные
│  ├─ page.tsx              # главная
│  ├─ (content)/
│  │  ├─ ugrozy/            # статьи об угрозах
│  │  ├─ chto-delat/        # инцидент-респонс
│  │  ├─ instrumenty/
│  │  └─ slovar/
│  ├─ checklist/
│  ├─ test/                 # квиз
│  ├─ o-proekte/
│  ├─ konfidencialnost/
│  └─ not-found.tsx
├─ components/
│  ├─ ui/                   # кнопка, карточка, выноска, бейдж
│  ├─ layout/               # header, footer, mobile-menu, skip-link
│  ├─ content/              # article-layout, toc, sources, related
│  └─ interactive/          # checklist, quiz, search
├─ content/ru/
│  ├─ ugrozy/*.mdx
│  ├─ chto-delat/*.mdx
│  └─ instrumenty/*.mdx
├─ lib/
│  ├─ content.ts            # чтение MDX, типы, сортировка
│  ├─ search.ts             # индекс на билде
│  └─ storage.ts            # обёртка над localStorage
├─ data/
│  ├─ checklists.ts
│  ├─ quiz.ts
│  └─ glossary.ts
└─ public/
```

## Frontmatter статьи

```yaml
title: string
description: string            # 120–160 символов, для карточки и SEO
slug: string
category: "ugrozy" | "chto-delat" | "instrumenty"
tags: string[]
difficulty: "базовый" | "средний"
readingTime: number            # считается автоматически, поле не обязательно
updated: "YYYY-MM-DD"
summary: string[]              # блок «Коротко», 3–5 пунктов
sources:
  - label: string
    url: string
    date: "YYYY-MM-DD"         # дата обращения
draft: boolean
```

## Интерактив без сервера

- Чек-листы: состояние в `localStorage`, ключ `cs:checklist:<set>`,
  формат `{ done: string[], updatedAt: number }`.
- Квиз: ответы не сохраняются между сессиями, результат — в памяти;
  в `localStorage` только флаг «проходил» и дата для напоминания.
- Поиск: JSON-индекс генерируется на билде из MDX (заголовок, description,
  подзаголовки, теги), загружается лениво при первом открытии поиска.
- Если `localStorage` недоступен (приватный режим) — всё работает,
  но прогресс не сохраняется. Показать тихую пометку, не ошибку.

## Производительность

- Никаких тяжёлых UI-библиотек. Компоненты пишем сами.
- Поиск без Fuse.js, если укладываемся в простой индекс; иначе — обосновать.
- Цели: Lighthouse mobile 95+ по всем категориям, JS на статьях ≤ 100 КБ,
  LCP < 2.0s на 4G, CLS = 0.
- Изображений почти нет — только OG-картинки, генерируемые статически
  (SVG с типографикой в стиле сайта).

## SEO

- `sitemap.xml`, `robots.txt`, RSS.
- Метаданные на страницу, Open Graph, Twitter card, canonical.
- Schema.org: Article, FAQPage, BreadcrumbList.
- hreflang заготовка под `/ru` и `/en`.
- **Важно:** сайт не должен ранжироваться по запросам «как взломать»,
  «снести аккаунт», «пробив». Формулировки заголовков и title — защитные:
  «как защититься», «что делать, если», «как распознать».

## Приватность

- Ноль внешних скриптов по умолчанию.
- Если аналитика — только self-hosted (Umami/Plausible), без cookies,
  и это явно указано в политике.
- Никаких шрифтов и иконок с внешних CDN.

## Качество

- `npm run lint` и `npm run typecheck` проходят.
- Минимум один тест на `lib/storage.ts` (сохранение, сброс, битые данные)
  и на расчёт результата квиза.
- Проверка контраста вынести в ручной чек-лист релиза.

## Репозиторий и деплой

- **GitHub:** репозиторий `zaslon-black`, корень репозитория = корень проекта
  (без вложенной папки), одна ветка `main`.
- **Vercel:** импорт репозитория, Framework Preset — Next.js, Root Directory —
  `./`, Build Command — `next build` (по умолчанию), без env-переменных.
- **Автодеплой:** push в `main` → production; любая другая ветка / PR →
  preview-ссылка. Ничего вручную заливать не надо.
- **Адрес:** `zaslon-black.vercel.app` — бесплатно, выдаётся при первом
  деплое. Свой домен не обязателен. Адрес задаётся одной константой
  `SITE_URL` в `lib/site.ts` (или `NEXT_PUBLIC_SITE_URL`), из неё берутся
  canonical, OG и sitemap.
- **Node:** зафиксировать версию (20.x) в `package.json` → `engines`,
  чтобы локально и на Vercel совпадало.
- Подробности и типовые ошибки сборки — `docs/07-deploy.md`.
