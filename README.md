# TarykhPrep

Сайт для подготовки к Государственному экзамену по истории Кыргызской Республики.

## Что уже есть

- Vue 3 + Vite + Tailwind CSS.
- Переключение языка: `RU`, `KY`, `EN`.
- Тест в формате флэшкарт.
- Варианты ответа подтягиваются из базы вопросов.
- Случайная выборка до 25 вопросов.
- Итоговая оценка и процент правильных ответов.
- Работа над ошибками с кратким пояснением.
- У каждого варианта ответа есть поле `image` с путем к картинке.
- Импорт вопросов из Word-файла через `scripts/import_docx_questions.py`.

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

## Импорт из DOCX

```bash
PYTHONPATH=/private/tmp/tarykh_pydeps \
  /Users/medetbekmominov/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 \
  scripts/import_docx_questions.py "/Users/medetbekmominov/Downloads/тесты по ГОС.docx" \
  --out src/data/questions.json
```

Скрипт берет первые 100 вопросов из таблицы, определяет правильный ответ по красному тексту в `.docx`, сохраняет `RU` и `KY` как в документе, а `EN` переводит из русского текста.

## Запуск

```bash
npm install
npm run dev
```
