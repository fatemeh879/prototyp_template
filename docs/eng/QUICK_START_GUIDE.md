# 🚀 MoxMaster Quick Start Guide for New Users

**MoxMaster** is your tool for rapid prototype development together with AI.
This guide shows you exactly how to get started in 5 minutes.

## 📋 What is MoxMaster?

- **Prototype tool** for frontend development without backend
- **AI-driven** development via Cursor and other AI tools
- **Vue 3 + TypeScript** with modern stack (Vite, Tailwind, shadcn/ui)
- **Backend-ready** with clear API contracts for later integration

## 🎯 How it works

### 1. You write requirements → 2. AI plans → 3. AI builds → 4. You get working prototype

```mermaid
graph LR
    A[You: Write requirements] --> B[AI: Creates plan]
    B --> C[AI: Develops code]
    C --> D[You: Test prototype]
    D --> E[Ready for backend]
```

## 🏁 Quick Start (5 minutes)

### Step 1: Describe what you want to build

Open `docs/REQUIREMENTS.md` and write:

```markdown
### 0. Summary

- Purpose: I want to build a simple customer registry
- Primary users: Sales people and administrators
- Main goals: List customers, edit customer info, search/filter

### 2. Functional requirements

- REQ-101: List all customers with name, city, status
- REQ-102: Show detail view for a customer with contact info
- REQ-103: Create new customer and edit existing
- REQ-104: Search customers by name and filter by city
```

### Step 2: Tell AI what you want

Tell the AI:

> "I have filled in REQUIREMENTS.md. Can you create a project plan and start
> implementing a customer registry according to the requirements?"

### Step 3: Let AI work

The AI will automatically:

- ✅ Create project plan in `PROJECT_PLAN.md`
- ✅ Break down into tasks in `TASKS.md`
- ✅ Define API contracts in `API_CONTRACT.md`
- ✅ Create TypeScript types for `Customer`
- ✅ Build `CustomerList.vue` and `CustomerDetail.vue`
- ✅ Implement search/filter functionality
- ✅ Add mock data in JSON files

### Step 4: Test your prototype

```bash
npm install
npm run dev
```

Open `http://localhost:5173` - your prototype is ready!

## 📁 Understanding the file structure

### You only need to know this:

| File/Folder            | What it does                                                   | Who updates |
| ---------------------- | -------------------------------------------------------------- | ----------- |
| `docs/REQUIREMENTS.md` | ⭐ **YOUR STARTING POINT** - Write here what you want to build | You         |
| `src/pages/`           | All pages in the application                                   | AI          |
| `src/assets/data/`     | JSON mock data (customers.json, etc.)                          | AI          |
| `docs/API_CONTRACT.md` | Endpoints for backend developer                                | AI          |
| `docs/SUMMARY.md`      | What was done lately (for new AI session)                      | AI          |

### Everything else is handled by AI automatically! 🤖

## 💡 Tips for best results

### ✅ Good requirement descriptions:

```markdown
- REQ-101: List products with columns: Name, Price, Category, Stock Status
  - [ ] Sorting on all columns
  - [ ] Search by product name
  - [ ] Filter by category and stock status
```

### ❌ Avoid vague descriptions:

```markdown
- REQ-101: Handle products // Too vague!
```

### 🎨 Common prototypes you can build:

**Simple (1-2 hours):**

- Customer registry with contact info
- Product catalog with categories
- User management with roles
- Simple invoicing

**Medium complexity (half day):**

- CRM with customers + deals + activities
- Project management with tasks + time reports
- Inventory management with in/out deliveries
- Booking system with calendar function

**Complex (1-2 days):**

- E-commerce platform with shopping cart
- ERP system with finance + inventory + customers
- Learning Management System
- Complete administrative systems

## 🔄 Iterative development

### When you want to add more:

1. **Update requirements**: Add new REQ-### in `REQUIREMENTS.md`
2. **Tell AI**: "I have added REQ-105, can you implement it?"
3. **AI develops**: Automatic update of plan, code and contracts
4. **Test**: New functionality is available immediately

### Example - adding reports:

```markdown
### In REQUIREMENTS.md, add:

- REQ-105: Create customer report with sales statistics
  - [ ] Show total sales per customer
  - [ ] Filter by time period
  - [ ] Export to CSV
```

Say: _"Can you implement REQ-105 for customer reports?"_

## 🚀 From prototype to production

### When the prototype is ready:

1. **Show to stakeholders** - Get feedback on function and design
2. **Deliver to backend developer** - All endpoints are in `API_CONTRACT.md`
3. **Build real backend** - Follow exactly the same contract
4. **Connect** - Set `VITE_API_BASE_URL` to your backend

### The API contract is your goldmine! 💰

Backend developer gets exact specification:

```markdown
POST /customers body: { name: string; email: string; city: string } response: {
id: number; name: string; email: string; city: string }
```

## 🆘 Need help?

### If AI doesn't understand:

1. **Be more specific** in requirements
2. **Give examples** of what you want to see
3. **Reference existing code**: "Build like UserList.vue but for products"

### If something doesn't work:

1. **Check SUMMARY.md** - What was done lately?
2. **Update REQUIREMENTS.md** - Clarify what should happen
3. **Tell AI**: "Something is wrong with X, can you fix it?"

### Common AI commands:

- _"Implement all requirements in REQUIREMENTS.md"_
- _"Create a project plan for this"_
- _"Add search/filter functionality"_
- _"Fix the design to match the ListPage template"_
- _"Create API contract for backend developer"_

## 🎉 You're ready!

**Remember**: MoxMaster is about getting quick results. Write your requirements,
let AI work, test and iterate. In a few hours you have a working prototype that
can be shown to stakeholders and used as specification for backend development.

**Start now**: Open `docs/REQUIREMENTS.md` and describe what you want to build!
🚀

---

_For technical details, read `docs/DEVELOPMENT.md`_ _For project overview, read
`docs/README.md`_
