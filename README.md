# 📸 MemoryShare

> A cross-platform mobile application to capture, preserve, and revisit your personal memories — built with React Native CLI.

---

## 📖 About

**MemoryShare** lets users capture moments with a photo, enrich them with a title, description, and tags, and automatically pin them to a map using GPS. Memories are displayed in a scrollable feed and on an interactive map, making it easy to revisit places tied to your experiences.

This project was developed as a semester assignment for **INFT2508 – Cross-platform Application Development for Mobile Devices** at NTNU, Autumn 2025.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📷 **Capture Memories** | Take photos with the camera or pick from the gallery |
| 🗺️ **Map View** | All memories are pinned on an interactive Google Map |
| 🔍 **Search & Filter** | Filter by tags, date range, or proximity |
| 🏷️ **Tags** | Assign custom color-coded tags to each memory |
| 🌍 **GPS Location** | Automatic location detection when creating a memory |
| 🌐 **Internationalization** | Full support for English 🇬🇧 and Norwegian 🇳🇴 |
| 🌙 **Dark / Light Theme** | Instant theme switching from Settings |
| 💾 **Data Persistence** | Memories stored via json-server backend |

---

## 📱 App Screens

| Home | Map | Create | Settings |
|------|-----|--------|----------|
| Scrollable memory feed with search & filter | Interactive map with memory markers | Form to add title, photo, tags & location | Manage tags, language & theme |

> 📌 Screenshots can be found in the [`Screenshots/`](./Screenshots/) folder.

---

## 🗂️ Project Structure

```
MemoryShare/
├── android/                  # Android native files
├── ios/                      # iOS native files
├── src/
│   ├── components/           # Reusable UI components
│   ├── screens/              # App screens (Home, Map, Create, Settings)
│   ├── navigation/           # React Navigation setup
│   ├── context/              # Global state (theme, language)
│   ├── i18n/                 # Internationalization (en, no)
│   └── utils/                # Helper functions
├── data/                     # json-server data
├── __tests__/                # Test files
├── App.tsx                   # App entry point
├── app.json
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18
- React Native CLI
- Android Studio / Xcode
- A physical device or emulator

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Suzan183/MemoryShare-app.git
cd MemoryShare-app

# 2. Install dependencies
npm install

# 3. Create secrets file (API keys)
echo "GOOGLE_MAPS_API_KEY=your_key_here" > secrets.properties

# 4. Start the Metro bundler
npm start

# 5. Run on Android
npm run android

# 6. Run on iOS
npm run ios
```

### Start the Backend (json-server)

```bash
npx json-server --watch data/db.json --port 3000
```

---

## 🛠️ Tech Stack

- **React Native CLI** — Cross-platform mobile framework
- **TypeScript** — Type-safe development
- **React Navigation** — Tab & stack navigation
- **react-native-maps** — Google Maps integration
- **i18next** — Internationalization (EN / NO)
- **json-server** — Local REST API for data persistence
- **AsyncStorage** — Local settings persistence


---

## 👩‍💻 Author

**Suzan Mustafa**  
NTNU – Norwegian University of Science and Technology  
INFT2508 – Autumn 2025