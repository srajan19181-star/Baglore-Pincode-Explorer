# 📍 Bangalore Pincode Explorer (Bengaluru)

> A modern, human-crafted web application to explore, search, and analyze all 110+ postal codes across Bengaluru (Bangalore), Karnataka.

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-baglore--pincode--explorer.vercel.app-2563eb?style=for-the-badge)](https://baglore-pincode-explorer.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?style=flat-square&logo=framer)](https://framer.com/motion)
[![Recharts](https://img.shields.io/badge/Recharts-3.10-22b5bf?style=flat-square)](https://recharts.org)

---

## 🌐 Live URL
👉 **[https://baglore-pincode-explorer.vercel.app](https://baglore-pincode-explorer.vercel.app)**

---

## ✨ Features

- **🔎 Instant Search**: Search seamlessly by pincode number (e.g., `560034`), area name (e.g., `Koramangala`), post office, or postal division.
- **🏷️ Zone Filtering**: Filter pincodes by 5 distinct geographic zones: **North**, **South**, **East**, **West**, and **Central** Bangalore.
- **🔲 Dual View Layouts**: Toggle easily between a responsive **Grid View** and a clean **List View**.
- **📍 Detailed Postal Modal**: Click any card to reveal full details including office type (Head Office / Sub Office), delivery status, postal division, district, landmark suggestions, and a direct **Google Maps link**.
- **📊 Interactive Analytics (Recharts)**: Visual distribution charts and stat tiles summarizing Bangalore's postal network.
- **🎨 Human-Crafted Aesthetic**: Designed with warm stone tones, tight border radii, DM Sans & IBM Plex Mono typography, avoiding generic AI-generated glassmorphism templates.

---

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts & Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Modern CSS3 Custom Properties with warm color system & responsive layout

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) installed.

### 1. Clone the repository
```bash
git clone https://github.com/srajan19181-star/Baglore-Pincode-Explorer.git
cd Baglore-Pincode-Explorer
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production
```bash
npm run build
```
The output files will be in the `dist/` directory.

---

## 📁 Project Structure

```
bangalore/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css               # Design system & tokens
    ├── data/
    │   └── pincodes.js         # 110+ Bangalore pincode dataset & landmarks
    └── components/
        ├── Header.jsx          # Navigation tabs
        ├── Hero.jsx            # Editorial title section
        ├── SearchBar.jsx       # Input & Zone chips filter
        ├── ResultsBar.jsx      # Result counter & grid/list switcher
        ├── PincodeGrid.jsx     # Card grid & animated list view
        ├── ZonesView.jsx       # Grouped regional pincodes view
        ├── StatsView.jsx       # Recharts bar chart & stat tiles
        ├── DetailModal.jsx     # Expanded pincode modal & Google Maps integration
        └── Footer.jsx          # Footer section
```

---

## ☁️ Deployment

This app is deployed on **Vercel**. 

To deploy your own fork:
1. Import your GitHub repository into [Vercel](https://vercel.com).
2. Keep default settings (Framework Preset: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. Click **Deploy**.

---

## 📜 Data Source

Pincode data is curated based on official **India Post** records for the Bengaluru urban and rural postal circles.

---

Made with ❤️ for the Garden City (Bengaluru).
