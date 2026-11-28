# webdev-pr6-nestjs-validation

Практична робота №6 — «Валідація вхідних даних та обробка запитів у NestJS».

Варіант 1 — Електроніка та гаджети.

Виконала: Бецанич Тетяна.

## Мета роботи

- Опанувати конвеєр обробки запитів NestJS (Request Pipeline): middleware, guards, interceptors, pipes, route handler, exception filters.
- Реалізувати декларативну валідацію DTO за допомогою `class-validator` та `class-transformer`.
- Налаштувати глобальний `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`).
- Створити власний пайп `TrimPipe`, middleware для логування запитів, глобальний фільтр винятків та інтерцептор для вимірювання часу відповіді.

## Структура проєкту

```
src/
├── common/
│   ├── filters/
│   │   └── http-exception.filter.ts
│   ├── interceptors/
│   │   └── timing.interceptor.ts
│   ├── middleware/
│   │   └── http-logger.middleware.ts
│   └── pipes/
│       └── trim.pipe.ts
├── gadgets/
│   ├── dto/
│   │   ├── create-gadget.dto.ts
│   │   ├── query-gadgets.dto.ts
│   │   └── update-gadget.dto.ts
│   ├── gadget.entity.ts
│   ├── gadgets.controller.ts
│   ├── gadgets.module.ts
│   └── gadgets.service.ts
├── orders/
├── shared/
├── app.module.ts
└── main.ts
```

## Що реалізовано

- Рівень 1: `CreateGadgetDto` та `UpdateGadgetDto` з декораторами `class-validator` за правилами варіанта 1 (`price` > 0, `warrantyMonths` від 1 до 60, `ramGb` ціле від 2); глобальний `ValidationPipe`.
- Рівень 2: `TrimPipe` (рекурсивне очищення пробілів у рядках) та `HttpLoggingMiddleware` (метод, URL, статус, час обробки, IP).
- Рівень 3: `GlobalHttpExceptionFilter` (єдиний формат відповіді при помилках) та `TimingInterceptor` (заголовок `X-Response-Time`); комплексне тестування через `requests.http`.

## Вимоги

- Node.js 18+ (LTS)
- NPM

## Запуск

```
npm install
npm run start:dev
```

Сервер запускається на `http://localhost:3000`. Запити для перевірки знаходяться у файлі `requests.http`.

## Результат

### Рівень 1: валідація DTO

Некоректні типи даних: `400 Bad Request` з масивом помилок.

![Рівень 1](screenshots/01-level1-validation.png)

### Рівень 2: TrimPipe

Пробіли в `title` та `cpu` видалено.

![Рівень 2](screenshots/02-level2-trim.png)

### Логи HttpLoggingMiddleware

![Логи сервера](screenshots/07-logs.png)

### Тест 1: валідний запит

`201 Created`, заголовок `X-Response-Time`, пробіли очищено.

![Тест 1](screenshots/03-test1-valid.png)

### Тест 2: заборонене поле

![Тест 2](screenshots/04-test2-forbidden.png)

### Тест 3: некоректні типи даних

![Тест 3](screenshots/05-test3-types.png)

### Тест 4: query-трансформація

![Тест 4](screenshots/06-test4-query.png)
