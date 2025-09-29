### API-kontrakt (prototyp → backend)

Detta dokument definierar förväntade endpoints, payloads och svar som frontenden
bygger mot. Under prototypfasen hämtas data ofta från `src/assets/data/`, men
kontraktet ska vara stabilt så att backend kan implementera samma gränssnitt.

Base URL konfigureras via `VITE_API_BASE_URL`. Standard är `/api`.

### Autentisering (`/auth`)

- POST `/auth/login`
  - body: `{ email: string; password: string }`
  - response:
    `{ user: { id: number; name: string; email: string; role: string }, token: string, refreshToken?: string, expiresIn?: number }`

- POST `/auth/logout`
  - headers: `Authorization: Bearer <token>` (valfritt)
  - response: `boolean`

- GET `/auth/me`
  - headers: `Authorization: Bearer <token>`
  - response: `{ id: number; name: string; email: string; role: string }` (kan
    utökas med `permissionGroup`)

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

### Användare (`/users`)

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
  - body: `{ roller: string[] }`
  - response: `User`

- PUT `/users/:id/units`
  - body: `{ enheter: string[] }`
  - response: `User`

Typen `User` ska spegla `src/types/entities.ts` och kan utökas med
`permissionGroup` som i JSON-exemplet under
`src/assets/data/permissionGroups.json`.

### Felformat

Vid fel svarar API:t med HTTP-koder och valfritt JSON-innehåll:

```
{ "message": string }
```

Frontenden mappar typade felkoder internt (se `HttpClient.getErrorCode`).

> Exempel på domänspecifika kontrakt (t.ex. kundregister) finns i `EXAMPLES.md`.
> Använd dem som referens, inte som krav.

### Kunder (`/customers`)

- GET `/customers`
  - query: `page?, pageSize?, sort?, order?, search?`
  - response:
    ```
    {
      data: Customer[],
      pagination: { page: number; pageSize: number; total: number; totalPages: number }
    }
    ```

- GET `/customers/:id`
  - response: `Customer | null`

- GET `/customers/sync`
  - headers: `Authorization: Bearer <token>`
  - response: `{ synced: number; errors: string[] }`
  - Synkroniserar kunder från Visma.net

Typen `Customer`:

```
{
  customerId: string,
  customerName: string,
  customerNumber: string,
  syncedAt?: string
}
```

### Offerter (`/quotes`)

- GET `/quotes`
  - query: `customerId?, page?, pageSize?`
  - response:
    ```
    {
      data: Quote[],
      pagination: { page: number; pageSize: number; total: number; totalPages: number }
    }
    ```

- GET `/quotes/:id`
  - response: `Quote | null`

- GET `/quotes/sync`
  - headers: `Authorization: Bearer <token>`
  - response: `{ synced: number; errors: string[] }`
  - Synkroniserar offerter från Visma.net

Typen `Quote`:

```
{
  quoteId: string,
  quoteNumber: string,
  customerId: string,
  syncedAt?: string
}
```

### Aktiviteter (`/activities`)

- GET `/activities`
  - query:
    `page?, pageSize?, sort?, order?, search?, customerId?, quoteId?, status?, activityType?, ownerUserId?, dateFrom?, dateTo?, followUpDateFrom?, followUpDateTo?`
  - response:
    ```
    {
      data: Activity[],
      pagination: { page: number; pageSize: number; total: number; totalPages: number }
    }
    ```

- GET `/activities/:id`
  - response: `Activity | null`

- POST `/activities`
  - headers: `Authorization: Bearer <token>`
  - body: `CreateActivityRequest`
  - response: `Activity`

- PUT `/activities/:id`
  - headers: `Authorization: Bearer <token>`
  - body: `UpdateActivityRequest`
  - response: `Activity`

- DELETE `/activities/:id`
  - headers: `Authorization: Bearer <token>`
  - response: `boolean`

- GET `/activities/kanban`
  - query: `ownerUserId?, search?`
  - response:
    ```
    {
      inquiry: Activity[],
      quote: Activity[],
      delivery: Activity[],
      completed: Activity[]
    }
    ```

- PUT `/activities/:id/status`
  - headers: `Authorization: Bearer <token>`
  - body: `{ status: 'inquiry' | 'quote' | 'delivery' | 'completed' }`
  - response: `Activity`

- GET `/activities/tasks`
  - query: `period: 'today' | 'week', ownerUserId?, all?`
  - response: `Activity[]`

Typen `Activity`:

```
{
  activityId: string,
  customerId: string,
  quoteId?: string | null,
  activityType: 'email' | 'call' | 'meeting' | 'note' | 'task',
  title: string,
  description?: string | null,
  date: string,
  followUpDate?: string | null,
  ownerUserId: string,
  status: 'inquiry' | 'quote' | 'delivery' | 'completed',
  createdAt: string,
  updatedAt: string,
  customer: Customer,
  quote?: Quote | null,
  owner: User
}
```

Typen `CreateActivityRequest`:

```
{
  customerId: string,
  quoteId?: string | null,
  activityType: 'email' | 'call' | 'meeting' | 'note' | 'task',
  title: string,
  description?: string | null,
  date: string,
  followUpDate?: string | null,
  status?: 'inquiry' | 'quote' | 'delivery' | 'completed'
}
```

Typen `UpdateActivityRequest`:

```
{
  customerId?: string,
  quoteId?: string | null,
  activityType?: 'email' | 'call' | 'meeting' | 'note' | 'task',
  title?: string,
  description?: string | null,
  date?: string,
  followUpDate?: string | null,
  status?: 'inquiry' | 'quote' | 'delivery' | 'completed'
}
```

### Företagsinställningar (`/settings/company`)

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
  - body: `Partial<CompanySettings>` (alla fält ovan valfria)
  - response: `CompanySettings`

- POST `/settings/company/logo`
  - headers: `Content-Type: multipart/form-data`
  - body: `{ file: File }`
  - response: `{ logoUrl: string }`

Notera: Under prototypfas lagras detta via en composable (`useCompanySettings`)
som skyddar webbläsar-API:n. Backend ska implementera ovanstående kontrakt vid
integration.
