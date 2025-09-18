# 🚀 MoxMaster Lathund för Nya Användare

**MoxMaster** är ditt verktyg för snabb prototyputveckling tillsammans med AI.
Denna lathund visar dig exakt hur du kommer igång på 5 minuter.

## 📋 Vad är MoxMaster?

- **Prototypverktyg** för frontend-utveckling utan backend
- **AI-driven** utveckling via Cursor och andra AI-verktyg
- **Vue 3 + TypeScript** med modern stack (Vite, Tailwind, shadcn/ui)
- **Backend-redo** med tydliga API-kontrakt för senare integration

## 🎯 Så här fungerar det

### 1. Du skriver krav → 2. AI planerar → 3. AI bygger → 4. Du får fungerande prototyp

```mermaid
graph LR
    A[Du: Skriv krav] --> B[AI: Skapar plan]
    B --> C[AI: Utvecklar kod]
    C --> D[Du: Testar prototyp]
    D --> E[Redo för backend]
```

## 🏁 Snabbstart (5 minuter)

### Steg 1: Beskriv vad du vill bygga

Öppna `docs/REQUIREMENTS.md` och skriv:

```markdown
### 0. Sammanfattning

- Syfte: Jag vill bygga ett enkelt kundregister
- Primära användare: Säljare och administratörer
- Viktigaste målen: Lista kunder, redigera kundinfo, sök/filtrera

### 2. Funktionella krav

- REQ-101: Lista alla kunder med namn, ort, status
- REQ-102: Visa detaljvy för en kund med kontaktinfo
- REQ-103: Skapa ny kund och redigera befintlig
- REQ-104: Sök kunder på namn och filtrera på ort
```

### Steg 2: Berätta för AI vad du vill

Säg till AI:en:

> "Jag har fyllt i REQUIREMENTS.md. Kan du skapa en projektplan och börja
> implementera ett kundregister enligt kraven?"

### Steg 3: Låt AI:n jobba

AI:n kommer automatiskt att:

- ✅ Skapa projektplan i `PROJECT_PLAN.md`
- ✅ Bryta ner i tasks i `TASKS.md`
- ✅ Definiera API-kontrakt i `API_CONTRACT.md`
- ✅ Skapa TypeScript-typer för `Customer`
- ✅ Bygga `CustomerList.vue` och `CustomerDetail.vue`
- ✅ Implementera sök/filter-funktionalitet
- ✅ Lägga till mockdata i JSON-filer

### Steg 4: Testa din prototyp

```bash
npm install
npm run dev
```

Öppna `http://localhost:5173` - din prototyp är redo!

## 📁 Förstå filstrukturen

### Du behöver bara veta detta:

| Fil/Mapp               | Vad det gör                                         | Vem som uppdaterar |
| ---------------------- | --------------------------------------------------- | ------------------ |
| `docs/REQUIREMENTS.md` | ⭐ **DIN STARTPUNKT** - Skriv här vad du vill bygga | Du                 |
| `src/pages/`           | Alla sidor i applikationen                          | AI                 |
| `src/assets/data/`     | JSON-mockdata (kunder.json, etc.)                   | AI                 |
| `docs/API_CONTRACT.md` | Endpoints för backend-utvecklaren                   | AI                 |
| `docs/SUMMARY.md`      | Vad som gjorts senast (för ny AI-session)           | AI                 |

### Allt annat sköter AI:n automatiskt! 🤖

## 💡 Tips för bästa resultat

### ✅ Bra krav-beskrivningar:

```markdown
- REQ-101: Lista produkter med kolumner: Namn, Pris, Kategori, Lagerstatus
  - [ ] Sortering på alla kolumner
  - [ ] Sök på produktnamn
  - [ ] Filter på kategori och lagerstatus
```

### ❌ Undvik vaga beskrivningar:

```markdown
- REQ-101: Hantera produkter // För vagt!
```

### 🎨 Vanliga prototyper du kan bygga:

**Enkla (1-2 timmar):**

- Kundregister med kontaktinfo
- Produktkatalog med kategorier
- Användarhantering med roller
- Enkel fakturering

**Medelkomplexa (halv dag):**

- CRM med kunder + deals + aktiviteter
- Projekthantering med tasks + tidsrapporter
- Lagerhantering med in/utleveranser
- Bokningssystem med kalenderfunktion

**Komplexa (1-2 dagar):**

- E-handelsplattform med varukorg
- ERP-system med ekonomi + lager + kunder
- Learning Management System
- Kompletta administrativa system

## 🔄 Iterativ utveckling

### När du vill lägga till mer:

1. **Uppdatera krav**: Lägg till nya REQ-### i `REQUIREMENTS.md`
2. **Berätta för AI**: "Jag har lagt till REQ-105, kan du implementera det?"
3. **AI utvecklar**: Automatisk uppdatering av plan, kod och kontrakt
4. **Testa**: Ny funktionalitet är tillgänglig direkt

### Exempel - lägga till rapporter:

```markdown
### I REQUIREMENTS.md, lägg till:

- REQ-105: Skapa kundrapport med försäljningsstatistik
  - [ ] Visa total försäljning per kund
  - [ ] Filtrera på tidsperiod
  - [ ] Exportera till CSV
```

Säg: _"Kan du implementera REQ-105 för kundrapporter?"_

## 🚀 Från prototyp till production

### När prototypen är klar:

1. **Visa för stakeholders** - Få feedback på funktion och design
2. **Leverera till backend-utvecklare** - Alla endpoints finns i
   `API_CONTRACT.md`
3. **Bygg riktigt backend** - Följ exakt samma kontrakt
4. **Koppla ihop** - Sätt `VITE_API_BASE_URL` till din backend

### API-kontraktet är din guldgruva! 💰

Backend-utvecklaren får exakt specifikation:

```markdown
POST /customers body: { name: string; email: string; city: string } response: {
id: number; name: string; email: string; city: string }
```

## 🆘 Behöver du hjälp?

### Om AI:n inte förstår:

1. **Var mer specifik** i kraven
2. **Ge exempel** på vad du vill se
3. **Referera befintlig kod**: "Bygg som UserList.vue men för produkter"

### Om något inte fungerar:

1. **Kolla SUMMARY.md** - Vad gjordes senast?
2. **Uppdatera REQUIREMENTS.md** - Förtydliga vad som ska hända
3. **Säg till AI:n**: "Något är fel med X, kan du fixa det?"

### Vanliga AI-kommandon:

- _"Implementera alla krav i REQUIREMENTS.md"_
- _"Skapa en projektplan för detta"_
- _"Lägg till sök/filter-funktionalitet"_
- _"Fixa designen så den matchar ListPage-mallen"_
- _"Skapa API-kontrakt för backend-utvecklaren"_

## 🎉 Du är redo!

**Kom ihåg**: MoxMaster handlar om att få snabba resultat. Skriv dina krav, låt
AI:n jobba, testa och iterera. På några timmar har du en fungerande prototyp som
kan visas för stakeholders och användas som specifikation för
backend-utveckling.

**Börja nu**: Öppna `docs/REQUIREMENTS.md` och beskriv vad du vill bygga! 🚀

---

_För tekniska detaljer, läs `docs/DEVELOPMENT.md`_ _För projektöversikt, läs
`docs/README.md`_
