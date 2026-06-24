# 🦁⚽📖 Premier League Wiki App

Welcome to the **Premier League Wiki App**! An interactive, modern, and dynamic web application designed for fans of English football. This project was developed with the goal of providing a detailed information hub on Premier League clubs, using real-time data and offering a smooth and visually appealing user experience (UX).

This app serves as an excellent technical showcase, demonstrating good practices in modern frontend development, clean architecture, static typing, and performance optimization.

---

# 📸 Visual Demo

# 🚀 Live Deployment

[wiki-premier-league.vercel.app](https://wiki-premier-league.vercel.app/)

## 🚀 Main Features

- **🎨Dynamic Visual Identity:** The user interface automatically adapts its color palette, backgrounds, and visual accents based on the club you're checking out, immersing the user in their favorite team's ecosystem.
- **🔀Dynamic Routing:** Smooth navigation between the homepage, detailed team profiles, stadiums, standings tables, and history.
- **🛡️Skeleton Loaders:** Implementation of asynchronous _skeleton_ loading screens to improve perceived speed and provide a clean visual transition while data is being fetched.
- **📊Real-Time API Consumption:** Full integration with [TheSportsDB API](https://www.thesportsdb.com/) to get accurate data about clubs, badges, stadiums, social media, and historical information.
- **📱Fully Responsive Design:** An optimized experience for both mobile devices and desktop screens, paying attention to every detail of accessibility and modern design.

---

## 🛠️ Tech Stack

The project is built using the most in-demand and efficient tools of the current frontend ecosystem:

- **React.js & Next.js / Vite:** _(Choose your framework)_ Architecture based on reactive and efficient components.
- **TypeScript:** Strict static typing to ensure scalability, code readability, and prevent runtime errors.
- **CSS Modules:** Modular and encapsulated styles that prevent collisions and allow clean maintenance.
- **Advanced Hooks:** Optimal use of `useEffect`, `useCallback`, `useMemo`, and custom states for efficient lifecycle and component rendering management.
- **Fetch API / Axios:** Optimized management of asynchronous HTTP requests with loading and error state control.

---

## 📂 Project Architecture

The code is organized under a modular and clean structure that facilitates the separation of responsibilities:

```text
src/
├── components/        # Reusable components (Navbar, Footer, TeamCard, etc.)
│   └── ui/            # Base UI elements (Skeleton, Buttons, Loaders)
├── hooks/             # Custom hooks for shared logic and API requests
├── pages/ or app/     # Main views and dynamic routing
├── services/          # API client configurations and data fetching functions
├── styles/            # Global and component-specific CSS modules
├── types/             # Interface and TypeScript type definitions
└── utils/             # Utility functions and formatting helpers
```

## 🚀 Local installaion and Setup

If you want to clone the project and run it locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/ramseszvdev/wiki-premier-league.git
   ```
2. Navigate to the project directory:
   ```bash
   cd wiki-premier-league
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
