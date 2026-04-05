# Zorvyn Financial Intelligence Suite

Zorvyn is a modern, high-performance financial dashboard application built to manage transactions, monitor spending velocity, and provide actionable wealth insights. It acts as a comprehensive "Command Center" for personal and enterprise wealth management, allowing users to effortlessly track cash flow, categorize outflows, and maintain firm control over their monthly budgets. 

It is configured with a robust role-based system (Admin vs Viewer) to keep things strictly separate between overall enterprise/portfolio limits and specific user views.

## What Can You Do With Zorvyn?

- **Real-Time Transaction Ledger:** Add new income or expenses through a clean modal interface. Transactions instantly update your global balance, charts, and AI insights without ever needing a page refresh.
- **Advanced Filtering & Search:** Navigate thousands of mocked transactions effortlessly. Quickly search by beneficiary, sort by recent/oldest, and filter by categories, transaction type (income/expense), or specific time periods (Today, This Week, This Month, This Year).
- **Data Exporting:** Instantly generate and download your financial ledgers in raw JSON or Excel-compatible CSV formats with the click of a button.
- **Financial Insights Engine:** An entire dedicated view that breaks down your "Wealth Velocity". Determine your total savings rate, compare monthly spending visually with Area and Bar charts, and isolate your most expensive outflow categories.
- **Section 80C Tax Tracker:** A specialized widget strictly monitors your tax-saving investment limits leading up to March 31st, complete with visual progress metrics towards the ₹1.5L cap.
- **Interactive AI Assistant:** A floating 'Wealth Assistant' widget designed to make parsing data more conversational. Reach out to the bot to get quick, intelligent summaries of your spending.
- **Role-Based Access:** Toggle between `Admin` and `Viewer` modes at the bottom of the sidebar to instantly hide or expose aggregate global financial volumes, insights, and top-level KPIs.
- **Flawless UI/UX:** Toggle natively between perfectly tuned Dark and Light modes. Every interaction—from micro-animations on the charts down to the transaction row tooltips—is polished with Framer Motion to feel incredibly premium.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **State Management:** Zustand (w/ persistent storage)
- **Styling:** Tailwind CSS + Vanilla CSS Contexts
- **Animations:** Framer Motion
- **Charting:** Recharts & Chart.js
- **Icons:** Lucide React

## Getting Started

To get the app running locally on your machine, follow these simple steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/KUSHALGOYALT/Zoryvn.git
   cd Zoryvn
   ```

2. **Install dependencies:**
   Make sure you are using Node.js (v18 or higher is recommended).
   ```bash
   npm install
   ```

3. **Spin up the dev server:**
   ```bash
   npm run dev
   ```
   *Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.*

## Deployment

This app is natively configured for lightning-fast deployments on platforms like **Vercel** or **Netlify**.

**For Netlify:**
The repository already includes a `netlify.toml` file and a `_redirects` file that safely configures the routing for Next.js out-of-the-box. Simply connect your GitHub repository to your Netlify account and deploy. Netlify will automatically detect the build settings!

**For Vercel:**
Since Vercel built Next.js, it requires absolutely zero configuration! Just import the repo via the Vercel dashboard and hit deploy.

## Structure

- `/app` — Contains the Next.js routes, dashboard layouts, and generic styles.
- `/components` — Includes all modular interactive UI items (Cards, Modals, Forms, Chat Bots, Charts).
- `/lib` — Contains the store configuration, utility functions, specific formatting, and mock data.
- `/hooks` — Houses the deeply memoized performance hooks like `useInsights` and `useFilteredTxs`.

Enjoy using Zorvyn!
