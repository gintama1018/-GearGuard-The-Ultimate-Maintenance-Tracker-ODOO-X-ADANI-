# 🛡️ GearGuard: The Ultimate Maintenance Tracker
> **Odoo x Adani Hackathon Submission**

![GearGuard Banner](https://img.shields.io/badge/Status-Production%20Ready-success?style=for-the-badge) ![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge) ![Tech](https://img.shields.io/badge/Built%20With-Next.js_15-black?style=for-the-badge)

**GearGuard** is a next-generation predictive maintenance system designed to streamline the lifecycle of industrial assets. From routine checkups to critical breakdowns, GearGuard provides a seamless, visual interface for teams to manage equipment health.

---

## 🌟 Key Features

### 1. 📊 Interactive Dashboard
Instant insights into your facility's health.
- Real-time KPIs (Total Equipment, Active Requests, Critical Alerts).
- "Maintenance Over Time" visualization.
- Recent Activity feed.

### 2. 📋 Kanban Board & Drag-and-Drop Workflow
A Trello-style board to manage maintenance request lifecycles.
- **Stages**: New → In Progress → Repaired → Scrap.
- **Zero-Refresh Updates**: Dragging a card updates the database instantly.
- **Scrap Logic**: Dragging to "Scrap" automatically decommissions the equipment (Red Badge). Dragging out restores it (Green Badge).

### 3. 🔧 Equipment Lifecycle Management
- **Smart Button**: One-click filter to see the complete maintenance history of an asset (Odoo-inspired).
- **Live Status**: Badges (Active/Scrapped) update in real-time.
- **Detailed Tracking**: Track serial numbers, locations, and warranties.

### 4. 📅 Smart Scheduling & Teams
- **Calendar Integration**: Click a date to schedule maintenance.
- **Auto-Assignment**: Form automatically suggests Teams and Technicians.
- **Localized**: Pre-configured with Indian workforce contexts.

---

## 🏗️ Architecture & Logic

### 🔄 The "Scrap" Cleanup Logic
The system features an intelligent state management engine that ensures data consistency between Requests and Equipment status.

```mermaid
graph TD
    A[Maintenance Request] -->|Drag to 'Scrap'| B(Update Request Stage)
    B --> C{Is 'Scrap'?}
    C -->|Yes| D[Deactivate Equipment]
    C -->|No| E[Activate Equipment]
    D --> F[UI: Red 'SCRAPPED' Badge]
    E --> G[UI: Green 'ACTIVE' Badge]
    F --> H[Dynamic Revalidation]
    G --> H
```

### 🧠 The "Smart Button" Flow
How we link Assets to History without clutter.

```mermaid
sequenceDiagram
    participant User
    participant EquipmentPage
    participant API
    participant KanbanBoard
    User->>EquipmentPage: Click 'Maintenance' Button
    EquipmentPage->>API: Query Requests (where equipmentId=XYZ)
    API-->>KanbanBoard: Return Filtered List
    KanbanBoard-->>User: Show 'Equipment History'
```

---

## 🛠️ Tech Stack

*   **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
*   **Database**: SQLite (via [Prisma ORM](https://www.prisma.io/))
*   **Styling**: [TailwindCSS](https://tailwindcss.com/)
*   **UI Components**: Lucide Icons, Framer Motion (Animations)
*   **Drag & Drop**: dnd-kit

---

## 🚀 Getting Started

### Prerequisites
*   Node.js 18+
*   npm

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/gintama1018/-GearGuard-The-Ultimate-Maintenance-Tracker-ODOO-X-ADANI-.git
    cd gearguard
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Initialize Database**
    ```bash
    npx prisma generate
    npx prisma db push
    npx prisma db seed
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000)

---

## 📸 Localized Experience
The application is fully seeded with realistic data relevant to the Indian industrial context.
*   **Technicians**: Rajesh Kumar, Priya Sharma, Amit Singh.
*   **Equipment**: CNC Machines, Industrial Drills, Acer Laptops.

---

## 🛡️ License
This project is submitted for the Odoo x Adani Hackathon 2024.
