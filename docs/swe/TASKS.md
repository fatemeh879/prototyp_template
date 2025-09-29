### Tasklista - Customer Activity & Delivery Tracking System

### Milstolpe 1: Grundläggande prototyp (Vecka 1) ✅

#### Pågående

- [ ] TASK-010: Implementera Visma.net-integration (REQ-104, M3)
  - [ ] VismaService för kund- och offertdata
  - [ ] Synkroniseringslogik med felhantering
  - [ ] Cache-strategi för prestanda
  - [ ] Fallback till mockdata vid API-fel

#### Nästa

- [ ] TASK-011: Avancerad prestanda-optimering (REQ-201, M3)
  - [ ] Lazy loading av aktivitetsdata
  - [ ] Virtualisering för stora listor
  - [ ] Optimerad Kanban-rendering för 100+ kort

### Milstolpe 2: Kärnfunktionalitet (Vecka 2-3)

- [ ] TASK-005: Implementera aktivitetshantering (REQ-101, REQ-105, M2)
  - [ ] ActivityService med BaseService-pattern
  - [ ] CRUD-operationer för aktiviteter
  - [ ] Validering med Zod-schema
  - [ ] Toast-feedback för operationer

- [ ] TASK-006: Bygg aktivitetsformulär (REQ-101, M2)
  - [ ] Kundväljare (searchable dropdown)
  - [ ] Aktivitetstyp-väljare med ikoner
  - [ ] Datumväljare för Date och FollowUpDate
  - [ ] Offertväljare (optional, filtrerad på kund)
  - [ ] Titel och beskrivning-fält
  - [ ] Använd shadcn-komponenter med form-xs/label-xs

- [ ] TASK-007: Skapa Kanban-board (REQ-102, M2)
  - [ ] KanbanBoard.vue-komponent
  - [ ] Drag-and-drop med @dnd-kit/sortable
  - [ ] Kolumner: Inquiry → Quote → Delivery → Completed
  - [ ] Automatisk statusuppdatering vid flytt
  - [ ] Responsiv design för desktop/tablet

- [ ] TASK-008: Implementera uppgiftslistor (REQ-103, M2)
  - [ ] TaskList.vue-komponent
  - [ ] Filter: Today/This Week
  - [ ] Filter: All Users/My Activities
  - [ ] Sortering efter datum och uppföljningsdatum
  - [ ] Kompakt listvy med snabbåtgärder

- [ ] TASK-009: Lägg till sök- och filterfunktionalitet (REQ-105, M2)
  - [ ] Textsök på titel och beskrivning
  - [ ] Filter på aktivitetstyp
  - [ ] Filter på status
  - [ ] Filter på kund
  - [ ] Kombinera med befintliga datum/användarfilter

### Milstolpe 3: Integration och polish (Vecka 4)

- [ ] TASK-010: Implementera Visma.net-integration (REQ-104, M3)
  - [ ] VismaService för kund- och offertdata
  - [ ] Synkroniseringslogik med felhantering
  - [ ] Cache-strategi för prestanda
  - [ ] Fallback till mockdata vid API-fel

- [ ] TASK-011: Prestanda-optimering (REQ-201, M3)
  - [ ] Virtualisering för stora listor
  - [ ] Lazy loading av aktivitetsdata
  - [ ] Optimerad Kanban-rendering
  - [ ] Debounced sök och filter

- [ ] TASK-012: Implementera säkerhet och roller (REQ-202, M3)
  - [ ] Rollbaserad åtkomst (User/Admin)
  - [ ] Ägarskapsfilter för aktiviteter
  - [ ] Säkra API-anrop med auth headers
  - [ ] Användarkontext och permissions

- [ ] TASK-013: UI/UX-polish och responsiv design (REQ-203, M3)
  - [ ] Responsiv Kanban för mobil
  - [ ] Förbättrade laddningstillstånd
  - [ ] Bättre felmeddelanden och empty states
  - [ ] Accessibility-förbättringar
  - [ ] Tooltips och hjälptexter

- [ ] TASK-014: Tester och dokumentation (M3)
  - [ ] Enhetstester för kritiska komponenter
  - [ ] E2E-tester för huvudflöden
  - [ ] Uppdatera SUMMARY.md
  - [ ] Slutlig API-kontrakts-validering

### Klart

- [x] TASK-000: Initiera kravspecifikation och projektplan (REQ-001)
- [x] TASK-001: Skapa TypeScript-typer för domänmodeller (REQ-104, M1)
  - [x] Customer-typ med Visma.net-fält
  - [x] Quote-typ med minimal data
  - [x] Activity-typ med alla fält och status-enum
  - [x] ActivityUser-typ för ägarskap och roller
- [x] TASK-002: Skapa JSON-mockdata för prototyp (REQ-104, M1)
  - [x] customers.json med 20+ testkunder
  - [x] quotes.json med 30+ testofferter
  - [x] activities.json med 20+ testaktiviteter
  - [x] activity-users.json med olika roller
