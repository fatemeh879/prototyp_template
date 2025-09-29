# Utvecklingsguide för MoxMaster

Denna guide innehåller tekniska regler, återanvändbara mönster och
utvecklingsprocess för AI-driven utveckling i MoxMaster-templaten.

## 🔧 Tekniska regler

### Importer och källor

- **Absoluta importer**: Använd alltid `@`-prefix (inte relativa vägar)
- **Typer**: Använd typer från `src/types/`, duplicera aldrig typer
- **UI-komponenter**: shadcn/ui från `src/ui/` först, sedan mallar från
  `src/components/templates/`
- **Prototypdata**: Läs från `src/assets/data/`, migrera till backend-endpoints
  senare

### Arkitektur och ansvar

- **HttpClient**: Transport (timeouts, retries, headers, felhantering)
- **BaseService<T>**: Standard-CRUD och gemensam logik för domäntjänster
- **Domäntjänster**: i `src/api/services/`, exponerar affärsoperationer enligt
  REST
- **Sidor**: Tunna komponenter i `src/pages/` som använder composables och
  shared/ui-komponenter
- **Typer**: `src/types/` är single source of truth

### UI och designprinciper

- **Textstorlekar**: `text-xs` för tabeller, `text-sm font-medium` för knappar,
  `text-[10px] font-medium text-foreground/80` för labels, `h-8` för inputs
- **Sidmallar**: Använd `ListPage.vue`, `DetailPage.vue`,
  `ComplexDetailPage.vue` som layoutreferenser
- **StandardHeader**: Alla vyer i `@/pages/` ska ha `StandardHeader.vue` överst
- **Navigation**: Baserad på `NavigationSidebar.vue` (hanteras i `App.vue`)
- **Common-komponenter**: `Toast`, `ToastContainer`, `LoadingSpinner`,
  `ErrorBoundary` som första val
- **Tooltips**: Implementera omedelbart med `@/ui/tooltip`
- **Toasts**: Använd `useToast` (ToastContainer redan monterad i `App.vue`)

### Sök- och filterkonsistens (Uppdaterad December 2024)

**KRITISKT**: Använd alltid den standardiserade sök- och filterimplementationen för att bibehålla konsistens över applikationen.

- **Sökimplementering**: Använd `ListPage`-komponentens inbyggda sökfunktionalitet via `search-placeholder` och `search-query` props
- **Filtersystem**: Använd `ViewControls`-komponentens `filters` prop array istället för anpassade filterimplementationer
- **Layoutmönster**: Sök visas till vänster, filter till höger, allt på samma rad
- **Styling**: Använd semantiska CSS-klasser (`form-xs`) enligt projektets typografiregler
- **Tillståndshantering**: Hantera filterändringar genom `@filter-change`-eventet med korrekt nyckel-värde-mappning

**Exempel på implementering**:
```vue
<ListPage
  :search-query="searchQuery"
  search-placeholder="Sök objekt..."
  :filters="filterOptions"
  @update:search-query="searchQuery = $event"
  @filter-change="handleFilterChange"
>
```

**Aldrig**: Skapa anpassade sökinputs eller filterlayouter - använd alltid de etablerade mönstren.

### Dataflöde och API-koppling

- **Prototyp**: Läs från JSON-filer
- **Backend-integration**: Peka `VITE_API_BASE_URL` och verifiera endpoints mot
  `API_CONTRACT.md`
- **Typer i synk**: Ändringar kräver uppdatering av både `src/types/` och
  `API_CONTRACT.md`
- **Filter/sök**: Fullt fungerande från start, koppla UI → `RequestParams` →
  tjänster via `useApiList`

### Säker webbläsar-API-åtkomst (KRITISK)

All åtkomst till `window`, `localStorage`, `document` ska ske bakom skydd:

