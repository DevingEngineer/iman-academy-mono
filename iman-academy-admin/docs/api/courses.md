# Курсы — существующий клиент и недостающие данные

Источники: `src/modules/courses/api/course.api.ts`, `types/course.dto.ts`, `types/course-types.ts`, `mappers/course.mapper.ts`, `mappers/course-form.mapper.ts`, `schemas/course-create.schema.ts`, `components/courses-list/CoursesList.tsx`, `course-create/CourseCreate.tsx`, `course-settings/CourseSettings.tsx`.

## Существующие вызовы (не проверены на сервере)

| Метод / путь             | Request           | Response, ожидаемый клиентом           |
| ------------------------ | ----------------- | -------------------------------------- |
| GET /api/courses         | —                 | массив CourseResponseDto, без envelope |
| GET /api/courses/{id}    | —                 | CourseResponseDto                      |
| POST /api/courses        | CourseMutationDto | CourseResponseDto                      |
| PUT /api/courses/{id}    | CourseMutationDto | CourseResponseDto                      |
| DELETE /api/courses/{id} | —                 | 2xx, тело не используется              |

Текущий маппер требует `id` (string/number), не `courseId`. Поля чтения: title, slug, description, thumbnailUrl, instructorIds (string[]), tags (string[]), level, language, price, currency, status, createdAt, updatedAt, modulesCount, modules (Module[]). Поля могут быть nullable в legacy DTO, но для корректного UI серверу следует возвращать реальные значения. `level`: 0 beginner, 1 intermediate, 2 advanced; `status`: 0 draft, 1 published, 2 archived. При записи всегда числа; чтение поддерживает также строковые имена. Не принимать неизвестное значение за draft без проверки. Текущие defaults маппера для отсутствующих дат и цены могут скрывать ошибки данных.

Текущий POST/PUT payload (пример):

```json
{
	"title": "Основы языка",
	"slug": "osnovy-yazyka",
	"description": "Описание",
	"thumbnailUrl": "https://cdn.example.invalid/cover.webp",
	"instructorIds": ["teacher-1"],
	"tags": [],
	"level": 0,
	"language": "ru",
	"price": 2500,
	"currency": "KGS",
	"status": 0
}
```

Текущий маппер всегда добавляет level/status даже при partial input; не использовать его для частичного изменения статуса без исправления. `updateCourse` в service не передаёт instructorIds и может дополнительно синхронизировать syllabus; проверить риск потери полей и частичного успеха.

## GET /api/admin/courses — предлагаемый список

`CoursesList` использует MOCK_COURSES, фильтрует и пагинирует локально. Перевести на серверный список, сохраняя существующий `/api/courses` до миграции.
| Query | Значения |
|---|---|
| page, limit | default 1, 10 |
| search | title, slug, description, tags |
| category | arabic, quran, fiqh, aqida, hadith, history, ethics |
| level | beginner, intermediate, advanced |
| language | ru, ky, en |
| status | draft, published, archived |
| sortBy, sortOrder | updatedAt desc (default), title asc, price asc |

```json
{
	"items": [
		{
			"id": "course-1",
			"title": "Основы языка",
			"slug": "osnovy-yazyka",
			"description": "Описание",
			"thumbnailUrl": null,
			"instructorIds": ["teacher-1"],
			"tags": [],
			"category": "arabic",
			"level": "beginner",
			"language": "ru",
			"price": 2500,
			"currency": "KGS",
			"status": "draft",
			"createdAt": "2026-12-01T04:00:00Z",
			"updatedAt": "2026-12-11T04:00:00Z",
			"modulesCount": 3
		}
	],
	"pagination": { "page": 1, "limit": 10, "totalItems": 1, "totalPages": 1 },
	"summary": { "total": 3, "published": 1, "drafts": 1, "archived": 1 }
}
```

Summary — по всем доступным курсам без фильтров, как текущие карточки; totalItems — после фильтров. Не передавать дерево уроков в каждой строке. Маппер должен сохранить category. Цена сортируется корректно при единой валюте; при разных валютах согласовать правило.

## POST /api/courses и PUT /api/courses/{id} — расширение контракта

Форма создания пока имеет пустой onSubmit, преподаватели mock. Форма редактирования имеет отдельные детали, которых нет в Course DTO. Дополнить существующие POST/PUT и GET detail (не дублировать CRUD):
| Поле | Тип / правило |
|---|---|
| title | string, trim, непустой |
| slug | string, уникальный; генерировать согласованно, стабильный при редактировании |
| shortDescription, description | string, допускается пустая строка |
| thumbnailUrl | string/null; File предварительно загрузить |
| trailerUrl | HTTP(S) string/null |
| instructorIds | string[]; UI выбирает одного, отсутствие пока допустимо |
| category | enum из списка выше, обязателен формой |
| language | ru/ky/en |
| level | legacy 0/1/2 |
| certificate | none/certificate |
| format | recorded/live/mixed |
| price | decimal >=0; free=0, paid>0, максимум 2 знака после запятой |
| currency | KGS по текущему default, ISO 4217 |
| status | legacy 0/1/2; default draft |
| tags | string[]; сохранить существующие значения при редактировании |

```json
{
	"title": "Основы языка",
	"slug": "osnovy-yazyka",
	"shortDescription": "Введение",
	"description": "Полное описание",
	"thumbnailUrl": null,
	"trailerUrl": null,
	"instructorIds": ["teacher-1"],
	"category": "arabic",
	"language": "ru",
	"level": 0,
	"certificate": "none",
	"format": "recorded",
	"price": 0,
	"currency": "KGS",
	"status": 0,
	"tags": []
}
```

201/200 возвращают тот же набор полей + id, createdAt, updatedAt, modulesCount. GET detail должен вернуть все поля формы; обновить CourseResponseDto, Course, mapper и форму. null URL явно удаляет ссылку. Проверять существование преподавателя, допустимые enum, цену, конфликт slug (409). Не стирать программу при изменении метаданных. Rich text санитизировать перед отображением.

## Статусы и массовые действия

UI содержит публикацию, архивирование, удаление. Предлагается PATCH `/api/admin/courses/{id}/status` с `{"status":"published"}` или `"archived"` (строковое значение в новом API); ответ `{"id":"course-1","status":"published","updatedAt":"2026-12-11T04:00:00Z"}`. Если существующий PUT безопасно поддерживает смену статуса, использовать его вместо нового маршрута. Переходы и требования публикации согласовать с backend, не разрешать удаление купленных курсов без политики сохранения доступа. Массовые операции могут вызывать отдельные запросы с ограничением параллелизма и отчётом по ID; отдельный bulk endpoint не обязателен. Проверить, что ошибки не выдаются за успех.

## Справочники

Предложение GET `/api/admin/instructors?page=1&limit=20&search=...` → `{"items":[{"id":"teacher-1","fullName":"Преподаватель"}],"pagination":{"page":1,"limit":20,"totalItems":1,"totalPages":1}}`. Общий выбор курсов для студентов/покупок/отзывов/зачисления: использовать список курсов с поиском и пагинацией; отдельный lightweight endpoint только если тяжёлый ответ реально мешает. Категории, языки, уровни сейчас статические; отдельный CRUD справочников не требуется. Если сервер хранит categoryId, согласовать стабильное отображение code→ID, не смешивать DTO из старого `src/types.ts` с актуальным маппером.