- [x] TASK-003: Definiera API-kontrakt (REQ-104, M1)
  - [x] Aktivitets-endpoints (/activities, /activities/kanban,
        /activities/tasks)
  - [x] Kund-endpoints för Visma-integration
  - [x] Offert-endpoints för Visma-integration
  - [x] Dokumentera request/response-format
- [x] TASK-004: Skapa grundläggande sidstruktur (REQ-101, M1)
  - [x] ActivityDashboard.vue med StandardHeader och statistik
  - [x] ActivityForm.vue (DetailPage-baserad)
  - [x] ActivityList.vue (ListPage-baserad)
  - [x] Routing-konfiguration och navigation
- [x] TASK-005: Implementera aktivitetshantering (REQ-101, REQ-105, M2)
  - [x] ActivityService med BaseService-pattern
  - [x] CRUD-operationer för aktiviteter
  - [x] Validering med egen validering (ej Zod)
  - [x] Toast-feedback för operationer
- [x] TASK-006: Bygg aktivitetsformulär (REQ-101, M2)
  - [x] Kundväljare (dropdown med alla kunder)
  - [x] Aktivitetstyp-väljare
  - [x] Datumväljare för Date och FollowUpDate
  - [x] Offertväljare (optional, filtrerad på kund)
  - [x] Titel och beskrivning-fält
  - [x] Använd shadcn-komponenter med form-xs/label-xs
- [x] TASK-007-BASIC: Skapa grundläggande Kanban-board (REQ-102, M2)
  - [x] ActivityKanbanBoard.vue-komponent
  - [x] Kolumner: Inquiry → Quote → Delivery → Completed
  - [x] Grundläggande statusuppdatering vid klick
  - [x] Responsiv design för desktop/tablet
- [x] TASK-008: Implementera uppgiftslistor (REQ-103, M2)
  - [x] ActivityTaskList.vue-komponent
  - [x] Filter: Today/This Week
  - [x] Dashboard-integration med statistik
  - [x] Kompakt listvy med statusbadges
- [x] TASK-009: Lägg till sök- och filterfunktionalitet (REQ-105, M2)
  - [x] Textsök på titel och beskrivning
  - [x] Filter på aktivitetstyp
  - [x] Filter på status
  - [x] Filter på användare
  - [x] Kombinera med datum/användarfilter
- [x] TASK-007: Förbättra Kanban-board med drag-and-drop (REQ-102, M2)
  - [x] Drag-and-drop med vuedraggable (Vue-kompatibel)
  - [x] Visuell feedback vid dragning
  - [x] Automatisk statusuppdatering
  - [x] Smooth animationer och ghost effects
- [x] TASK-011-PARTIAL: Grundläggande prestanda-optimering (REQ-201, M3)
  - [x] Debounced sök och filter (500ms delay)
  - [x] Optimerad re-rendering med computed properties
  - [x] Sökindikator för användarfeedback
- [x] BUGFIX: Lösning av komponentfel (M2)
  - [x] Fixat saknade required props i ActivityList
  - [x] Rensade Vite-cache från gamla @dnd-kit-beroenden
  - [x] Korrigerat ListPage prop-bindningar (title, totalItems, currentPage,
        itemsPerPage)
  - [x] Lagt till korrekt pagination-hantering
- [x] TASK-013: UI/UX-polish och responsiv design (REQ-203, M3)
  - [x] Responsiv Kanban för mobil med tabs-interface
  - [x] Touch-optimerade knappar och interaktioner
  - [x] Mobilanpassade filter och sökfält
  - [x] Förbättrad layout för desktop och mobil
  - [x] Accessibility-förbättringar med touch-manipulation
- [x] TASK-014: Implementera radklick-navigation (REQ-105, M2)
  - [x] Klickbara rader i aktivitetslista
  - [x] Navigation till detaljsida vid radklick
  - [x] Visuella indikatorer för klickbara rader
  - [x] Fungerar tillsammans med befintliga edit/delete-knappar
- [x] TASK-015: Standardisera headers över alla sidor (REQ-203, M2)
  - [x] Korrigerat breadcrumbs-prop från `:breadcrumb` till `:breadcrumbs`
  - [x] Standardiserat breadcrumb-struktur med `to` och `isCurrentPage`
  - [x] Fixat saknade breadcrumbs-definition i Dashboard.vue
  - [x] Konsekvent användning av StandardHeader-komponenten
  - [x] Korrigerat sidrubrik från "Documents" till "Dashboard"
- [x] TASK-016: Implementera Kanban-kort klicknavigation (REQ-102, M2)
  - [x] Lagt till @click-handler på ActivityKanbanCard
  - [x] Event-propagering med @click.stop på status-knappar
  - [x] Vidarebefordrat card-click event genom ActivityKanbanBoardVue
  - [x] Navigation till aktivitetsdetaljer från ActivityDashboard
  - [x] Fungerar på både mobil och desktop-versioner
