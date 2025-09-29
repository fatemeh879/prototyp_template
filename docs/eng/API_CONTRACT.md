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

### Projects (`/projects`)

- GET `/projects`
  - query: `page?, pageSize?, sort?, order?, search?, status?, customerId?, ownerUserId?`
  - response:
    ```
    {
      data: Project[],
      pagination: {
        page: number,
        pageSize: number,
        total: number,
        totalPages: number
      }
    }
    ```

- GET `/projects/:projectId`
  - query: `include?` (comma-separated: `tasks`, `statistics`, `customer`, `owner`)
  - response:
    ```
    {
      project: Project,
      tasks?: Task[],
      statistics?: {
        totalTasks: number,
        todayTasks: number,
        weekTasks: number,
        overdueTasks: number
      }
    }
    ```

- POST `/projects`
  - body:
    ```
    {
      projectName: string,
      customerId: string,
      description?: string,
      startDate?: string,
      estimatedEndDate?: string,
      ownerUserId: string,
      status?: 'inquiry' | 'quote' | 'delivery' | 'completed',
      quoteId?: string
    }
    ```
  - response: `Project`

- PUT `/projects/:projectId`
  - body: `Partial<Project>` (any field from POST body)
  - response: `Project`

- DELETE `/projects/:projectId`
  - response: `boolean`

- PUT `/projects/:projectId/status`
  - body: `{ status: 'inquiry' | 'quote' | 'delivery' | 'completed' }`
  - response: `Project`

- GET `/projects/statistics`
  - query: `customerId?, dateRange?, ownerUserId?`
  - response:
    ```
    {
      totalProjects: number,
      byStatus: { inquiry: number, quote: number, delivery: number, completed: number },
      byCustomer: Record<string, number>,
      overallTaskStats: {
        total: number,
        completed: number,
        overdue: number
      }
    }
    ```

### Tasks (`/tasks`)

- GET `/tasks`
  - query: `page?, pageSize?, sort?, order?, search?, projectId?, status?, priority?, assigneeUserId?, dueDateFrom?, dueDateTo?`
  - response:
    ```
    {
      data: Task[],
      pagination: {
        page: number,
        pageSize: number,
        total: number,
        totalPages: number
      }
    }
    ```

- GET `/tasks/:taskId`
  - query: `include?` (comma-separated: `project`, `assignee`)
  - response: `Task`

- POST `/tasks`
  - body:
    ```
    {
      projectId: string,
      taskName: string,
      description?: string,
      taskType: 'email' | 'call' | 'meeting' | 'note' | 'task',
      priority: 'low' | 'medium' | 'high' | 'urgent',
      status?: 'inquiry' | 'quote' | 'delivery' | 'completed',
      assigneeUserId: string,
      dueDate?: string,
      estimatedHours?: number
    }
    ```
  - response: `Task`

- PUT `/tasks/:taskId`
  - body: `Partial<Task>` (any field from POST body + `completedDate`)
  - response: `Task`

- DELETE `/tasks/:taskId`
  - response: `boolean`

- GET `/tasks/statistics`
  - query: `projectId?, assigneeUserId?, dateRange?`
  - response:
    ```
    {
      total: number,
      byStatus: Record<string, number>,
      byPriority: Record<string, number>,
      byAssignee: Record<string, number>,
      overdue: number,
      dueToday: number,
      dueThisWeek: number
    }
    ```

The `Project` and `Task` types should reflect the interfaces defined in `src/types/domain/entities.ts`.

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

### Page Management (`/pages`)

- GET `/pages`
  - query: `page?, pageSize?, status?, category?, search?, tags[], createdBy?`
  - response:
    ```
    {
      data: Page[],
      pagination: {
        page: number,
        pageSize: number,
        total: number,
        totalPages: number
      }
    }
    ```

- GET `/pages/:id`
  - response: `Page | null`

- GET `/pages/slug/:slug`
  - response: `Page | null`

- POST `/pages`
  - body: `CreatePageRequest`
  - response: `Page`

- PUT `/pages/:id`
  - body: `Partial<UpdatePageRequest>`
  - response: `Page`

- DELETE `/pages/:id`
  - response: `boolean`

- PUT `/pages/:id/publish`
  - response: `Page`

- PUT `/pages/:id/archive`
  - response: `Page`

- GET `/pages/templates`
  - response: `PageTemplate[]`

- GET `/pages/stats`
  - response:
    ```
    {
      total: number,
      published: number,
      draft: number,
      archived: number,
      byCategory: Record<string, number>
    }
    ```

- GET `/pages/search?q=query`
  - response: `Page[]`

The `Page` type includes layout data with positioned components from the PageBuilder.
During prototype phase, pages are stored in `src/assets/data/pages.json`.
