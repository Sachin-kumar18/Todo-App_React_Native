# My Tasks — Todo App

A clean, production-ready Todo application built with **Expo** and **React Native**, featuring persistent storage, smooth animations, and a premium gradient UI.

---

## Features

- **Add, edit, delete** tasks with a clean inline interface
- **Toggle completion** with animated checkboxes
- **Filter tasks** — All / Active / Completed
- **Persistent storage** via AsyncStorage (survives app restarts)
- **Live stats bar** — total, active, and done counts
- **Clear completed** tasks in one tap
- **Gradient UI** with card-style task items and rounded corners
- **Keyboard-aware** layout (works correctly on iOS & Android)

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [Expo](https://expo.dev) | React Native framework & tooling |
| [React Native](https://reactnative.dev) | Cross-platform mobile UI |
| [NativeWind v4](https://www.nativewind.dev) | Tailwind CSS for React Native |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) | Local data persistence |
| [expo-linear-gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) | Gradient backgrounds |
| [@expo/vector-icons](https://icons.expo.fyi) | Ionicons icon set |
| [React Navigation](https://reactnavigation.org) | Screen navigation |

---

## Installation

### Prerequisites

- [Node.js](https://nodejs.org) (v18 or later)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) — `npm install -g expo-cli`
- [Expo Go](https://expo.dev/client) app on your phone (for testing)

### Steps

```bash
# 1. Extract the project from folder

cd todo-app/myApp

# 2. Install dependencies
npm install

# 3. Start the development server
npm start

# 4. Scan the QR code with Expo Go (Android) or Camera (iOS)
```

---

## Folder Structure

```
myApp/
├── assets/                  # App icons, splash screen, images
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   └── Button.js    # Reusable button component
│   │   └── TodoItem.js      # Individual task card (edit, toggle, delete)
│   ├── hooks/
│   │   └── useTodos.js      # All todo logic + AsyncStorage persistence
│   ├── navigation/
│   │   └── AppNavigator.js  # React Navigation stack setup
│   └── screens/
│       └── HomeScreen.js    # Main screen UI
├── App.js                   # App entry point
├── app.json                 # Expo configuration
├── babel.config.js          # Babel configuration
├── global.css               # NativeWind global styles
├── metro.config.js          # Metro bundler configuration
├── tailwind.config.js       # Tailwind / NativeWind configuration
└── package.json
```

---

## Key Architecture Decisions

- **Custom hook (`useTodos`)** — All business logic is isolated from UI. Components stay clean and only handle rendering.
- **AsyncStorage persistence** — Todos are loaded on mount and saved automatically on every change, with a guard to prevent overwriting before the initial load completes.
- **NativeWind for styling** — No inline `StyleSheet` objects; all styles use Tailwind class names for consistency and maintainability.

---