- [x] BUGFIX: Lösning av navigationsfel och dynamiska imports (M2)
  - [x] Fixat ActivityDashboard.vue syntax-fel med ogiltig sluttagg
  - [x] Lagt till saknade currentPage och pageSize i ActivityList.vue
  - [x] Löst Dashboard.vue dubbeldeklaration av breadcrumbs
  - [x] Rensat Vite-cache för att lösa dynamiska import-fel
- [x] TASK-017: UI-förbättringar för aktivitetslista (REQ-101, M2)
  - [x] Lagt till "New Activity"-knapp överst i aktivitetslistan
  - [x] Tagit bort duplicerad header (behållit StandardHeader)
  - [x] Förbättrad användarupplevelse med tydlig åtgärdsknapp
  - [x] Konsistent design med övriga sidor
- [x] TASK-018: Integrerat formulär för ny aktivitet (REQ-101, M2)
  - [x] Tagit bort /activities/new route från router
  - [x] Integrerat utbyggbart formulär i aktivitetslistan
  - [x] Lagt till toggle-funktionalitet för att visa/dölja formulär
  - [x] Implementerat komplett formulär med kund-, typ-, titel-, beskrivning-
        och datumfält
  - [x] Uppdaterat navigation för att använda inline-formulär istället
  - [x] Tagit bort "New Activity"-navigationsitem från sidebar
- [x] TASK-019: Använd ListPage addActions prop (REQ-101, M2)
  - [x] Ersatt custom New Activity-knapp med ListPage addActions prop
  - [x] Behållit inline-formulär funktionalitet med addActions integration
  - [x] Implementerat navigation till detaljsida efter att ha skapat ny
        aktivitet
  - [x] Uppdaterat ActionButton-typer för korrekt TypeScript-stöd
  - [x] Integrerat med ViewControls-komponentens addActions-system

### Relevanta filer

#### ✅ Skapade komponenter och sidor

- `src/pages/ActivityDashboard.vue` - Huvuddashboard med statistik och Kanban
- `src/pages/ActivityList.vue` - Lista med sök och filter
- `src/pages/ActivityForm.vue` - Formulär för skapa/redigera aktiviteter
- `src/components/features/activities/ActivityKanbanBoard.vue` - Grundläggande
  Kanban
- `src/components/features/activities/ActivityKanbanBoardVue.vue` - Vue
  drag-and-drop Kanban
- `src/components/features/activities/ActivityKanbanCard.vue` - Kanban-kort
- `src/components/features/activities/ActivityTaskList.vue` - Uppgiftslista
- `src/components/features/activities/ActivityStatCard.vue` - Statistikkort

#### ✅ API och tjänster

- `src/api/services/activity.service.ts` - Aktivitetstjänst med BaseService
- `src/api/services/customer.service.ts` - Kundtjänst för Visma-integration
- `src/api/services/quote.service.ts` - Offerttjänst för Visma-integration
- `src/api/services/activity-mock.service.ts` - Mock-tjänst för utveckling
- `src/api/services/activity-service-factory.ts` - Tjänstefabrik

#### ✅ Composables och verktyg

- `src/composables/useActivityService.ts` - Aktivitetstjänst-composable
- `src/composables/useActivityStatistics.ts` - Statistik-composable
- `src/composables/useSimpleValidation.ts` - Validering utan externa beroenden
- `src/composables/useDebounce.ts` - Debounce-funktionalitet och sök-optimering

#### ✅ Typer och mockdata

- `src/types/domain/entities.ts` - Utökad med Activity, Customer, Quote
- `src/types/domain/enums.ts` - Utökad med ActivityType, ActivityStatus
- `src/assets/data/customers.json` - 20 testkunder
- `src/assets/data/quotes.json` - 30 testofferter
- `src/assets/data/activities.json` - 20 testaktiviteter
- `src/assets/data/activity-users.json` - 6 testanvändare

#### ✅ Routing och navigation

- `src/router/routes.ts` - Utökad med aktivitetsrutter
- `src/router/navigation.ts` - Utökad med aktivitetsnavigation

### Acceptance criteria

- ✅ Funktion exekverar utan fel och följer `API_CONTRACT.md`
- ✅ UI matchar shared-mall och designregler (textstorlekar, höjder, states)
- ✅ Sidor som använder `DetailPage.vue` använder shadcn-komponenter med
  `form-xs`/`label-xs`
- ✅ Kanban drag-and-drop fungerar smidigt med @dnd-kit
- ✅ Debounced sök för bättre prestanda
- ✅ Responsiv design fungerar på desktop, tablet och mobil
- ✅ Mobile-first design med tabs för Kanban
- ✅ Touch-optimerade interaktioner
- ✅ Klickbara tabellrader med navigation till detaljsidor
- ✅ Klickbara Kanban-kort med navigation till aktivitetsdetaljer
- ✅ Standardiserade headers med korrekt breadcrumb-navigation
- ✅ Alla formulär har korrekt validering och felhantering
- ✅ Lint och build passerar utan varningar
- ✅ Designparitet verifierad mot `ListPage.vue`, `DetailPage.vue`
- ✅ Toast-meddelanden för alla användaråtgärder
- ✅ BaseService-pattern för API-integration
