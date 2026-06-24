# 🦁⚽📖 Premier League Wiki App

Welcome to the **Premier League Wiki App**! An interactive, modern, and dynamic web application designed for fans of English football. This project was developed with the goal of providing a detailed information hub on Premier League clubs, using real-time data and offering a smooth and visually appealing user experience (UX).

This app serves as an excellent technical showcase, demonstrating good practices in modern frontend development, clean architecture, static typing, and performance optimization.

---

# 📸 Visual Demo
<img width="677" height="643" alt="Screenshot 2026-06-24 115736" src="https://github.com/user-attachments/assets/b853069e-fb21-4f9c-8cad-96470ed23bbb" />
<img width="1483" height="704" alt="Screenshot 2026-06-24 100419" src="https://github.com/user-attachments/assets/b5219179-ae22-4727-adff-92c034111b55" />
<img width="1382" height="725" alt="Screenshot 2026-06-24 100543" src="https://github.com/user-attachments/assets/e77fead9-6076-4578-a268-39367d283035" />
<img width="1198" height="709" alt="Screenshot 2026-06-24 100926" src="https://github.com/user-attachments/assets/dca97565-5c69-4ce1-a10f-e9259205bf4e" />
<img width="1543" height="758" alt="Screenshot 2026-06-24 101607" src="https://github.com/user-attachments/assets/72d20501-c7b5-460b-aec8-d3a9dc0ca314" />
<img width="1385" height="741" alt="Screenshot 2026-06-24 100516" src="https://github.com/user-attachments/assets/21587c62-84bb-4e0b-83b2-812b1e3c355f" />
<img width="1189" height="723" alt="Screenshot 2026-06-24 100850" src="https://github.com/user-attachments/assets/0a6c249a-6c73-449a-9c11-b02e8c3df487" />
<img width="1194" height="722" alt="Screenshot 2026-06-24 100823" src="https://github.com/user-attachments/assets/8e4891a2-3b4f-4e89-ad8f-c0429d219b97" />
<img width="1384" height="765" alt="Screenshot 2026-06-24 100756" src="https://github.com/user-attachments/assets/5ca73c8f-7cdf-483b-b9d2-8178197b4aff" />
<img width="1397" height="765" alt="Screenshot 2026-06-24 100712" src="https://github.com/user-attachments/assets/11ebc76d-dfb8-4ca9-9623-6e69886cf242" />
<img width="1198" height="712" alt="Screenshot 2026-06-24 100945" src="https://github.com/user-attachments/assets/e0a0989e-edbd-4b3e-8a2c-250b22ebdc3e" />
<img width="1404" height="766" alt="Screenshot 2026-06-24 100622" src="https://github.com/user-attachments/assets/a0f2540e-144f-43c1-bb7b-9ff80433b0de" />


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
