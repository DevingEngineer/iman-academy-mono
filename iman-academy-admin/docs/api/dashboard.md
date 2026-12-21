# Главная — новые API

Источники: `src/modules/metrics/components/{StatsCards,SalesChart}.tsx`, `src/modules/recent-activity/components/recent-activity/RecentActivity.tsx`, `src/app/(app)/page.tsx`. Все цифры, график, события и активность в UI демонстрационные.

## GET /api/admin/dashboard — предложение

Один агрегированный запрос для первоначального экрана. Query `salesPeriod=7|30|90` (дни, default 30), `eventsLimit=5`, `activityLimit=10` (1–50). Данные карточек сохраняют собственные окна (7 дней/24 часа), не меняются с периодом графика. Пример:

```json
{
	"asOf": "2026-12-11T04:30:00Z",
	"currency": "KGS",
	"metrics": {
		"sales7d": { "value": 128500, "changePercent": 12.4 },
		"activeStudents24h": { "value": 214, "changePercent": -3.9 },
		"completedLessons24h": { "value": 15000, "changePercent": 6.1 },
		"registrations7d": { "value": 96, "changePercent": 2.1 }
	},
	"sales": {
		"periodDays": 30,
		"points": [
			{ "date": "2026-11-12", "amount": 12000 },
			{ "date": "2026-11-13", "amount": 0 }
		]
	},
	"recentEvents": [
		{
			"id": "event-1",
			"type": "purchase",
			"title": "Студент приобрёл курс",
			"createdAt": "2026-12-11T04:28:00Z"
		}
	],
	"recentActivity": [
		{
			"id": "activity-1",
			"studentId": "student-1",
			"studentName": "Студент",
			"courseTitle": "Курс A",
			"progressPercent": 88,
			"lastLoginAt": "2026-12-11T04:00:00Z"
		}
	]
}
```

Пример графика сокращён; реальный ответ содержит все дни выбранного окна, включая нулевые продажи. Метрики value — число (счётчики integer), changePercent number/null (null при нулевой базе сравнения). Предлагаемые определения: сравнение с предыдущим равным непересекающимся периодом; активные студенты — уникальные пользователи с согласованным событием активности; завершения — события завершения урока без повторного подсчёта; регистрации — новые студенты; продажи — успешные платежи в основной валюте. До реализации согласовать возвраты, налоги, timezone (предложение Asia/Bishkek для календарных дней), rolling 24h/7d и повторные прохождения. Не выдавать сумму нескольких валют без правила конвертации. События type purchase/course_published/student_registered (предложение по UI), title plain text, createdAt ISO; relative time форматирует frontend. recentActivity сортируется по согласованному событию активности desc; studentId необходим кнопке «Карточка студента», progressPercent 0–100, lastLoginAt string/null. Не подменять lastLoginAt датой завершения урока.

Это ограниченные подборки, а не полноценные списки; пагинация/поиск не нужны на главной. Ссылка на полный список студентов использует [students.md](students.md). При высокой стоимости агрегации можно выделить GET `/api/admin/dashboard/sales?salesPeriod=30` с ответом sales + currency + asOf для переключения графика; не обязательно реализовывать оба варианта. Checkbox в текущей RecentActivity не имеет определённого массового действия — не добавлять backend операции.
