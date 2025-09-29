### Projektplan - Customer Activity & Delivery Tracking System

### Mål och scope

- Övergripande mål: Skapa ett minimalt system som kompleterar Visma.net för
  spårning av kundaktiviteter, offerter och leveranser med fokus på uppgifter
  och uppföljning
- Avgränsningar:
  - Endast befintliga kunder (ej prospekt/suspect-stadier)
  - Minimal CRM-funktionalitet - fokus på aktivitetsspårning
  - Integration med Visma.net för grunddata
  - Fas 1: Grundfunktionalitet utan Outlook-integration

### Milstolpar

- M1: Grundläggande prototyp (Vecka 1) — leverabler: Datamodeller, mockdata,
  grundläggande UI-struktur
- M2: Kärnfunktionalitet (Vecka 2-3) — leverabler: Aktivitetshantering,
  Kanban-board, uppgiftslistor
- M3: Integration och polish (Vecka 4) — leverabler: Visma.net-integration,
  komplett UI, prestanda-optimering

### Leverabler per milstolpe

- M1:
  - TypeScript-typer för Customer, Quote, Activity, User
  - JSON-mockdata för prototyp
  - Grundläggande sidstruktur (Dashboard, ActivityForm, ActivityList)
  - API-kontrakt definierat
  - Navigation och routing

- M2:
  - Komplett aktivitetshantering (CRUD)
  - Kanban-board med drag-and-drop
  - Uppgiftslistor med filter (Today/Week, All/My)
  - Sök- och filterfunktionalitet
  - Aktivitetsformulär med validering

- M3:
  - Visma.net-integration för kunder och offerter
  - Prestanda-optimering för stora datamängder
  - Rollbaserad säkerhet
  - Komplett responsiv design
  - E2E-tester och dokumentation

### Kvalitetsgrindar

- UI i sidor som använder `DetailPage.vue` följer `form-xs`/`label-xs` och
  shadcn-komponenter
- Ingen direkt åtkomst till `localStorage`/`window` utanför composables med
  guards
- Kanban-board presterar väl med 1000+ aktiviteter
- Alla formulär använder shadcn/ui-komponenter med korrekt validering
- API-endpoints följer REST-konventioner och dokumenterat kontrakt
- Responsiv design fungerar på desktop och tablet
- Listor laddar under 1 sekund för upp till 10 000 aktiviteter

### Risker och motåtgärder

- R1: Visma.net API-begränsningar eller otillgänglighet → Implementera robust
  mockdata och fallback-lösningar
- R2: Prestanda vid stora datamängder → Implementera paginering och
  virtualisering tidigt
- R3: Komplexitet i Kanban drag-and-drop → Använd beprövad bibliotek (dnd-kit
  eller liknande)
- R4: Användarförväntningar överstiger scope → Tydlig kommunikation om
  avgränsningar och framtida fas 2

### Teknisk arkitektur

- Frontend: Vue 3 + TypeScript + Vite
- UI: Tailwind CSS + shadcn/ui
- State management: Pinia för global state
- API-integration: HttpClient med BaseService-pattern
- Drag-and-drop: @dnd-kit/sortable för Kanban
- Datum: date-fns för datumhantering

### Kommunikation och beslutslogg

- Viktiga beslut dokumenteras i `DECISIONS.md`
- Tekniska val följer MoxMaster-regler i `DEVELOPMENT.md`
- API-kontrakt uppdateras kontinuerligt i `API_CONTRACT.md`