```ts
// ❌ Dåligt - kan krascha vid SSR
const value = localStorage.getItem('key');

// ✅ Bra
const isBrowser = typeof window !== 'undefined';
const value = isBrowser ? localStorage.getItem('key') : null;

// ✅ Bäst - via composable
import { useCompanySettings } from '@/composables/useCompanySettings';
const { settings } = useCompanySettings();
```

### Temafärger (OBLIGATORISKT)

- Använd tema-tokens: `bg-primary`, `text-primary-foreground`, `bg-secondary`,
  `bg-accent`
- Knappar: `variant="default"` för primära, `variant="secondary"/"ghost"` för
  sekundära
- Undvik hardkodade hex-färger

## 🏗️ Återanvändbara mönster

### 1. Sidlayout i @/pages/ (OBLIGATORISKT)

```vue
<template>
  <StandardHeader title="Min sida" :breadcrumb="breadcrumbItems" />

  <!-- Använd antingen ListPage.vue för listor -->
  <ListPage :data="items" :loading="loading" />

  <!-- Eller DetailPage.vue för detaljer -->
  <DetailPage :main-fields="mainFields" :sidebar-fields="sidebarFields" />
</template>
```

### 2. Lista + filter/sök/sort (OBLIGATORISKT)

```vue
<template>
  <ListPage>
    <template #controls>
      <ViewControls
        v-model:search="searchQuery"
        v-model:filters="activeFilters"
        @update:search="handleSearch"
        @update:filters="handleFilters"
      />
    </template>

    <DataTable
      :columns="columns"
      :data="items"
      :loading="loading"
      @sort="handleSort"
    />

    <PaginationControls v-model:page="currentPage" :total="totalItems" />
  </ListPage>
</template>

<script setup lang="ts">
  import { useApiList } from '@/composables/useApi';

  const { data: items, loading } = useApiList(() =>
    customerService.getAll(params)
  );
</script>
```

### 3. CRUD + mutationer

```vue
<script setup lang="ts">
  import { useApiMutation } from '@/composables/useApi';
  import { useToast } from '@/composables/useToast';

  const { toast } = useToast();

  const { mutate: createCustomer, loading: creating } = useApiMutation(
    customerService.create,
    {
      onSuccess: () => toast.success('Kund skapad'),
      onError: () => toast.error('Kunde inte skapa kund'),
    }
  );

  const { mutate: deleteCustomer } = useApiMutation(customerService.delete, {
    onSuccess: () => toast.success('Kund borttagen'),
    confirmMessage: 'Är du säker på att du vill ta bort denna kund?',
  });
</script>
```

### 4. Formulär i DetailPage

```vue
<template>
  <DetailPage :main-fields="mainFields" :sidebar-fields="sidebarFields">
    <!-- För custom layout, använd slot men följ reglerna -->
    <template #main-content>
      <div class="space-y-4">
        <div>
          <Label class="label-xs">Kundnamn</Label>
          <Input v-model="form.name" class="form-xs" placeholder="Ange namn" />
        </div>

        <div>
          <Label class="label-xs">Status</Label>
          <Select v-model="form.status" class="form-xs">
            <option value="active">Aktiv</option>
            <option value="inactive">Inaktiv</option>
          </Select>
        </div>
      </div>
    </template>
  </DetailPage>
</template>

<script setup lang="ts">
  // Importera shadcn-komponenter för formulär
  import { Input, Select, Label } from '@/ui';
</script>
```

### 5. API-tjänster

```ts
// src/api/services/customer.service.ts
import { BaseService } from './base.service';
import type { Customer, CreateCustomerRequest } from '@/types';

export class CustomerService extends BaseService<Customer> {
  constructor(httpClient: HttpClient) {
    super(httpClient, '/customers');
  }

  // Custom endpoints utöver CRUD
  async getByStatus(status: string): Promise<Customer[]> {
    return this.httpClient.get(`${this.baseUrl}/status/${status}`);
  }
}
```

### 6. Fel och laddning

