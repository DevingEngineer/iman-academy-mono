# Программа курса и редактор уроков

Источники: `src/modules/courses/api/{syllabus,submodule}.api.ts`, `src/types.ts`, `types/course-types.ts`, `mappers/syllabus.mapper.ts`, `hooks/useLessonEditor.ts`, `utils/lesson-editor.validation.ts`.

## GET /api/courses/syllabus/{courseId} — клиент есть

Ответ SyllabusTreeDto. `courseId`, `courseName` string; modules[]: moduleId string/null, courseId string, moduleName string, order number (legacy string допустим), subModules[]: subModuleId string/null, moduleId string/null, subModuleName string, order number. При чтении возвращать реальные UUID, не null. Отсутствующая коллекция в legacy трактуется как [].

## PUT /api/courses/syllabus/{courseId}/sync — клиент есть

Тело и ответ SyllabusTreeDto. Пример создания нового урока в существующем модуле (UUID условный):

```json
{
	"courseId": "course-1",
	"courseName": "Курс A",
	"modules": [
		{
			"moduleId": "1f1a2b3c-1111-4111-8111-111111111111",
			"courseId": "course-1",
			"moduleName": "Модуль 1",
			"order": 1,
			"subModules": [
				{
					"subModuleId": null,
					"moduleId": "1f1a2b3c-1111-4111-8111-111111111111",
					"subModuleName": "Урок 1",
					"order": 1
				}
			]
		}
	]
}
```

Ответ — полное каноническое дерево с ID новых узлов. При создании нового модуля его ID и parent ID новых уроков могут быть null: сервер связывает по вложенности. Текущий mapper пропускает не-UUID как null. Согласовать порядок (0/1-based), смысл отсутствующих узлов (удаление или сохранение), транзакционность и защиту от конкурентных изменений. Не удалять шаги уроков при переименовании/перестановке. Название trim и непустое. UI формы модуля/урока содержит description, но SyllabusTreeDto его не передаёт; расширить module/submodule nodes полем description:string|null и оба маппера, если требуется сохранение описания. Согласовать сохранение status и estimatedDurationMinutes, сейчас дерево их не хранит.

## GET /api/submodules-sync/{subModuleId} — клиент есть

Ответ SubModule либо null (клиент это допускает; для нового API предпочтительно 404 неизвестный ID). Поля id, moduleId, title, order, steps обязательны; courseId, courseSlug, courseTitle, description, estimatedDurationMinutes optional. Возвращать связи, необходимые хлебным крошкам и навигации.

## PUT /api/submodules-sync/sync — клиент есть

Тело и ответ SubModule; полный снимок урока и шагов. Пример:

```json
{
	"id": "lesson-1",
	"moduleId": "module-1",
	"courseId": "course-1",
	"title": "Урок 1",
	"order": 1,
	"estimatedDurationMinutes": 10,
	"steps": [
		{
			"id": "step-1",
			"subModuleId": "lesson-1",
			"title": "Теория",
			"order": 1,
			"status": "draft",
			"stepType": "Content",
			"body": "<p>Текст урока</p>",
			"attachments": []
		},
		{
			"id": "step-2",
			"subModuleId": "lesson-1",
			"title": "Видео",
			"order": 2,
			"status": "draft",
			"stepType": "Video",
			"videoUrl": "https://example.invalid/video",
			"durationSeconds": 120
		},
		{
			"id": "step-3",
			"subModuleId": "lesson-1",
			"title": "Тест",
			"order": 3,
			"status": "draft",
			"stepType": "Quiz",
			"passingScorePercent": 70,
			"allowRetake": true,
			"questions": [
				{
					"id": "q-1",
					"prompt": "Вопрос?",
					"type": "single-choice",
					"points": 1,
					"options": [
						{ "id": "o-1", "text": "Да" },
						{ "id": "o-2", "text": "Нет" }
					],
					"correctOptionIds": ["o-1"]
				}
			]
		}
	]
}
```

IDs в примере условные; фактический формат новых IDs согласовать с текущей фабрикой и сервером. Возвращать сохранённый объект с каноническими идентификаторами, не пустой 204.

### Поля шагов

| Тип     | Дополнительные поля                                                                                                           |
| ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Общие   | id, subModuleId, title, order, status draft/published/archived; optional description, estimatedDurationMinutes, isFreePreview |
| Content | body string; attachments optional [{id,name,url,mimeType}]                                                                    |
| Video   | videoUrl string, durationSeconds number >0; captionsUrl, transcript optional                                                  |
| Quiz    | questions[], passingScorePercent 0–100, allowRetake boolean, timeLimitSeconds optional >=1                                    |

Вопрос: id, prompt, type `single-choice|multi-choice|true-false|short-answer`, points >=0; options[] `{id,text}`, correctOptionIds[] для выбора, correctAnswer string для короткого ответа (optional в текущем типе). На сервере проверять принадлежность вариантов вопросу, уникальность ID, совместимость payload с типом вопроса; правила обязательности при публикации согласовать отдельно. Длительность урока и шагов >=0. Не отдавать правильные ответы в студенческих API до разрешённого момента. Санитизация HTML, безопасные ссылки и вложения обязательны. Синхронизация атомарна, удаление отсутствующих шагов и конкурентное редактирование требуют согласованной семантики. Не пагинировать дерево одного редактируемого курса или шаги одного урока: редактор работает с полным снимком. 404/409/422 по общим правилам.
