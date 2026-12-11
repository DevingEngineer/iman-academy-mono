# Баннеры — новые API

Источники: `src/modules/banners/types/banner.types.ts`, `schemas/banner.schema.ts`, `components/banner-form/BannerForm.tsx`, `banners-list/Banners.tsx`, `banners-table/banner-columns.tsx`. UI CRUD и переходы статусов подготовлены, сохранение/удаление заглушки.

Предлагаемые маршруты:
| Метод / путь | Тело | Ответ |
|---|---|---|
| GET /api/admin/banners | — | paginated Banner[] |
| GET /api/admin/banners/{bannerId} | — | Banner |
| POST /api/admin/banners | BannerWrite | 201 Banner |
| PATCH /api/admin/banners/{bannerId} | частичный BannerWrite | 200 Banner |
| PATCH /api/admin/banners/{bannerId}/status | status | 200 Banner |
| DELETE /api/admin/banners/{bannerId} | — | 204 |

GET список: `page`, `limit`, `search` по title, `status=draft|active|inactive`, `sortBy=createdAt|title`, `sortOrder`, default createdAt desc. Поиск/фильтры/пагинация — предлагаемое расширение, в текущей таблице их нет. Пример:

```json
{
	"items": [
		{
			"id": "banner-1",
			"title": "Новый курс",
			"imageUrl": "https://cdn.example.invalid/banner.webp",
			"linkUrl": null,
			"status": "active",
			"createdAt": "2026-12-11T04:00:00Z"
		}
	],
	"pagination": { "page": 1, "limit": 20, "totalItems": 1, "totalPages": 1 }
}
```

Banner: id/title/createdAt string, imageUrl/linkUrl string|null, status enum. GET detail возвращает тот же объект.

POST или PATCH (пример полного набора полей):

```json
{
	"title": "Новый курс",
	"imageUrl": "https://cdn.example.invalid/banner.webp",
	"linkUrl": "https://example.invalid/course",
	"status": "active"
}
```

`title` trim, непустой; imageUrl nullable; linkUrl необязательная ссылка HTTP(S), пустая строка формы преобразуется в null; status draft/active/inactive. Для POST допустим draft или active (default draft). `image` в форме File|string|null: файл сначала загрузить через [общую загрузку](uploads.md), сохранённый URL оставить, null очищает. Не передавать File как JSON. На PATCH отсутствие поля = не изменять.

PATCH status:

```json
{ "status": "inactive" }
```

Переходы draft→active, active→inactive, inactive→active; повтор той же операции безопасен. Активный баннер требует изображения при любом изменении, в том числе при попытке удалить файл. Черновик допускает null. Скрытие без изображения разрешено. Не добавлять планирование, позицию, тип, массовые операции — их нет в согласованном UI. Для удаления проверить политику хранения и ссылок на медиа, не удалять общий файл с другими владельцами; необратимость требует согласования. Мобильное приложение должно видеть только активные баннеры, его конкретный endpoint вне этой документации. Пропорции/кадрирование согласовать с мобильным клиентом.

После успешного создания/обновления сбросить форму и Navigation Guard до перехода, обновить список; при ошибке не терять данные. DELETE после подтверждения, не имитировать успех. 404 неизвестный ID, 409 конфликт, 422 нарушение статуса/изображения.
