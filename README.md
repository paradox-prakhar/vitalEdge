# VitalEdge AI Health Monitor

Professional React Native application built with Expo and designed via Stitch.

## Features
- **Real-time Vitals**: Live heart rate and SpO2 tracking.
- **AI Anomaly Detection**: Simulated TinyML insights for arrhythmia detection.
- **Premium UI**: Tailwind CSS (NativeWind) and Reanimated animations.
- **Live Waveforms**: Animated SVG ECG/PPG traces.
- **Production Architecture**: Feature-first structure, Zustand state management, and reusable components.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Run on Android**:
   ```bash
   npx expo start --android
   ```

3. **Run on iOS**:
   ```bash
   npx expo start --ios
   ```

## Folder Structure
- `src/features`: Feature-based screens and logic (Dashboard, Monitoring, etc.)
- `src/components`: Reusable UI components.
- `src/store`: Zustand state management.
- `src/hooks`: Custom hooks (including `useMockData` for simulation).
- `src/theme`: Global styles, colors, and typography.
- `src/navigation`: React Navigation stack and types.
