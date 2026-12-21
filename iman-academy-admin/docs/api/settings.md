# Настройки

Маршруты `/settings`, `/settings/security`. Источники `src/modules/settings/components/PersonalProfile.tsx`, `ChangePasswordForm.tsx`, `schemas/change-password.schema.ts`, `src/hooks/useCurrentUser.ts`.

## GET /api/auth/frontend/current-user — клиент есть

Используется существующий [auth контракт](auth.md), не нужен отдельный API профиля.

```json
{
	"id": "admin-1",
	"email": "admin@example.invalid",
	"userName": "Администратор",
	"emailConfirmed": true
}
```

Имя, email, подтверждение email; роль из JWT. Профиль только для просмотра; изменение имени, email, аватара не требуется текущим UI.

## POST /api/auth/frontend/change-password — клиент есть

```json
{ "currentPassword": "<old-password>", "newPassword": "<new-password>" }
```

Ответ 200 или 204, тело не используется. `confirmPassword` проверяется на клиенте и не отправляется. Пароли непустые, новый отличается от текущего; политика сложности, длины и история паролей — серверное правило для согласования. Проверить текущий пароль, ограничить попытки, определить аннулирование других сессий и поведение текущей сессии (если инвалидируется — frontend должен перейти на вход). Ошибки 400/401/403/422/429 по принятой схеме. Никакой пагинации здесь нет.
