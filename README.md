# FinDash - Financial Dashboard

A modern, responsive, and beautifully designed Financial Dashboard mock application built with React, Vite, TypeScript, and Tailwind CSS.

## 🌟 Overview
This project is a localized financial dashboard that demonstrates how to manage complex UI states, visualizations, and role-based permissions entirely on the frontend. It was designed with a heavy emphasis on premium aesthetics, micro-interactions, and flawless responsiveness across all devices. 

## 🚀 Features
- **Role-Based Access Control (RBAC):** Simulate different access tiers seamlessly. Admins can add, edit, and delete transactions. Viewers are restricted to a read-only analytics view.
- **Data Visualization:** Interactive Area charts and Donut charts dynamically rendered using `recharts`.
- **Persistent State Management:** Real-time metrics powered by a `zustand` global store. Preferences and transactions are securely saved via local storage persistence.
- **Smart Insights:** Automatic contextual breakdowns (e.g., highlighting highest spending categories).
- **Responsive Layout:** A modular interface utilizing standard Tailwind CSS practices. Features a smart sidebar that transitions to a bottom/mobile menu system on smaller screen dimensions.
- **Dark Mode Support:** Integrated `next-themes` setup working cleanly with Tailwind's class strategy.

## 🛠 Tech Stack
- React 19 + Vite
- TypeScript
- Tailwind CSS v4
- Zustand (Global State + Persistence)
- Recharts (Data Visualization)
- Shadcn UI Elements + Lucide React (Icons)

## 📦 Setup Instructions

1. **Clone & Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm run dev
   ```

3. **Production Build**
   ```bash
   npm run build
   ```

## 🧠 Architectural Decisions
- **Zustand over Redux:** Chosen for its lightweight footprint and native hook integration. It prevents boilerplate bloat for a frontend-only SPA while offering excellent LocalStorage persistence pipelines out of the box.
- **Component Modularity:** Divided the UI into isolated blocks (`Charts.tsx`, `SummaryCards.tsx`, `TransactionTable.tsx`) so Recharts/Table re-renders do not affect the main layout shell.
- **Tailwind v4:** Utilized the newest Tailwind engine for maximum performance without heavy configuration files.

## 🚧 Edge Cases Handled
- **Empty States:** Gracefully degrades table views if all transactions are filtered out or deleted.
- **Form Safeguards:** Admin mutation modals (Add/Edit) enforce number casting to prevent NaN crashes inside charts.
- **Persisted Role Swaps:** Keeps your preferred demo profile active on page reload so testing remains fluid.
