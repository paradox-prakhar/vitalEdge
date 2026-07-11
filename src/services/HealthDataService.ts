import patient001 from '../data/patient001.json';
import { useHealthStore } from '../store/healthStore';

class HealthDataService {
  private timer: any = null;
  private currentIndex = 0;
  start() {
    if (this.timer) return;
    this.timer = setInterval(() => {
      const reading = patient001[this.currentIndex];
      useHealthStore.getState().setCurrentReading(reading as any);
      this.currentIndex = (this.currentIndex + 1) % patient001.length;
    }, 1000);
  }
  stop() { clearInterval(this.timer); this.timer = null; }
}
export const healthDataService = new HealthDataService();
