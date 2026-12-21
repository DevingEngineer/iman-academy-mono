# Авторизация и сессия

**Клиент есть**, не проверено на backend. Источники: `src/auth.ts`, `src/http.ts`, `src/types.ts`, `src/lib/jwt.ts`, `src/app/login/page.tsx`, `src/store/auth.ts`.

Префикс всех строк таблицы `/api/auth/frontend`.
| Метод / путь | Request JSON | Response | Использование |
|---|---|---|---|
| GET /csrf-cookie-token | — | cookie XSRF-TOKEN; тело не читается | CSRF |
| POST /login | email:string, password:string | TokenResponse | экран входа |
| POST /refresh-token | `{}` + refresh cookie | TokenResponse | восстановление/обновление |
| GET /current-user | — | CurrentUserResponse | профиль |
| POST /logout | без тела | 2xx | выход |
| POST /change-password | currentPassword:string, newPassword:string | 2xx | настройки |
| POST /register | email:string, password:string | 2xx | вспомогательный клиент, не отдельный экран админки |
| POST /forgot-password | email:string | 2xx | вспомогательный клиент |
| POST /reset-password | email:string, resetCode:string, newPassword:string | 2xx | вспомогательный клиент |
| POST /google-id-token | idToken:string | TokenResponse | вспомогательный клиент |
| POST /google-code | code:string, redirectUri?:string/null | TokenResponse | вспомогательный клиент |

Пример POST `/api/auth/frontend/login`:
```json
{"email":"admin@example.invalid","password":"<password>"}
```
Ответ (обязателен непустой accessToken):
```json
{"accessToken":"<jwt>","accessTokenExpires":"2026-12-11T06:00:00Z"}
```
Legacy `TokenResponse` также объявляет обязательный `refreshToken` и необязательный `refreshTokenExpires`. Но браузерный refresh читает HttpOnly cookie, а не тело. Согласовать удаление обязательного refreshToken из браузерного DTO, не раскрывать секрет в JSON без необходимости; mobile flow не менять.

GET current-user (проверяется строго в runtime):
```json
{"id":"admin-1","email":"admin@example.invalid","userName":"Администратор","emailConfirmed":true}
```
Роль сейчас читается из JWT: `role`, URI role claim или строковый `roles`; email аналогично. Согласовать формат роли и разрешённые admin roles. Проверка роли на сервере обязательна; клиентское декодирование JWT не является проверкой полномочий. Refresh cookie HttpOnly/Secure с согласованным SameSite/Domain/Path; CSRF cookie должен быть читаемым текущим клиентом. Logout инвалидирует refresh-сессию. Проверить истечение токена, одновременные 401, повторный вход, недоступность refresh, 429 и запрет входа/доступа обычного студента в админку. Пароли и токены не логировать.
