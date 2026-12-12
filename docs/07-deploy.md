# 07. GitHub и Vercel

## Схема

```
локальная папка  →  GitHub (zaslon-black)  →  Vercel (авто)  →  zaslon-black.vercel.app
     git push           main              билд next       SSL автоматом
```

Push в `main` → production. Push в любую другую ветку или PR → preview-ссылка,
которую можно показать и проверить до мержа.

## 1. Локально: git

```bash
git init
git add .
git commit -m "init: каркас проекта"
```

`.gitignore` (в корне, уже создан):

```text
node_modules/
.next/
out/
.vercel/
.env*
!.env.example
*.log
.DS_Store
Thumbs.db
```

Важно для Windows:

- Git должен быть настроен с `core.autocrlf=true`, иначе лишние диффы.
- **Имена файлов регистрозависимы на Vercel (Linux), но нет на Windows.**
  Если переименовал `Page.tsx` → `page.tsx`, git может этого не увидеть:
  `git mv -f Page.tsx page.tsx`.
- Не коммитить `node_modules` и `.next` — они в `.gitignore`.

## 2. GitHub

1. Создать пустой репозиторий `zaslon-black` (без README, без .gitignore).
2. Подключить и запушить:

```bash
git remote add origin https://github.com/<аккаунт>/zaslon-black.git
git branch -M main
git push -u origin main
```

3. Проверить, что в репозитории корень проекта: `package.json` лежит
   в корне, а не во вложенной папке.

## 3. Vercel

1. [vercel.com](https://vercel.com) → Add New → Project → Import Git Repository.
2. Выбрать `zaslon-black`.
3. Настройки:
   - Project Name: `zaslon-black` (подставится сам) → технический адрес
     `zaslon-black.vercel.app`. Это **не** домен сайта, а ссылка для проверки;
   - Framework Preset: **Next.js** (определится сам);
   - Root Directory: `./`;
   - Build Command: `next build` (по умолчанию);
   - Output Directory: `.next` (по умолчанию);
   - Environment Variables: **нет** — сайту нечего скрывать и не к чему
     подключаться.
4. Deploy. Первый билд 1–3 минуты.
5. Settings → Git → Production Branch: `main`. Автодеплой включён.

## 4. Адрес сайта (без покупки домена)

Vercel при первом деплое выдаёт бесплатный адрес:

```text
https://zaslon-black.vercel.app
```

Ничего покупать и настраивать не нужно. SSL есть сразу.

Что важно:

1. **Зафиксировать этот адрес в коде.** Одна константа `SITE_URL`
   в `lib/site.ts` (или `NEXT_PUBLIC_SITE_URL`), значение —
   `https://zaslon-black.vercel.app`. Из неё строятся canonical, OG-теги,
   `sitemap.xml` и RSS. Если адрес разъедется, поисковики увидят дубли.
2. **Preview-деплои не должны индексироваться.** У них адреса вида
   `zaslon-black-<hash>-<команда>.vercel.app`. Vercel по умолчанию ставит
   на них `x-robots-tag: noindex` — проверить, что это так, и не убирать.
3. **Проверить в браузере**, что сайт открывается и по
   `https://zaslon-black.vercel.app`, и что внутренние ссылки ведут на
   этот же адрес, а не на `localhost`.

Позже, если захочешь свой домен: Vercel → Settings → Domains → Add,
прописать DNS у регистратора, обновить `SITE_URL`. Код при этом почти
не меняется — только константа.

## 5. Если билд упал

Vercel показывает лог. Частые причины:

| Симптом | Причина | Что делать |
|---|---|---|
| `Module not found` | забыл закоммитить файл или папку | `git status`, добавить, запушить |
| `Type error` | строгий TS, локально не проверял | `npm run typecheck`, исправить |
| `Failed to compile` из-за ESLint | ошибки линта валят билд | `npm run lint`, исправить |
| Файл «есть», но не находится | разный регистр букв | `git mv -f`, проверить `git ls-files` |
| Работает локально, падает на Vercel | разная версия Node | зафиксировать `"engines": { "node": "20.x" }` |
| Шрифт не грузится | подключён с внешнего CDN | самохостить через `next/font/local` |

## 6. Проверка после деплоя

- [ ] Главная открывается по `zaslon-black.vercel.app`, HTTPS.
- [ ] Все страницы из `02-structure.md` отвечают 200.
- [ ] 404 отдаёт свою страницу, а не дефолтную.
- [ ] Поиск, чек-листы, квиз работают на проде (не только локально).
- [ ] `robots.txt` и `sitemap.xml` доступны и без `Disallow: /`.
- [ ] OG-картинка открывается в превью ссылки (проверить в Telegram).
- [ ] Lighthouse на проде: 95+ по всем категориям на мобильном.
- [ ] В исходниках нет ссылок на `localhost`.

## 7. Откат

Vercel → Deployments → у нужного деплоя `...` → **Promote to Production**.
Откат мгновенный, без git-операций. Git-история при этом не меняется.

## 8. Что НЕ делать

- Не выкладывать `.env` и ключи: их тут просто нет, и не должно появиться.
- Не включать Vercel Analytics/Cookies без обновления политики
  конфиденциальности — сайт обещает «ноль трекеров».
- Не добавлять `output: 'export'`: на Vercel он не нужен и ломает
  часть возможностей Next.
- Не деплоить с ветки, где `npm run build` не проходит.
