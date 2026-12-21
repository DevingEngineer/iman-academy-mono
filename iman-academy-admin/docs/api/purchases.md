# Покупки и зачисления

Источники: `src/modules/purchases/types/transaction.types.ts`, `components/purchases/Purchases.tsx`, `purchases-filters/PurchasesFilters.tsx`, `transaction-details/TransactionDetails.tsx`, `api/enrollment.api.ts`, `components/enrollment-actions/EnrollmentActions.tsx`.

## GET /api/admin/transactions — предложение

Список платежей сейчас пуст, не подключён к enrollments. Платёж и право доступа к курсу — разные сущности.
| Query | Правило |
|---|---|
| page, limit | общие правила |
| search | имя студента, email, ID транзакции |
| courseId | фильтр по курсу |
| paymentMethod | согласованный код метода оплаты |
| dateFrom, dateTo | ISO 8601, [from,to) |
| status | pending/succeeded/failed/cancelled/refunded |
| sortBy, sortOrder | createdAt, desc default/asc |

```json
{
	"items": [
		{
			"id": "tx-1",
			"createdAt": "2026-12-11T04:30:00Z",
			"studentName": "Студент",
			"studentEmail": "student@example.invalid",
			"studentAvatarUrl": null,
			"courseTitle": "Курс A",
			"amount": 2500,
			"currency": "KGS",
			"paymentMethod": "card",
			"status": "succeeded"
		}
	],
	"pagination": { "page": 1, "limit": 20, "totalItems": 1, "totalPages": 1 }
}
```

Transaction: все поля обязательны кроме avatar (optional/null); amount number в основной единице, остальные string. `unknown` только fallback UI. Список доступных paymentMethod согласовать с реальными провайдерами, не выдумывать перечень. При необходимости справочник с code/label; course options общие.

## GET /api/admin/transactions/{transactionId} — предложение

Возвращает один Transaction в той же форме, все поля используются карточкой платежа. 404 при неизвестном ID. Не раскрывать PAN, CVV, секреты провайдера. Не реализовывать подтверждение, отмену или возврат платежа по одному лишь наличию неиспользуемого `PurchasesBulkActions`: нужен согласованный платёжный сценарий и права. Страница покупок сейчас только просмотр.

## Зачисления — существующие вызовы

| Метод / путь                                       | Request                              | Response                  |
| -------------------------------------------------- | ------------------------------------ | ------------------------- |
| GET /api/admin/enrollments                         | —                                    | массив или объект items[] |
| POST /api/admin/enrollments/enroll                 | courseId:string, studentIds:string[] | 2xx, тело не используется |
| POST /api/admin/enrollments/{enrollmentId}/approve | без тела                             | 2xx, тело не используется |

Пример записи: `{"courseId":"course-1","studentIds":["student-1","student-2"]}`. UI требует ID курса и хотя бы одного студента; подпись UI говорит UUID. GET нормализует id/enrollmentId, studentId, studentName, studentEmail, courseId, courseTitle, status string/number, enrolledAt string/null; принимает также вложенные student/course. Предпочтительный item:

```json
{
	"id": "enrollment-1",
	"studentId": "student-1",
	"studentName": "Студент",
	"studentEmail": "student@example.invalid",
	"courseId": "course-1",
	"courseTitle": "Курс A",
	"status": "pending",
	"enrolledAt": "2026-12-11T04:30:00Z"
}
```

Статусы зачислений уточнить по backend, pending здесь пример, не установленный enum. Не создавать повторное право доступа при повторном enroll/approve, валидировать всех студентов/курс и определить атомарность bulk enroll. Текущий approve нескольких заявок вызывает одиночные POST через Promise.allSettled; серверный bulk не обязателен. При росте списка предложить page/limit/search (имя/email), courseId/status, sortBy=enrolledAt, sortOrder=desc, стандартный envelope; обновить клиент, который сейчас отбрасывает pagination. Ограничить параллелизм и выбирать только текущую страницу, если нет специального режима all-matching. Проверить, используется ли EnrollmentActions в актуальных маршрутах перед добавлением отдельного экрана.
