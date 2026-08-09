import patient001 from '../data/patient001.json';
import { useHealthStore, PatientReading } from '../store/healthStore';

/**
 * HealthDataService
 * Coordinates clinical data ingestion.
 * Supports both JSON simulation and real BLE input from Raspberry Pi.
 */
class HealthDataService {
  private timer: any = null;
  private currentIndex = 0;
  private dataset: PatientReading[] = patient001 as any[];

  /**
   * Starts simulation mode (used if no hardware is connected)
   */
  startSimulation() {
    if (this.timer) return;
    useHealthStore.getState().setMonitoringStatus(true);

    this.timer = setInterval(() => {
      const reading = this.dataset[this.currentIndex];
      const readingClone = JSON.parse(JSON.stringify(reading));

      useHealthStore.getState().setCurrentReading(readingClone);
      this.currentIndex = (this.currentIndex + 1) % this.dataset.length;
    }, 1000);
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    useHealthStore.getState().setMonitoringStatus(false);
  }
}

export const healthDataService = new HealthDataService();
