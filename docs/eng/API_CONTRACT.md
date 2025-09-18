### API Contract (prototype → backend)

This document defines expected endpoints, payloads and responses that the
frontend builds against. During the prototype phase, data is often fetched from
`src/assets/data/`, but the contract should be stable so that the backend can
implement the same interface.

Base URL is configured via `VITE_API_BASE_URL`. Default is `/api`.

### Authentication (`/auth`)

- POST `/auth/login`
  - body: `{ email: string; password: string }`
  - response:
    `{ user: { id: number; name: string; email: string; role: string }, token: string, refreshToken?: string, expiresIn?: number }`

- POST `/auth/logout`
  - headers: `Authorization: Bearer <token>` (optional)
  - response: `boolean`

- GET `/auth/me`
  - headers: `Authorization: Bearer <token>`
  - response: `{ id: number; name: string; email: string; role: string }` (can
    be extended with `permissionGroup`)

- POST `/auth/refresh`
  - body: `{ refreshToken: string }`
  - response: `{ token: string; expiresIn: number }`

- POST `/auth/validate`
  - body: `{ token: string }`
  - response: `boolean`

- POST `/auth/change-password`
  - headers: `Authorization: Bearer <token>`
  - body: `{ oldPassword: string; newPassword: string }`
  - response: `boolean`

- POST `/auth/forgot-password`
  - body: `{ email: string }`
  - response: `boolean`

- POST `/auth/reset-password`
  - body: `{ token: string; newPassword: string }`
  - response: `boolean`

### Users (`/users`)

- GET `/users`
  - query: `page?, pageSize?, sort?, order?, search?, ...filters`
  - response: `User[]`

- GET `/users/:id`
  - response: `User | null`

- POST `/users`
  - body: `Partial<User>`
  - response: `User`

- PUT `/users/:id`
  - body: `Partial<User>`
  - response: `User`

- DELETE `/users/:id`
  - response: `boolean`

- PUT `/users/:id/password`
  - body: `{ newPassword: string }`
  - response: `boolean`

- PUT `/users/:id/roles`
  - body: `{ roles: string[] }`
  - response: `User`

- PUT `/users/:id/units`
  - body: `{ units: string[] }`
  - response: `User`

The `User` type should reflect `src/types/entities.ts` and can be extended with
`permissionGroup` as in the JSON example under
`src/assets/data/permissionGroups.json`.

### Error format

On error, the API responds with HTTP codes and optional JSON content:

```
{ "message": string }
```

The frontend maps typed error codes internally (see `HttpClient.getErrorCode`).

> Examples of domain-specific contracts (e.g. customer registry) can be found in
> the Swedish version. Use them as reference, not as requirements.

### Company Settings (`/settings/company`)

- GET `/settings/company`
  - response:
    ```
    {
      id: number,
      companyName: string,
      address: { street: string; zip: string; city: string; country: string },
      mainContact: { name: string; email: string; phone: string },
      logoUrl?: string | null,
      createdAt?: string,
      updatedAt?: string
    }
    ```

- PUT `/settings/company`
  - body: `Partial<CompanySettings>` (all fields above optional)
  - response: `CompanySettings`

- POST `/settings/company/logo`
  - headers: `Content-Type: multipart/form-data`
  - body: `{ file: File }`
  - response: `{ logoUrl: string }`

Note: During prototype phase, this is stored via a composable
(`useCompanySettings`) that protects browser APIs. Backend should implement the
above contract upon integration.
