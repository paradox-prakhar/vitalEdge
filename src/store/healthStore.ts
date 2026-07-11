import { create } from 'zustand';

export interface BloodPressure {
  systolic: number;
  diastolic: number;
}

export interface Vitals {
  heartRate: number;
  spo2: number;
  temperature: number;
  respirationRate: number;
  bloodPressure: BloodPressure;
}

export interface ECGData {
  lead: string;
  samplingRate: number;
  unit: string;
  samples: number[];
}

export interface PatientReading {
  timestamp: string;
  status: string;
  vitals: Vitals;
  ecg: ECGData;
}

export interface HealthAlert {
  id: string;
  timestamp: string;
  type: 'CRITICAL' | 'WARNING';
  message: string;
}

interface HealthState {
  currentReading: PatientReading | null;
  history: PatientReading[];
  alerts: HealthAlert[];
  isAnomalyDetected: boolean;
  isMonitoringActive: boolean;

  setCurrentReading: (reading: PatientReading) => void;
  addAlert: (alert: HealthAlert) => void;
  clearAlerts: () => void;
  setMonitoringStatus: (status: boolean) => void;
}

export const useHealthStore = create<HealthState>((set) => ({
  currentReading: null,
  history: [],
  alerts: [],
  isAnomalyDetected: false,
  isMonitoringActive: false,

  setCurrentReading: (reading) => set((state) => ({
    currentReading: reading,
    history: [...state.history, reading].slice(-100),
  })),

  addAlert: (alert) => set((state) => {
    const isDuplicate = state.alerts.slice(0, 3).some((a) => a.message === alert.message);
    if (isDuplicate) return state;
    return {
      alerts: [alert, ...state.alerts].slice(0, 50),
      isAnomalyDetected: alert.type === 'CRITICAL' || state.isAnomalyDetected,
    };
  }),

  clearAlerts: () => set({ alerts: [], isAnomalyDetected: false }),
  setMonitoringStatus: (status) => set({ isMonitoringActive: status }),
}));
