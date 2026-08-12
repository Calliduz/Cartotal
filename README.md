# 🛒 Cartotal — Express Grocery Budget Tracker

> **Built for impulse grocery shoppers who want to calculate cart totals live before reaching the supermarket cashier.**

[![React Native](https://img.shields.io/badge/React_Native-0.74-blue.svg)](https://reactnative.dev/)
[![Expo SDK](https://img.shields.io/badge/Expo_SDK-51.0-000000.svg)](https://expo.dev/)
[![Currency](https://img.shields.io/badge/Currency-PHP_(₱)-10B981.svg)](#features)
[![Theme](https://img.shields.io/badge/Theme-True_AMOLED_(%23000000)-06B6D4.svg)](#features)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🌟 The Problem & Solution

Have you ever grabbed items impulsively while walking through supermarket aisles, only to feel anxious at the cashier counter wondering if you exceeded your budget? 

**Cartotal** solves this with a zero-clutter, 1-handed express calculator designed specifically for mobile grocery tracking:

1. **No Item Name Input Needed**: Type prices instantly on a tactile bottom-anchored keypad.
2. **Stackable Quantity Chips**: Buying 3 pancake powders at ₱13.00 each? Just type `13.00`, tap the `+2` stack chip to set quantity to `3` (`₱13.00 × 3 = ₱39.00`), and hit **`+ ADD`**.
3. **Live Cashier Accuracy**: Matches supermarket receipt totals exactly.

---

## ✨ Features

- ⚡ **Bottom-Anchored Ergonomic Keypad**: Positioned in the natural mobile thumb zone for 1-handed typing.
- 🔢 **Stackable Quantity Controls**: Quick addition (`+1`, `+2`, `+3`, `+5`) and subtraction (`-1`, `-2`) chips with layout-shift protection.
- 💸 **Quick Price Chips**: One-tap addition for common PHP denominations (`+₱20`, `+₱50`, `+₱100`, `+₱500`).
- 🛡️ **PHP Budget Guardrails**: Color-coded progress meter showing spent vs remaining budget (`₱500`, `₱1,000`, `₱2,000`, `₱3,000`, `₱5,000` flat presets).
- 🖤 **True AMOLED Dark Mode**: `#000000` pitch black container for maximum battery savings on OLED mobile screens.
- 🔔 **Swipeable Toast & 1-Tap Undo**: Top floating snackbar with a 3-second shrinking timer line and left/right swipe-to-dismiss.
- 💾 **Offline Session Persistence**: Auto-saves active cart entries, budget limits, currency, and theme settings using `@react-native-async-storage/async-storage`.

---

## 📱 Screenshots & UI Architecture

```
┌──────────────────────────────────────────┐
│  🛒 Cartotal           [PHP MODE]  ⚙️ 🗑️ │
│  Add 1 × ₱45.00              [Undo]      │
├──────────────────────────────────────────┤
│  CURRENT CART TOTAL        TARGET BUDGET │
│  ₱145.00                   ₱1,000.00     │
│  ████████████░░░░░░░░░░░░  ₱855.00 left  │
├──────────────────────────────────────────┤
│  RECEIPT STREAM                          │
│  #2  2 × ₱50.00 = ₱100.00         [-] [+]│
│  #1  1 × ₱45.00 = ₱45.00          [-] [+]│
├──────────────────────────────────────────┤
│  INPUT ITEM PRICE                        │
│  ₱0.00 × 1 = ₱0.00                       │
│  [+1] [+2] [+3] [+5]    [-1] [-2] [Reset]│
│  [ 1 ] [ 2 ] [ 3 ] [ DEL ]               │
│  [ 4 ] [ 5 ] [ 6 ] [  C  ]               │
│  [ 7 ] [ 8 ] [ 9 ] [  .  ]               │
│  [ 0 ] [ 00 ]    [   + ADD TO CART   ]   │
└──────────────────────────────────────────┘
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Git](https://git-scm.com/)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Calliduz/Cartotal.git

# 2. Navigate to project directory
cd Cartotal

# 3. Install dependencies
npm install

# 4. Start Expo local web / mobile dev server
npm run web
```

---

## 📦 Building Standalone Android APK (EAS CLI)

To generate a standalone `.apk` file for your Android phone:

```bash
# 1. Install Expo EAS CLI
npm install -g eas-cli

# 2. Login to your Expo account
eas login

# 3. Build preview APK
eas build -p android --profile preview
```

---

## 📁 Repository Structure

```
Cartotal/
├── App.js                     # Main application entry & layout shell
├── app.json                   # Expo SDK 51 configuration
├── eas.json                   # EAS Android APK & AAB build profiles
├── assets/                    # High-res 32-bit ARGB PNG brand assets
├── src/
│   ├── components/
│   │   ├── HeaderBar.js       # Top brand header & clear confirmation
│   │   ├── BudgetMeter.js     # Live spending progress bar
│   │   ├── ExpressKeypad.js   # Bottom 1-handed keypad & quantity chips
│   │   ├── CartStream.js      # Scrollable receipt list & quantity steppers
│   │   ├── ToastBanner.js     # Top swipeable snackbar with timer line
│   │   ├── SplashScreenOverlay.js # Animated AMOLED startup splash
│   │   └── BudgetModal.js     # Budget preset & currency/theme settings
│   ├── context/
│   │   └── CartContext.js     # Global state manager & AsyncStorage
│   └── utils/
│       └── formatters.js      # PHP currency formatter (en-PH)
└── README.md
```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
