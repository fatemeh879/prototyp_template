# MoxMaster Prototyp-Template

**MoxMaster** är ett prototypverktyg för snabb frontend-utveckling tillsammans
med AI-modeller i Cursor. Templaten låter dig bygga funktionella prototyper utan
backend men med tydliga API-kontrakt för senare integration.

## Vad är MoxMaster?

- **Prototypverktyg**: Snabb frontend-utveckling med JSON-mockdata
- **AI-driven**: Designad för AI-samarbete via Cursor och liknande verktyg
- **Backend-redo**: Tydliga API-kontrakt för enkel migration till riktig backend
- **Vue 3 + TypeScript**: Modern stack med Vite, Tailwind CSS och shadcn/ui

## Snabbstart för användare

### 1. Starta med dina krav

Öppna `REQUIREMENTS.md` och beskriv vad du vill bygga:

- Vilka funktioner behövs?
- Vilka användare ska använda systemet?
- Vilken data ska hanteras?

### 2. Låt AI:n planera

AI:n kommer att:

- Skapa en projektplan i `PROJECT_PLAN.md`
- Bryta ner arbetet i `TASKS.md`
- Definiera API-kontrakt i `API_CONTRACT.md`

### 3. Iterativ utveckling

För varje iteration uppdateras `SUMMARY.md` så nya AI-sessioner vet vad som
gjorts.

## Projektstruktur

```
src/
├── ui/                   # shadcn/ui designsystem-komponenter
├── assets/data/          # JSON-mockdata för prototyp
├── components/
│   ├── templates/        # Återanvändbara sidmallar
│   ├── common/           # Grundkomponenter (Toast, Loading, etc.)
│   ├── layout/           # Layout-komponenter
│   ├── development/      # Utvecklingsverktyg
│   └── features/         # Funktionsspecifika komponenter
│       ├── auth/         # Autentiseringskomponenter
│       ├── dashboard/    # Dashboard-widgets & diagram
│       ├── users/        # Användarhanteringskomponenter
│       ├── permissions/  # Behörighetshantering
│       ├── company/      # Företagsinställningar
│       └── page-builder/ # Sidbyggarverktyg
├── pages/                # Alla sidor (alltid med StandardHeader)
├── api/                  # HTTP-klient och tjänster
├── types/                # TypeScript-typer och kontrakt
├── composables/          # Vue composables
└── router/               # Routing-konfiguration

docs/
├── README.md             # Denna fil - projektöversikt
├── REQUIREMENTS.md       # ⭐ START HÄR - dina krav och önskemål
├── DEVELOPMENT.md        # Tekniska regler och utvecklingsprocess
├── PROJECT_PLAN.md       # Projektplan och milstolpar
├── TASKS.md              # Konkreta uppgifter
├── API_CONTRACT.md       # API-endpoints för backend-integration
├── SUMMARY.md            # Löpande sammanfattning för AI-kontinuitet
├── DECISIONS.md          # Viktiga beslut och motiveringar
└── TRACEABILITY.md       # Koppling mellan krav, kod och endpoints
```

## Teknisk översikt

### Byggverktyg

- **Vite** + Vue 3 (Composition API, TypeScript)
- **Tailwind CSS** + shadcn/ui för konsistent design
- **Vitest** för enhetstester
- **Playwright** för E2E-tester

### Data och API

- **Prototypfas**: JSON-filer i `src/assets/data/`
- **Integration**: HTTP-klient pekar mot backend via `VITE_API_BASE_URL`
- **Tjänster**: Domänspecifika tjänster som följer REST-kontrakt

### Komponenter och layout

- **Sidmallar**: `ListPage.vue`, `DetailPage.vue`, `ComplexDetailPage.vue` i
  `src/components/templates/`
- **UI-komponenter**: shadcn/ui designsystem i `src/ui/` för formulär, knappar,
  tabeller
- **Navigation**: `StandardHeader.vue` på alla sidor + `NavigationSidebar.vue`
- **Funktionsorganisation**: Komponenter grupperade efter affärsdomän i
  `src/components/features/`

## Från prototyp till backend

1. **Utveckla lokalt**: JSON-data + mockade endpoints
2. **Definiera kontrakt**: API-endpoints dokumenteras i `API_CONTRACT.md`
3. **Sätt backend-URL**: Konfigurera `VITE_API_BASE_URL`
4. **Validera kontrakt**: Testa att backend följer samma endpoints

## Dokumentation

| Fil               | Syfte                       | Vem uppdaterar               |
| ----------------- | --------------------------- | ---------------------------- |
| `REQUIREMENTS.md` | ⭐ Krav och önskemål        | **Du startar**, AI utvecklar |
| `DEVELOPMENT.md`  | Tekniska regler och process | AI + utvecklare              |
| `PROJECT_PLAN.md` | Milstolpar och mål          | AI baserat på krav           |
| `TASKS.md`        | Konkreta uppgifter          | AI                           |
| `API_CONTRACT.md` | Backend-integration         | AI                           |
| `SUMMARY.md`      | Löpande status              | AI efter varje iteration     |
| `DECISIONS.md`    | Viktiga beslut              | AI + utvecklare              |
| `TRACEABILITY.md` | Spårbarhet krav→kod         | AI                           |

## Exempel: Kom igång med kundregister

Så här skulle du kunna börja med ett enkelt kundregister:

### 1. Beskriv dina krav i `REQUIREMENTS.md`:

```
### 2. Funktionella krav
- REQ-101: Lista kunder med kolumner: Namn, Ort, Status, Senast uppdaterad
- REQ-102: Visa kunddetaljer med möjlighet att redigera
- REQ-103: Skapa och ta bort kunder
- REQ-104: Sök och filtrera kunder på namn och ort
```

### 2. AI:n kommer att:

- Skapa `Customer`-typ i `src/types/`
- Skapa `customers.json` i `src/assets/data/`
- Definiera `/customers` endpoints i `API_CONTRACT.md`
- Bygga `CustomerList.vue` och `CustomerDetail.vue`
- Implementera sök/filter-funktionalitet

### 3. Resultat:

- Fungerande kundregister med mockdata
- Tydliga API-kontrakt för backend-utvecklaren
- Testbar prototyp för feedback

## Kom igång nu

1. Öppna `REQUIREMENTS.md`
2. Beskriv vad du vill bygga
3. Låt AI:n ta över!

_För tekniska detaljer och utvecklingsregler, se `DEVELOPMENT.md`_
