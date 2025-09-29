### Kravspecifikation - Customer Activity & Delivery Tracking System

### 0. Sammanfattning

- Syfte: Ett minimalt system för att komplettera Visma.net genom att spåra
  kundrelaterade aktiviteter, offerter och leveranser
- Primära användare: Säljare, projekt-/leveransansvariga, orderhanterare
- Viktigaste målen:
  - Hantera pågående diskussioner med befintliga kunder
  - Spåra aktiviteter kopplade till kunder, offerter och ordrar
  - Tillhandahålla enkel Kanban-workflow och dagliga/veckovisa uppgiftslistor
  - Integrera med Visma.net för kund- och offert-/orderreferenser

### 1. Affärsmål

- REQ-001: Komplettera Visma.net med aktivitetsspårning för befintliga kunder
- REQ-002: Förbättra uppföljning av kundkommunikation och leveranser
- REQ-003: Ge överblick över pågående aktiviteter via Kanban-board

### 2. Funktionella krav

- REQ-101: Skapa ny aktivitet kopplad till kund och valfri offert — acceptance
  criteria:
  - [ ] Välj kund från Visma.net-lista
  - [ ] Välj aktivitetstyp (Email, Call, Meeting, Note, Task)
  - [ ] Ange datum och uppföljningsdatum
  - [ ] Valfritt länka till offertnummer från Visma

- REQ-102: Kanban-board för aktiviteter — acceptance criteria:
  - [ ] Kolumner: Inquiry → Quote → Delivery → Completed
  - [ ] Drag-and-drop för att flytta aktiviteter mellan stadier
  - [ ] Uppdatera aktivitetsstatus automatiskt vid flytt

- REQ-103: Uppgiftslistor med filter — acceptance criteria:
  - [ ] Visa dagens aktiviteter
  - [ ] Visa veckans aktiviteter
  - [ ] Filter: Alla användare eller Mina aktiviteter
  - [ ] Sortering efter datum och uppföljningsdatum

- REQ-104: Visma.net-integration — acceptance criteria:
  - [ ] Synkronisera kunder (CustomerId, CustomerName, CustomerNumber)
  - [ ] Synkronisera offerter (QuoteId, QuoteNumber, CustomerId)
  - [ ] Minimal dataöverföring (endast namn och nummer)

- REQ-105: Aktivitetshantering — acceptance criteria:
  - [ ] Skapa, redigera och ta bort aktiviteter
  - [ ] Visa aktivitetshistorik per kund
  - [ ] Söka aktiviteter på titel och beskrivning

### 3. Icke-funktionella krav

- REQ-201: Prestanda — Listor ska laddas under 1 sekund för upp till 10 000
  aktiviteter
- REQ-202: Säkerhet — Rollbaserad åtkomst (User = skapa/äga, Admin = alla)
- REQ-203: Användbarhet — Minimalt och intuitivt gränssnitt optimerat för
  hastighet
- REQ-204: Skalbarhet — Ska möjliggöra Outlook-integration i fas 2

### 4. Data och domän

- Entiteter:
  - Customer (från Visma.net): CustomerId, CustomerName, CustomerNumber
  - Quote (från Visma.net): QuoteId, QuoteNumber, CustomerId
  - Activity: ActivityId, CustomerId, QuoteId?, ActivityType, Title,
    Description?, Date, FollowUpDate, OwnerUserId, Status
  - User: UserId, Name, Email, Role

- Relationer:
  - Customer 1:N Activity
  - Quote 1:N Activity (optional)
  - User 1:N Activity (owner)

### 5. API-behov

- Endpoints kopplade till kraven (se `API_CONTRACT.md`):
  - `/customers` - Visma.net-integration
  - `/quotes` - Visma.net-integration
  - `/activities` - CRUD-operationer
  - `/activities/kanban` - Kanban-boarddata
  - `/activities/tasks` - Uppgiftslistor med filter

### 6. UI/UX

- Navigationsflöden:
  - Dashboard → Kanban-board + Uppgiftslistor
  - Aktivitetsformulär (Ny/Redigera)
  - Kundvy med aktivitetshistorik

- Komponentbehov:
  - Kanban-board med drag-and-drop
  - Aktivitetsformulär med datumväljare
  - Filterkontroller för uppgiftslistor
  - Kund- och offertväljare (dropdown/search)

- Formregler: alla inputs/selects använder shadcn-komponenter och klasser
  `form-xs`; labels använder `label-xs`. Inga råa `<input>` i sidor som baseras
  på `DetailPage.vue`.

### 7. Risker och antaganden

- Antaganden:
  - Visma.net API tillgängligt för kund- och offertdata
  - Användare har redan Visma.net-konton och behörigheter
  - Maximal aktivitetsvolym: 10 000 poster

- Risker:
  - Visma.net API-begränsningar eller ändringar
  - Prestanda vid stora datamängder
  - Användare vill ha mer CRM-funktionalitet än planerat
