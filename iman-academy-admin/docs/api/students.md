# Студенты — новые API

Источник: `src/modules/students/types/{student.types,student-learning.types}.ts`, `components/students-list/Students.tsx`, `students-filters/StudentsFilters.tsx`, `student-details/StudentDetails.tsx`, `StudentCourses.tsx`. Список и карточка не получают данные.

## GET /api/admin/students (предложение)

Пагинация по общим правилам. `search` — имя/email; `courseId` — зачисление на курс; `status` — active/blocked (unknown — fallback UI, не реальный статус); `sortBy=createdAt|fullName`, `sortOrder=asc|desc`, default createdAt desc. Для выбора курса использовать общий справочник из [courses](courses.md).

```http
GET /api/admin/students?page=1&limit=20&courseId=course-1&status=active&sortBy=createdAt&sortOrder=desc
```

```json
{
	"items": [
		{
			"userId": 42,
			"fullName": "Студент",
			"email": "student@example.invalid",
			"avatarUrl": null,
			"createdAt": "2026-12-10T04:00:00Z",
			"coursesCount": 2,
			"status": "active"
		}
	],
	"pagination": { "page": 1, "limit": 20, "totalItems": 1, "totalPages": 1 }
}
```

Текущий `UserDto.userId` number; маршрут получает string. При UUID обновить тип/маппер, не преобразовывать UUID в число. `fullName,email` string, `createdAt` optional/null legacy (желательно возвращать), `avatarUrl` string/null, `coursesCount` integer >=0/null, `status` enum/null. Не передавать пароли, телефон и другие ненужные данные.

## GET /api/admin/students/{studentId}

Возвращает поля списка плюс агрегаты и курсы, чтобы не делать N+1. Предлагаемый ответ:

```json
{
	"student": {
		"userId": 42,
		"fullName": "Студент",
		"email": "student@example.invalid",
		"avatarUrl": null,
		"createdAt": "2026-12-10T04:00:00Z",
		"coursesCount": 2,
		"status": "active"
	},
	"learningSummary": { "inProgressCourses": 1, "completedCourses": 1 },
	"courses": [
		{
			"courseId": "course-1",
			"courseTitle": "Курс A",
			"completedLessons": 3,
			"totalLessons": 10,
			"progressPercent": 30
		},
		{
			"courseId": "course-2",
			"courseTitle": "Курс B",
			"completedLessons": 5,
			"totalLessons": 5,
			"progressPercent": 100
		}
	]
}
```

`learningSummary` может быть null при недоступной статистике; `courses` [] если нет курсов, null если данные отсутствуют. Счётчики integer; progressPercent number 0–100/null; при 0 уроков не делить на ноль. Определить, учитываются ли только доступные и подтверждённые зачисления; не смешивать с платежами. Завершённый курс и курс в процессе не должны пересекаться. При большом числе курсов вынести коллекцию в GET `/api/admin/students/{studentId}/courses?page=1&limit=20` с тем же item DTO и адаптировать UI; агрегаты считать по всем курсам. 404 при неизвестном ID.

Нет UI блокировки, редактирования, удаления студентов; не добавлять эти мутации без согласования.
