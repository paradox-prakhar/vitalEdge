import * as FileSystem from 'expo-file-system';
import { PatientReading } from '../store/healthStore';

// Accessing documentDirectory with any cast to bypass version-specific type mismatch
const docDir = (FileSystem as any).documentDirectory || '';
const LOG_FILE_PATH = docDir + 'clinical_data_log.json';

export const StorageService = {
  async saveReading(reading: PatientReading) {
    try {
      const fileInfo = await FileSystem.getInfoAsync(LOG_FILE_PATH);
      let currentData: PatientReading[] = [];

      if (fileInfo.exists) {
        const content = await FileSystem.readAsStringAsync(LOG_FILE_PATH);
        currentData = JSON.parse(content);
      }

      currentData.push(reading);
      if (currentData.length > 1000) currentData = currentData.slice(-1000);

      await FileSystem.writeAsStringAsync(LOG_FILE_PATH, JSON.stringify(currentData, null, 2));
    } catch (error) {
      console.error('Failed to save reading:', error);
    }
  },

  async getLoggedData(): Promise<PatientReading[]> {
    try {
      const fileInfo = await FileSystem.getInfoAsync(LOG_FILE_PATH);
      if (!fileInfo.exists) return [];
      const content = await FileSystem.readAsStringAsync(LOG_FILE_PATH);
      return JSON.parse(content);
    } catch (error) {
      return [];
    }
  }
};
