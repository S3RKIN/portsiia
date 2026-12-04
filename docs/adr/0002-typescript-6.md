# ADR 0002: Перехід на TypeScript 6 замість 7

Дата: 2026-12-03
Статус: прийнято

## Контекст

У картці P1-02 додаємо ESLint для TypeScript-коду через пакет typescript-eslint.
Версія typescript-eslint 8.74.0 підтримує тільки TypeScript `<6.1.0`, а зараз стоїть TypeScript 7.0.2, тому `npm install` завершився помилкою `ERESOLVE`. Встановлення з `--legacy-peer-deps` відкинули: npm прямо попереджає, що такий результат може бути зламаним. Неможливо закрити картку P1-02, додати ESLint.

## Рішення

Перехід на версію TypeScript 6.0.3 з 7.0.2.

## Наслідки

- `tsc` повільніший, ніж у TypeScript 7, але на розмірі Порції різниці не видно.
- ESLint з правилами для TypeScript працює локально і в CI.
- Повертаємося на TypeScript 7, коли typescript-eslint почне його підтримувати.
- Буде можливість закрити картку P1-02.
- Перевірка: `npm view typescript-eslint peerDependencies`.

