# Отзывы — новые API

Источник `src/modules/reviews/types/review.types.ts`, `reviews-list/Reviews.tsx`, `reviews-filters/ReviewsFilters.tsx`, `reviews-table/review-columns.tsx`, `review-details/ReviewDetailsDialog.tsx` (в `components/`). UI только для чтения, фильтры отключены, данные пустые.

## GET /api/admin/reviews (предложение)

| Query       | Тип       | Правило                             |
| ----------- | --------- | ----------------------------------- |
| page, limit | integer   | общие соглашения                    |
| search      | string    | имя студента, название курса, текст |
| courseId    | string    | конкретный курс                     |
| isRead      | boolean   | true/false; отсутствие = все        |
| sortBy      | createdAt | только дата                         |
| sortOrder   | asc/desc  | default desc                        |

```http
GET /api/admin/reviews?page=1&limit=20&isRead=false&sortBy=createdAt&sortOrder=desc
```

```json
{
	"items": [
		{
			"id": "review-1",
			"studentName": "Студент",
			"studentAvatarUrl": null,
			"courseTitle": "Курс A",
			"content": "Полезный курс!",
			"isRead": false,
			"createdAt": "2026-12-11T04:30:00Z"
		}
	],
	"pagination": { "page": 1, "limit": 20, "totalItems": 1, "totalPages": 1 }
}
```

Все поля обязательны кроме avatar (optional/null); id, имя, курс, content, дата — строки; isRead boolean. Полный текст нужен модальному окну; не обрезать его на сервере (UI ограничивает только предпросмотр). Если в будущем решено выдавать excerpt, понадобится GET detail; сейчас дополнительный GET не нужен. Название курса и автора в ответе, фильтрация по реальному courseId на сервере. Справочник курсов общий.

## PATCH /api/admin/reviews/{reviewId}/read (предложение)

Без тела; идемпотентная установка прочтения, не toggle. Альтернативный существующий endpoint допустим после согласования.

```json
{ "id": "review-1", "isRead": true }
```

При открытии непрочитанного отзыва выполнить запрос; статус обновить после 2xx. Повторный просмотр прочитанного не отправляет запрос. При ошибке оставить прежний статус и дать повторить; если активен фильтр непрочитанных, после успеха обновить список и totalItems, не закрывать открытый диалог. 404 неизвестный отзыв, 403 нет прав. Согласовать, общий ли статус для всех администраторов или персональный, до реализации хранения. Никаких POST создания, редактирования, удаления, ответов и рейтинга в админке; мобильное создание вне объёма. Не считать простой GET списка прочтением.
