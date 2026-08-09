# VitalEdge AI Health Monitor

Professional React Native application built with Expo SDK 57 and designed with high-fidelity clinical standards.

## 📱 Application Gallery

|                                  Dashboard                                   |                                   Onboarding                                   |
|:----------------------------------------------------------------------------:|:------------------------------------------------------------------------------:|
| <img src="![dashboard.png](assets/screenshots/dashboard.png)" width="300" /> | <img src="![onboarding.png](assets/screenshots/onboarding.png)" width="300" /> |

| Medications | Emergency Protocol | Physician |
| :---: | :---: | :---: |
| <img src="./assets/screenshots/medications.png" width="200" /> | <img src="./assets/screenshots/emergency.png" width="200" /> | <img src="./assets/screenshots/physician.png" width="200" /> |

## 🚀 Features
- **Real-time Vitals**: Live heart rate, SpO2, and Blood Pressure tracking.
- **High-Fidelity ECG**: Real-time Lead II cardiac waveform rendered via **React Native Skia** at 60 FPS.
- **AI Anomaly Detection**: Simulated TinyML insights for physiological stability analysis.
- **Medication Management**: Track adherence with professional clinical status indicators.
- **Emergency Protocol**: One-tap emergency calling and GPS broadcasting for critical events.
- **Stitch Design System**: Clean, hospital-grade aesthetic with soft shadows and high-contrast typography.
- **Zustand State Management**: High-performance, targeted store subscriptions to prevent UI lag.

## 🛠️ Tech Stack
- **Core**: Expo SDK 57, React 19, React Native 0.86
- **Graphics**: @shopify/react-native-skia
- **Styling**: NativeWind v4 (Tailwind CSS)
- **Charts**: react-native-gifted-charts, victory-native
- **Animation**: react-native-reanimated

## 📦 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install --force
   ```

2. **Run on Android**:
   ```bash
   npx expo start --android --clear
   ```

## 📂 Project Structure
- `src/screens`: Consolidated flat architecture for core application hubs.
- `src/components`: Organized visualization modules (dashboard, ecg, analytics).
- `src/services`: `HealthDataService` for real-time clinical data simulation.
- `src/store`: Centralized Zustand stores for health and auth data.
- `src/navigation`: Type-safe navigation hubs.
- `src/data`: Raw clinical time-series datasets.
