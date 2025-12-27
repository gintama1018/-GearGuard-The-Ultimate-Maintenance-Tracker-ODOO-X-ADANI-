# 🏆 GearGuard: Judge Demo Cheat Sheet

**Theme**: "GearGuard is the Ultimate Maintenance Tracker that keeps equipment alive."
**Key Value**: Seamless integration between Equipment, Teams, and Maintenance.

---

## 🚀 The 6-Step "Golden Path" (Do Exactly This)

### 1️⃣ The Hook: Dashboard
*   **Show**: The main Dashboard.
*   **Say**: "GearGuard gives an instant health check of all assets. Notice the KPIs and the 'Maintenance Over Time' chart."
*   **Action**: Hover over a chart bar briefly.

### 2️⃣ The Workflow: Calendar to Request
*   **Click**: Sidebar -> **Calendar**.
*   **Action**: Click on a date (e.g., 15th).
*   **Say**: "Scheduling is intuitive. Clicking a date pre-fills the form."
*   **Form**:
    *   **Subject**: "Hydraulic Pressure Check"
    *   **Equipment**: Select "CNC Machine" (or "Industrial Drill").
    *   **NOTICE**: The **Team** and **Technician** auto-fill immediately (Visual Automation).
    *   **Submit**.

### 3️⃣ The Core: Kanban Board
*   **Show**: You are redirected to the Kanban Board.
*   **Say**: "We use a visual Kanban board to track lifecycle."
*   **Action**:
    *   Find your card ("Hydraulic Pressure Check").
    *   **Drag** it from **New** -> **In Progress**.
    *   **Say**: "Real-time updates. No page reloads."

### 4️⃣ The "Scrap" Logic (Smart Feature)
*   **Say**: "What happens if a machine dies?"
*   **Action**: Drag the card from **In Progress** -> **Scrap**.
*   **Say**: "The system detects this critical state and automatically decommissions the asset."

### 5️⃣ The Proof: Equipment Status
*   **Click**: Sidebar -> **Equipment**.
*   **Show**: Find the machine you just scrapped (e.g., CNC Machine).
*   **Point out**: The **RED 'SCRAPPED' BADGE**.
*   **Say**: "The status is instantly updated globally. The equipment is now locked."
*   *(Optional Flex)*: Drag the card BACK to 'Repaired' in Kanban, and show it turns Green again (Undo Logic).

### 6️⃣ The "Smart Button" (Odoo Feature)
*   **Click**: The Equipment Card detail.
*   **Action**: Click the **"Maintenance" Button** (Top Right, Next to Name).
*   **Result**: It takes you back to Kanban, filtered **ONLY** for this machine.
*   **Say**: "One click gives the complete maintenance history of this specific asset. Seamless navigation."

---

## 🧱 Technical Flex Points (If Asked)
*   **Tech Stack**: Next.js 15 (App Router), Prisma (SQLite), TailwindCSS, Framer Motion.
*   **Localization**: "Fully localized for Indian workforce (Rajesh, Priya, etc.)."
*   **Performance**: "Server Components with Dynamic caching strategies for real-time data."

**🎉 GOOD LUCK! YOU GOT THIS.**
