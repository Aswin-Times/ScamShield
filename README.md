# ScamShield

ScamShield is a family-safety guard mobile application designed to protect elderly users from SMS scams and phishing. Built with React Native and Expo, it features a dual-role system (Senior and Guardian), an automated SMS scan engine, a secure vault for official contacts and bills, and guardian alerts.

## Features

1. **SMS Scan Engine**: Automatically scans incoming messages (simulated via live feed) and flags high/medium risk keywords. Extracts URLs for safe inspection.
2. **Alert Interception UI**: Color-coded risk badges and a detailed modal view for each flagged message. Users can easily mark messages as "Safe" or "Block & Report".
3. **Guardian Alert System**: Seniors can link a Guardian (trusted family member). Guardians can be simulated to receive push notifications when a high-risk message is detected.
4. **The Vault**: Securely stores official contacts (e.g., Bank, Utility Companies) and upcoming bills, with a quick dial/link functionality to verified numbers, preventing spoofing scams.
5. **Onboarding**: A clean, accessible onboarding flow to set up roles and guardian details on the first launch.

## Setup & Running Locally

1. **Install Dependencies**:
   If you haven't already, run:
   ```bash
   npm install
   ```
2. **Start the Expo Development Server**:
   ```bash
   npx expo start
   ```
3. **View the App**:
   - Install the **Expo Go** app on your iOS or Android device.
   - Scan the QR code presented in the terminal or the Expo Dev Tools web page.
   - Alternatively, press `w` to open it in a web browser, or `a` / `i` to open in an Android Emulator or iOS Simulator.

## Tech Stack
- React Native (Expo)
- React Navigation (Native Stack, Bottom Tabs)
- AsyncStorage (Local Data Persistence)
- Expo Notifications (Local Push Notifications)

## Design System
- **Primary Color**: `#1D9E75` (Trustworthy Green)
- **Danger Color**: `#E24B4A` (Alert Red)
- **Warning Color**: `#EF9F27` (Caution Amber)
- Built with large tap targets and high contrast text for accessibility.
