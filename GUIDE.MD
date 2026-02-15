# 🧭 Development Guide (GUIDE.md)

This document outlines the **development workflow, vision, and technical decisions** behind the **FinTrack AI Dashboard**. It serves as a guide for understanding the project's evolution and structure.

## 🌟 Project Vision

**FinTrack** aims to simplify personal finance tracking by combining the immediacy of a simple spreadsheet with the intelligence of modern AI. The goal for this project was to:
1.  **Eliminate Friction**: No login walls, no backend setup, no complex onboarding.
2.  **Enable Intelligence**: Provide *actionable* advice, not just raw numbers, using LLMs (Llama 3.1).
3.  **Ensure Privacy**: Keep data user-owned via Local Storage.

---

## 🛠 Active Development Workflow

Our process follows a disciplined, iterative approach:

### 1. Daily Checklist
-   **Review & Refine**: Check for console errors and UI responsiveness on load.
-   **Feature Branching**: Use dedicated branches for major features (e.g., `feat/dark-mode`, `fix/sidebar-mobile`).
-   **Documentation**: Update `README.md` and `AI_SETUP.md` as features evolve.
-   **Clean Code**: Refactor JS functions into modular blocks (e.g., `setupNavigation`, `renderAll`).

### 2. File Organization Strategy
-   `index.html`: Contains all views (Dashboard, Transactions, Settings) within a single file, toggled via visibility classes (`hidden`). This keeps the app lightweight and fast.
-   `script.js`:
    -   **Constants**: API keys, storage keys, DOM references.
    -   **State**: Transaction array, view management.
    -   **Logic**: Keep business logic (calculations) separate from rendering (DOM manipulation).
    -   **AI Integration**: Handled via `generateAIReport` (async function).

---

## 🐛 Bug Tracking & Known Issues

| ID | Issue Description | Status | Severity | Notes |
|----|-------------------|--------|----------|-------|
| 001 | **Mobile Sidebar**: Navigation links overlap content. | Fixed | High | Adjusted `z-index` and margin logic. |
| 002 | **AI Rate Limits**: API calls fail if spammed. | Monitoring | Low | Added loading states and error handling. |
| 003 | **Dark Mode**: No manual toggle in UI. | Open | Medium | CSS supports it, but currently relies on OS preference. |
| 004 | **Transaction Sort**: Unstable sort order. | Fixed | Medium | Implemented pinned > date descending sort. |

---

## 📈 Improvement Plan (Roadmap & Phases)

### Phase 1: MVP (Complete) ✅
-   Basic CRUD for transactions.
-   Dashboard summary cards.
-   Simple AI report generation.
-   Fully responsive layout.

### Phase 2: User Experience (Current) 🚧
-   **Advanced Filtering**: Sort by category, date range, or amount.
-   **Interactive Charts**: Re-implement lightweight charts (perhaps Chart.js or just CSS bars).
-   **Export Data**: Allow users to download their history as CSV.

### Phase 3: Advanced AI Features (Future) 🔮
-   **Categorization Helper**: AI suggests categories based on transaction note/amount.
-   **Budget Forecasting**: Predict next month's expenses based on history.
-   **Contextual Chat**: Ask "What did I spend on food last week?" directly.

---

## 📝 Learning Notes & Technical Decisions

-   **Why Vanilla JS?**: To maximize performance and minimize bundle size. React/Vue felt overkill for a single-user local-first app.
-   **Tailwind via CDN**: Enables rapid prototyping without a complex build step (Webpack/Vite), keeping the project accessible to beginners.
-   **Groq API**: Chosen for its incredible inference speed, making the AI feel "instant" rather than sluggish.
-   **Local Storage**: Chosen over IndexedDB for simplicity, as transaction volume is expected to be manageable (under 10k items).

---

## 🔍 Codebase Search Strategy

To find relevant sections quickly:
-   **Transactions**: Search for `addTransaction`, `renderTransactionsTable`.
-   **AI Logic**: Search for `generateAIReport`, `API_KEY_STORAGE`.
-   **UI State**: Search for `switchView`, `toggleSidebar`.
