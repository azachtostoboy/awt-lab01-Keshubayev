# Forest Course Catalog (Next.js + FastAPI Integration)

- **ФИО:** Кешубаев Нурмухамед
- **Группа:** IT3-2304
- **Лабораторная работа:** №5 (Next.js + FastAPI: CORS and the API Contract)

## Инструкция по запуску (How to run both projects)

1. **Запустить бэкенд (`course-catalog-api`):**
    - Перейти в папку: `cd course-catalog-api`
    - Активировать окружение: `.venv\Scripts\Activate.ps1`
    - Запустить сервер: `fastapi dev main.py` (запустится на `http://localhost:8000`)

2. **Настроить переменные окружения фронтенда (`course-catalog/.env.local`):**
   Создать файл `.env.local` в корне `course-catalog` со строками:
    - `API_URL=http://localhost:8000`
    - `NEXT_PUBLIC_API_URL=http://localhost:8000`

3. **Запустить фронтенд (`course-catalog`):**
    - Перейти в папку: `cd course-catalog`
    - Установить зависимости: `npm install`
    - Запустить сервер: `npm run dev`
    - Открыть в браузере: `http://localhost:3000`

## Decisions (Архитектурные решения)

- **Удаление `generateStaticParams`:** Функция была удалена со страницы `/courses/[id]`, так как список и данные курсов теперь динамически управляются бэкендом (счётчик лайков меняется без пересборки фронтенда). Использование `cache: "no-store"` переводит страницы `/courses` и `/courses/[id]` в режим динамического рендеринга (`ƒ`), благодаря чему сборка `npm run build` проходит успешно даже при выключенном бэкенде.
- **Разница между Like и Enrollment (Preflight):** Клик по лайку (`POST /courses/{id}/like`) не передаёт тело запроса и кастомные заголовки, поэтому браузер считает его «простым запросом» (simple request) и отправляет сразу без предварительного `OPTIONS`. Отправка формы записи (`POST /enrollments`) содержит заголовок `Content-Type: application/json`, что выводит запрос за рамки простого и заставляет браузер сначала отправить preflight-запрос `OPTIONS` для проверки разрешений.

## Breakage journal (Журнал диагностики CORS)

### Breakage 1: Полное отключение CORSMiddleware
- **What I did:** Закомментировал блок `app.add_middleware(CORSMiddleware, ...)` в `main.py`.
- **Console:** `Access to fetch at 'http://localhost:8000/courses' from origin 'http://localhost:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- **Network:** `GET /courses` (на `/filter`) — `CORS error` (в терминале бэкенда `200 OK`); `POST /like` — `CORS error` (в терминале бэкенда `200 OK`, лайк засчитался); `OPTIONS /enrollments` — `405 Method Not Allowed`, `POST` не отправлен. Страница `/courses` (Server Component) продолжила работать нормально.
- **Cause:** На бэкенде не подключен `CORSMiddleware`, поэтому ответы не содержат заголовка `access-control-allow-origin` и не обрабатывают `OPTIONS`.
- **How I found it:** Шаг 3 и Шаг 4 алгоритма: отсутствие заголовка `access-control-allow-origin` в Response Headers и статус `405` у preflight-запроса `OPTIONS`.

### Breakage 2: Лишний слеш в конце origin (`http://localhost:3000/`)
- **What I did:** Заменил `allow_origins=["http://localhost:3000"]` на `allow_origins=["http://localhost:3000/"]`.
- **Console:** `Response to preflight request doesn't pass access control check: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- **Network:** `GET /courses` — `CORS error`; `OPTIONS /enrollments` — `400 Bad Request` (тело ответа: `Disallowed CORS origin`), `POST` не отправлен.
- **Cause:** Браузер присылает заголовок `Origin: http://localhost:3000` без слеша, поэтому посимвольное сравнение со строкой со слешем на сервере не проходит.
- **How I found it:** Шаг 3 и Шаг 4 алгоритма: статус `400` на `OPTIONS` и несовпадение точного формата Origin.

### Breakage 3: Удаление `allow_methods=["*"]`
- **What I did:** Удалил строку `allow_methods=["*"]` из настроек `CORSMiddleware`.
- **Console:** `Response to preflight request doesn't pass access control check: It does not have HTTP ok status.`
- **Network:** `/filter` (`GET`) и кнопка лайка (`POST` без preflight) отработали со статусом `200`. Для формы записи: `OPTIONS /enrollments` — `400 Bad Request` (в заголовках ответа `access-control-allow-methods: GET`).
- **Cause:** По умолчанию `CORSMiddleware` разрешает только `GET`-метод для preflight-запросов, поэтому метод `POST` при проверке `OPTIONS` отклоняется.
- **How I found it:** Шаг 4 алгоритма: проверка статуса `OPTIONS` (`400`) и заголовка `access-control-allow-methods: GET` в ответе.

### Breakage 4: Открытие фронтенда с другого хоста (`http://127.0.0.1:3000`)
- **What I did:** Оставил `allow_origins=["http://localhost:3000"]`, добавил `allowedDevOrigins: ["127.0.0.1"]` в `next.config.ts` и открыл фронтенд по адресу `http://127.0.0.1:3000/filter`.
- **Console:** `Access to fetch at 'http://localhost:8000/courses' from origin 'http://127.0.0.1:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present...`
- **Network:** `GET /courses` — `CORS error` (в логах бэкенда `200 OK`); `OPTIONS /enrollments` — `400 Bad Request`.
- **Cause:** Для браузера `localhost` и `127.0.0.1` — это два разных хоста (разные Origin), а в списке разрешённых указан только `http://localhost:3000`.
- **How I found it:** Шаг 3 алгоритма: сравнение заголовка запроса `Origin: http://127.0.0.1:3000` со списком разрешённых `allow_origins`.

### Breakage 5: Ошибка Python 500, маскирующаяся под ошибку CORS
- **What I did:** В `main.py` в функции `list_courses` намеренно допустил опечатку в ключе словаря: `p["ofset"]` вместо `p["offset"]`.
- **Console:** `Access to fetch at 'http://localhost:8000/courses' from origin 'http://localhost:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present...`
- **Network:** Запрос `GET /courses` на `/filter` красный (`CORS error`, статус `500 Internal Server Error`). При этом страница `/courses` (Server Component) упала в `error.tsx`, а лайки и форма записи продолжили работать.
- **Cause:** Необработанное исключение `KeyError: 'ofset'` в Python приводит к ответу `500 Internal Server Error`, который формируется внешним слоем сервера в обход `CORSMiddleware` и не получает CORS-заголовков.
- **How I found it:** Шаг 2 и Шаг 5 алгоритма: падение серверной страницы `/courses` в `error.tsx` и наличие `Traceback (KeyError: 'ofset')` со статусом `500` в терминале FastAPI.