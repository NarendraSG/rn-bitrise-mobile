# RN Bitrise Mobile

A small cross-platform React Native starter built with Expo and TypeScript. It runs on Android and iOS and includes a Bitrise CI workflow.

## Requirements
- Node.js 20.19.4 or newer
- npm
- Expo Go for a quick device preview, or Android Studio / Xcode for native builds

## Getting started
```bash
npm install
npx expo start
```

Use the terminal shortcuts shown by Expo:
- Press `a` to open Android
- Press `i` to open iOS (macOS with Xcode required)

## Quality checks
```bash
npm run typecheck
npm run check
```

## Native builds
```bash
npx expo run:android
npx expo run:ios
```

## Bitrise
The included `bitrise.yml` defines a lightweight validation workflow that installs dependencies and runs TypeScript checks. Connect this repository in Bitrise and select the `primary` workflow.

## Project structure
- `App.tsx` – sample screen and interactions
- `app.json` – Expo app identity and platform identifiers
- `bitrise.yml` – CI workflow