```vue
<template>
  <ErrorBoundary>
    <LoadingSpinner v-if="loading" />
    <div v-else-if="error" class="error-state">
      {{ error.message }}
    </div>
    <div v-else>
      <!-- Innehåll -->
    </div>
  </ErrorBoundary>
</template>
```

### 7. Validering

```ts
// src/validation/schemas.ts
import { z } from 'zod';

export const customerSchema = z.object({
  name: z.string().min(1, 'Namn krävs'),
  email: z.string().email('Ogiltig e-postadress'),
  status: z.enum(['active', 'inactive']),
});

// I komponenten
const { errors, validate } = useValidation(customerSchema);
```

## 🔄 Utvecklingsprocess

### 1. Initiera/uppdatera krav

- Fyll i/uppdatera `REQUIREMENTS.md` med mål, use cases, datatyper
- Märk varje krav med unikt ID (REQ-###)

### 2. Kontraktscheck (API och typer)

- Säkerställ att nödvändiga typer finns i `src/types/`
- Dokumentera endpoints i `API_CONTRACT.md` för nya/ändrade krav

### 3. Planera

- Lägg milstolpar i `PROJECT_PLAN.md`
- Bryt ner i tasks i `TASKS.md` med koppling till krav-ID

### 4. Implementera

- Skapa/uppdatera tjänster enligt `BaseService<T>`-mönstret
- Använd composables för dataflöde och status
- Bygg UI med shadcn/ui + shared-komponenter
- Följ formregler: shadcn-komponenter med `form-xs`/`label-xs`

### 5. Verifiera

- Bygg och kör lint
- Validera UI manuellt och med tester
- Designparitet-check mot shared-mallar
- Bekräfta endpoints enligt `API_CONTRACT.md`

### 6. Dokumentera och leverera

- Uppdatera `REQUIREMENTS.md` vid förändringar
- Bocka av tasks i `TASKS.md`
- Uppdatera `SUMMARY.md`, `DECISIONS.md`, `TRACEABILITY.md`

## ✅ Leverabler per iteration (AI-checklista)

1. **Krav**: Uppdatera `REQUIREMENTS.md` med nya/ändrade krav
2. **Kontrakt**: Uppdatera `API_CONTRACT.md` om endpoints påverkas
3. **Kod**: Implementera enligt tjänstelager och typer
4. **Plan**: Uppdatera `PROJECT_PLAN.md` om scope ändras
5. **Tasks**: Lägg till/uppdatera tasks i `TASKS.md` med acceptance criteria

## 🔍 Kvalitetskontroll

### Designparitet-checklista

- [ ] Vyer använder shared-mallar (`ListPage`, `DetailPage`,
      `ComplexDetailPage`)
- [ ] `StandardHeader.vue` finns överst på alla sidor
- [ ] Formulär använder shadcn-komponenter med `form-xs`/`label-xs`
- [ ] Inga råa `<input>`-element i sidor
- [ ] Filter/sök fungerar fullt ut från start
- [ ] Toasts används för feedback
- [ ] Tooltips finns på knappar och hjälpfält
- [ ] Webbläsar-API endast via composables med guards

### Acceptance criteria (standard)

- [ ] Funktion exekverar utan fel enligt `API_CONTRACT.md`
- [ ] UI matchar shared-mall och designregler
- [ ] Lint och build passerar utan varningar
- [ ] Designparitet verifierad mot mallar

### Browser-API säkerhet

- [ ] Alla `localStorage`/`window`-anrop via composables
- [ ] Guards: `typeof window !== 'undefined'` före användning
- [ ] Computed-värden i templates, inte direkta funktionsanrop
- [ ] Defaults från `src/assets/data/` vid behov

## 📋 Kodkvalitet

- **Clean Code**: Undvik `any`, använd explicita typer för publika API:er
- **DRY**: Extrahera gemensam logik till composables/utils
- **Single Responsibility**: En funktion = en uppgift
- **Lint**: Följ `eslint.config.js` utan varningar
- **TypeScript**: Strict mode aktiverat

---

_För projektöversikt och snabbstart, se `README.md`_
