# TarykhPrep

Сайт для подготовки к Государственному экзамену по истории Кыргызской Республики.

## Что уже есть

- Vue 3 + Vite + Tailwind CSS.
- Переключение языка: `RU`, `KY`, `EN`.
- Тест в формате флэшкарт.
- 4 варианта ответа на каждый вопрос.
- Случайная выборка до 25 вопросов.
- Итоговая оценка и процент правильных ответов.
- Работа над ошибками с кратким пояснением.
- У каждого варианта ответа есть поле `image` с путем к картинке.

## Как добавлять вопросы

Вопросы находятся в `src/data/questions.json`.

Формат одного вопроса:

```json
{
  "id": "q-001",
  "translations": {
    "ru": { "question": "...", "explanation": "..." },
    "ky": { "question": "...", "explanation": "..." },
    "en": { "question": "...", "explanation": "..." }
  },
  "options": [
    {
      "id": "answer-1",
      "image": "/images/options/answer-1.svg",
      "translations": { "ru": "...", "ky": "...", "en": "..." }
    }
  ],
  "correctOptionId": "answer-1"
}
```

Картинки кладите в `public/images/options/`. Путь в данных должен начинаться с `/images/options/...`.

## Запуск

```bash
npm install
npm run dev
```
